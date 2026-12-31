/* Soumatome N3 Study Studio: Grammar, Vocabulary, Flashcards & Explained Multiple-Choice Quiz */
(() => {
  const { $, $$, esc, shuffle, toast, load, save, initTheme, initDialogs, initRouter, tts } = window.BookCommon;
  const STORAGE_KEY = "soumatome-n3-v1";

  const WEEK_META = {
    1: { title: "Tuần 1 · Giao thông, Biển báo & Đời sống", kanjiSub: "Bãi đỗ xe, vạch qua đường, biển báo, sân ga, tàu tốc hành, xe buýt (58 chữ)", grammarSub: "Dạng rút gọn văn nói, cuối câu, mức độ", vocabSub: "Nhà cửa, việc nhà, nấu ăn, mua sắm, sức khỏe" },
    2: { title: "Tuần 2 · Khu phố, Cơ sở công cộng & Xã hội", kanjiSub: "Nhà hàng, cấm hút thuốc, bản đồ du lịch, khu phố, bệnh viện, khẩn cấp (55 chữ)", grammarSub: "Khoảng thời gian, thời điểm, dở dang, kéo dài", vocabSub: "Giao thông, đô thị, du lịch, thời tiết, tin tức" },
    3: { title: "Tuần 3 · Thiết bị, Sinh hoạt & Công việc", kanjiSub: "Bảo quản lạnh, hạn dùng, máy bán tự động, nấu ăn, máy photo, điện thoại (57 chữ)", grammarSub: "ように/ために, おかげで/せいで, わけ, quyết định", vocabSub: "Trường học, thi cử, công sở, tìm việc, máy tính" },
    4: { title: "Tuần 4 · Mua sắm, Đơn từ & Giao nhận", kanjiSub: "Đồ dùng, quảng cáo, mua qua mạng, đơn đăng ký, đặt hàng, giấy báo vắng (55 chữ)", grammarSub: "はず, ようだ/そうだ, khuynh hướng, lời khuyên", vocabSub: "Tính cách, cảm xúc, quan hệ, ứng xử, trạng thái" },
    5: { title: "Tuần 5 · Thư từ, Lớp học & Sức khỏe", kanjiSub: "Gửi email, phiếu khảo sát, lớp tiếng Nhật, bài văn, nha khoa, khám sức khỏe (55 chữ)", grammarSub: "Giả định, のに/くせに, にしては/わりに, thay thế", vocabSub: "Động từ ghép, tự/tha động từ, phó từ, từ láy" },
    6: { title: "Tuần 6 · Thời sự, Kinh tế, Môi trường & Chính trị", kanjiSub: "Dự báo thời tiết, tuyển dụng, thể thao, kinh tế, nóng lên toàn cầu, chính trị (56 chữ)", grammarSub: "について/に対して, にとって/として, sai khiến, kính ngữ", vocabSub: "Katakana, Kanji hay thi, từ gần nghĩa, cách dùng từ" }
  };

  const data = window.SOUMATOME_N3 || { grammar: [], vocab: [], vocabQuiz: [], kanji: [], kanjiQuiz: [] };
  const grammarList = [...(data.grammar || [])].sort((a, b) => a.week - b.week || a.day - b.day || a.id.localeCompare(b.id));
  const vocabList = [...(data.vocab || [])].sort((a, b) => a.week - b.week || a.day - b.day || a.id.localeCompare(b.id));
  const kanjiList = [...(data.kanji || [])].sort((a, b) => a.week - b.week || a.day - b.day || a.n - b.n);
  const kanjiWordsList = kanjiList.flatMap(k =>
    (k.words || []).map(wd => ({
      ...wd,
      kanjiId: k.id,
      week: k.week,
      day: k.day,
      dayJp: k.dayJp,
      dayTitle: k.dayTitle,
      glyph: k.glyph,
      hanViet: k.hanViet,
      gloss: k.gloss,
      on: k.on,
      kun: k.kun
    }))
  );
  const kanjiById = new Map(kanjiList.map(k => [k.id, k]));

  // Build unified quiz bank (grammar + vocabQuiz + kanjiQuiz)
  const vocabDayTitleMap = new Map();
  for (const v of vocabList) {
    vocabDayTitleMap.set(`${v.week}-${v.day}`, v.dayTitle);
  }

  const allQuizzes = [
    ...grammarList.flatMap(g =>
      (g.quiz || []).map((q, idx) => ({
        uid: `${g.id}-q${idx + 1}`,
        category: "grammar",
        week: g.week,
        day: g.day,
        refId: g.id,
        refTitle: `${g.pattern} (${g.meaning})`,
        q: q.q,
        options: q.options,
        answer: q.answer,
        explain: q.explain,
        why: q.why
      }))
    ),
    ...(data.vocabQuiz || []).map(vq => ({
      uid: vq.id,
      category: "vocab",
      week: vq.week,
      day: vq.day,
      refId: vq.id,
      refTitle: vocabDayTitleMap.get(`${vq.week}-${vq.day}`) || `Từ vựng Tuần ${vq.week} Ngày ${vq.day}`,
      q: vq.q,
      options: vq.options,
      answer: vq.answer,
      explain: vq.explain,
      why: vq.why
    })),
    ...(data.kanjiQuiz || []).map(kq => {
      const k = kanjiById.get(kq.kanjiId);
      return {
        uid: kq.id,
        category: "kanji",
        week: kq.week,
        day: kq.day,
        refId: kq.kanjiId,
        wordId: kq.wordId,
        speakWord: kq.speakWord,
        speakReading: kq.speakReading,
        refTitle: k ? `Sách Kanji · ${k.glyph} (${k.hanViet}: ${k.gloss})` : `Sách Kanji Tuần ${kq.week} Ngày ${kq.day}`,
        q: kq.q,
        options: kq.options,
        answer: kq.answer,
        explain: kq.explain,
        why: kq.why
      };
    })
  ];

  const defaultState = {
    completedDays: [],
    learnedGrammar: [],
    learnedVocab: [],
    learnedKanji: [],
    starred: [],
    wrongQuizIds: [],
    quizAnswered: 0,
    quizCorrect: 0
  };

  let state = load(STORAGE_KEY, defaultState);
  for (const k of ["completedDays", "learnedGrammar", "learnedVocab", "learnedKanji", "starred", "wrongQuizIds"]) {
    if (!Array.isArray(state[k])) state[k] = [];
  }

  function persist() {
    save(STORAGE_KEY, state);
    updateHeaderBadges();
  }

  function toggleInArray(arr, val) {
    const idx = arr.indexOf(val);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return false;
    }
    arr.push(val);
    return true;
  }

  function updateHeaderBadges() {
    if ($("#nav-kanji-count")) $("#nav-kanji-count").textContent = kanjiList.length;
    $("#nav-grammar-count").textContent = grammarList.length;
    $("#nav-vocab-count").textContent = vocabList.length;
    $("#nav-wrong-badge").textContent = state.wrongQuizIds.length;
  }

  /* ==================== 1. OVERVIEW ==================== */
  function renderOverview() {
    const doneDays = state.completedDays.filter(d => /^W\d+-D\d+$/.test(d)).length;
    const kDoneDays = state.completedDays.filter(d => /^KW\d+-D\d+$/.test(d)).length;
    const gLearned = state.learnedGrammar.length;
    const vLearned = state.learnedVocab.length;
    const kLearned = state.learnedKanji.length;
    const wrongCount = state.wrongQuizIds.length;

    $("#sm-days-progress-label").textContent = `${doneDays}/30 ngày Từ·NP · ${kDoneDays}/42 bài Kanji`;
    $("#sm-days-progress-bar").style.width = `${Math.min(100, Math.round(((doneDays + kDoneDays) / 72) * 100))}%`;
    if ($("#sm-stat-kanji")) {
      $("#sm-stat-kanji").textContent = `${kLearned} / ${kanjiList.length}`;
      $("#sm-stat-kanji-sub").textContent = `chữ Kanji · ${kanjiWordsList.length} từ trong sách`;
    }
    $("#sm-stat-grammar").textContent = `${gLearned} / ${grammarList.length}`;
    $("#sm-stat-vocab").textContent = `${vLearned} / ${vocabList.length}`;
    $("#sm-stat-wrong").textContent = wrongCount;

    if (state.quizAnswered > 0) {
      const pct = Math.round((state.quizCorrect / state.quizAnswered) * 100);
      $("#sm-stat-acc-sub").textContent = `câu sai · Chính xác ${pct}% (${state.quizCorrect}/${state.quizAnswered}) ↗`;
    } else {
      $("#sm-stat-acc-sub").textContent = "câu sai cần làm lại ↗";
    }

    const weeksHtml = [1, 2, 3, 4, 5, 6].map(w => {
      const meta = WEEK_META[w];
      const daysDone = [1, 2, 3, 4, 5].filter(d => state.completedDays.includes(`W${w}-D${d}`)).length;
      const wKanji = kanjiList.filter(k => k.week === w);
      const wKanjiDone = wKanji.filter(k => state.learnedKanji.includes(k.id)).length;
      const wGrammar = grammarList.filter(g => g.week === w);
      const wGrammarDone = wGrammar.filter(g => state.learnedGrammar.includes(g.id)).length;
      const wVocab = vocabList.filter(v => v.week === w);
      const wVocabDone = wVocab.filter(v => state.learnedVocab.includes(v.id)).length;
      const pct = Math.round(((wKanjiDone + wGrammarDone + wVocabDone) / Math.max(1, wKanji.length + wGrammar.length + wVocab.length)) * 100);

      return `
        <article class="week-card">
          <div class="week-card-head">
            <span class="week-badge">TUẦN ${w}</span>
            <span class="result-count">${daysDone}/5 ngày · ${pct}%</span>
          </div>
          <h3>${esc(meta.title.replace(/^Tuần \d+ · /, ""))}</h3>
          <p><strong>Sách Kanji (${wKanjiDone}/${wKanji.length}):</strong> ${esc(meta.kanjiSub)}</p>
          <p><strong>Từ vựng (${wVocabDone}/${wVocab.length}):</strong> ${esc(meta.vocabSub)}</p>
          <p><strong>Ngữ pháp (${wGrammarDone}/${wGrammar.length}):</strong> ${esc(meta.grammarSub)}</p>
          <div class="mini-bar" style="margin-top:4px"><span style="width:${pct}%"></span></div>
          <div class="week-card-actions">
            <button type="button" class="button button-outline" data-jump-kanji="${w}">Kanji</button>
            <button type="button" class="button button-outline" data-jump-vocab="${w}">Từ vựng</button>
            <button type="button" class="button button-outline" data-jump-grammar="${w}">Ngữ pháp</button>
            <button type="button" class="button button-jade" data-jump-quiz-week="${w}">Đề thi</button>
          </div>
        </article>`;
    }).join("");

    $("#sm-week-grid").innerHTML = weeksHtml;
  }

  /* ==================== 1B. KANJI BOOK VIEW (日本語総まとめ N3 漢字 — 336 KANJI & 857 WORDS) ==================== */
  let kanjiWeek = "1";
  let maskStudyList = false;

  function syncMaskButtons() {
    $$("[data-toggle-mask]").forEach(b => {
      b.setAttribute("aria-pressed", String(maskStudyList));
      b.classList.toggle("selected", maskStudyList);
      b.textContent = maskStudyList ? "👁 Hiện cách đọc & nghĩa" : "👁 Che nghĩa tự dò";
    });
    $("#sm-kanji-container")?.classList.toggle("is-masked", maskStudyList);
    $("#sm-vocab-container")?.classList.toggle("is-masked", maskStudyList);
  }

  function foldVi(str) {
    return String(str || "")
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/Đ/g, "D")
      .toLowerCase();
  }

  function getFilteredKanji() {
    const rawQ = ($("#sm-kanji-search")?.value || "").trim();
    const q = rawQ.toLowerCase();
    const qFold = foldVi(rawQ);
    const day = $("#sm-kanji-day")?.value || "all";
    const status = $("#sm-kanji-status")?.value || "all";

    return kanjiList.filter(k => {
      if (kanjiWeek !== "all" && String(k.week) !== kanjiWeek) return false;
      if (day !== "all" && String(k.day) !== day) return false;
      if (status === "learned" && !state.learnedKanji.includes(k.id)) return false;
      if (status === "unlearned" && state.learnedKanji.includes(k.id)) return false;
      if (status === "starred" && !state.starred.includes(k.id) && !k.words.some(w => state.starred.includes(w.id))) return false;
      if (q) {
        const hay = [
          k.glyph, k.hanViet, k.gloss, k.on, k.kun, k.dayJp, k.dayTitle,
          ...k.words.flatMap(w => [w.word, w.reading, w.meaning])
        ].join(" ");
        if (!hay.toLowerCase().includes(q) && !foldVi(hay).includes(qFold)) return false;
      }
      return true;
    });
  }

  function renderKanji() {
    if (!$("#sm-kanji-container")) return;
    renderWeekPills("#kanji-week-pills", kanjiWeek, "data-k-week");
    const displayMode = $("#sm-kanji-display")?.value || "cards";
    const list = getFilteredKanji();
    const wordTotalInFilter = list.reduce((sum, k) => sum + k.words.length, 0);
    $("#kanji-result-count").textContent = `${list.length}/${kanjiList.length} chữ Kanji · ${wordTotalInFilter} từ vựng trong sách`;

    if (!list.length) {
      $("#sm-kanji-container").innerHTML = `<div class="review-empty"><span>漢</span><h3>Không tìm thấy chữ Kanji hoặc từ ghép phù hợp</h3><p>Hãy thử chọn tuần khác hoặc xóa từ khóa tìm kiếm.</p></div>`;
      return;
    }

    const groups = new Map();
    for (const k of list) {
      const key = `${k.week}-${k.day}`;
      if (!groups.has(key)) {
        groups.set(key, { week: k.week, day: k.day, dayJp: k.dayJp, dayTitle: k.dayTitle, items: [] });
      }
      groups.get(key).items.push(k);
    }

    $("#sm-kanji-container").innerHTML = Array.from(groups.values())
      .map(group => {
        const dayKey = `KW${group.week}-D${group.day}`;
        const dayDone = state.completedDays.includes(dayKey);
        const lessonIdx = (group.week - 1) * 7 + (group.day - 1);
        const groupWords = group.items.flatMap(k => k.words.map(w => ({ ...w, k })));

        const bodyHtml = displayMode === "words"
          ? `<div class="sm-vocab-grid">
              ${groupWords.map(({ k, ...wd }) => {
                const learned = state.learnedKanji.includes(k.id);
                const starred = state.starred.includes(wd.id) || state.starred.includes(k.id);
                return `
                  <article class="sm-vocab-card ${learned ? "is-learned" : ""}">
                    <div class="sm-vocab-head">
                      <div class="sm-vocab-word">
                        <b lang="ja">${esc(wd.word)}</b>
                        <small lang="ja">${esc(wd.reading)}</small>
                      </div>
                      <div class="sm-card-tools">
                        <button type="button" class="icon-play-btn" data-speak-id="${esc(wd.id)}" data-speak-jp="${esc(wd.word)}" data-speak-reading="${esc(wd.reading)}" title="Nghe từ vựng" aria-label="Nghe ${esc(wd.word)}">🔊</button>
                        <button type="button" class="star-btn ${starred ? "active" : ""}" data-star="${esc(wd.id)}" aria-label="Đánh dấu">${starred ? "★" : "☆"}</button>
                      </div>
                    </div>
                    <div class="sm-vocab-meaning">${esc(wd.meaning)}</div>
                    <span class="sm-hanviet-badge">${esc(k.glyph)} · ${esc(k.hanViet)} (${esc(k.gloss)})</span>
                  </article>`;
              }).join("")}
            </div>`
          : `<div class="sm-kanji-grid">
              ${group.items.map(k => {
                const learned = state.learnedKanji.includes(k.id);
                const starred = state.starred.includes(k.id);
                return `
                  <article class="sm-kanji-card ${learned ? "is-learned" : ""}" id="kcard-${esc(k.id)}">
                    <div class="sm-kanji-top">
                      <div class="sm-kanji-identity">
                        <div class="sm-kanji-seal" lang="ja">${esc(k.glyph)}</div>
                        <div class="sm-kanji-meta">
                          <span class="sm-hanviet-badge">${esc(k.hanViet)} · ${esc(k.gloss)}</span>
                          <p class="sm-kanji-readings">
                            <b>On:</b> <span lang="ja">${esc(k.on)}</span> · <b>Kun:</b> <span lang="ja">${esc(k.kun)}</span>
                          </p>
                        </div>
                      </div>
                      <div class="sm-card-tools">
                        <button type="button" class="star-btn ${starred ? "active" : ""}" data-star="${esc(k.id)}" aria-label="Đánh dấu chữ ${esc(k.glyph)}">${starred ? "★" : "☆"}</button>
                        <button type="button" class="lesson-state-btn ${learned ? "completed" : ""}" data-learn-kanji="${esc(k.id)}">${learned ? "✓ Đã thuộc" : "Nhớ"}</button>
                      </div>
                    </div>
                    <div class="sm-kanji-words">
                      ${k.words.map(wd => `
                        <div class="sm-kword-row">
                          <div class="sm-kword-copy">
                            <div class="sm-kword-jp" lang="ja">
                              <b>${esc(wd.word)}</b>
                              <small>${esc(wd.reading)}</small>
                            </div>
                            <span class="sm-kword-vi">${esc(wd.meaning)}</span>
                          </div>
                          <button type="button" class="icon-play-btn" data-speak-id="${esc(wd.id)}" data-speak-jp="${esc(wd.word)}" data-speak-reading="${esc(wd.reading)}" title="Nghe ${esc(wd.word)}" aria-label="Nghe ${esc(wd.word)}">🔊</button>
                        </div>`).join("")}
                    </div>
                  </article>`;
              }).join("")}
            </div>`;

        return `
          <section class="day-section">
            <div class="day-banner">
              <div class="day-banner-title">
                <span class="week-badge">TUẦN ${group.week} · NGÀY ${group.day}</span>
                <h3><span lang="ja">${esc(group.dayJp)}</span> · ${esc(group.dayTitle)} <small style="color:var(--muted);font-weight:500">(${group.items.length} chữ · ${groupWords.length} từ)</small></h3>
              </div>
              <div class="day-banner-actions">
                <button type="button" class="lesson-state-btn ${dayDone ? "completed" : ""}" data-toggle-day="${dayKey}">
                  ${dayDone ? "✓ Đã xong bài" : "○ Đánh dấu xong"}
                </button>
                <button type="button" class="study-link" data-kanji-lesson="${lessonIdx}">▶ Nghe cả bài</button>
                <button type="button" class="button button-outline" data-fc-kanji-day="${group.week}:${group.day}">↻ Flashcard</button>
                <button type="button" class="button button-outline" data-quiz-day="kanji:${group.week}:${group.day}">問 Trắc nghiệm</button>
              </div>
            </div>
            ${bodyHtml}
          </section>`;
      })
      .join("");
    syncMaskButtons();
  }

  /* ==================== 2. GRAMMAR VIEW ==================== */
  let grammarWeek = "1";

  function renderWeekPills(containerId, activeWeek, attrName) {
    const items = [
      { val: "all", label: "Tất cả 6 tuần" },
      ...[1, 2, 3, 4, 5, 6].map(w => ({ val: String(w), label: `Tuần ${w}` }))
    ];
    $(containerId).innerHTML = items
      .map(it => `<button type="button" class="filter-pill ${activeWeek === it.val ? "selected" : ""}" ${attrName}="${it.val}">${it.label}</button>`)
      .join("");
  }

  function getFilteredGrammar() {
    const q = ($("#grammar-search").value || "").trim().toLowerCase();
    const day = $("#grammar-day-filter").value;
    const status = $("#grammar-status-filter").value;

    return grammarList.filter(g => {
      if (grammarWeek !== "all" && String(g.week) !== grammarWeek) return false;
      if (day !== "all" && String(g.day) !== day) return false;
      if (status === "learned" && !state.learnedGrammar.includes(g.id)) return false;
      if (status === "unlearned" && state.learnedGrammar.includes(g.id)) return false;
      if (status === "starred" && !state.starred.includes(g.id)) return false;
      if (q) {
        const hay = [g.pattern, g.meaning, g.form, g.note, g.dayTitle, ...(g.examples || []).flatMap(e => [e.jp, e.vi])].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function formatBlankSentence(sentence, fillText = "", isCorrect = true) {
    const parts = String(sentence || "").split("（　　）");
    if (parts.length < 2) return esc(sentence);
    const slot = fillText
      ? `<span class="quiz-blank ${isCorrect ? "filled-correct" : ""}">${esc(fillText)}</span>`
      : `<span class="quiz-blank">（　　）</span>`;
    return `${esc(parts[0])}${slot}${esc(parts.slice(1).join("（　　）"))}`;
  }

  function renderGrammar() {
    renderWeekPills("#grammar-week-pills", grammarWeek, "data-g-week");
    const list = getFilteredGrammar();
    $("#grammar-result-count").textContent = `${list.length} / ${grammarList.length} mẫu ngữ pháp`;

    if (!list.length) {
      $("#grammar-list-container").innerHTML = `<div class="review-empty"><span>⌕</span><h3>Không tìm thấy mẫu ngữ pháp phù hợp</h3><p>Hãy thử chọn tuần khác hoặc xóa từ khóa tìm kiếm.</p></div>`;
      return;
    }

    // Group by Week-Day
    const groups = new Map();
    for (const g of list) {
      const key = `${g.week}-${g.day}`;
      if (!groups.has(key)) groups.set(key, { week: g.week, day: g.day, dayTitle: g.dayTitle, items: [] });
      groups.get(key).items.push(g);
    }

    $("#grammar-list-container").innerHTML = Array.from(groups.values())
      .map(group => {
        const dayKey = `W${group.week}-D${group.day}`;
        const dayDone = state.completedDays.includes(dayKey);
        return `
          <section class="day-section">
            <div class="day-banner">
              <div class="day-banner-title">
                <span class="week-badge">TUẦN ${group.week} · NGÀY ${group.day}</span>
                <h3>${esc(group.dayTitle)}</h3>
              </div>
              <div class="day-banner-actions">
                <button type="button" class="lesson-state-btn ${dayDone ? "completed" : ""}" data-toggle-day="${dayKey}">
                  ${dayDone ? "✓ Đã hoàn thành ngày" : "○ Đánh dấu xong ngày"}
                </button>
                <button type="button" class="button button-outline" data-quiz-day="grammar:${group.week}:${group.day}">問 Trắc nghiệm Ngày ${group.day}</button>
              </div>
            </div>
            <div class="sm-grammar-grid">
              ${group.items.map(renderGrammarCard).join("")}
            </div>
          </section>`;
      })
      .join("");
    syncMaskButtons();
  }

  function renderGrammarCard(g) {
    const learned = state.learnedGrammar.includes(g.id);
    const starred = state.starred.includes(g.id);
    const miniQuizzes = (g.quiz || [])
      .map((q, qIdx) => `
        <div class="mini-q-block" data-mini-q="${esc(g.id)}:${qIdx}">
          <p class="mini-q-prompt">${qIdx + 1}. ${formatBlankSentence(q.q)}</p>
          <div class="mini-q-opts">
            ${q.options.map((opt, oIdx) => `<button type="button" class="mini-q-opt" data-mini-pick="${esc(g.id)}:${qIdx}:${oIdx}">${oIdx + 1}. ${esc(opt)}</button>`).join("")}
          </div>
          <div class="mini-q-why hidden" id="mini-why-${esc(g.id)}-${qIdx}"></div>
        </div>`)
      .join("");

    return `
      <article class="sm-grammar-card ${learned ? "is-learned" : ""}" id="card-${esc(g.id)}">
        <div class="sm-grammar-top">
          <span class="sm-pattern-badge">${esc(g.pattern)}</span>
          <div class="sm-card-tools">
            <button type="button" class="icon-play-btn" data-speak-jp="${esc(g.pattern)}" title="Nghe mẫu ngữ pháp" aria-label="Nghe mẫu ngữ pháp">🔊</button>
            <button type="button" class="star-btn ${starred ? "active" : ""}" data-star="${esc(g.id)}" aria-label="Đánh dấu">${starred ? "★" : "☆"}</button>
            <button type="button" class="lesson-state-btn ${learned ? "completed" : ""}" data-learn-grammar="${esc(g.id)}">${learned ? "✓ Đã thuộc" : "Đánh dấu thuộc"}</button>
          </div>
        </div>
        <p class="sm-meaning">${esc(g.meaning)}</p>
        <div class="sm-form-box">
          <small>CẤU TRÚC KẾT NỐI</small>
          <code>${esc(g.form)}</code>
        </div>
        <p class="sm-note-box">${esc(g.note)}</p>
        <div class="sm-examples">
          ${(g.examples || []).map(ex => `
            <div class="sm-example-item">
              <div>
                <b>${esc(ex.jp)}</b>
                <small>${esc(ex.vi)}</small>
              </div>
              <button type="button" class="icon-play-btn" data-speak-jp="${esc(ex.jp)}" title="Nghe câu ví dụ" aria-label="Nghe câu ví dụ">🔊</button>
            </div>`).join("")}
        </div>
        <details class="sm-mini-quiz">
          <summary>✍️ Làm nhanh 2 câu trắc nghiệm mẫu này</summary>
          <div class="sm-mini-quiz-body">${miniQuizzes}</div>
        </details>
      </article>`;
  }

  function handleMiniQuizPick(gId, qIdx, pickedIdx) {
    const g = grammarList.find(x => x.id === gId);
    const q = g?.quiz?.[qIdx];
    if (!q) return;
    const block = document.querySelector(`[data-mini-q="${gId}:${qIdx}"]`);
    if (!block) return;

    block.querySelectorAll(".mini-q-opt").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("answer-correct");
      else if (idx === pickedIdx) btn.classList.add("answer-wrong");
    });

    const uid = `${g.id}-q${qIdx + 1}`;
    recordQuizAttempt(uid, pickedIdx === q.answer);

    const whyEl = $(`#mini-why-${gId}-${qIdx}`);
    if (whyEl) {
      whyEl.classList.remove("hidden");
      whyEl.innerHTML = `
        <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;flex-wrap:wrap">
          <span style="font-weight:700;color:${pickedIdx === q.answer ? "var(--jade)" : "var(--danger)"}">
            ${pickedIdx === q.answer ? "✓ Chính xác!" : `✗ Chưa đúng — Đáp án đúng là (${q.answer + 1}) ${esc(q.options[q.answer])}`}
          </span>
          <button type="button" class="sound-button" data-speak-mini="${esc(g.id)}:${qIdx}" style="min-height:28px;padding:2px 9px;font-size:11.5px">🔊 Nghe câu</button>
        </div>
        <div style="color:var(--ink);margin:2px 0 4px">${esc(q.explain)}</div>
        ${q.why.map((w, idx) => `<div style="color:${idx === q.answer ? "var(--jade-ink)" : "var(--text-soft)"}"><strong>(${idx + 1}) ${esc(q.options[idx])}:</strong> ${esc(w)}</div>`).join("")}`;
    }
  }

  /* ==================== 3. VOCABULARY VIEW ==================== */
  let vocabWeek = "1";

  function getFilteredVocab() {
    const q = ($("#sm-vocab-search").value || "").trim().toLowerCase();
    const day = $("#sm-vocab-day").value;
    const kind = $("#sm-vocab-kind").value;
    const status = $("#sm-vocab-status").value;

    return vocabList.filter(v => {
      if (vocabWeek !== "all" && String(v.week) !== vocabWeek) return false;
      if (day !== "all" && String(v.day) !== day) return false;
      if (kind !== "all") {
        if (kind === "Tính từ") {
          if (!String(v.kind).includes("Tính từ")) return false;
        } else if (!String(v.kind).includes(kind)) return false;
      }
      if (status === "learned" && !state.learnedVocab.includes(v.id)) return false;
      if (status === "unlearned" && state.learnedVocab.includes(v.id)) return false;
      if (status === "starred" && !state.starred.includes(v.id)) return false;
      if (q) {
        const hay = [v.word, v.reading, v.meaning, v.kind, v.ex, v.exVi, v.dayTitle].join(" ").toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderVocab() {
    renderWeekPills("#vocab-week-pills", vocabWeek, "data-v-week");
    const list = getFilteredVocab();
    $("#vocab-result-count-sm").textContent = `${list.length} / ${vocabList.length} từ vựng`;

    if (!list.length) {
      $("#sm-vocab-container").innerHTML = `<div class="review-empty"><span>⌕</span><h3>Không tìm thấy từ vựng phù hợp</h3><p>Hãy thử chọn tuần khác hoặc xóa bộ lọc.</p></div>`;
      return;
    }

    const groups = new Map();
    for (const v of list) {
      const key = `${v.week}-${v.day}`;
      if (!groups.has(key)) groups.set(key, { week: v.week, day: v.day, dayTitle: v.dayTitle, items: [] });
      groups.get(key).items.push(v);
    }

    $("#sm-vocab-container").innerHTML = Array.from(groups.values())
      .map(group => {
        const dayKey = `W${group.week}-D${group.day}`;
        const dayDone = state.completedDays.includes(dayKey);
        return `
          <section class="day-section">
            <div class="day-banner">
              <div class="day-banner-title">
                <span class="week-badge">TUẦN ${group.week} · NGÀY ${group.day}</span>
                <h3>${esc(group.dayTitle)} <small style="color:var(--muted);font-weight:500">(${group.items.length} từ)</small></h3>
              </div>
              <div class="day-banner-actions">
                <button type="button" class="lesson-state-btn ${dayDone ? "completed" : ""}" data-toggle-day="${dayKey}">
                  ${dayDone ? "✓ Đã hoàn thành ngày" : "○ Đánh dấu xong ngày"}
                </button>
                <button class="study-link" data-unit-open="${(group.week-1)*5+group.day-1}">▶ Nghe theo ngày</button>
                <button class="study-link" data-kanji-day="${(group.week-1)*5+group.day-1}">Kanji</button>
                <button type="button" class="button button-outline" data-fc-day="${group.week}:${group.day}">↻ Flashcard</button>
                <button type="button" class="button button-outline" data-quiz-day="vocab:${group.week}:${group.day}">問 Trắc nghiệm</button>
              </div>
            </div>
            <div class="sm-vocab-grid">
              ${group.items.map(v => {
                const learned = state.learnedVocab.includes(v.id);
                const starred = state.starred.includes(v.id);
                return `
                  <article class="sm-vocab-card ${learned ? "is-learned" : ""}">
                    <div class="sm-vocab-head">
                      <div class="sm-vocab-word">
                        <b>${esc(v.word)}</b>
                        <small>${esc(v.reading)}</small>
                      </div>
                      <div class="sm-card-tools">
                        <button type="button" class="icon-play-btn" data-speak-id="${esc(v.id)}" data-speak-jp="${esc(v.word)}" data-speak-reading="${esc(v.reading)}" title="Nghe từ vựng" aria-label="Nghe từ vựng">🔊</button>
                        <button type="button" class="star-btn ${starred ? "active" : ""}" data-star="${esc(v.id)}" aria-label="Đánh dấu">${starred ? "★" : "☆"}</button>
                        <button type="button" class="lesson-state-btn ${learned ? "completed" : ""}" data-learn-vocab="${esc(v.id)}">${learned ? "✓" : "Nhớ"}</button>
                      </div>
                    </div>
                    <div class="sm-vocab-meaning">${esc(v.meaning)}</div>
                    <span class="sm-vocab-kind">${esc(v.kind)}</span>
                    <div class="sm-vocab-ex">
                      <span>
                        <b>${esc(v.ex)}</b>
                        <small>${esc(v.exVi)}</small>
                      </span>
                      <button type="button" class="icon-play-btn" data-speak-jp="${esc(v.ex)}" title="Nghe câu ví dụ" aria-label="Nghe câu ví dụ">🔊</button>
                    </div>
                  </article>`;
              }).join("")}
            </div>
          </section>`;
      })
      .join("");
    syncMaskButtons();
  }

  /* ==================== 4. FLASHCARD ENGINE ==================== */
  let fcQueue = [];
  let fcTotal = 0;
  let fcDone = 0;
  let fcRevealed = false;
  let fcShowHint = true;
  let fcReverse = false;

  function buildFlashcardPool(customItems = null) {
    if (customItems) return shuffle(customItems);
    const type = $("#fc-type").value;
    const week = $("#fc-week").value;
    const filter = $("#fc-filter").value;

    if (type === "kanji-words") {
      let pool = kanjiWordsList.filter(w => week === "all" || String(w.week) === week);
      if (filter === "unlearned") {
        const un = pool.filter(w => !state.learnedKanji.includes(w.kanjiId));
        pool = un.length ? un : pool;
      } else if (filter === "starred") {
        pool = pool.filter(w => state.starred.includes(w.id) || state.starred.includes(w.kanjiId));
      }
      return shuffle(pool.map(kanjiWordToCard));
    }

    if (type === "kanji-chars") {
      let pool = kanjiList.filter(k => week === "all" || String(k.week) === week);
      if (filter === "unlearned") {
        const un = pool.filter(k => !state.learnedKanji.includes(k.id));
        pool = un.length ? un : pool;
      } else if (filter === "starred") {
        pool = pool.filter(k => state.starred.includes(k.id));
      }
      return shuffle(pool.map(kanjiCharToCard));
    }

    if (type === "grammar") {
      let pool = grammarList.filter(g => week === "all" || String(g.week) === week);
      if (filter === "unlearned") {
        const un = pool.filter(g => !state.learnedGrammar.includes(g.id));
        pool = un.length ? un : pool;
      } else if (filter === "starred") {
        pool = pool.filter(g => state.starred.includes(g.id));
      }
      return shuffle(pool.map(g => ({
        kind: "grammar",
        id: g.id,
        tag: `NGỮ PHÁP · TUẦN ${g.week} NGÀY ${g.day}`,
        front: g.pattern,
        hint: g.form,
        sub: g.dayTitle,
        back: g.meaning,
        example: g.examples?.[0] ? `${g.examples[0].jp} — ${g.examples[0].vi}` : "",
        speakText: g.examples?.[0]?.jp || g.pattern.replace(/〜/g, "")
      })));
    }

    let pool = vocabList.filter(v => week === "all" || String(v.week) === week);
    if (filter === "unlearned") {
      const un = pool.filter(v => !state.learnedVocab.includes(v.id));
      pool = un.length ? un : pool;
    } else if (filter === "starred") {
      pool = pool.filter(v => state.starred.includes(v.id));
    }
    return shuffle(pool.map(vocabToCard));
  }

  function kanjiWordToCard(w) {
    return {
      kind: "kanji-word",
      id: w.id,
      kanjiId: w.kanjiId,
      wordId: w.id,
      tag: `SÁCH KANJI · TUẦN ${w.week} NGÀY ${w.day}`,
      front: w.word,
      hint: w.reading,
      sub: `Chữ ${w.glyph} (${w.hanViet}: ${w.gloss}) · ${w.dayJp}`,
      back: w.meaning,
      example: `On: ${w.on} · Kun: ${w.kun}`,
      speakText: w.word,
      speakReading: w.reading
    };
  }

  function kanjiCharToCard(k) {
    const first = k.words[0];
    return {
      kind: "kanji-char",
      id: k.id,
      kanjiId: k.id,
      wordId: first?.id,
      tag: `CHỮ KANJI · TUẦN ${k.week} NGÀY ${k.day}`,
      front: k.glyph,
      hint: `On: ${k.on} · Kun: ${k.kun}`,
      sub: `${k.dayJp} · ${k.dayTitle}`,
      back: `${k.hanViet} — ${k.gloss}`,
      example: k.words.map(w => `${w.word} (${w.reading}): ${w.meaning}`).join(" · "),
      speakText: first?.word || k.glyph,
      speakReading: first?.reading
    };
  }

  function vocabToCard(v) {
    return {
      kind: "vocab",
      id: v.id,
      wordId: v.id,
      tag: `TỪ VỰNG · TUẦN ${v.week} NGÀY ${v.day}`,
      front: v.word,
      hint: v.reading,
      sub: `${v.kind} · ${v.dayTitle}`,
      back: v.meaning,
      example: `${v.ex} — ${v.exVi}`,
      speakText: v.word,
      speakReading: v.reading
    };
  }

  function startFlashcards(customCards = null) {
    fcQueue = customCards ? shuffle(customCards) : buildFlashcardPool();
    fcTotal = fcQueue.length;
    fcDone = 0;
    fcRevealed = false;
    renderCurrentFlashcard();
  }

  function renderCurrentFlashcard() {
    if (!fcQueue.length) {
      $("#fc-stage").classList.add("hidden");
      $("#fc-empty").classList.remove("hidden");
      $("#fc-empty-title").textContent = fcTotal ? "Tuyệt vời! Bạn đã hoàn thành phiên ôn thẻ." : "Không có thẻ nào trong bộ lọc này";
      $("#fc-empty-desc").textContent = fcTotal ? `Đã ôn xong ${fcDone} thẻ.` : "Hãy đổi bộ lọc sang 'Tất cả thẻ' hoặc chọn tuần khác.";
      return;
    }

    $("#fc-stage").classList.remove("hidden");
    $("#fc-empty").classList.add("hidden");

    const card = fcQueue[0];
    const starred = state.starred.includes(card.id);
    $("#fc-tag").textContent = card.tag;
    $("#fc-star-btn").textContent = starred ? "★" : "☆";
    $("#fc-star-btn").classList.toggle("active", starred);
    $("#fc-position").textContent = `Còn ${fcQueue.length} thẻ`;
    $("#fc-done-count").textContent = fcDone;
    $("#fc-remain-count").textContent = `${fcQueue.length} thẻ còn lại`;
    const pct = fcTotal ? Math.min(100, Math.round((fcDone / Math.max(fcTotal, fcDone + fcQueue.length)) * 100)) : 0;
    $("#fc-progress-bar").style.width = `${pct}%`;

    if (!fcReverse) {
      $("#fc-reading").textContent = fcShowHint ? card.hint : "";
      $("#fc-front").textContent = card.front;
      $("#fc-sub").textContent = card.sub;
      $("#fc-back-label").textContent = "NGHĨA TIẾNG VIỆT & VÍ DỤ";
      $("#fc-back").textContent = fcRevealed ? card.back : "Bấm vào thẻ hoặc nhấn Space để hiện đáp án";
      $("#fc-back").classList.toggle("is-placeholder", !fcRevealed);
      $("#fc-example").textContent = fcRevealed ? card.example : "";
    } else {
      $("#fc-reading").textContent = "";
      $("#fc-front").textContent = card.back;
      $("#fc-sub").textContent = card.sub;
      $("#fc-back-label").textContent = "TIẾNG NHẬT & VÍ DỤ";
      $("#fc-back").textContent = fcRevealed ? `${card.front} (${card.hint})` : "Bấm vào thẻ hoặc nhấn Space để hiện tiếng Nhật";
      $("#fc-back").classList.toggle("is-placeholder", !fcRevealed);
      $("#fc-example").textContent = fcRevealed ? card.example : "";
    }
    $("#fc-reveal-btn").classList.toggle("hidden", fcRevealed);
  }

  function rateFlashcard(rating) {
    if (!fcQueue.length) return;
    const card = fcQueue.shift();
    if (rating === "again") {
      // Re-insert 3 positions later so user practices it again in this session
      const pos = Math.min(3, fcQueue.length);
      fcQueue.splice(pos, 0, card);
    } else {
      fcDone++;
      window.BookCommon.touchStreak?.();
      if (rating === "master") {
        if (card.kind === "kanji-word" || card.kind === "kanji-char") {
          const targetId = card.kanjiId || card.id;
          if (!state.learnedKanji.includes(targetId)) state.learnedKanji.push(targetId);
        } else {
          const arr = card.kind === "grammar" ? state.learnedGrammar : state.learnedVocab;
          if (!arr.includes(card.id)) arr.push(card.id);
        }
        persist();
      }
    }
    fcRevealed = false;
    renderCurrentFlashcard();
  }

  /* ==================== 5. QUIZ ENGINE WITH "TẠI SAO SAI" ==================== */
  let qzList = [];
  let qzIndex = 0;
  let qzScore = 0;
  let qzAnsweredCurrent = false;
  let qzWrongInSession = [];

  function recordQuizAttempt(uid, isCorrect) {
    const q = data.vocabQuiz.find(x => x.id === uid) || (data.kanjiQuiz || []).find(x => x.id === uid);
    if (q?.wordId) {
      window.DailyStudy?.mistake(q.wordId, !isCorrect);
    }
    state.quizAnswered = (Number(state.quizAnswered) || 0) + 1;
    window.BookCommon.touchStreak?.();
    if (isCorrect) {
      state.quizCorrect = (Number(state.quizCorrect) || 0) + 1;
      const wIdx = state.wrongQuizIds.indexOf(uid);
      if (wIdx >= 0) state.wrongQuizIds.splice(wIdx, 1);
    } else if (!state.wrongQuizIds.includes(uid)) {
      state.wrongQuizIds.push(uid);
    }
    persist();
  }

  function buildQuizList() {
    const cat = $("#qz-category").value;
    const week = $("#qz-week").value;
    const day = $("#qz-day").value;
    const limit = Number($("#qz-limit").value) || 15;

    let pool = allQuizzes.filter(q => {
      if (cat === "wrong") return state.wrongQuizIds.includes(q.uid);
      if (cat !== "all" && q.category !== cat) return false;
      if (week !== "all" && String(q.week) !== week) return false;
      if (day !== "all" && String(q.day) !== day) return false;
      return true;
    });

    return shuffle(pool).slice(0, limit);
  }

  function startQuiz(customPool = null) {
    qzList = customPool ? [...customPool] : buildQuizList();
    qzIndex = 0;
    qzScore = 0;
    qzWrongInSession = [];
    qzAnsweredCurrent = false;

    if (!qzList.length) {
      $("#qz-stage").classList.add("hidden");
      $("#qz-summary").classList.remove("hidden");
      const isWrongMode = $("#qz-category").value === "wrong";
      $("#qz-summary-title").textContent = isWrongMode
        ? "Sổ câu sai đang trống — tuyệt vời!"
        : "Không có câu hỏi trong phạm vi này";
      $("#qz-summary-desc").innerHTML = isWrongMode
        ? "Bạn chưa có câu trả lời sai nào cần ôn lại. Hãy chọn đề Ngữ pháp hoặc Từ vựng để luyện mới nhé!"
        : "Hãy mở rộng phạm vi Tuần / Ngày rồi bấm Tạo đề mới.";
      $("#qz-retry-wrong-btn").classList.add("hidden");
      return;
    }

    $("#qz-stage").classList.remove("hidden");
    $("#qz-summary").classList.add("hidden");
    renderQuizQuestion();
  }

  function speakJapanese(text, reading, wordId) {
    // Preserve the whole sentence for prosody. Only disambiguate readings in this course.
    const sentence = text.replace("山の紅葉", "山のこうよう").replace("梅雨", "つゆ")
      .replace("お腹が空いて", "おなかがすいて").replace("N3に", "エヌさんに")
      .replace("ICカード", "アイシーカード");
    return tts.speak(text, { wordId, reading: reading || (sentence !== text ? sentence : undefined) });
  }

  function speakFlashcard() {
    const card = fcQueue[0];
    if (card) speakJapanese(card.speakText, card.speakReading, card.wordId || (card.kind === "vocab" ? card.id : undefined));
  }

  function speakQuiz(q) {
    if (q.speakWord) {
      return speakJapanese(q.speakWord, q.speakReading, q.wordId);
    }
    const answer = q.options[q.answer];
    const prompt = q.q.replace(/^（[^）]*[a-zA-Z][^）]*）/, "").replace(/下線の言葉の読み方は？\s*/, "");
    if (prompt.includes("＝（　　）")) {
      return tts.speak(prompt.split("＝")[0].trim(), { reading: answer });
    }
    const sentence = prompt.replace("（　　）", answer);
    if (/^A[：「]/.test(sentence)) {
      const lines = sentence.split(/\s*B：?/);
      return tts.speakScript(lines.map((text, i) => ({
        role: i ? "F" : "M", text: text.replace(/^A：?/, "").replace(/[「」]/g, "")
      })));
    }
    return speakJapanese(sentence);
  }

  function renderQuizQuestion() {
    if (qzIndex >= qzList.length) {
      $("#qz-stage").classList.add("hidden");
      $("#qz-summary").classList.remove("hidden");
      const pct = Math.round((qzScore / qzList.length) * 100);
      $("#qz-summary-title").textContent = pct >= 80 ? "Xuất sắc! Bạn nắm bài rất chắc." : "Hoàn thành lượt luyện đề!";
      $("#qz-summary-desc").innerHTML = `Điểm số của bạn: <strong>${qzScore} / ${qzList.length}</strong> (${pct}%)${
        qzWrongInSession.length ? ` · Có <strong>${qzWrongInSession.length}</strong> câu cần xem kỹ lỗi sai.` : " · Không sai câu nào!"
      }`;
      $("#qz-retry-wrong-btn").classList.toggle("hidden", qzWrongInSession.length === 0);
      if (qzWrongInSession.length) {
        $("#qz-retry-wrong-btn").textContent = `Làm lại ${qzWrongInSession.length} câu vừa sai →`;
      }
      return;
    }

    qzAnsweredCurrent = false;
    const q = qzList[qzIndex];
    const catLabel = q.category === "grammar" ? "NGỮ PHÁP" : q.category === "kanji" ? "SÁCH KANJI" : "TỪ VỰNG";
    $("#qz-progress").textContent = `Câu ${qzIndex + 1} / ${qzList.length}`;
    $("#qz-source-tag").textContent = `${catLabel} · TUẦN ${q.week} NGÀY ${q.day}`;
    $("#qz-score-pill").textContent = `Đúng: ${qzScore} / ${qzIndex}`;
    $("#qz-question-html").innerHTML = formatBlankSentence(q.q);
    $("#qz-explain-panel").classList.add("hidden");

    $("#qz-options").innerHTML = q.options
      .map(
        (opt, idx) => `
        <button type="button" class="quiz-option" data-qz-pick="${idx}">
          <span class="quiz-option-key">${idx + 1}</span>
          <span class="quiz-option-text"><b>${esc(opt)}</b></span>
        </button>`
      )
      .join("");
  }

  function answerQuizQuestion(pickedIdx) {
    if (qzAnsweredCurrent || qzIndex >= qzList.length) return;
    qzAnsweredCurrent = true;
    const q = qzList[qzIndex];
    const isCorrect = pickedIdx === q.answer;
    const wasInWrongBook = state.wrongQuizIds.includes(q.uid);

    if (isCorrect) qzScore++;
    else qzWrongInSession.push(q);

    recordQuizAttempt(q.uid, isCorrect);

    $("#qz-score-pill").textContent = `Đúng: ${qzScore} / ${qzIndex + 1}`;
    $("#qz-question-html").innerHTML = formatBlankSentence(q.q, q.options[q.answer], true);

    $$("#qz-options .quiz-option").forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.answer) btn.classList.add("answer-correct");
      else if (idx === pickedIdx) btn.classList.add("answer-wrong");
    });

    const verdict = $("#qz-verdict");
    verdict.className = `explain-verdict ${isCorrect ? "is-correct" : "is-wrong"}`;
    if (isCorrect) {
      verdict.textContent = wasInWrongBook
        ? "✓ Chính xác! Câu này đã được gỡ khỏi Sổ câu sai."
        : "✓ Chính xác! Bạn đã chọn đúng đáp án.";
    } else {
      verdict.textContent = `✗ Chưa đúng — Đáp án đúng là (${q.answer + 1}) ${q.options[q.answer]} (Đã lưu vào Sổ câu sai)`;
    }

    $("#qz-ref-chip").textContent = q.refTitle;
    $("#qz-explain-text").textContent = q.explain;

    $("#qz-why-list").innerHTML = q.options
      .map((opt, idx) => {
        const right = idx === q.answer;
        const pickedWrong = !right && idx === pickedIdx;
        const cls = right ? "why-correct" : pickedWrong ? "why-picked-wrong" : "";
        const badge = right ? `✓ (${idx + 1}) ĐÚNG` : pickedWrong ? `✗ (${idx + 1}) BẠN CHỌN` : `✗ (${idx + 1}) SAI`;
        return `
          <div class="why-item ${cls}">
            <span class="why-tag">${badge}</span>
            <div class="why-body"><b>${esc(opt)}</b><span>${esc(q.why?.[idx] || "")}</span></div>
          </div>`;
      })
      .join("");

    $("#qz-next-btn").innerHTML = qzIndex + 1 >= qzList.length ? "Xem kết quả <span>→</span>" : "Câu tiếp theo <span>→</span>";
    $("#qz-explain-panel").classList.remove("hidden");
  }

  /* ==================== ROUTER & EVENTS ==================== */
  let currentView = "overview";
  let router = null;

  function bindEvents() {
    document.addEventListener("click", e => {
      // Audio playback
      const speakBtn = e.target.closest("[data-speak-jp]");
      if (speakBtn) {
        speakJapanese(speakBtn.dataset.speakJp, speakBtn.dataset.speakReading, speakBtn.dataset.speakId);
        return;
      }
      const miniSpeak = e.target.closest("[data-speak-mini]");
      if (miniSpeak) {
        const [gId, qIdx] = miniSpeak.dataset.speakMini.split(":");
        const g = grammarList.find(x => x.id === gId);
        const q = g?.quiz?.[Number(qIdx)];
        if (q) speakQuiz(q);
        return;
      }
      if (e.target.closest("[data-toggle-mask]")) {
        maskStudyList = !maskStudyList;
        syncMaskButtons();
        return;
      }
      if (maskStudyList && !e.target.closest("button")) {
        const row = e.target.closest(".sm-kword-row, .sm-vocab-card");
        if (row) { row.classList.toggle("peek"); return; }
      }

      // Start the vocabulary or kanji tab on the day visible in the daily workspace.
      if (currentView === "overview" && e.target.closest('[data-view="vocab"]')) {
        const {week, day} = window.DailyStudy.current();
        vocabWeek = String(week);
        $("#sm-vocab-day").value = day <= 5 ? String(day) : "all";
      }
      if (currentView === "overview" && e.target.closest('[data-view="kanji"]')) {
        const {week, day} = window.DailyStudy.current();
        kanjiWeek = String(week);
        if ($("#sm-kanji-day")) $("#sm-kanji-day").value = String(day);
      }
      // Overview week jump buttons
      const jk = e.target.closest("[data-jump-kanji]");
      if (jk) {
        kanjiWeek = jk.dataset.jumpKanji;
        if ($("#sm-kanji-day")) $("#sm-kanji-day").value = "all";
        router.go("kanji");
        return;
      }
      const jg = e.target.closest("[data-jump-grammar]");
      if (jg) {
        grammarWeek = jg.dataset.jumpGrammar;
        $("#grammar-day-filter").value = "all";
        router.go("grammar");
        return;
      }
      const jv = e.target.closest("[data-jump-vocab]");
      if (jv) {
        vocabWeek = jv.dataset.jumpVocab;
        $("#sm-vocab-day").value = "all";
        router.go("vocab");
        return;
      }
      const jq = e.target.closest("[data-jump-quiz-week]");
      if (jq) {
        $("#qz-category").value = "all";
        $("#qz-week").value = jq.dataset.jumpQuizWeek;
        $("#qz-day").value = "all";
        router.go("quiz");
        startQuiz();
        return;
      }

      // Week pills in Kanji / Grammar / Vocab
      const kw = e.target.closest("[data-k-week]");
      if (kw) {
        kanjiWeek = kw.dataset.kWeek;
        renderKanji();
        return;
      }
      const gw = e.target.closest("[data-g-week]");
      if (gw) {
        grammarWeek = gw.dataset.gWeek;
        renderGrammar();
        return;
      }
      const vw = e.target.closest("[data-v-week]");
      if (vw) {
        vocabWeek = vw.dataset.vWeek;
        renderVocab();
        return;
      }

      // Toggle day completion
      const td = e.target.closest("[data-toggle-day]");
      if (td) {
        const added = toggleInArray(state.completedDays, td.dataset.toggleDay);
        if (added) window.BookCommon.touchStreak?.();
        persist();
        if (currentView === "kanji") renderKanji();
        if (currentView === "grammar") renderGrammar();
        if (currentView === "vocab") renderVocab();
        toast(added ? `Đã đánh dấu hoàn thành ${td.dataset.toggleDay} ✓` : "Đã bỏ đánh dấu hoàn thành ngày.");
        return;
      }

      // Toggle kanji / grammar / vocab learned & star
      const lk = e.target.closest("[data-learn-kanji]");
      if (lk) {
        const added = toggleInArray(state.learnedKanji, lk.dataset.learnKanji);
        if (added) window.BookCommon.touchStreak?.();
        persist();
        renderKanji();
        if (added) toast("Đã đánh dấu thuộc chữ Kanji ✓");
        return;
      }
      const lg = e.target.closest("[data-learn-grammar]");
      if (lg) {
        const added = toggleInArray(state.learnedGrammar, lg.dataset.learnGrammar);
        if (added) window.BookCommon.touchStreak?.();
        persist();
        renderGrammar();
        if (added) toast("Đã đánh dấu thuộc mẫu ngữ pháp ✓");
        return;
      }
      const lv = e.target.closest("[data-learn-vocab]");
      if (lv) {
        const added = toggleInArray(state.learnedVocab, lv.dataset.learnVocab);
        if (added) window.BookCommon.touchStreak?.();
        persist();
        renderVocab();
        return;
      }
      const st = e.target.closest("[data-star]");
      if (st) {
        const added = toggleInArray(state.starred, st.dataset.star);
        persist();
        if (currentView === "kanji") renderKanji();
        if (currentView === "grammar") renderGrammar();
        if (currentView === "vocab") renderVocab();
        toast(added ? "Đã thêm dấu ★ quan trọng" : "Đã bỏ dấu ★");
        return;
      }

      // Inline mini-quiz inside grammar card
      const mp = e.target.closest("[data-mini-pick]");
      if (mp) {
        const [gId, qIdx, oIdx] = mp.dataset.miniPick.split(":");
        handleMiniQuizPick(gId, Number(qIdx), Number(oIdx));
        return;
      }

      // Day-specific quiz / flashcard launch
      const qd = e.target.closest("[data-quiz-day]");
      if (qd) {
        const [cat, w, d] = qd.dataset.quizDay.split(":");
        $("#qz-category").value = cat;
        $("#qz-week").value = w;
        $("#qz-day").value = d;
        $("#qz-limit").value = "999";
        router.go("quiz");
        startQuiz();
        return;
      }
      const fkd = e.target.closest("[data-fc-kanji-day]");
      if (fkd) {
        const [w, d] = fkd.dataset.fcKanjiDay.split(":");
        const cards = kanjiWordsList.filter(x => String(x.week) === w && String(x.day) === d).map(kanjiWordToCard);
        router.go("flashcard");
        startFlashcards(cards);
        return;
      }
      const fd = e.target.closest("[data-fc-day]");
      if (fd) {
        const [w, d] = fd.dataset.fcDay.split(":");
        const cards = vocabList.filter(v => String(v.week) === w && String(v.day) === d).map(vocabToCard);
        router.go("flashcard");
        startFlashcards(cards);
        return;
      }

      // Main quiz option pick
      const qp = e.target.closest("[data-qz-pick]");
      if (qp) {
        answerQuizQuestion(Number(qp.dataset.qzPick));
        return;
      }

      // Flashcard rating
      const fr = e.target.closest("[data-fc-rate]");
      if (fr) {
        rateFlashcard(fr.dataset.fcRate);
      }
    });

    // Overview quick buttons
    $("#btn-hero-kanji")?.addEventListener("click", () => {
      router.go("kanji");
    });
    $("#btn-hero-quiz").addEventListener("click", () => {
      router.go("quiz");
      startQuiz();
    });
    $("#btn-hero-continue-grammar").addEventListener("click", () => {
      let nextWeek = "1";
      for (let w = 1; w <= 6; w++) {
        const allDone = [1, 2, 3, 4, 5].every(d => state.completedDays.includes(`W${w}-D${d}`));
        if (!allDone) { nextWeek = String(w); break; }
      }
      grammarWeek = nextWeek;
      router.go("grammar");
    });
    $("#btn-hero-flashcard").addEventListener("click", () => {
      router.go("flashcard");
      startFlashcards();
    });
    $("#card-review-wrong").addEventListener("click", () => {
      $("#qz-category").value = "wrong";
      $("#qz-limit").value = "999";
      router.go("quiz");
      startQuiz();
    });

    // Grammar filters
    $("#grammar-search").addEventListener("input", renderGrammar);
    $("#grammar-day-filter").addEventListener("change", renderGrammar);
    $("#grammar-status-filter").addEventListener("change", renderGrammar);
    $("#btn-quiz-filtered-grammar").addEventListener("click", () => {
      const gIds = new Set(getFilteredGrammar().map(g => g.id));
      const pool = shuffle(allQuizzes.filter(q => q.category === "grammar" && gIds.has(q.refId)));
      router.go("quiz");
      startQuiz(pool);
    });

    // Kanji filters
    $("#sm-kanji-search")?.addEventListener("input", renderKanji);
    $("#sm-kanji-day")?.addEventListener("change", renderKanji);
    $("#sm-kanji-display")?.addEventListener("change", renderKanji);
    $("#sm-kanji-status")?.addEventListener("change", renderKanji);
    $("#btn-fc-filtered-kanji")?.addEventListener("click", () => {
      const kIds = new Set(getFilteredKanji().map(k => k.id));
      const cards = kanjiWordsList.filter(w => kIds.has(w.kanjiId)).map(kanjiWordToCard);
      router.go("flashcard");
      startFlashcards(cards);
    });
    $("#btn-quiz-filtered-kanji")?.addEventListener("click", () => {
      $("#qz-category").value = "kanji";
      $("#qz-week").value = kanjiWeek;
      $("#qz-day").value = $("#sm-kanji-day")?.value || "all";
      router.go("quiz");
      startQuiz();
    });

    // Vocab filters
    $("#sm-vocab-search").addEventListener("input", renderVocab);
    $("#sm-vocab-day").addEventListener("change", renderVocab);
    $("#sm-vocab-kind").addEventListener("change", renderVocab);
    $("#sm-vocab-status").addEventListener("change", renderVocab);
    $("#btn-fc-filtered-vocab").addEventListener("click", () => {
      const cards = getFilteredVocab().map(vocabToCard);
      router.go("flashcard");
      startFlashcards(cards);
    });
    $("#btn-quiz-filtered-vocab").addEventListener("click", () => {
      $("#qz-category").value = "vocab";
      $("#qz-week").value = vocabWeek;
      $("#qz-day").value = $("#sm-vocab-day").value;
      router.go("quiz");
      startQuiz();
    });

    // Flashcards
    $("#fc-start-btn").addEventListener("click", () => startFlashcards());
    $("#fc-restart-btn").addEventListener("click", () => startFlashcards());
    $("#sm-flashcard").addEventListener("click", e => {
      if (e.target.closest("button")) return;
      fcRevealed = !fcRevealed;
      renderCurrentFlashcard();
    });
    $("#fc-reveal-btn").addEventListener("click", () => {
      fcRevealed = true;
      renderCurrentFlashcard();
    });
    $("#fc-speak-btn").addEventListener("click", speakFlashcard);
    $("#fc-star-btn").addEventListener("click", () => {
      if (!fcQueue[0]) return;
      toggleInArray(state.starred, fcQueue[0].id);
      persist();
      renderCurrentFlashcard();
    });
    $("#fc-toggle-hint").addEventListener("click", e => {
      fcShowHint = !fcShowHint;
      e.currentTarget.classList.toggle("selected", fcShowHint);
      renderCurrentFlashcard();
    });
    $("#fc-toggle-reverse").addEventListener("click", e => {
      fcReverse = !fcReverse;
      e.currentTarget.classList.toggle("selected", fcReverse);
      e.currentTarget.textContent = fcReverse ? "Việt → Nhật" : "Nhật → Việt";
      renderCurrentFlashcard();
    });

    // Quiz controls
    $("#qz-start-btn").addEventListener("click", () => startQuiz());
    $("#qz-new-btn").addEventListener("click", () => startQuiz());
    $("#qz-retry-wrong-btn").addEventListener("click", () => startQuiz(shuffle(qzWrongInSession)));
    $("#qz-next-btn").addEventListener("click", () => {
      qzIndex++;
      renderQuizQuestion();
    });
    $("#qz-speak-btn").addEventListener("click", () => {
      const q = qzList[qzIndex];
      if (q) speakQuiz(q);
    });

    // Keyboard shortcuts for Flashcard & Quiz
    document.addEventListener("keydown", e => {
      if (e.target.matches("input, textarea, select")) return;
      if (currentView === "flashcard" && fcQueue.length) {
        if (e.code === "Space") { e.preventDefault(); fcRevealed = !fcRevealed; renderCurrentFlashcard(); }
        else if (e.key === "1") rateFlashcard("again");
        else if (e.key === "2") rateFlashcard("good");
        else if (e.key === "3") rateFlashcard("master");
        else if (e.key.toLowerCase() === "s") speakFlashcard();
        else if (e.key.toLowerCase() === "f") { toggleInArray(state.starred, fcQueue[0].id); persist(); renderCurrentFlashcard(); }
      } else if (currentView === "quiz" && qzIndex < qzList.length && !$("#qz-stage").classList.contains("hidden")) {
        if (!qzAnsweredCurrent && ["1", "2", "3", "4"].includes(e.key)) {
          answerQuizQuestion(Number(e.key) - 1);
        } else if (qzAnsweredCurrent && (e.key === "Enter" || e.key === "ArrowRight" || e.code === "Space")) {
          e.preventDefault();
          qzIndex++;
          renderQuizQuestion();
        }
      }
    });
  }

  window.openSoumatomeDay = (week, day, view) => {
    if (view === "kanji") {
      kanjiWeek = String(week);
      if ($("#sm-kanji-search")) $("#sm-kanji-search").value = "";
      if ($("#sm-kanji-status")) $("#sm-kanji-status").value = "all";
      if ($("#sm-kanji-day")) $("#sm-kanji-day").value = String(day);
    } else if (view === "grammar") {
      grammarWeek = String(week);
      $("#grammar-search").value = "";
      $("#grammar-status-filter").value = "all";
      $("#grammar-day-filter").value = day <= 5 ? String(day) : "all";
    } else {
      $("#qz-category").value = view === "kanji-quiz" ? "kanji" : "all";
      $("#qz-week").value = String(week);
      $("#qz-day").value = String(day);
      $("#qz-limit").value = "999";
      view = "quiz";
      startQuiz();
    }
    router.go(view);
  };

  function init() {
    initTheme();
    initDialogs();
    updateHeaderBadges();
    bindEvents();

    router = initRouter(["overview", "kanji", "vocab", "grammar", "flashcard", "quiz"], view => {
      tts.stop();
      window.DailyStudy?.leave(view);
      currentView = view;
      if (view === "overview") renderOverview();
      if (view === "kanji") renderKanji();
      if (view === "grammar") renderGrammar();
      if (view === "vocab") renderVocab();
      if (view === "flashcard" && !fcQueue.length) startFlashcards();
      if (view === "quiz" && !qzList.length) startQuiz();
    });
  }

  window.addEventListener("DOMContentLoaded", init);
})();
