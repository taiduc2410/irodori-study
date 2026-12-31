// Run from the repository root with node --test tests/audio.test.js
const { test } = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function app() {
  const synth = new EventTarget();
  const events = [], voices = [];
  synth.getVoices = () => voices;
  synth.cancel = () => {};
  synth.speak = u => { events.push(u); queueMicrotask(() => u.onend?.()); };
  const context = vm.createContext({
    speechSynthesis: synth,
    SpeechSynthesisUtterance: class { constructor(text) { this.text = text; } },
    addEventListener() {}, navigator: { onLine: true }, location: { protocol: "https:" },
    localStorage: { getItem() { return null; } },
    setInterval, clearInterval, setTimeout, clearTimeout, events, voices
  });
  context.window = context;
  for (const file of [...fs.readdirSync("data").map(f => "data/" + f), "js/state.js", "js/audio.js", "js/speech.js", "js/book-common.js"]) {
    vm.runInContext(fs.readFileSync(file, "utf8"), context, { filename: file });
  }
  return context;
}

test("catalogue covers each original word, translation and grammar example with an in-bounds MP3 slice", () => {
  const c = app(), data = c.IRODORI_VOCAB_AUDIO;
  const files = Object.fromEntries(Object.entries(data.bundles).map(([id, path]) => [id, fs.readFileSync(path)]));
  const seen = new Map();
  function check(entry, content) {
    const [n, offset, size, ms, start] = entry;
    assert.equal(size, ms * data.bytesPerSec / 1000);
    assert.equal(offset, start * data.bytesPerSec / 1000);
    assert(size > 0 && offset + size <= files[n].length);
    assert.equal(files[n][offset], 0xff);
    assert.equal(files[n][offset+1] & 0xe0, 0xe0);
    const key = n + "/" + offset;
    if (seen.has(key)) assert.equal(seen.get(key), content); // Reused words in lesson 4.
    seen.set(key, content);
  }
  const words = c.IrodoriState.allWords().filter(w => w.id.startsWith("l"));
  for (const w of words) {
    check(data.ja[w.id], "ja:" + w.reading);
    check(data.vi[w.id], "vi:" + w.meaning);
  }
  for (const lesson of c.IRODORI_LESSONS) {
    lesson.grammar.forEach((g, i) => {
      const entry = data.ja[`l${lesson.n}-grammar-${i}`];
      assert.deepEqual(data.text[g.example], entry);
      check(entry, "ja:" + g.reading);
    });
  }
  assert.equal(words.length, 447);
  assert.equal(seen.size, 923);
  const kaiwa = Object.values(c.IRODORI_MEDIA.kaiwa).flat();
  assert.equal(kaiwa.length, 23);
  kaiwa.forEach(path => assert(fs.statSync(path).size > 0));
  const clips = c.SOUMATOME_N3.vocab.filter(v => c.StudyAudio.findAiClip(v.word, null, "ja-JP", v.reading));
  assert.equal(clips.length, c.SOUMATOME_N3.vocab.length);
  const phrases = c.SHINKANZEN_N3.items.flatMap(i => i.keyPhrases.map(k => k.split("：")[0].replace(/[〜（）]/g, "")));
  assert.equal(phrases.filter(t => c.StudyAudio.findAiClip(t)).length, phrases.length);
});

function voice(name, lang = "ja-JP", localService = true) {
  return {name, voiceURI: name, lang, localService};
}

test("locale checks, offline preference, role selection and stale settings", async () => {
  const c = app(), a = c.StudyAudio;
  c.voices.push(voice("Default","en-US"),voice("Invalid","javanese"),voice("Other","ja-US"),voice("Vy","vi_VN"));
  assert.equal(a.pick("ja","Default"), null);
  c.voices.push(voice("Nanami Natural","ja-JP",false),voice("Female","JA_jp"),voice("Male","ja"));
  assert.equal(a.pick("ja","Default","F").name, "Female");
  assert.equal(a.pick("ja",null,"M").name, "Male");
  assert.equal(a.pick("ja","Nanami Natural").name, "Nanami Natural");
  c.navigator.onLine = false;
  assert.equal(a.pick("ja","Nanami Natural").name, "Female");
  await c.BookCommon.tts.speakScript([{role:"M",text:"一",pause:0},{role:"F",text:"二",pause:0}]);
  c.voices.pop();
  await a.play("三",{role:"M"});
  await a.play("nghĩa",{reading:"いみ",lang:"vi-VN"});
  assert.deepEqual(c.events.map(u => [u.text,u.voice.name,u.pitch]), [
    ["一","Male",1],["二","Female",1],["三","Female",1],["nghĩa","Vy",1]
  ]);
});

