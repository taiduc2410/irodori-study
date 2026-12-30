"""Run from repo root. CHROMIUM and SHOTS optionally select binary and screenshot folder."""
from os import getenv
from pathlib import Path
from threading import Thread
from http.server import ThreadingHTTPServer
from playwright.sync_api import sync_playwright
from audio_browser import MOCK, QuietHandler

def study(p,url,mobile):
    p.set_default_timeout(6500)
    errors=[]
    p.on("pageerror",lambda exc:errors.append(str(exc)))
    p.add_init_script(MOCK)
    ev=p.evaluate
    click=lambda selector:p.locator(selector).first.click()
    wait=p.wait_for_function
    def unit(i):p.select_option("#unit-select",str(i))
    def tab(name): click("[data-tab="+name+"]")
    def act(name): click("[data-do="+name+"]")
    def check(name):
        assert ev("document.documentElement.scrollWidth<=innerWidth"),name
        assert ev("""[...document.querySelectorAll('#daily button,#daily select,.theme-toggle')].filter(x=>x.offsetHeight).every(x=>x.offsetHeight>=44)"""),name
        if getenv("SHOTS"):
            p.wait_for_timeout(200)
            mode="mobile" if mobile else "desktop"
            p.screenshot(path=str(Path(getenv("SHOTS"))/f"after-{mode}-{name}.png"))
    def enter(book):
        p.goto(url)
        click("a.cover."+book)
        p.wait_for_selector("#unit-select")
        check(book)
        click("#theme-toggle")
        wait("document.documentElement.dataset.theme==='dark'")
        check(book+"-dark")
        click("#theme-toggle")
    p.goto(url)
    check("home")
    click("#theme-toggle")
    check("home-dark")
    click("#theme-toggle")
    ev("""() => {
      localStorage.setItem('irodori-note-v1',JSON.stringify({favorites:['l1-1'],customWords:[{id:'custom-test',lesson:18,word:'明日',reading:'あす',meaning:'ngày mai',custom:true}]}));
      localStorage.setItem('soumatome-n3-v1',JSON.stringify({learnedVocab:['v2-1-1'],completedDays:['2-1'],wrongQuizIds:['old-choice']}));
      localStorage.setItem('shinkanzen-n3-v1',JSON.stringify({results:{d24:{correct:true,picked:1}}}));
    }""")
    enter("irodori")
    act("heading")
    wait("calls[0]?.text===IRODORI_A2[0].kana")
    assert ev("calls[0].lang==='ja-JP'")
    assert ev("""() => {
      const $=s=>document.querySelector(s);
      return IRODORI_A2.every((l,i)=>{
        const pick=$('#unit-select');pick.value=i;pick.dispatchEvent(new Event('change',{bubbles:true}));
        if($('.lesson-intro h1').textContent!==l.title)return false;
        for(const tab of ['title','kanji','source','all']){
          $('[data-tab='+tab+']').click();
          const expected = tab==='all' ? IrodoriState.allWords().filter(w=>w.lesson===i+1).length-(i===3?3:0) :
            l.words.filter(w=>tab==='title'?w[4].some(x=>x==='title'||x==='topic'):tab==='kanji'?w[4].includes('kanji'):w[5].length).length;
          if($('#seq-count').textContent!=='1 / '+expected)throw Error([i+1,tab,expected,$('#seq-count').textContent]);
        }
        return true;
      });
    }""")
    unit(15)
    tab("title")
    act("patterns")
    p.wait_for_selector(".lesson-grammar-box[open]")
    assert ev("document.querySelector('.lesson-grammar-box[open]').closest('.lesson-card').querySelector('[data-toggle-lesson]').dataset.toggleLesson==='16'")
    click(".back-unit")
    click("#daily [data-open-kaiwa]")
    p.wait_for_selector("#view-kaiwa.active #kaiwa-lesson-16 audio")
    click(".back-unit")
    unit(0)
    tab("title")
    act("cards")
    act("flip")
    act("good")
    act("cards")
    click("[data-mark='1']")
    p.select_option("#unit-filter","wrong")
    assert p.locator(".entry").count()==1
    act("quiz")
    click("[data-quiz-answer]")
    assert p.locator("#quiz-options .quiz-option>small").count()==4
    click(".back-unit")
    assert ev("IrodoriState.state.favorites[0]==='l1-1' && IrodoriState.state.customWords[0].reading==='あす' && IrodoriState.state.words['l1-0'].repetitions===1")
    print("Irodori 18 x 4 tabs, title audio, SRS, filtered quiz, preserved legacy custom word and favorite OK")
    enter("soumatome")
    click(".nav-item[data-view=vocab]:visible")
    click("[data-unit-open='0']")
    wait("calls[0]?.text==='やちん'")
    click("#seq-play")
    ev("calls.length=0")
    tab("kanji")
    check("kanji")
    if mobile:
        click("#theme-toggle")
        check("kanji-dark")
        click("#theme-toggle")
    tab("vocab")
    unit(1)
    p.select_option("#seq-rate","0.75")
    act("repeat")
    p.check("#seq-vi")
    click("#seq-play")
    wait("calls.length||plays.length")
    check("playlist")
    click("#seq-play")
    assert p.inner_text("#seq-status")=="Đã tạm dừng"
    old=ev("calls.length+plays.length")
    p.wait_for_timeout(480)
    assert old==ev("calls.length+plays.length")
    click("#seq-play")
    wait("calls.some(c=>c.lang==='vi-VN')")
    assert ev("calls.filter(c=>c.lang==='vi-VN').every(c=>c.voice==='HoaiMy')")
    wait("document.querySelector('.entry.now').dataset.row==='1'")
    act("next")
    assert ev("document.querySelector('.entry.now').dataset.row==='2'")
    click("#seq-play")
    act("prev")
    assert ev("document.querySelector('.entry.now').dataset.row==='1'")
    p.reload()
    assert p.input_value("#unit-select")=="1" and p.is_checked("#seq-vi")
    assert p.input_value("#seq-rate")=="0.75" and "2 lần" in p.inner_text("[data-do=repeat]")
    p.uncheck("#seq-vi")
    act("repeat")
    act("repeat")
    print("Soumatome transport pause, resume, rate, repeat, optional VI, cursor and settings OK")
    # Accelerate only the gaps. Use the real voice selector and synthetic utterance events.
    result=ev("""async () => {
      const $=s=>document.querySelector(s), go=s=>$(s).click(), act=s=>go('[data-do='+s+']');
      const delay=window.setTimeout, audio=StudyAudio.play;
      window.setTimeout=(fn,ms,...args)=>delay(fn,ms===420?0:ms,...args);
      StudyAudio.play=(text,opts)=>audio(text,{...opts,forceTts:true});
      let count=0;
      for(let i=0;i<30;i++){
        const sel=$('#unit-select');sel.value=i;sel.dispatchEvent(new Event('change',{bubbles:true}));
        go('[data-tab=vocab]');
        const words=SOUMATOME_N3.vocab.filter(v=>v.week===1+Math.floor(i/5)&&v.day===1+i%5);
        calls.length=0;
        go('#seq-play');
        for(let t=0;t<200&&$('#seq-status').textContent!=='Đã nghe hết bài';t++)await new Promise(r=>delay(r,8));
        if(calls.length!==12||!calls.every((c,j)=>c.text===words[j].reading&&c.lang==='ja-JP'&&c.pitch===1&&c.rate===.75))throw Error('playlist '+i+' '+JSON.stringify(calls));
        if($('#seq-count').textContent!=='12 / 12'||$('.entry.now').dataset.row!=='11'||$('#seq-status').textContent!=='Đã nghe hết bài')throw Error('end '+i);
        count+=calls.length;
        go('[data-tab=kanji]');
        act('cards');act('flip');act('again');act('flip');act('good');act('flip');act('good');act('finish');
        act('quiz');
        for(let j=0;j<3;j++){
          const k=KANJI_DAYS[i][j],answer=[k.gloss,k.reading,k.word][j];
          const correct=[...document.querySelectorAll('[data-answer]')].find(b=>b.innerText.trim()===answer);
          if(!correct)throw Error('answer '+answer);
          correct.click();
          if(!document.querySelector('.choice-grid .yes')||document.querySelectorAll('.choice-grid small').length!==4)throw Error('feedback');
          act('advance');
        }
        act('finish');
      }
      window.setTimeout=delay;StudyAudio.play=audio;
      return count;
    }""")
    assert result==360
    p.reload()
    assert ev("Object.keys(JSON.parse(localStorage['daily-v2-soumatome']).reviews).length===90")
    assert p.input_value("#unit-select")=="29"
    act("cards")
    act("flip")
    act("again")
    act("cards")
    for f in ("due","wrong"):
        p.select_option("#unit-filter",f)
        assert p.locator(".entry").count()==1, f
    p.goto(url)
    click("#resume a")
    assert p.input_value("#unit-select")=="29" and p.locator(".glyph").count()==3
    tab("grammar")
    p.wait_for_selector("#view-grammar.active")
    assert p.input_value("#grammar-day-filter")=="5"
    click(".back-unit")
    tab("vocab")
    act("quiz")
    p.wait_for_selector("#view-quiz.active")
    assert p.input_value("#qz-day")=="5" and p.input_value("#qz-week")=="6"
    click("[data-qz-pick]")
    p.wait_for_selector("#qz-explain-panel")
    assert ev("""() => {const s=JSON.parse(localStorage['soumatome-n3-v1']);return s.completedDays.includes('2-1')&&s.learnedVocab.includes('v2-1-1')&&s.wrongQuizIds.includes('old-choice')}""")
    print("30 daily playlists, 360 kana in order, 90 cards, 90 answers with 4 explanations each, filters, reload, grammar + day quiz and old state OK")
    enter("shinkanzen")
    unit(24)
    tab("lines")
    check("lines")
    click("[data-hear='0']")
    wait("calls.length>0")
    assert ev("calls[0].lang==='ja-JP'")
    tab("listen")
    act("task")
    click("#btn-play-mondai")
    click("#btn-pause-mondai")
    assert "Tiếp tục" in p.inner_text("#btn-pause-mondai")
    click("#btn-pause-mondai")
    click("#btn-next-mondai")
    click("#btn-repeat-mondai")
    click("#view-mondai [data-stop-tts]")
    click("#btn-toggle-script")
    p.wait_for_selector("[data-transcript-line]")
    answer=ev("SHINKANZEN_N3.items[0].answer")
    click(f"[data-pick-mondai='{0 if answer else 1}']")
    click(".back-unit")
    click("[data-retry='24']")
    assert ev("JSON.parse(localStorage['shinkanzen-n3-v1']).results['kadai-1'].correct===false")
    click(f"[data-pick-mondai='{answer}']")
    assert p.locator("#mondai-stage .choice-note").count()==4
    click(".back-unit")
    wait("document.querySelector('#view-overview.active')")
    assert p.locator("[data-retry]").count()==0
    assert ev("JSON.parse(localStorage['shinkanzen-n3-v1']).results.d24.correct")
    assert not errors,errors
    print("Shinkanzen role, transcript, pause, skip, replay, retry without deleting prior score OK")

if __name__=="__main__":
    server=ThreadingHTTPServer(("127.0.0.1",0),QuietHandler)
    Thread(target=server.serve_forever,daemon=True).start()
    with sync_playwright() as pw:
        b=pw.chromium.launch(executable_path=getenv("CHROMIUM"))
        for w,h,m in [(390,844,True),(1440,960,False)]:
            print("Chromium",b.version,w,h)
            p=b.new_page(viewport={"width":w,"height":h},is_mobile=m,has_touch=m,locale="vi-VN")
            study(p,"http://127.0.0.1:%s/"%server.server_port,m)
            p.close()
        b.close()
    server.shutdown()
