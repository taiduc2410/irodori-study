"""Run from repo root with Python Playwright and Chromium. No website account needed."""
from functools import partial
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
from os import getenv
from threading import Thread
from playwright.sync_api import sync_playwright

class QuietHandler(SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass

MOCK = """
window.voices = ['en-US:Default','vi-VN:HoaiMy','ja_JP:Female','ja-JP:Male','ja-JP:Kyoko']
  .map(pair => { const [lang,name] = pair.split(':'); return {lang,name,voiceURI:name,localService:true}; });
window.calls = [];
window.plays = [];
const synth = new EventTarget();
synth.getVoices = () => voices;
synth.cancel = () => {};
synth.speak = u => {
  calls.push({lang:u.lang,voice:u.voice?.name,pitch:u.pitch,text:u.text,rate:u.rate});
  queueMicrotask(() => u.onend?.());
};
Object.defineProperty(window,'speechSynthesis',{value:synth});
window.SpeechSynthesisUtterance = class { constructor(text){ this.text=text; } };
const play = HTMLMediaElement.prototype.play;
HTMLMediaElement.prototype.play = function() {
  plays.push(this.src);
  return play.call(this);
};
"""

def run(page, url):
    click = lambda selector: page.locator(selector).first.click()
    ev = page.evaluate
    wait = page.wait_for_function
    def nav(view):
        click(f'.nav-item[data-view="{view}"]:visible')
        page.locator('#view-' + view + '.active').wait_for()
    def enter(book):
        page.goto(url)
        click(f'a[href="{book}.html"]')
        page.wait_for_url('**/' + book + '.html')
        page.wait_for_load_state()
    def clip(selector):
        old = ev('plays.length')
        click(selector)
        wait('plays.length > ' + str(old))
        assert ev('plays.at(-1).startsWith("blob:")')
    def spoken(selector):
        old = ev('calls.length')
        click(selector)
        wait('calls.length > ' + str(old))
        call = ev('calls.at(-1)')
        assert call['lang'] == 'ja-JP' and call['pitch'] == 1 and call['voice'] in ['Female','Male','Kyoko'], call
        return call

    enter('irodori')
    nav('lessons')
    click('.lesson-grammar-box summary')
    clip('.grammar-item [data-speak]')
    click('.lesson-vocab-activities:not(.lesson-grammar-box) summary')
    clip('.lesson-vocab-group [data-speak]')
    nav('vocabulary')
    clip('.table-sound')
    nav('review')
    page.select_option('#review-lesson-filter', 'audio')
    click('#start-selected-review')
    clip('#speak-card')
    click('[data-review-mode=quiz]')
    clip('#quiz-speak-btn')
    click('[data-review-mode=typing]')
    answer = ev('IrodoriState.allWords().find(w=>IRODORI_VOCAB_AUDIO.ja[w.id]&&w.meaning===document.querySelector("#typing-meaning").textContent).reading')
    page.fill('#typing-input',answer)
    clip('#typing-check-btn')
    click('[data-review-mode=listening]')
    clip('#play-question')
    click('#read-aloud-start')
    wait('document.querySelector("#paced-audio-player").src.startsWith("blob:") && document.querySelector("#paced-audio-player").currentTime > 0')
    click('#read-aloud-pause')
    wait('document.querySelector("#paced-audio-player").paused')
    click('#read-aloud-stop')
    assert not ev('IrodoriSpeech.isPacedActive()')
    nav('kaiwa')
    assert ev('document.querySelectorAll("#kaiwa-grid audio").length') == 23
    ev('document.querySelector("#kaiwa-grid audio").play()')
    wait('document.querySelector("#kaiwa-grid audio").currentTime > 0')
    ev('document.querySelector("#kaiwa-grid audio").pause()')
    assert not ev('calls.length')
    print('Irodori: lesson, vocabulary, flashcard, quiz, typing, listening, background blob, Kaiwa OK')

    # Mixed lists must keep custom homographs and use the Vietnamese voice only for meanings.
    ev("""async () => {
      const w=IrodoriState.addCustomWord({word:'日本',reading:'にっぽん',meaning:'Nhật Bản'});
      await IrodoriSpeech.startPaced([IrodoriState.allWords()[0],w],
        {getDelaySeconds:()=>1,shouldReadVietnamese:()=>true,getPlaybackRate:()=>1.5},{});
    }""")
    assert ev('calls.map(c=>[c.text,c.voice])') == [['にっぽん','Female'],['Nhật Bản','HoaiMy']], ev('calls')
    print('Irodori: mixed real MP3 + custom JA / VI, same spelling with another reading OK')
    page.route('**/assets/audio/vocab/*.mp3*', lambda r: r.abort())
    page.reload()
    nav('lessons')
    click('.lesson-grammar-box summary')
    assert spoken('.grammar-item [data-speak]')['text']=='せんしゅう、にほんにきたばかりです。'
    nav('vocabulary')
    assert spoken('.table-sound')['text'] == ev('IrodoriState.allWords().find(w=>w.id===document.querySelector(".table-sound").dataset.wordId).reading')
    page.unroute_all()
    print('Irodori: missing MP3 uses kana OK')

    enter('soumatome')
    nav('vocab')
    assert spoken('[data-speak-jp="家賃"]')['text']=='やちん'
    assert spoken('[data-speak-jp="東京は家賃が高い。"]')['text']=='東京は家賃が高い。'
    clip('[data-speak-jp="引っ越す"]')
    nav('grammar')
    spoken('#view-grammar [data-speak-jp]')
    nav('flashcard')
    page.select_option('#fc-type','grammar')
    click('#fc-start-btn')
    spoken('#fc-speak-btn')
    page.select_option('#fc-type','vocab')
    click('#fc-start-btn')
    old=ev('calls.length+plays.length')
    click('#fc-speak-btn')
    wait('calls.length+plays.length > '+str(old))
    nav('quiz')
    click('#qz-start-btn')
    old=ev('calls.length+plays.length')
    click('#qz-speak-btn')
    wait('calls.length+plays.length > '+str(old))
    print('Soumatome: vocabulary, MP3, example, grammar, both flashcards, quiz OK')

    # Capture the text delivered by every quiz button without making 270 audio requests.
    page.select_option('#qz-limit', '999')
    click('#qz-start-btn')
    quiz = ev("""() => {
      const all = [], tts = BookCommon.tts;
      tts.speak = (text, opts) => all.push([opts?.reading || text]);
      tts.speakScript = segments => all.push(segments.map(s => s.text));
      for(let i=0;i<270;i++) {
        document.querySelector('#qz-speak-btn').click();
        document.querySelector('#qz-next-btn').click();
      }
      return all;
    }""")
    assert len(quiz)==270 and sum(len(q)==2 for q in quiz)==3
    assert ['せっかく京都まで来たのに、雨で何も見られなかった。'] in quiz
    assert ['てんじょう'] in quiz
    assert all(t and not any(x in t for x in ('（　　）','hội thoại','bác sĩ','A：','B：','＝')) for q in quiz for t in q)
    print('Soumatome: all 270 quiz speech payloads, including 3 dialogues OK')

    enter('shinkanzen')
    click('#btn-open-voice')
    assert page.locator('#voice-select-M option').count()==4
    page.select_option('#voice-select-F','Kyoko')
    assert spoken('#btn-test-female')['voice']=='Kyoko'
    click('#close-voice-dialog')
    nav('drills')
    click('[data-select-drill=d14]')
    slow=spoken('#btn-play-drill-slow')
    assert slow['rate']==0.75 and 'にせんはっぴゃくえん' in slow['text']
    nav('mondai')
    ev('calls.length=0')
    click('#btn-play-mondai')
    wait('calls.length >= 4')
    assert ev("calls.slice(2,4).map(c=>c.voice)") == ev("SHINKANZEN_N3.items[0].lines.slice(0,2).map(l=>l.sp==='M'?'Male':'Kyoko')")
    click('#view-mondai [data-stop-tts]')
    for mode in ['point','gaiyo','hatsuwa','sokuji']:
        click(f'[data-mondai-pill={mode}]')
        spoken('#btn-play-mondai')
        click('#view-mondai [data-stop-tts]')
    click('[data-select-item=sokuji-3]')
    click('#btn-toggle-script')
    assert 'あいていますか' in spoken('[data-speak-line-role=M]')['text']
    assert 'すいてきました' in spoken('[data-speak-opt="0"]')['text']
    click('[data-pick-mondai="2"]')
    clip('[data-speak-raw="空く"]')
    nav('mp3')
    assert ev('document.querySelectorAll("#sk-mp3-grid audio").length') == 23
    ev('document.querySelector("#sk-mp3-grid audio").play()')
    wait('document.querySelector("#sk-mp3-grid audio").currentTime > 0')
    ev('document.querySelector("#sk-mp3-grid audio").pause()')
    print('Shinkanzen: voice settings, numbers, 5 Mondai, role changes, transcript, options, keyphrase MP3, Kaiwa OK')
    nav('mondai')
    ev('calls.length=0; window.available=voices; voices=voices.slice(0,2)')
    click('#btn-play-mondai')
    wait('document.querySelector("#toast").textContent.includes("ja-JP")')
    assert not ev('calls.length')
    assert 'Đã dừng' in page.inner_text('#mondai-live-text')
    click('#btn-play-mondai')
    click('#view-mondai [data-stop-tts]')
    ev("voices=available; speechSynthesis.dispatchEvent(new Event('voiceschanged'))")
    assert not ev('calls.length')
    ev('voices=[]')
    click('#btn-play-mondai')
    ev("voices=available; speechSynthesis.dispatchEvent(new Event('voiceschanged'))")
    wait('calls.length === 1')
    click('#view-mondai [data-stop-tts]')
    ev('voices=[]')
    click('#btn-play-mondai')
    ev('voices=available')
    wait('calls.length === 2')
    click('#view-mondai [data-stop-tts]')
    print('Missing JA, cancelled late voice, voiceschanged, silent iOS-like discovery OK')
    result = ev("""() => {
      const play = sel => document.querySelector(sel).click();
      const scripts = [];
      BookCommon.tts.speakScript = segments => scripts.push(segments);
      for (const item of SHINKANZEN_N3.items) {
        play('[data-mondai-pill="'+item.type+'"]');
        play('[data-select-item="'+item.id+'"]');
        play('#btn-play-mondai');
        const segs = scripts.at(-1);
        if (!segs.every(s=>s.text && ['N','M','F'].includes(s.role))) throw Error(item.id);
        const lines = segs.filter(s=>s.lineIdx!==undefined);
        if (lines.length!==item.lines.length || !lines.every((s,i)=>s.role===item.lines[i].sp)) throw Error(item.id);
      }
      return [scripts.length,scripts.flat().length,scripts.flat().filter(s=>s.lineIdx!==undefined).length];
    }""")
    assert result[0]==33 and result[2]==121, result
    print('Shinkanzen: all scripts, segments, dialogue lines',result)
    nav('drills')
    assert ev("""() => {
      const clips = [];
      BookCommon.tts.speak = text => clips.push(text);
      for (const d of SHINKANZEN_N3.drills) {
        document.querySelector('[data-select-drill="'+d.id+'"]').click();
        document.querySelector('#btn-play-drill').click();
      }
      return clips.filter(Boolean).length;
    }""")==24
    print('Shinkanzen: all 24 sound drills OK')

if __name__ == '__main__':
    root = Path(__file__).resolve().parents[1]
    server = ThreadingHTTPServer(('127.0.0.1',0), partial(QuietHandler,directory=str(root)))
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=getenv("CHROMIUM"),headless=True)
        page = browser.new_page(viewport={'width':1440,'height':960})
        page.set_default_timeout(7000)
        page.add_init_script(MOCK)
        errors = []
        page.on('pageerror', lambda err: (errors.append(str(err)),print('PAGE ERROR',err)))
        run(page,f'http://127.0.0.1:{server.server_port}/')
        page.goto((root / "index.html").as_uri())
        page.click('a[href="irodori.html"]')
        page.wait_for_load_state()
        ok = page.evaluate("""async () => {
          const word = IrodoriState.allWords().find(w=>w.id==='l1-5');
          return await IrodoriSpeech.speak(word.word,{wordId:word.id,rate:1.5});
        }""")
        assert ok and not page.evaluate('calls.length') and '#t=' in page.evaluate('plays.at(-1)')
        print('Offline file:// MP3 seek and completion OK')
        assert not errors,errors
        browser.close()
    server.shutdown()
