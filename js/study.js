// One daily workspace per book. Existing study, test and backup routes stay available.
(() => {
  const $ = sel => document.querySelector(sel);
  const book = document.body.dataset.book;
  const io = book === "irodori", sm = book === "soumatome", sk = book === "shinkanzen";
  const names = {irodori:"Irodori", soumatome:"Soumatome", shinkanzen:"Shinkanzen"};
  const esc = (window.BookCommon || window.IrodoriUtils).esc;
  function load(key) {
    try { return JSON.parse(localStorage.getItem(key)) || {}; } catch { return {}; }
  }
  const slot = "daily-v2-" + book;
  const last = load("daily-last-v2");
  if (book === "index") {
    const resume = Object.hasOwn(names,last.book) ? last : {book:"irodori",label:"Bài 01 · Những người quanh tôi"};
    $("#resume").innerHTML = `<a class="resume-link" href="${resume.book}.html">
      <div><small>${resume === last ? "TIẾP TỤC" : "BẮT ĐẦU"} · ${names[resume.book]}</small>
      <strong>${esc(resume.label)}</strong></div><b aria-hidden="true">→</b></a>`;
    return;
  }
  const S = window.IrodoriState, A = window.StudyAudio, common = window.BookCommon;
  const toast = io ? window.IrodoriUtils.showToast : common.toast;
  const root = $("#daily"), saved = load(slot);
  const home = io ? "home" : "overview";
  const pad = n => String(n).padStart(2,"0");
  const smData = window.SOUMATOME_N3;
  const skData = window.SHINKANZEN_N3;
  const smKanjiUnits = sm && smData.kanji?.length ? Array.from({length:42},(_,idx) => {
    const week = Math.floor(idx/7)+1, day = idx%7+1;
    const dayKanji = smData.kanji.filter(k => k.week===week && k.day===day);
    const items = dayKanji.flatMap(k => k.words.map(wd => ({
      id:wd.id, kanjiId:k.id, week, day, glyph:k.glyph, hanViet:k.hanViet,
      gloss:`${k.hanViet} · ${k.gloss}`, on:k.on, kun:k.kun,
      word:wd.word, reading:wd.reading, meaning:wd.meaning
    })));
    return {week, day, kanji:items, chars:dayKanji, title:`${dayKanji[0].dayJp} · ${dayKanji[0].dayTitle}`,
      label:`Tuần ${week} · Ngày ${day}`,
      goal:`Sách Soumatome Kanji · ${dayKanji.length} chữ (${dayKanji.map(k=>k.glyph).join(" ")}) · ${items.length} từ vựng trong sách`};
  }) : [];
  const baseUnits = io ? S.lessons.map((l,i) => ({
    label:"Bài " + pad(l.n) + " · " + l.topic, title:IRODORI_A2[i].title, goal:l.title, reading:IRODORI_A2[i].kana
  })) : sm ? KANJI_DAYS.map((kanji,i) => {
    const {week,day} = kanji[0];
    const vocab = smData.vocab.filter(w => w.week===week && w.day===day);
    const bookKanji = smKanjiUnits.find(u => u.week===week && u.day===day);
    return {week,day,kanji:bookKanji?.kanji||kanji,vocab,title:vocab[0].dayTitle,label:`Tuần ${week} · Ngày ${day}`,
      goal:`${vocab.length} từ vựng chủ đề · 3 mẫu ngữ pháp`};
  }) : [...skData.drills,...skData.items].map((task,i) => ({
    task,label:task.skill ? "Bắt âm " + pad(i+1) : "Mondai " + (["kadai","point","gaiyo","hatsuwa","sokuji"].indexOf(task.type)+1) + " · Câu " + task.id.split("-")[1],
    title:task.title || task.question, goal:task.skill ? "Nghe câu ngắn và nhận diện âm." : "Nghe trước, chọn đáp án rồi xem lời thoại."
  }));
  const categories = io ? {title:"Tiêu đề",all:"Tất cả",kanji:"Kanji",source:"Danh mục JF"} :
    sm ? {kanji:"Sách Kanji (42 bài)",vocab:"Sách Từ vựng (30 ngày)",grammar:"Ngữ pháp"} : {listen:"Bài nghe",lines:"Luyện từng câu"};
  let tab = Object.hasOwn(categories,saved.tab) ? saved.tab : (sm ? "kanji" : Object.keys(categories)[0]);
  if (tab === "grammar") tab = "vocab";
  let vocabUnit = baseUnits[saved.unit] ? Number(saved.unit) : 0;
  let kanjiUnit = smKanjiUnits[saved.kanjiUnit] ? Number(saved.kanjiUnit) : 0;
  const activeUnits = () => (sm && tab==="kanji" && smKanjiUnits.length) ? smKanjiUnits : baseUnits;
  const getUnitIdx = () => (sm && tab==="kanji" && smKanjiUnits.length) ? kanjiUnit : vocabUnit;
  const setUnitIdx = v => { if (sm && tab==="kanji" && smKanjiUnits.length) kanjiUnit=v; else vocabUnit=v; };
  const legacy = sm ? load("soumatome-n3-v1") : {};
  const priorVocab = new Set([...(legacy.learnedVocab || []), ...(legacy.learnedKanji || [])]);
  const reviews = saved.reviews || {}, wrong = new Set(saved.wrong || []);
  if (sm && !saved.wrong) {
    for (const q of [...smData.vocabQuiz, ...(smData.kanjiQuiz || [])]) {
      if (legacy.wrongQuizIds?.includes(q.id) && q.wordId) wrong.add(q.wordId);
    }
  }
  const settings = {...{rate:1,repeat:1,vi:false,loop:false},...load("daily-player-v2")};
  let filter="all", index=0, queue=[], generation=0, playing=false, status="", limit=15;
  let pendingPlayback=false, bgTrack=null;
  let mode="list", reveal=false, answers=[], picked=null, score=0;
  const current = () => activeUnits()[getUnitIdx()];
  function save() {
    try {
      saved.cursor = queue[index]?.id;
      localStorage.setItem(slot, JSON.stringify({unit:vocabUnit,kanjiUnit,tab,reviews,wrong:[...wrong],cursor:saved.cursor}));
      localStorage.setItem("daily-player-v2",JSON.stringify(settings));
      localStorage.setItem("daily-last-v2",JSON.stringify({book,label:current().label+" · "+(sm ? current().title : sk ? current().title : categories[tab])}));
    } catch { toast("Không lưu được phiên học trên trình duyệt này."); }
  }
  function mistake(id, failed) {
    if (failed) wrong.add(id); else wrong.delete(id);
    save();
  }
  const shuffled = list => (window.BookCommon || window.IrodoriUtils).shuffle(list);
  function words() {
    const unit = getUnitIdx();
    if (io) {
      const lesson = S.allWords().filter(w=>w.lesson===unit+1);
      const indexed = new Map(lesson.map(w=>[w.id,w]));
      const ordered = IRODORI_A2[unit].words.map(([id])=>indexed.get(id));
      const extra = lesson.filter(w=>!w.tags);
      const seen = new Set();
      return [...ordered,...extra].filter(w => {
        const key = w.word + "/" + w.reading + "/" + w.meaning;
        if (seen.has(key) && !w.custom) return false;
        seen.add(key);
        if (tab==="title") return w.tags?.some(t=>t==="title"||t==="topic");
        if (tab==="kanji") return w.tags?.includes("kanji");
        if (tab==="source") return w.refs?.length;
        return true;
      });
    }
    if (sm) return tab==="kanji" ? current().kanji : current().vocab;
    const t = current().task;
    if (t.skill) return [{id:t.id,word:t.audio,meaning:t.options[t.answer],role:"F"}];
    if (!t.lines.length) return t.options.map((word,i)=>({id:t.id+"-"+i,word,meaning:t.optionsVi?.[i],role:"F"}));
    return t.lines.map((l,i)=>({id:t.id+"-"+i,word:l.text,meaning:t.linesVi[i],role:l.sp}));
  }
  function reviewed(w) {
    return io ? !!S.state.words[w.id] : !!reviews[w.id] || priorVocab.has(w.id) || (w.kanjiId && priorVocab.has(w.kanjiId));
  }
  function due(w) {
    return io ? S.isDue(w.id) : !reviews[w.id] || reviews[w.id].due<=Date.now();
  }
  function rate(w, ok) {
    if (io) S.recordReview(w, ok?"good":"again", toast);
    else {
      const level = ok ? Math.min(5,(reviews[w.id]?.level||0)+1) : 0;
      reviews[w.id] = {level,due:Date.now()+[0,1,3,7,14,30][level]*86400000};
      common?.touchStreak?.();
    }
    mistake(w.id,!ok);
  }
  function stop() {
    generation++;
    playing=false;
    bgTrack=null;
    if (io) { window.IrodoriSpeech.stopPaced(false); A.stop(); }
    else common.tts.stop();
  }
  function reset(resume=false) {
    stop();
    mode="list";status="";reveal=false;score=0;picked=null;
    queue=words().filter(w=> filter==="wrong" ? wrong.has(w.id) : filter==="due" ? reviewed(w)&&due(w) : filter==="new" ? !reviewed(w) : true);
    index=resume ? Math.max(0,queue.findIndex(w=>w.id===saved.cursor)) : 0;
    limit=Math.max(15,index+1);
    render();
  }
  function switchUnit(next, category=tab) {
    const prevTab = tab;
    tab = category;
    const list = activeUnits();
    if (sm && prevTab !== category && next === undefined) {
      next = getUnitIdx();
    }
    if (!list[next]) return;
    setUnitIdx(next);
    filter="all";
    reset();save();
    window.scrollTo(0,0);
  }
  function speak(w,vi=false) {
    const lang=vi?"vi-VN":"ja-JP";
    const role=w.role||"N";
    const saved = io ? S.state[vi?"viVoiceURI":"jaVoiceURI"] : vi ? "" : common.tts.voiceSettings()[role];
    const text = vi ? w.meaning : sk ? window.listeningText(w.word) : w.word;
    return A.play(text,{wordId:w.id, reading:vi?undefined:w.reading,
      lang, role, saved, strictRole:sk && !vi, forceTts:sk && Boolean(saved), rate:settings.rate, onError:toast});
  }
  function sync(follow=false) {
    const start=$("#seq-play");
    if (!start) return;
    start.textContent=playing?"Ⅱ Tạm dừng":status==="Đã tạm dừng"?"▶ Tiếp tục":"▶ Nghe";
    $("#seq-count").textContent=queue.length ? `${index+1} / ${queue.length}` : "0 / 0";
    $("#seq-status").textContent=status||"☆ Đánh dấu chưa nhớ";
    $("#seq-progress").style.width=(queue.length ? (index+1)/queue.length*100:0)+"%";
    root.querySelectorAll("[data-row]").forEach(row=>{
      row.classList.toggle("now",Number(row.dataset.row)===index);
    });
    const row=root.querySelector(".now");
    if (row && follow) {
      const bounds=row.getBoundingClientRect();
      if(bounds.top < 215 || bounds.bottom > innerHeight-82) row.scrollIntoView({block:"center"});
    }
  }
  async function play(single=false) {
    if (!queue.length) return;
    stop();
    const token=generation;
    playing=true;
    if (status==="Đã nghe hết bài" && !single) index=0;

    // Seamless background lock-screen MP3 track when playing full queue
    if (!single && A.startPlaylist) {
      status="Đang ghép âm thanh phát nền...";sync();
      const ctrl = await A.startPlaylist(queue, {
        startIndex: index,
        repeat: settings.repeat,
        vi: settings.vi,
        loop: settings.loop,
        rate: settings.rate,
        strictRole: sk,
        title: `${current().label} · ${current().title}`,
        getJaText: w => sk ? window.listeningText(w.word) : w.word,
        onIndex(i) {
          if (token !== generation) return;
          index = i;
          if (index >= limit) { limit = Math.max(limit + 15, index + 5); render(); }
          sync(true); save();
        },
        onPhase(phase, turn) {
          if (token !== generation) return;
          const loopNote = settings.loop ? ` · Lặp #${turn}` : "";
          const nextStatus = (phase === "vi" ? "Nghĩa tiếng Việt" : "Đang nghe nền (tắt màn hình vẫn phát)") + loopNote;
          if (status !== nextStatus) { status = nextStatus; sync(); }
        },
        onPauseState(paused) {
          if (token !== generation) return;
          playing = !paused;
          status = paused ? "Đã tạm dừng" : "Đang nghe nền (tắt màn hình vẫn phát)";
          sync();
        },
        onEnd(err) {
          if (token !== generation) return;
          bgTrack = null;
          playing = false;
          status = err ? "Chưa phát được âm thanh" : "Đã nghe hết bài";
          sync();
        }
      });
      if (token !== generation) return;
      if (ctrl) { bgTrack = ctrl; sync(true); return; }
    }

    let viMissing=false;
    do {
      while (token===generation && index<queue.length) {
        const w=queue[index];
        if (index>=limit) {limit+=15;render();}
        status="Đang nghe tiếng Nhật";sync(true);save();
        for(let rep=0;rep<(single?1:settings.repeat);rep++) {
          const ok=await speak(w);
          if(token!==generation) return;
          if(!ok) {playing=false;status="Chưa phát được tiếng Nhật";sync();return;}
          if(!single) await new Promise(r=>setTimeout(r,420));
          if(token!==generation)return;
        }
        if(!single && settings.vi && w.meaning && (!viMissing || A.findAiClip(w.meaning,w.id,"vi-VN"))) {
          status="Nghĩa tiếng Việt";sync();
          if(!await speak(w,true)) viMissing=true;
          if(token!==generation)return;
        }
        if(single || index===queue.length-1) break;
        index++;
      }
      if (!single && settings.loop && token===generation) index=0;
    } while (!single && settings.loop && token===generation);
    if (token!==generation)return;
    playing=false;status=single?"Đã nghe mục này":"Đã nghe hết bài";sync();
  }
  function selector() {
    const units = activeUnits(), unit = getUnitIdx();
    return `<div class="unit-picker">
      <button data-do="prev-unit" aria-label="Bài trước" ${!unit?"disabled":""}>‹</button>
      <select id="unit-select" aria-label="Chọn bài học">${units.map((u,i)=>`<option value="${i}" ${i===unit?"selected":""}>${esc(u.label+(io?"":" · "+u.title))}</option>`).join("")}</select>
      <button data-do="next-unit" aria-label="Bài tiếp theo" ${unit===units.length-1?"disabled":""}>›</button></div>`;
  }
  function render() {
    const units = activeUnits(), unit = getUnitIdx();
    const u=current(), list=words(), known=list.filter(w=>!due(w)).length;
    const result=sk?load("shinkanzen-n3-v1").results||{}:{};
    const failures=units.map((v,i)=>({v,i})).filter(({v})=>sk&&result[v.task.id]?.correct===false);
    const labels = [["all","Tất cả"],["new","Chưa học"],["due","Đến hạn"],["wrong","Chưa nhớ"]];
    root.innerHTML=`<div class="daily-top">
      <div class="overline">${io?"IRODORI · A2":sm?"SOUMATOME · N3":"SHINKANZEN · N3"} / ${pad(unit+1)} — ${units.length}</div>
      ${selector()}</div>
      <div class="lesson-intro">
        <div><h1 ${io?'lang="ja"':""}>${esc(u.title)}</h1>
        <p>${esc(u.goal)}</p>
        ${io?`<button data-do="heading" class="heading-audio" aria-label="Nghe tiêu đề"><span lang="ja">▶ ${esc(u.reading)}</span></button>`:""}</div>
        <div class="unit-count"><b>${sk&&tab==="listen"?Object.values(result).filter(x=>x.correct).length:known} / ${sk&&tab==="listen"?units.length:list.length}</b>
        <small>${sk&&tab==="listen"?"bài đúng":"đã nhớ"}</small></div>
      </div>
      ${io&&tab==="title"?`<div class="lesson-jumps">
        <span lang="ja">${esc(IRODORI_A2[unit].topic)}</span>
        <button data-do="patterns">Ngữ pháp</button>
        <button data-open-kaiwa="${unit+1}">${unit===15?"Luyện nói":"Hội thoại"}</button>
      </div>`:""}
      <div class="path-tabs">${Object.entries(categories).map(([id,name])=>`<button data-tab="${id}" aria-pressed="${tab===id}">${name}</button>`).join("")}</div>
      ${sk && tab==="listen" ? `<div class="listen-start"><div class="sound-bars" aria-hidden="true">${Array.from({length:56},(_,i)=>`<i style="height:${12+Math.abs(Math.sin(i*.71)*Math.sin(i*.21))*84}%"></i>`).join("")}</div>
      <h2>${result[u.task.id] ? result[u.task.id].correct ? "Đã trả lời đúng" : "Ôn lại câu sai" : "Sẵn sàng nghe?"}</h2>
      <p>${u.task.skill?"Nghe và phân biệt âm dễ nhầm.":"Giữ ẩn lời thoại ở lượt đầu. Nghe lại từng vai sau khi trả lời."}</p>
      <button class="main-act" data-do="task">Mở bài nghe →</button></div>
      <div class="wrong-list"><b>Câu cần nghe lại · ${failures.length}</b>
      ${failures.map(({v,i})=>`<button data-retry="${i}">${esc(v.label)} · ${esc(v.title)} →</button>`).join("")}</div>` :
      `<div class="daily-tools">
        <select id="unit-filter" aria-label="Lọc thẻ">${labels.map(([v,t])=>`<option value="${v}" ${filter===v?"selected":""}>${t} (${list.filter(w=>v==="all"||v==="wrong"&&wrong.has(w.id)||v==="new"&&!reviewed(w)||v==="due"&&reviewed(w)&&due(w)).length})</option>`).join("")}</select>
        <button data-do="cards" ${!queue.length?"disabled":""}>${mode==="cards"?"Danh sách":"Ôn thẻ"}</button>
        ${!sk?`<button data-do="quiz" ${!queue.length?"disabled":""}>${mode==="quiz"?"Danh sách":"Trắc nghiệm"}</button>`:'<button data-do="task">Làm bài →</button>'}
        ${sm&&tab==="kanji"?'<button data-do="open-kanji-book">Bảng 336 chữ →</button>':""}
      </div>
      ${sm&&tab==="kanji"?'<p class="course-note">Giáo trình <strong>日本語総まとめ N3 漢字</strong> · Trọn bộ 336 chữ Kanji &amp; 857 từ vựng gốc trong sách theo 6 tuần (42 bài).</p>':""}
      ${mode==="list"?playlist():practice()}
      ${io?`<p class="course-note">Học liệu miễn phí dựa trên <a href="https://www.irodori.jpf.go.jp/en/resources.html" target="_blank" rel="noopener">Irodori · The Japan Foundation</a>. Số sau JF là mã trong danh mục từ vựng. Nghĩa Việt biên soạn cho ứng dụng.</p>`:""}`}`;
    sync();
  }
  function playlist() {
    if (!queue.length) return '<p class="zero">Không còn thẻ trong bộ lọc này. <button data-do="all">Xem tất cả</button></p>';
    return `<div class="seq">
      <div class="transport">
        <button id="seq-play" class="main-act" data-do="play">▶ Nghe</button>
        <button data-do="prev" aria-label="Mục trước">❮</button>
        <button data-do="next" aria-label="Mục sau">❯</button>
        <span id="seq-count"></span>
        <select id="seq-rate" aria-label="Tốc độ">${[.75,.9,1,1.15,1.25].map(r=>`<option value="${r}" ${settings.rate===r?"selected":""}>${r}×</option>`).join("")}</select>
      </div>
      <div class="transport aux">
        <small id="seq-status" role="status"></small>
        <button data-do="repeat" aria-label="Số lần đọc tiếng Nhật">↻ ${settings.repeat} lần</button>
        <button data-do="loop" aria-pressed="${Boolean(settings.loop)}" aria-label="Lặp lại bài nghe khi tắt màn hình">🔁 ${settings.loop?"Đang lặp":"Lặp bài"}</button>
        <label><input id="seq-vi" type="checkbox" ${settings.vi?"checked":""}> Nghĩa Việt</label>
      </div>
      <div class="meter"><i id="seq-progress"></i></div></div>
      <div class="entry-list">${queue.slice(0,limit).map((w,i)=>entry(w,i)).join("")}</div>
      ${queue.length>limit?'<button class="study-link" data-do="more">Thêm 15 mục ↓</button>':""}`;
  }
  function entry(w,i) {
    const tag = io ? (w.tags?.includes("title")?"Tiêu đề":w.tags?.includes("topic")?"Chủ đề":w.custom?"Cá nhân":w.tags?.includes("kanji")?"Kanji":"") : sk ? w.role==="M"?"Nam":"Nữ":w.kind||"";
    const source = w.refs?.length ? "JF "+w.refs.map(r=>r[0]).join(", ") : "";
    const state = wrong.has(w.id)?"Chưa nhớ":!due(w)?"Đã nhớ":reviewed(w)?"Đến hạn":"";
    return `<article class="entry" data-row="${i}">
      ${w.glyph?`<div class="glyph" lang="ja">${w.glyph}</div>`:`<span class="ordinal">${pad(i+1)}</span>`}
      <div class="term">
        ${w.glyph?`<b>${esc(w.gloss)}</b><p class="sounds">On <span lang="ja">${w.on}</span> · Kun <span lang="ja">${w.kun}</span></p>`:""}
        <div class="jp" lang="ja">${esc(w.word)} <small>${esc(w.reading||"")}</small></div>
        <p>${esc(w.meaning||"")}</p>
        <small class="meta">${esc([tag,source,state].filter(Boolean).join(" · "))}</small>
      </div>
      <div class="entry-actions">
        <button class="hear" data-hear="${i}" aria-label="Nghe ${esc(w.word)}">▶</button>
        <button data-mark="${i}" aria-pressed="${wrong.has(w.id)}" aria-label="Đánh dấu chưa nhớ ${esc(w.word)}">${wrong.has(w.id)?"★":"☆"}</button>
      </div></article>`;
  }
  function quizType(w, idx) {
    const t = idx % 3;
    return (t === 2 && w.word === w.glyph) ? 1 : t;
  }
  function choices() {
    const w=queue[index],type=quizType(w,index);
    const field=["gloss","reading","word"][type];
    const correct=w[field];
    const kanjiPool = smKanjiUnits.length ? smKanjiUnits.flatMap(u => u.kanji) : KANJI_DAYS.flat();
    const pool=shuffled(kanjiPool.filter(x=>x[field]!==correct && (type!==2||!x.word.includes(w.glyph))));
    const options=[w];
    for(const x of pool) {
      if(!options.some(y=>y[field]===x[field]))options.push(x);
      if(options.length===4)break;
    }
    answers=shuffled(options);
  }
  function practice() {
    if(index>=queue.length) return `<div class="practice-v2"><h2>Đã ôn ${queue.length} thẻ</h2><p>Nhớ đúng ${score} · Cần ôn ${queue.length-score}</p>
      <button class="main-act" data-do="finish">Xem tiến độ</button></div>`;
    const w=queue[index],type=quizType(w,index);
    const quiz=mode==="quiz";
    const prompt=quiz?["Chữ Hán này mang âm Hán Việt & nghĩa gì?","Từ này đọc thế nào?","Chọn từ ghép chứa chữ Hán này."][type]:sk?"Nghe và nhắc lại":w.glyph?`Chữ ${w.glyph} · Nhớ cách đọc & nghĩa của từ`:"Tự nhớ trước khi lật thẻ";
    const mainText = sk&&!reveal ? "♪" : quiz ? (type===1 ? w.word : w.glyph||w.word) : w.word;
    return `<div class="practice-v2">
      <p>${esc(prompt)} · ${index+1}/${queue.length}</p>
      <strong lang="ja">${esc(mainText)}</strong>
      <button data-hear="${index}" aria-label="Nghe ví dụ">▶ Nghe</button>
      ${quiz?`<div class="choice-grid">${answers.map((opt,i)=>`<button data-answer="${i}" class="${picked===null?"":w===opt?"yes":picked===i?"no":""}" ${picked===null?"":"disabled"}>
      ${esc([opt.gloss,opt.reading,opt.word][type])}
      ${picked===null?"":`<small>${opt.glyph} · ${opt.gloss} — ${opt.word} (${opt.reading}) · ${opt.meaning}</small>`}</button>`).join("")}</div>
      ${picked===null?"":`<p>${answers[picked]===w?"Chính xác":"Cần ôn lại"} · ${w.glyph} · ${w.word} (${w.reading}) — ${w.meaning}.</p><button class="main-act" data-do="advance">Tiếp →</button>`}`:
      reveal?`<h2>${esc(w.glyph?`${w.glyph} (${w.gloss}) · On ${w.on} / Kun ${w.kun}`:"")}</h2><p>${esc(w.word)}${w.reading?` · ${esc(w.reading)}`:""} — ${esc(w.meaning||"")}</p>
      <button data-do="again">Chưa nhớ</button> <button class="main-act" data-do="good">Đã nhớ</button>`:
      '<button class="main-act" data-do="flip">Lật thẻ</button>'}
    </div>`;
  }
  function advance() {
    stop();
    index++;picked=null;reveal=false;
    if(index<queue.length && mode==="quiz") choices();
    save();render();
  }
  root.addEventListener("change",e=>{
    const el=e.target;
    if(el.id==="unit-select") return switchUnit(Number(el.value));
    if(el.id==="unit-filter"){filter=el.value;reset();}
    if(el.id==="seq-rate") {
      settings.rate=Number(el.value);
      bgTrack?.setRate(settings.rate);
      if(sk) common.tts.setVoiceSettings({rate:settings.rate});
    }
    if(el.id==="seq-vi") {
      settings.vi=el.checked;
      if(playing) { save(); play(); return; }
    }
    save();
  });
  root.addEventListener("click",e=>{
    const btn=e.target.closest("button");
    if(!btn)return;
    const d=btn.dataset;
    if(d.tab) {
      if(d.tab==="grammar"){stop();save();window.openSoumatomeDay(current().week,Math.min(5,current().day),"grammar");}
      else {
        let nextIdx = undefined;
        if (sm && d.tab !== tab) {
          const cur = current();
          const targetList = d.tab === "kanji" ? smKanjiUnits : baseUnits;
          const match = targetList.findIndex(u => u.week === cur.week && u.day === Math.min(d.tab === "kanji" ? 7 : 5, cur.day));
          if (match >= 0) nextIdx = match;
        }
        switchUnit(nextIdx, d.tab);
      }
      return;
    }
    if(d.retry!==undefined) {
      switchUnit(Number(d.retry),"listen");window.openListeningTask(current().task,true);return;
    }
    if(d.hear!==undefined) {
      index=Number(d.hear);
      if(mode==="list") play(true);
      else {stop();speak(queue[index]);}
      return;
    }
    if(d.mark!==undefined) {
      const w=queue[Number(d.mark)];
      mistake(w.id,!wrong.has(w.id));
      if(filter==="wrong") reset();
      else render();
      return;
    }
    if(d.answer!==undefined && picked===null){
      picked=Number(d.answer);
      const w=queue[index],ok=answers[picked]===w;
      if(ok) score++;
      rate(w,ok);render();return;
    }
    if(d.openKaiwa) {stop();save();return;}
    switch(d.do) {
      case "patterns": {
        stop();save();
        const uIdx = getUnitIdx();
        window.IrodoriLessonsView.setTopic("Tất cả");
        window.IrodoriApp.setView("lessons");
        const details=$('[data-toggle-lesson="'+(uIdx+1)+'"]').closest(".lesson-card").querySelector(".lesson-grammar-box");
        details.open=true;
        details.scrollIntoView({block:"center"});
        break;
      }
      case "open-kanji-book":
        stop();save();
        return window.openSoumatomeDay(current().week,current().day,"kanji");
      case "heading":
        stop();status="";sync();
        return A.play(current().title,{reading:current().reading,lang:"ja-JP",
          saved:S.state.jaVoiceURI,rate:settings.rate,onError:toast});
      case "prev-unit": return switchUnit(getUnitIdx()-1);
      case "next-unit": return switchUnit(getUnitIdx()+1);
      case "task": stop();save();return window.openListeningTask(current().task);
      case "repeat":
        settings.repeat=settings.repeat%3+1;save();
        if(playing) play(); else render();
        break;
      case "loop":
        settings.loop=!settings.loop;
        bgTrack?.setLoop(settings.loop);
        save();
        btn.setAttribute("aria-pressed",String(settings.loop));
        btn.textContent=`🔁 ${settings.loop?"Đang lặp":"Lặp bài"}`;
        break;
      case "play":
        if(bgTrack) {
          if(playing) bgTrack.pause();
          else bgTrack.resume();
        } else if(playing) {stop();status="Đã tạm dừng";sync();}
        else play();
        break;
      case "next": case "prev":
        index=Math.max(0,Math.min(queue.length-1,index+(d.do==="next"?1:-1)));
        if(bgTrack && playing) { bgTrack.seekTo(index); sync(true); save(); }
        else play(!playing);
        break;
      case "more":limit+=15;render();break;
      case "all":filter="all";reset();break;
      case "cards":case "quiz":
        stop();
        if(mode===d.do){reset();return;}
        if(d.do==="quiz" && (io||tab==="vocab")) {
          save();
          if(io) {
            const scope=queue;
            $("#review-lesson-filter").value=String(getUnitIdx()+1);
            window.IrodoriApp.openReviewWithWords(scope,"quiz");
          } else window.openSoumatomeDay(current().week,current().day,"quiz");
          return;
        }
        if(!queue.length)return toast("Hãy chọn bộ lọc có thẻ.");
        mode=d.do;index=0;score=0;picked=null;reveal=false;
        if(mode==="quiz") choices();
        save();render();break;
      case "flip": reveal=true;render();break;
      case "good":case "again":
        if(d.do==="good")score++;
        rate(queue[index],d.do==="good");advance();break;
      case "advance":advance();break;
      case "finish":filter="all";reset();save();break;
    }
  });
  document.addEventListener("click",e=>{
    const btn=e.target.closest("[data-unit-open],[data-kanji-day],[data-kanji-lesson]");
    if(!btn)return;
    const isKanjiLesson = btn.hasAttribute("data-kanji-lesson");
    const isKanjiDay = btn.hasAttribute("data-kanji-day");
    let dest;
    if (isKanjiLesson) {
      dest = Number(btn.dataset.kanjiLesson);
    } else if (isKanjiDay && smKanjiUnits.length) {
      const vUnit = baseUnits[Number(btn.dataset.kanjiDay)];
      dest = smKanjiUnits.findIndex(u => u.week === vUnit?.week && u.day === vUnit?.day);
      if (dest < 0) dest = 0;
    } else {
      dest = Number(btn.dataset.unitOpen ?? btn.dataset.kanjiDay);
    }
    pendingPlayback=sm && (btn.hasAttribute("data-unit-open") || isKanjiLesson);
    if(io) window.IrodoriApp.setView(home);
    else location.hash=home;
    switchUnit(dest,(isKanjiDay||isKanjiLesson)?"kanji":io?"all":"vocab");
  });
  window.DailyStudy = {
    mistake,
    current,
    leave(view) {
      if(!$("#daily"))return;
      if(playing || mode!=="list") {stop();status="Đã tạm dừng";sync();}
      if(view===home) {
        reset(true);
        if(pendingPlayback) {pendingPlayback=false;play();}
      }
    },
    setRate(rate) { settings.rate=Number(rate);save(); },
    rememberTask(id) {
      const n=baseUnits.findIndex(u=>u.task?.id===id);
      if(n<0)return;
      vocabUnit=n;tab="listen";filter="all";mode="list";index=0;queue=[];save();
    }
  };
  window.addEventListener("pagehide",stop);
  reset(true);
})();