test("delayed discovery, cancellation, no default on missing Japanese or Vietnamese", async () => {
  const c = app(), a = c.StudyAudio;
  const stale = a.play("前");
  const fresh = a.play("後");
  c.voices.push(voice("Kyoko"));
  c.speechSynthesis.dispatchEvent(new Event("voiceschanged"));
  assert.equal(await stale,false);
  assert.equal(await fresh,true);
  c.voices.length = 0;
  c.voices.push(voice("English","en-US"));
  const errors = [];
  const failed = await a.play("月",{onError:e=>errors.push(e)});
  assert.equal(failed,false);
  assert.match(errors[0],/ja-JP/);
  c.voices.push(voice("Kyoko"));
  assert.equal(await a.play("trăng",{lang:"vi-VN"}),false);
  assert.deepEqual(c.events.map(u=>u.text),["後"]);
});

test("late fetch cannot play over a new word and missing MP3 falls back to supplied kana", async () => {
  const c = app();
  let reject;
  c.Audio = class { play() { assert.fail("unexpected MP3"); } };
  c.fetch = () => new Promise((_, fail) => { reject = fail; });
  c.voices.push(voice("Kyoko"));
  const old = c.IrodoriSpeech.speak("先週",{wordId:"l1-0"});
  const current = c.IrodoriSpeech.speak("日本",{wordId:"custom-test",reading:"にっぽん"});
  reject(new Error("offline"));
  assert.equal(await old,false);
  assert.equal(await current,true);
  c.fetch = async () => ({ok:false});
  await c.IrodoriSpeech.speak("先週",{wordId:"l1-0"});
  assert.deepEqual(c.events.map(u=>u.text),["にっぽん","せんしゅう"]);
});

test("a failed utterance ends a script without announcing completion", async () => {
  const c = app();
  c.voices.push(voice("Kyoko"));
  c.document = {querySelector: () => null};
  const lines = [];
  c.speechSynthesis.speak = u => u.onerror({error:"voice-unavailable"});
  const ok = await c.BookCommon.tts.speakScript([{text:"前"},{text:"後"}], {
    onLine(i, seg, done) { lines.push([i,done]); }
  });
  assert.equal(ok,false);
  assert.deepEqual(lines,[[0,undefined],[-1,false]]);
});

test("all authored kana fields and all Soumatome study items are present", () => {
  const c = app(), s = c.SOUMATOME_N3;
  const grammar = c.IRODORI_LESSONS.flatMap(l=>l.grammar);
  const readings = [...c.IrodoriState.allWords(), ...grammar, ...s.vocab];
  assert.equal(readings.length,447+1740+36+360);
  for (const item of readings) assert.match(item.reading, /^[ぁ-ヺー・、。？]+$/);
  const examples = s.grammar.flatMap(g => g.examples.map(e => e.jp)).concat(s.vocab.map(v => v.ex));
  assert.equal(examples.length,630);
  for (const text of examples) assert.match(text, /[ぁ-ヺ一-龯]/);
  assert.equal(examples.filter(t=>c.StudyAudio.findAiClip(t)).length,examples.length);
});

test("all books, A2 additions and Kanji Days have valid 48kbps CBR AI slices with homophone protection",()=>{
  const c=app(), lookup=c.StudyAudio.findAiClip, books=c.BOOKS_AI_AUDIO;
  const bookFiles=Object.fromEntries(Object.entries(books.bundles).map(([id,p])=>[id,fs.readFileSync(p)]));
  const allFiles={...Object.fromEntries(Object.entries(c.IRODORI_VOCAB_AUDIO.bundles).map(([id,p])=>[id,fs.readFileSync(p)])),...bookFiles};
  function checkSlice(entry){
    assert.ok(Array.isArray(entry));
    const [b,offset,size,ms,start]=entry;
    assert.equal(size, ms*books.bytesPerSec/1000);
    assert.equal(offset, start*books.bytesPerSec/1000);
    assert.ok(size>0 && size%144===0 && offset+size<=allFiles[b].length);
    assert.equal(allFiles[b][offset],0xff);
    assert.equal(allFiles[b][offset+1]&0xe0,0xe0);
  }
  const more=c.IrodoriState.allWords().slice(447);
  const clips=more.filter(w=>lookup(w.word,w.id,"ja-JP",w.reading));
  assert.equal(clips.length,more.length);
  for(const w of more){
    checkSlice(lookup(w.word,w.id,"ja-JP",w.reading));
    checkSlice(lookup(w.meaning,w.id,"vi-VN"));
    assert.equal(lookup(w.word,w.id,"ja-JP","ちがうよみ"),null);
    assert.equal(lookup(w.word,w.id,"vi-VN",w.reading),null);
    assert.equal(lookup(w.word,"custom-1","ja-JP",w.reading),null);
  }
  for(const l of c.IRODORI_A2){
    checkSlice(lookup(l.title,undefined,"ja-JP",l.kana));
  }
  for(const [items,count] of [[c.SOUMATOME_N3.vocab,360],[c.KANJI_DAYS.flat(),90],[c.SOUMATOME_N3.kanji.flatMap(k=>k.words),857]]){
    assert.equal(items.filter(w=>lookup(w.word,undefined,"ja-JP",w.reading)).length,count);
    for(const w of items){
      checkSlice(lookup(w.word,w.id,"ja-JP",w.reading));
      checkSlice(lookup(w.meaning,w.id,"vi-VN"));
    }
  }
  // Homograph disambiguation: 空 (から vs そら) and 開く (あく vs ひらく) must have distinct clips
  assert.notDeepEqual(lookup("空",undefined,"ja-JP","から"),lookup("空",undefined,"ja-JP","そら"));
  assert.notDeepEqual(lookup("開く",undefined,"ja-JP","あく"),lookup("開く",undefined,"ja-JP","ひらく"));
  // Shinkanzen drills & 5 Mondai role-voiced clips
  for(const d of c.SHINKANZEN_N3.drills){
    checkSlice(lookup(d.audio,d.id,"ja-JP",undefined,{role:"F"}));
  }
  for(const it of c.SHINKANZEN_N3.items){
    if(it.situation) checkSlice(lookup(it.situation,undefined,"ja-JP",undefined,{role:"N",strictRole:true}));
    if(it.question) checkSlice(lookup(it.question,undefined,"ja-JP",undefined,{role:"N",strictRole:true}));
    it.lines.forEach((l,idx)=>checkSlice(lookup(l.text,`${it.id}-${idx}`,"ja-JP",undefined,{role:l.sp,strictRole:true})));
  }
});

