const {test} = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");

function data(legacy = false) {
  const c = vm.createContext({localStorage: {getItem: () => null}});
  c.window = c;
  for (const file of [...fs.readdirSync("data").map(x => "data/"+x), "js/state.js"]) {
    if (legacy && file.endsWith("irodori-a2.js")) continue;
    vm.runInContext(fs.readFileSync(file,"utf8"),c,{filename:file});
  }
  return c;
}
const c = data();
const kana = /^[ぁ-ヺー・、。？！]+$/;
const counts = [57,74,104,91,88,114,110,106,112,96,100,124,88,134,101,195,26,50];
test("A2 preserves the 447 legacy IDs, order and content, including original clip references",()=>{
  const legacy = data(true).IrodoriState.allWords();
  const all = c.IrodoriState.allWords();
  assert.equal(all.length,2187);
  assert.equal(new Set(all.map(w=>w.id)).size,all.length);
  assert.equal(legacy.length,447);
  legacy.forEach((w,i)=>{
    for(const key in w) assert.equal(all[i][key],w[key]);
    assert.ok(c.IRODORI_VOCAB_AUDIO.ja[w.id] && c.IRODORI_VOCAB_AUDIO.vi[w.id]);
  });
});
test("18 titles and themes cover every Han character, with kana and all 1770 JF references",()=>{
  const refs=[], lessons=c.IRODORI_A2;
  assert.equal(lessons.length,18);
  let kanji=0,title=0,entries=0;
  for(const [i,l] of lessons.entries()){
    assert.match(l.kana,kana);
    for(const tag of ["title","topic"]){
      const tagged=l.words.filter(w=>w[4].includes(tag)).map(w=>w[1]).join("");
      for(const ch of l[tag].match(/\p{Script=Han}/gu)||[]) assert.ok(tagged.includes(ch),[i+1,tag,ch]);
    }
    const ids=[];
    for(const [id,word,reading,meaning,tags,links] of l.words){
      assert.ok(word.trim()&&meaning.trim());
      assert.match(reading,kana);
      assert.ok(c.IrodoriState.allWords().some(w=>w.id===id && w.lesson===i+1));
      if(tags.includes("kanji"))kanji++;
      if(tags.includes("title"))title++;
      if(links.length)entries++;
      for(const [n] of links)ids.push(n);
    }
    assert.equal(ids.length,counts[i]);
    refs.push(...ids);
  }
  assert.deepEqual(refs.sort((a,b)=>a-b),Array.from({length:1770},(_,i)=>2477+i));
  assert.deepEqual([entries,title,kanji],[1766,66,178]);
});
test("30 Soumatome days each have 12 words, 3 kanji, 3 patterns, 9 explained questions",()=>{
  const s=c.SOUMATOME_N3;
  assert.equal(c.KANJI_DAYS.length,30);
  for(const q of s.vocabQuiz)assert.ok(s.vocab.some(w=>w.id===q.wordId && w.week===q.week && w.day===q.day));
  assert.equal(new Set(c.KANJI_DAYS.flat().map(k=>k.glyph)).size,90);
  for(const [i,group] of c.KANJI_DAYS.entries()){
    const today=x=>x.week===1+Math.floor(i/5)&&x.day===1+i%5;
    const grammar=s.grammar.filter(today),vocab=s.vocab.filter(today);
    const qs=[...s.vocabQuiz.filter(today),...grammar.flatMap(g=>g.quiz)];
    assert.deepEqual([vocab.length,group.length,grammar.length,qs.length],[12,3,3,9]);
    for(const w of group){
      assert.ok(today(w)&&w.gloss&&w.meaning&&w.word.includes(w.glyph));
      assert.match(w.glyph,/^\p{Script=Han}$/u);
      assert.match(w.on,/^[ァ-ヺ・ー]+$/);
      assert.match(w.kun,/^[ぁ-ゔ・]+$/);
      assert.match(w.reading,kana);
    }
    for(const q of qs)assert.ok(q.explain&&q.options[q.answer]&&q.why.length===q.options.length);
  }
});
test("Soumatome N3 Kanji textbook covers all 336 Kanji, 42 lessons, 857 words and 168 explained quizzes",()=>{
  const s=c.SOUMATOME_N3;
  assert.equal(s.kanji.length,336);
  assert.equal(new Set(s.kanji.map(k=>k.glyph)).size,336);
  const days=new Set(s.kanji.map(k=>`${k.week}-${k.day}`));
  assert.equal(days.size,42);
  let wordCount=0;
  for(const k of s.kanji){
    assert.ok(k.week>=1&&k.week<=6&&k.day>=1&&k.day<=7);
    assert.ok(k.hanViet&&k.gloss&&k.dayJp&&k.dayTitle&&k.words.length>0);
    assert.match(k.glyph,/^\p{Script=Han}$/u);
    for(const w of k.words){
      wordCount++;
      assert.ok(w.id&&w.word&&w.meaning&&!/[А-Яа-яЁё]/.test(w.meaning));
      assert.match(w.reading,kana);
    }
  }
  assert.equal(wordCount,857);
  assert.equal(s.kanjiQuiz.length,168);
  for(const q of s.kanjiQuiz){
    assert.ok(q.explain&&q.options[q.answer]&&q.why.length===4&&q.speakWord&&q.wordId);
  }
});
test("57 listening tasks retain choices, scripts, roles, translations and feedback",()=>{
  const {drills,items}=c.SHINKANZEN_N3;
  assert.deepEqual([drills.length,items.length,items.flatMap(i=>i.lines).length],[24,33,121]);
  for(const t of [...drills,...items]){
    assert.ok(t.options[t.answer]&&t.explain);
    const why=c.LISTENING_FEEDBACK[t.id];
    assert.equal(why.length,t.options.length,t.id);
    assert.equal(why.indexOf("+"),t.answer,t.id);
    assert.ok(why.every(Boolean));
    if(t.skill)assert.ok(t.audio&&t.transcript);
    else {
      assert.equal(t.options.length,t.optionsVi.length);
      assert.equal(t.lines.length,t.linesVi.length);
      t.lines.forEach(l=>assert.ok(["M","F","N"].includes(l.sp)&&l.text));
    }
  }
});