test("lock-screen playlist stitches CBR slices and 3-book backup preserves all study stores",async()=>{
  const mem = new Map();
  const c = app();
  c.localStorage = {
    getItem: k => mem.has(k) ? mem.get(k) : null,
    setItem: (k, v) => mem.set(k, String(v))
  };
  // Reload book-common with writable localStorage
  vm.runInContext(fs.readFileSync("js/book-common.js","utf8"),c,{filename:"js/book-common.js"});
  let playedBlobSize = 0;
  c.Blob = class { constructor(parts) { this.size = parts.reduce((s,p)=>s+p.byteLength,0); } };
  c.URL = { createObjectURL: b => { playedBlobSize = b.size; return "blob:track"; }, revokeObjectURL() {} };
  c.fetch = async url => {
    const clean = url.split("?")[0];
    const buf = fs.readFileSync(clean);
    return { ok: true, arrayBuffer: async () => buf.buffer.slice(buf.byteOffset, buf.byteOffset + buf.byteLength) };
  };
  let audioEl;
  c.Audio = class {
    constructor() { audioEl = this; this.currentTime = 0; this.paused = false; }
    play() { this.paused = false; this.onplay?.(); return Promise.resolve(); }
    pause() { this.paused = true; this.onpause?.(); }
  };

  // Custom words without AI clip gracefully return null so sequential fallback handles them
  assert.equal(await c.StudyAudio.startPlaylist([{id:"custom-1",word:"駐車",reading:"ちゅうしゃ"}]), null);

  // Authentic Soumatome Kanji words stitch into a single 144-byte-aligned CBR MP3 Blob
  const items = c.SOUMATOME_N3.kanji[0].words.slice(0,2);
  const seenIdx = [];
  const ctrl = await c.StudyAudio.startPlaylist(items, {
    repeat: 2, vi: true, loop: true, rate: 1.15,
    onIndex: i => seenIdx.push(i)
  });
  assert.ok(ctrl);
  assert.ok(playedBlobSize > 0 && playedBlobSize % 144 === 0);
  assert.equal(audioEl.loop, true);
  assert.equal(audioEl.playbackRate, 1.15);
  assert.deepEqual(seenIdx, [0]);
  c.StudyAudio.stop();

  // 3-book progress backup roundtrip
  mem.set("irodori-note-v1", JSON.stringify({ learnedLessons: [1, 2], customWords: [] }));
  mem.set("soumatome-n3-v1", JSON.stringify({ learnedKanji: ["sk-1", "sk-2"] }));
  mem.set("shinkanzen-n3-v1", JSON.stringify({ results: { d1: { correct: true, picked: 0 } } }));
  const dump = c.BookCommon.exportAllProgress();
  mem.clear();
  c.BookCommon.importAllProgress(dump);
  assert.deepEqual(JSON.parse(mem.get("irodori-note-v1")).learnedLessons, [1, 2]);
  assert.deepEqual(JSON.parse(mem.get("soumatome-n3-v1")).learnedKanji, ["sk-1", "sk-2"]);
  assert.equal(JSON.parse(mem.get("shinkanzen-n3-v1")).results.d1.correct, true);
});
