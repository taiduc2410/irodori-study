/* Shinkanzen Master N3 Listening (聴解) Studio — Zero-cost Web Speech API + Offline MP3 integration */
(() => {
  const { $, $$, esc, toast, load, save, initTheme, initDialogs, initRouter, tts } = window.BookCommon;
  const STORAGE_KEY = "shinkanzen-n3-v1";

  const SKILL_META = {
    all: { label: "Tất cả (24)", title: "Tất cả kỹ năng bắt âm" },
    contraction: { label: "Rút gọn âm (ちゃう・なきゃ)", title: "Biến âm & Rút gọn hội thoại (縮約形)" },
    length: { label: "Trường âm (長音)", title: "Phân biệt nguyên âm ngắn & dài" },
    sokuon: { label: "Âm ngắt っ (促音)", title: "Phân biệt có và không có âm ngắt っ" },
    numbers: { label: "Số・Giờ・Ngày", title: "Nghe số đếm, ngày tháng & giá tiền dễ nhầm" },
    intonation: { label: "Ngữ điệu & Từ chối khéo", title: "Ngữ điệu câu & Ẩn ý từ chối của người Nhật" },
    keigo: { label: "Kính ngữ (敬語)", title: "Xác định chủ thể hành động qua Kính ngữ" }
  };

  const MONDAI_META = {
    kadai: {
      code: "問題1",
      name: "課題理解",
      vi: "Nghe hiểu nhiệm vụ",
      spokenOptions: false,
      desc: "Nghe hội thoại và xác định nhân vật sẽ làm việc gì tiếp theo. Chú ý các từ đổi thứ tự ưu tiên như「それより」「先に」「〜はあとでいい」."
    },
    point: {
      code: "問題2",
      name: "ポイント理解",
      vi: "Nghe hiểu điểm chính",
      spokenOptions: false,
      desc: "Nghe câu hỏi trước để biết cần bắt thông tin nào (lý do どうして, điều thích nhất 一番...), tránh bị nhiễu bởi các thông tin phụ nêu ra ban đầu."
    },
    gaiyo: {
      code: "問題3",
      name: "概要理解",
      vi: "Nghe hiểu đại ý",
      spokenOptions: true,
      desc: "Không in sẵn câu hỏi và đáp án trên đề. Nghe toàn bộ đoạn độc thoại hoặc thảo luận để nắm chủ đề / thông điệp chính của người nói."
    },
    hatsuwa: {
      code: "問題4",
      name: "発話表現",
      vi: "Phát ngôn tình huống",
      spokenOptions: true,
      desc: "Xem tình huống giao tiếp, nghe 3 câu nói và chọn câu phát ngôn đúng vai, đúng hoàn cảnh và đúng phép lịch sự nhất."
    },
    sokuji: {
      code: "問題5",
      name: "即時応答",
      vi: "Phản xạ tức thì",
      spokenOptions: true,
      desc: "Nghe 1 câu nói ngắn và chọn ngay lời đáp tự nhiên nhất trong 3 phương án. Kiểm tra phản xạ văn nói, kính ngữ và cách từ chối khéo."
    }
  };

  const dataset = window.SHINKANZEN_N3 || { drills: [], items: [] };
  const drills = dataset.drills || [];
  const items = dataset.items || [];

  let state = load(STORAGE_KEY, { results: {} });
  if (!state.results || typeof state.results !== "object") state.results = {};

  function persist() {
    save(STORAGE_KEY, state);
  }

  function optionNote(task, idx) {
    const note = window.LISTENING_FEEDBACK[task.id][idx];
    return `<small class="choice-note">${note==="+" ? "✓ Đúng · Xem giải thích bên dưới" : esc(note)}</small>`;
  }

  function recordResult(id, isCorrect, picked) {
    window.DailyStudy?.rememberTask(id);
    window.BookCommon.touchStreak?.();
    state.results[id] = { correct: Boolean(isCorrect), picked, ts: Date.now() };
    persist();
  }

  function getSpeed() {
    return Number(tts.voiceSettings().rate || 1);
  }

  function setSpeed(rate) {
    tts.setVoiceSettings({ rate: Number(rate) || 1 });
    window.DailyStudy?.setRate(rate);
    $$("[data-tts-rate]").forEach(btn => {
      btn.classList.toggle("selected", Number(btn.dataset.ttsRate) === Number(rate));
    });
  }

  /* ==================== 1. OVERVIEW ==================== */
  function renderOverview() {
    const totalCount = drills.length + items.length;
    const allEntries = Object.entries(state.results);
    const doneCount = allEntries.filter(([id]) => drills.some(d => d.id === id) || items.some(it => it.id === id)).length;
    const rightCount = allEntries.filter(([, v]) => v?.correct).length;
    const drillsDone = drills.filter(d => state.results[d.id]).length;
    const mondaiDone = items.filter(it => state.results[it.id]).length;

    $("#sk-progress-label").textContent = `${doneCount} / ${totalCount} bài đã luyện`;
    $("#sk-progress-bar").style.width = `${Math.min(100, Math.round((doneCount / Math.max(1, totalCount)) * 100))}%`;
    $("#sk-stat-done").textContent = `${doneCount} / ${totalCount}`;
    $("#sk-stat-drills").textContent = `${drillsDone} / ${drills.length}`;
    $("#sk-stat-mondai").textContent = `${mondaiDone} / ${items.length}`;

    if (doneCount > 0) {
      const acc = Math.round((rightCount / doneCount) * 100);
      $("#sk-stat-acc").textContent = `${acc}%`;
      $("#sk-stat-acc-sub").textContent = `Đúng ${rightCount} / ${doneCount} câu đã làm`;
    } else {
      $("#sk-stat-acc").textContent = "—";
      $("#sk-stat-acc-sub").textContent = "Hãy bắt đầu bài nghe đầu tiên";
    }

    const cards = [
      {
        badge: "NỀN TẢNG · 24 CÂU",
        title: "Nhận diện biến âm & kính ngữ",
        desc: "Phân biệt ちゃう/とく/なきゃ, trường âm, âm ngắt っ, ngày giờ đặc biệt, ẩn ý từ chối khéo và kính ngữ.",
        done: drillsDone,
        total: drills.length,
        actionAttr: `data-go-drills="all"`
      },
      ...Object.entries(MONDAI_META).map(([type, m]) => {
        const subset = items.filter(it => it.type === type);
        const subDone = subset.filter(it => state.results[it.id]).length;
        return {
          badge: `${m.code} · ${subset.length} BÀI`,
          title: `${m.name} (${m.vi})`,
          desc: m.desc,
          done: subDone,
          total: subset.length,
          actionAttr: `data-go-mondai="${type}"`
        };
      })
    ];

    $("#sk-overview-cards").innerHTML = cards
      .map(c => {
        const pct = Math.round((c.done / Math.max(1, c.total)) * 100);
        return `
          <article class="sk-mondai-card">
            <div class="week-card-head">
              <span class="lesson-tag">${esc(c.badge)}</span>
              <span class="result-count">${c.done}/${c.total}</span>
            </div>
            <h3>${esc(c.title)}</h3>
            <p>${esc(c.desc)}</p>
            <div class="mini-bar" style="margin:6px 0"><span style="width:${pct}%"></span></div>
            <button type="button" class="button button-teal" style="min-height:36px;font-size:12.5px" ${c.actionAttr}>Vào luyện nghe →</button>
          </article>`;
      })
      .join("");
  }

  /* ==================== 2. SOUND DRILLS ==================== */
  let activeSkill = "all";
  let activeDrillId = drills[0]?.id || "";
  let drillSessionAnswers = {};

  function getFilteredDrills() {
    return activeSkill === "all" ? drills : drills.filter(d => d.skill === activeSkill);
  }

  function renderDrills() {
    $("#drill-skill-pills").innerHTML = Object.entries(SKILL_META)
      .map(([k, v]) => `<button type="button" class="filter-pill ${activeSkill === k ? "selected" : ""}" data-skill-pill="${k}">${esc(v.label)}</button>`)
      .join("");

    const list = getFilteredDrills();
    $("#drill-result-count").textContent = `${list.length} câu luyện âm`;

    if (!list.some(d => d.id === activeDrillId)) {
      activeDrillId = list[0]?.id || "";
    }

    $("#drill-item-list").innerHTML = list
      .map((d, idx) => {
        const res = state.results[d.id];
        const status = res ? (res.correct ? `<span class="sk-status-dot ok">✓</span>` : `<span class="sk-status-dot ng">✗</span>`) : `<span class="sk-status-dot">•</span>`;
        return `
          <button type="button" class="sk-item-btn ${d.id === activeDrillId ? "active" : ""}" data-select-drill="${esc(d.id)}">
            <span><strong>Bài ${idx + 1}</strong> <small>· ${esc(SKILL_META[d.skill]?.label.split(" ")[0] || d.skill)}</small></span>
            ${status}
          </button>`;
      })
      .join("");

    renderActiveDrill();
  }

  function renderActiveDrill() {
    const d = drills.find(x => x.id === activeDrillId);
    if (!d) return;
    const picked = drillSessionAnswers[d.id] ?? state.results[d.id]?.picked;
    const answered = typeof picked === "number";
    const isCorrect = answered && picked === d.answer;
    const rate = getSpeed();

    const list = getFilteredDrills();
    const curIdx = list.findIndex(x => x.id === d.id);
    const nextDrill = list[curIdx + 1] || null;

    $("#drill-stage").innerHTML = `
      <div class="sk-player-console">
        <div class="sk-console-top">
          <span class="sk-speaker-live" id="drill-live-indicator"><span class="live-dot"></span> ${esc(SKILL_META[d.skill]?.title || "Kỹ năng bắt âm")}</span>
          <div class="sk-speed-pills">
            ${[0.75, 0.9, 1, 1.15].map(r => `<button type="button" class="sk-speed-pill ${rate === r ? "selected" : ""}" data-tts-rate="${r}">${r}×</button>`).join("")}
          </div>
        </div>
        <div class="sk-console-controls">
          <div class="sk-play-btns">
            <button type="button" class="button button-teal" id="btn-play-drill">▶ Phát câu nghe</button>
            <button type="button" class="button button-hero-ghost" id="btn-play-drill-slow">🐢 Nghe chậm 0.75×</button>
            <button type="button" class="button button-hero-ghost" data-stop-tts="1">■ Dừng</button>
          </div>
        </div>
      </div>

      <div>
        <p class="eyebrow">CÂU HỎI NGHE HIỂU</p>
        <h3 class="sk-question-title">${esc(d.question)}</h3>
      </div>

      <div class="sk-options-list">
        ${d.options.map((opt, idx) => {
          let cls = "";
          if (answered) {
            if (idx === d.answer) cls = "answer-correct";
            else if (idx === picked) cls = "answer-wrong";
          }
          return `
            <button type="button" class="listen-option ${cls}" ${answered ? "disabled" : ""} data-pick-drill="${idx}">
              <span class="quiz-option-key">${idx + 1}</span>
              <span class="quiz-option-text"><b>${esc(opt)}</b>${answered ? optionNote(d,idx) : ""}</span>
            </button>`;
        }).join("")}
      </div>

      ${answered ? `
        <div class="explain-panel" aria-live="polite">
          <div class="explain-banner">
            <span class="explain-verdict ${isCorrect ? "is-correct" : "is-wrong"}">
              ${isCorrect ? "✓ Chính xác! Bạn bắt âm rất chuẩn." : `✗ Chưa đúng — Đáp án đúng là (${d.answer + 1})`}
            </span>
            <button type="button" class="sound-button" data-speak-raw="${esc(d.audio)}">🔊 Nghe lại câu gốc</button>
          </div>
          <div class="sm-form-box">
            <small>LỜI THOẠI GỐC (TRANSCRIPT)</small>
            <b style="font-family:var(--serif);font-size:16px">${esc(d.transcript)}</b>
          </div>
          <p class="explain-rule"><strong>Giải thích &amp; Lưu ý phân biệt:</strong> ${esc(d.explain)}</p>
          <div class="practice-footer" style="margin-top:0;gap:8px">
            <button type="button" class="button button-outline" id="btn-reset-drill">Làm lại câu này</button>
            ${nextDrill ? `<button type="button" class="button button-teal" data-select-drill="${esc(nextDrill.id)}">Câu tiếp theo →</button>` : ""}
          </div>
        </div>
      ` : ""}
    `;
  }

  /* ==================== 3. 5 MONDAI JLPT STUDIO ==================== */
  let activeMondaiType = "kadai";
  let activeItemId = items.find(x => x.type === "kadai")?.id || items[0]?.id || "";
  let mondaiSessionAnswers = {};
  let showScriptOverride = false;
  let showSpokenOptionsText = false;
  let activeSegmentIdx = -1;
  let activeLineIdx = -1;
  let pausedFrom = null;

  function getFilteredItems() {
    return items.filter(it => it.type === activeMondaiType);
  }

  // Read in context without altering the printed transcript or quiz answers.
  function listeningText(text) {
    return text.replace("2,800円", "にせんはっぴゃくえん")
      .replace("3時半", "さんじはん").replace("4日間", "よっかかん")
      .replace("何時", "なんじ").replace("何と言いますか", "なんと言いますか")
      .replace(/空いて(?!きました)/g, "あいて").replace("空いてきました", "すいてきました")
      .replace("開いてない", "あいてない");
  }

  function buildMondaiSegments(item) {
    const segs = [];
    if (item.type === "kadai" || item.type === "point") {
      if (item.situation) segs.push({ role: "N", label: "🎙 Dẫn nhập tình huống", text: item.situation, pause: 650 });
      if (item.question) segs.push({ role: "N", label: "🎙 Câu hỏi (Lần 1)", text: item.question, pause: 900 });
      item.lines.forEach((line, idx) => {
        segs.push({
          role: line.sp,
          label: line.sp === "M" ? "👨 Nam đang nói" : "👩 Nữ đang nói",
          text: line.text,
          lineIdx: idx,
          pause: 500
        });
      });
      if (item.question) segs.push({ role: "N", label: "🎙 Lặp lại câu hỏi", text: item.question, pause: 400 });
    } else if (item.type === "gaiyo") {
      if (item.situation) segs.push({ role: "N", label: "🎙 Dẫn nhập", text: item.situation, pause: 750 });
      item.lines.forEach((line, idx) => {
        segs.push({
          role: line.sp,
          label: line.sp === "M" ? "👨 Nam đang nói" : "👩 Nữ đang nói",
          text: line.text,
          lineIdx: idx,
          pause: 500
        });
      });
      if (item.question) segs.push({ role: "N", label: "🎙 Câu hỏi đại ý", text: item.question, pause: 750 });
      item.options.forEach((opt, idx) => {
        segs.push({ role: "N", label: `🎙 Đọc lựa chọn ${idx + 1}`, text: `${idx + 1}番。${opt}`, pause: 650 });
      });
    } else if (item.type === "hatsuwa") {
      if (item.situation) segs.push({ role: "N", label: "🎙 Tình huống phát ngôn", text: item.situation, pause: 850 });
      item.options.forEach((opt, idx) => {
        segs.push({ role: "F", label: `👩 Lựa chọn ${idx + 1}`, text: `${idx + 1}番。${opt}`, pause: 650 });
      });
    } else if (item.type === "sokuji") {
      const promptLine = item.lines[0];
      const replyRole = promptLine?.sp === "M" ? "F" : "M";
      if (promptLine) {
        segs.push({
          role: promptLine.sp,
          label: promptLine.sp === "M" ? "👨 Câu nói mở đầu (Nam)" : "👩 Câu nói mở đầu (Nữ)",
          text: promptLine.text,
          lineIdx: 0,
          pause: 800
        });
      }
      item.options.forEach((opt, idx) => {
        segs.push({
          role: replyRole,
          label: `${replyRole === "M" ? "👨" : "👩"} Phản hồi ${idx + 1}`,
          text: `${idx + 1}番。${opt}`,
          pause: 650
        });
      });
    }
    return segs.map(seg => ({ ...seg, text: listeningText(seg.text) }));
  }

  function renderMondai() {
    pausedFrom = null;
    $("#mondai-type-pills").innerHTML = Object.entries(MONDAI_META)
      .map(([type, m]) => {
        const count = items.filter(x => x.type === type).length;
        return `<button type="button" class="filter-pill ${activeMondaiType === type ? "selected" : ""}" data-mondai-pill="${type}">${esc(m.code)} · ${esc(m.name)} (${count})</button>`;
      })
      .join("");

    const list = getFilteredItems();
    if (!list.some(x => x.id === activeItemId)) {
      activeItemId = list[0]?.id || "";
      showScriptOverride = false;
      showSpokenOptionsText = false;
    }

    const meta = MONDAI_META[activeMondaiType];
    $("#mondai-sidebar-title").textContent = `${meta.code} · ${meta.vi.toUpperCase()}`;

    $("#mondai-item-list").innerHTML = list
      .map((it, idx) => {
        const res = state.results[it.id];
        const dot = res ? (res.correct ? `<span class="sk-status-dot ok">✓</span>` : `<span class="sk-status-dot ng">✗</span>`) : `<span class="sk-status-dot">•</span>`;
        return `
          <button type="button" class="sk-item-btn ${it.id === activeItemId ? "active" : ""}" data-select-item="${esc(it.id)}">
            <span><strong>Bài ${idx + 1}</strong> · ${esc(it.title)}</span>
            ${dot}
          </button>`;
      })
      .join("");

    renderActiveMondaiStage();
  }

  function renderActiveMondaiStage() {
    const item = items.find(x => x.id === activeItemId);
    if (!item) return;
    const meta = MONDAI_META[item.type];
    const segs = buildMondaiSegments(item);
    const picked = mondaiSessionAnswers[item.id] ?? state.results[item.id]?.picked;
    const answered = typeof picked === "number";
    const isCorrect = answered && picked === item.answer;
    const showScript = answered || showScriptOverride;
    const showOptText = !meta.spokenOptions || answered || showSpokenOptionsText;
    const rate = getSpeed();

    const list = getFilteredItems();
    const curIdx = list.findIndex(x => x.id === item.id);
    const nextItem = list[curIdx + 1] || null;

    $("#mondai-stage").innerHTML = `
      <div class="sk-player-console">
        <div class="sk-console-top">
          <span class="sk-speaker-live ${activeSegmentIdx >= 0 ? "is-playing" : ""}" id="mondai-live-badge">
            <span class="live-dot"></span>
            <span id="mondai-live-text">${esc(meta.code)} ${esc(meta.name)} · ${esc(item.title)}</span>
          </span>
          <div class="sk-speed-pills">
            ${[0.75, 0.9, 1, 1.15].map(r => `<button type="button" class="sk-speed-pill ${rate === r ? "selected" : ""}" data-tts-rate="${r}">${r}×</button>`).join("")}
          </div>
        </div>

        <div class="sk-segment-track" id="mondai-seg-track">
          ${segs.map((_, idx) => `<span class="sk-seg-dot ${idx < activeSegmentIdx ? "done" : idx === activeSegmentIdx ? "current" : ""}"></span>`).join("")}
        </div>

        <div class="sk-console-controls">
          <div class="sk-play-btns">
            <button type="button" class="button button-teal" id="btn-play-mondai">▶ Từ đầu</button>
            <button type="button" class="button button-hero-ghost" id="btn-pause-mondai" ${pausedFrom===null && activeSegmentIdx<0 ? "disabled":""}>${pausedFrom===null?"Ⅱ Tạm dừng":"▶ Tiếp tục"}</button>
            <button type="button" class="button button-hero-ghost" id="btn-repeat-mondai">↻ Nghe lại câu</button>
            <button type="button" class="button button-hero-ghost" id="btn-next-mondai">Câu sau ›</button>
            <button type="button" class="button button-hero-ghost" data-stop-tts="1">■ Dừng</button>
          </div>
          <div class="sk-play-btns">
            ${meta.spokenOptions && !answered ? `
              <button type="button" class="button button-hero-ghost" id="btn-toggle-opt-text" style="font-size:12px">
                ${showSpokenOptionsText ? "🙈 Ẩn chữ đáp án (Thi thật)" : "👁 Hiện chữ đáp án"}
              </button>` : ""}
            <button type="button" class="button button-hero-ghost" id="btn-toggle-script" style="font-size:12px">
              ${showScript ? "Ẩn Script" : "📜 Xem Script & Dịch"}
            </button>
          </div>
        </div>
      </div>

      ${item.scene ? `
        <div class="sk-scene-box">
          <b>TRANH TÌNH HUỐNG (問題4 · 発話表現)</b>
          ${esc(item.scene)}
        </div>` : ""}

      <div>
        <p class="eyebrow">${esc(meta.code)} · ${esc(meta.vi.toUpperCase())}</p>
        <h3 class="sk-question-title">
          ${item.question
            ? (item.type === "gaiyo" && !showOptText && !answered ? "Hãy nghe hết bài nói rồi nghe câu hỏi & 4 lựa chọn trong băng" : esc(item.question))
            : item.type === "hatsuwa"
            ? "Trong tình huống này, bạn sẽ nói câu nào? (Nghe 3 lựa chọn)"
            : "Nghe câu nói ngắn và chọn lời đáp tự nhiên nhất (Nghe 3 lựa chọn)"}
        </h3>
      </div>

      <div class="sk-options-list">
        ${item.options.map((opt, idx) => {
          let cls = "";
          if (answered) {
            if (idx === item.answer) cls = "answer-correct";
            else if (idx === picked) cls = "answer-wrong";
          }
          const optRole = item.type === "sokuji" ? (item.lines[0]?.sp === "M" ? "F" : "M") : item.type === "hatsuwa" ? "F" : "N";
          return `
            <div class="sk-option-row">
              <button type="button" class="listen-option ${cls}" ${answered ? "disabled" : ""} data-pick-mondai="${idx}">
                <span class="quiz-option-key">${idx + 1}</span>
                <span class="quiz-option-text">
                  <b>${showOptText ? esc(opt) : `Lựa chọn ${idx + 1} (Nghe trong băng)`}</b>
                  ${answered ? optionNote(item,idx) : ""}
                  ${answered && item.optionsVi?.[idx] ? `<small>${esc(item.optionsVi[idx])}</small>` : ""}
                </span>
              </button>
              ${meta.spokenOptions ? `<button type="button" class="icon-play-btn" data-speak-opt="${idx}" data-speak-role="${optRole}" title="Nghe riêng lựa chọn ${idx + 1}">🔊</button>` : ""}
            </div>`;
        }).join("")}
      </div>

      ${answered ? `
        <div class="explain-panel" aria-live="polite">
          <div class="explain-banner">
            <span class="explain-verdict ${isCorrect ? "is-correct" : "is-wrong"}">
              ${isCorrect ? "✓ Chính xác! Bạn đã tránh được bẫy của đề." : `✗ Chưa đúng — Đáp án đúng là (${item.answer + 1}) ${esc(item.options[item.answer])}`}
            </span>
            <button type="button" class="button button-outline" id="btn-reset-mondai" style="min-height:32px;padding:0 11px;font-size:12px">Làm lại bài này</button>
          </div>
          <p class="explain-rule"><strong>Phân tích bẫy &amp; Giải thích đáp án:</strong> ${esc(item.explain)}</p>
          ${(item.keyPhrases || []).length ? `
            <div>
              <p class="eyebrow" style="margin-bottom:6px">TỪ KHÓA &amp; CÁCH DIỄN ĐẠT QUAN TRỌNG (NHẤN ĐỂ NGHE)</p>
              <div class="sk-keyphrase-list">
                ${item.keyPhrases.map(kp => {
                  const jpPart = kp.split("：")[0].replace(/[〜（）]/g, "");
                  return `<button type="button" class="sk-keyphrase-chip" data-speak-raw="${esc(jpPart)}">🔊 ${esc(kp)}</button>`;
                }).join("")}
              </div>
            </div>` : ""}
          ${nextItem ? `
            <div class="practice-footer" style="margin-top:0">
              <button type="button" class="button button-teal" data-select-item="${esc(nextItem.id)}">Bài nghe tiếp theo <span>→</span></button>
            </div>` : ""}
        </div>` : ""}

      ${showScript ? renderTranscriptHtml(item) : ""}
    `;
  }

  function renderTranscriptHtml(item) {
    return `
      <div class="sk-transcript-card">
        <div class="toolbar-row">
          <p class="eyebrow" style="margin:0">LỜI THOẠI CHI TIẾT &amp; DỊCH NGHĨA (BẤM 🔊 TỪNG CÂU ĐỂ SHADOWING)</p>
        </div>
        ${item.situation ? `
          <div class="sk-line">
            <span class="sk-role-tag sk-role-N">Dẫn</span>
            <div class="sk-line-copy"><b>${esc(item.situation)}</b></div>
            <button type="button" class="icon-play-btn" data-speak-line-role="N" data-speak-raw="${esc(item.situation)}">🔊</button>
          </div>` : ""}
        ${item.lines.map((line, idx) => `
          <div class="sk-line ${activeLineIdx === idx ? "speaking" : ""}" data-transcript-line="${idx}">
            <span class="sk-role-tag sk-role-${line.sp}">${line.sp === "M" ? "Nam" : "Nữ"}</span>
            <div class="sk-line-copy">
              <b>${esc(line.text)}</b>
              <small>${esc(item.linesVi?.[idx] || "")}</small>
            </div>
            <button type="button" class="icon-play-btn" data-speak-line-role="${line.sp}" data-speak-raw="${esc(line.text)}">🔊</button>
          </div>`).join("")}
        ${item.question ? `
          <div class="sk-line">
            <span class="sk-role-tag sk-role-N">Hỏi</span>
            <div class="sk-line-copy"><b>${esc(item.question)}</b></div>
            <button type="button" class="icon-play-btn" data-speak-line-role="N" data-speak-raw="${esc(item.question)}">🔊</button>
          </div>` : ""}
      </div>`;
  }

  function setPause(position) {
    pausedFrom = position;
    const button = $("#btn-pause-mondai");
    if (!button) return;
    button.disabled = position===null && activeSegmentIdx<0;
    button.textContent = position===null ? "Ⅱ Tạm dừng" : "▶ Tiếp tục";
  }

  function playActiveMondai(from=0) {
    const item = items.find(x => x.id === activeItemId);
    if (!item) return;
    const segs = buildMondaiSegments(item);
    if (from>=segs.length) { toast("Đây là câu cuối."); return; }
    window.DailyStudy?.rememberTask(item.id);
    tts.speakScript(segs.slice(from), {
      rate: getSpeed(),
      onLine(segIdx, seg, finished) {
        if (segIdx >= 0) segIdx += from;
        activeSegmentIdx = segIdx;
        setPause(null);
        activeLineIdx = seg && typeof seg.lineIdx === "number" ? seg.lineIdx : -1;
        const badge = $("#mondai-live-badge");
        const txt = $("#mondai-live-text");
        if (badge && txt) {
          badge.classList.toggle("is-playing", segIdx >= 0);
          txt.textContent = seg ? seg.label : `${MONDAI_META[item.type].code} · ${finished ? "Đã phát xong bài nghe" : "Đã dừng"}`;
        }
        $$("#mondai-seg-track .sk-seg-dot").forEach((dot, i) => {
          dot.classList.toggle("done", segIdx >= 0 && i < segIdx);
          dot.classList.toggle("current", i === segIdx);
        });
        $$("[data-transcript-line]").forEach(el => {
          el.classList.toggle("speaking", Number(el.dataset.transcriptLine) === activeLineIdx);
        });
      }
    });
  }

  /* ==================== 4. OFFLINE MP3 STUDIO (REUSING EXISTING ASSETS) ==================== */
  let mp3Rate = 1;

  function renderMp3Studio() {
    const lessons = window.IRODORI_LESSONS || [];
    const media = window.IRODORI_MEDIA || { kaiwa: {}, dialoguePdfs: {} };
    $("#sk-mp3-grid").innerHTML = lessons
      .map(lesson => {
        const tracks = media.kaiwa?.[lesson.n] || [];
        const code = String(lesson.n).padStart(2, "0");
        return `
          <article class="kaiwa-card">
            <div class="lesson-card-top">
              <span class="lesson-number">TRACK ${code}</span>
              <span class="kaiwa-mark">実音 MP3</span>
            </div>
            <span class="lesson-topic">${esc(lesson.topic)}</span>
            <h3>${esc(lesson.title)}</h3>
            <div class="kaiwa-tracks">
              ${tracks.map((src, idx) => `
                <div class="kaiwa-track">
                  <label>${tracks.length > 1 ? `Đoạn hội thoại ${idx + 1}` : "Bản thu hội thoại giọng bản xứ"}</label>
                  <audio controls preload="none" src="${esc(src)}"></audio>
                </div>`).join("")}
            </div>
            <div class="kaiwa-card-actions">
              <button type="button" class="button button-outline" data-open-sk-pdf="${lesson.n}">📄 Xem lời thoại PDF đối chiếu</button>
            </div>
          </article>`;
      })
      .join("");

    applyMp3Rate(mp3Rate);
  }

  function applyMp3Rate(rate) {
    mp3Rate = Number(rate) || 1;
    $$("[data-mp3-rate]").forEach(b => b.classList.toggle("selected", Number(b.dataset.mp3Rate) === mp3Rate));
    $$("#sk-mp3-grid audio, #sk-pdf-audio-list audio").forEach(a => {
      a.playbackRate = mp3Rate;
    });
  }

  function openPdfTranscript(lessonNum) {
    const lessons = window.IRODORI_LESSONS || [];
    const media = window.IRODORI_MEDIA || {};
    const lesson = lessons.find(l => l.n === Number(lessonNum));
    const pdf = media.dialoguePdfs?.[lessonNum];
    const tracks = media.kaiwa?.[lessonNum] || [];
    if (!lesson || !pdf) {
      toast("Không tìm thấy file PDF lời thoại.");
      return;
    }
    $("#sk-pdf-title").textContent = `Track ${String(lesson.n).padStart(2, "0")} · ${lesson.title}`;
    $("#sk-pdf-audio-list").innerHTML = tracks
      .map((src, i) => `
        <label class="dialogue-audio-item">
          <span>${tracks.length > 1 ? `Hội thoại ${i + 1}` : "Phát âm thanh MP3"}</span>
          <audio controls preload="none" src="${esc(src)}"></audio>
        </label>`)
      .join("");
    applyMp3Rate(mp3Rate);
    $("#sk-pdf-frame").src = `${pdf}#page=1&toolbar=0&navpanes=0`;
    $("#sk-pdf-dialog").showModal();
  }

  /* ==================== VOICE CONFIG DIALOG ==================== */
  function populateVoiceDialog() {
    const voices = tts.jaVoices();
    const saved = tts.voiceSettings();
    const makeOpts = role => {
      const autoLabel = role === "M"
        ? "Tự động · Giọng AI Nam chuẩn Nhật (Keita Neural)"
        : role === "F"
        ? "Tự động · Giọng AI Nữ chuẩn Nhật (Nanami Neural)"
        : "Tự động · Giọng AI Dẫn đề JLPT";
      return `<option value="">${autoLabel}</option>` +
        voices.map(v => {
          const g = tts.genderOf(v);
          const tag = g === "M" ? " [Nam]" : g === "F" ? " [Nữ]" : "";
          const sel = saved[role] === v.voiceURI ? "selected" : "";
          return `<option value="${esc(v.voiceURI)}" ${sel}>${esc(v.name)}${tag}</option>`;
        }).join("");
    };
    $("#voice-select-M").innerHTML = makeOpts("M");
    $("#voice-select-F").innerHTML = makeOpts("F");
    $("#voice-select-N").innerHTML = makeOpts("N");
    $("#voice-select-rate").value = String(saved.rate || 1);
    $("#voice-status-note").textContent = voices.length
      ? `✓ Đang bật sẵn bộ 3 giọng AI Neural chuẩn Nhật (Nam · Nữ · Dẫn đề). Ngoài ra thiết bị có ${voices.length} giọng hệ thống nếu bạn muốn đổi thủ công.`
      : "✓ Đang bật sẵn bộ 3 giọng AI Neural chuẩn Nhật (Nam: Keita · Nữ: Nanami · Dẫn đề JLPT) phát offline tự nhiên ngay cả khi thiết bị chưa cài gói giọng tiếng Nhật.";
  }

  /* ==================== EVENTS & INIT ==================== */
  let router = null;
  let currentView = "overview";

  function bindEvents() {
    document.addEventListener("click", e => {
      // Stop TTS
      if (e.target.closest("[data-stop-tts]")) {
        pausedFrom = null;
        tts.stop();
        activeSegmentIdx = -1;
        activeLineIdx = -1;
        const badge = $("#mondai-live-badge");
        if (badge) badge.classList.remove("is-playing");
        return;
      }

      // TTS speed change
      const rateBtn = e.target.closest("[data-tts-rate]");
      if (rateBtn) {
        setSpeed(rateBtn.dataset.ttsRate);
        return;
      }

      // Overview jump buttons
      const gd = e.target.closest("[data-go-drills]");
      if (gd) {
        activeSkill = gd.dataset.goDrills;
        router.go("drills");
        return;
      }
      const gm = e.target.closest("[data-go-mondai]");
      if (gm) {
        activeMondaiType = gm.dataset.goMondai;
        const firstUnanswered = items.find(it => it.type === activeMondaiType && !state.results[it.id]);
        activeItemId = (firstUnanswered || items.find(it => it.type === activeMondaiType))?.id || "";
        showScriptOverride = false;
        showSpokenOptionsText = false;
        router.go("mondai");
        return;
      }

      // Drills interactions
      const sp = e.target.closest("[data-skill-pill]");
      if (sp) {
        tts.stop();
        activeSkill = sp.dataset.skillPill;
        renderDrills();
        return;
      }
      const sd = e.target.closest("[data-select-drill]");
      if (sd) {
        tts.stop();
        activeDrillId = sd.dataset.selectDrill;
        window.DailyStudy?.rememberTask(activeDrillId);
        renderDrills();
        return;
      }
      if (e.target.closest("#btn-play-drill")) {
        const d = drills.find(x => x.id === activeDrillId);
        if (d) window.DailyStudy?.rememberTask(d.id);
        if (d) tts.speak(listeningText(d.audio), { wordId: d.id, role: "F", rate: getSpeed() });
        return;
      }
      if (e.target.closest("#btn-play-drill-slow")) {
        const d = drills.find(x => x.id === activeDrillId);
        if (d) window.DailyStudy?.rememberTask(d.id);
        if (d) tts.speak(listeningText(d.audio), { wordId: d.id, role: "F", rate: 0.75 });
        return;
      }
      const pd = e.target.closest("[data-pick-drill]");
      if (pd) {
        const d = drills.find(x => x.id === activeDrillId);
        if (!d) return;
        const idx = Number(pd.dataset.pickDrill);
        drillSessionAnswers[d.id] = idx;
        recordResult(d.id, idx === d.answer, idx);
        renderDrills();
        return;
      }
      if (e.target.closest("#btn-reset-drill")) {
        drillSessionAnswers[activeDrillId] = "retry";
        renderDrills();
        return;
      }

      // Mondai interactions
      const mp = e.target.closest("[data-mondai-pill]");
      if (mp) {
        tts.stop();
        activeMondaiType = mp.dataset.mondaiPill;
        showScriptOverride = false;
        showSpokenOptionsText = false;
        renderMondai();
        return;
      }
      const si = e.target.closest("[data-select-item]");
      if (si) {
        tts.stop();
        activeItemId = si.dataset.selectItem;
        window.DailyStudy?.rememberTask(activeItemId);
        activeSegmentIdx = -1;
        activeLineIdx = -1;
        showScriptOverride = false;
        showSpokenOptionsText = false;
        renderMondai();
        return;
      }
      if (e.target.closest("#btn-pause-mondai")) {
        if (pausedFrom !== null) playActiveMondai(pausedFrom);
        else if (activeSegmentIdx >= 0) {
          const position = activeSegmentIdx;
          tts.stop();
          setPause(position);
          $("#mondai-live-text").textContent = "Tạm dừng · đoạn " + (position+1);
        }
        return;
      }
      if (e.target.closest("#btn-repeat-mondai,#btn-next-mondai")) {
        const position = pausedFrom ?? Math.max(0,activeSegmentIdx);
        playActiveMondai(position + (e.target.closest("#btn-next-mondai") ? 1 : 0));
        return;
      }
      if (e.target.closest("#btn-play-mondai")) {
        playActiveMondai();
        return;
      }
      if (e.target.closest("#btn-toggle-script")) {
        showScriptOverride = !showScriptOverride;
        renderActiveMondaiStage();
        return;
      }
      if (e.target.closest("#btn-toggle-opt-text")) {
        showSpokenOptionsText = !showSpokenOptionsText;
        renderActiveMondaiStage();
        return;
      }
      const so = e.target.closest("[data-speak-opt]");
      if (so) {
        const item = items.find(x => x.id === activeItemId);
        const idx = Number(so.dataset.speakOpt);
        if (item?.options?.[idx]) {
          tts.speak(`${idx + 1}番。${listeningText(item.options[idx])}`, { role: so.dataset.speakRole || "N", rate: getSpeed() });
        }
        return;
      }
      const pm = e.target.closest("[data-pick-mondai]");
      if (pm) {
        tts.stop();
        const item = items.find(x => x.id === activeItemId);
        if (!item) return;
        const idx = Number(pm.dataset.pickMondai);
        mondaiSessionAnswers[item.id] = idx;
        recordResult(item.id, idx === item.answer, idx);
        renderMondai();
        return;
      }
      if (e.target.closest("#btn-reset-mondai")) {
        tts.stop();
        mondaiSessionAnswers[activeItemId] = "retry";
        showScriptOverride = false;
        renderMondai();
        return;
      }

      // Raw / line TTS
      const raw = e.target.closest("[data-speak-raw]");
      if (raw) {
        const role = raw.dataset.speakLineRole || "F";
        const keyPhrase = raw.classList.contains("sk-keyphrase-chip");
        const text = raw.dataset.speakRaw;
        const reading = keyPhrase && text === "空く" ? "あく" : undefined;
        tts.speak(listeningText(text), { role, reading, rate: getSpeed() });
        return;
      }

      // MP3 controls
      const mr = e.target.closest("[data-mp3-rate]");
      if (mr) {
        applyMp3Rate(mr.dataset.mp3Rate);
        return;
      }
      const pdfBtn = e.target.closest("[data-open-sk-pdf]");
      if (pdfBtn) {
        openPdfTranscript(pdfBtn.dataset.openSkPdf);
      }
    });

    $("#btn-hero-mondai").addEventListener("click", () => router.go("mondai"));
    $("#btn-random-mondai").addEventListener("click", () => {
      tts.stop();
      const undone = items.filter(it => !state.results[it.id]);
      const pool = undone.length ? undone : items;
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (pick) {
        activeMondaiType = pick.type;
        activeItemId = pick.id;
        window.DailyStudy?.rememberTask(activeItemId);
        showScriptOverride = false;
        showSpokenOptionsText = false;
        renderMondai();
      }
    });

    // Voice dialog
    $("#btn-open-voice").addEventListener("click", () => {
      populateVoiceDialog();
      $("#voice-dialog").showModal();
    });
    $("#close-voice-dialog").addEventListener("click", () => $("#voice-dialog").close());
    $("#btn-test-male").addEventListener("click", () => {
      const mVal = $("#voice-select-M").value;
      tts.setVoiceSettings({ M: mVal, rate: Number($("#voice-select-rate").value) });
      tts.speak("こんにちは。明日の会議の準備は、もう終わりましたよ。", { role: "M", forceTts: Boolean(mVal) });
    });
    $("#btn-test-female").addEventListener("click", () => {
      const fVal = $("#voice-select-F").value;
      tts.setVoiceSettings({ F: fVal, rate: Number($("#voice-select-rate").value) });
      tts.speak("ありがとうございます。じゃあ、会議室の予約を確認しておきますね。", { role: "F", forceTts: Boolean(fVal) });
    });
    $("#voice-form").addEventListener("submit", e => {
      e.preventDefault();
      tts.setVoiceSettings({
        M: $("#voice-select-M").value,
        F: $("#voice-select-F").value,
        N: $("#voice-select-N").value,
        rate: Number($("#voice-select-rate").value) || 1
      });
      $("#voice-dialog").close();
      if (currentView === "drills") renderActiveDrill();
      if (currentView === "mondai") renderActiveMondaiStage();
      toast("Đã lưu cấu hình giọng đọc tiếng Nhật.");
    });

    // PDF transcript dialog close
    $("#close-sk-pdf").addEventListener("click", () => $("#sk-pdf-dialog").close());
    $("#sk-pdf-dialog").addEventListener("close", () => {
      $$("#sk-pdf-audio-list audio").forEach(a => a.pause());
      $("#sk-pdf-frame").src = "about:blank";
    });

    tts.onVoices(() => {
      if ($("#voice-dialog").open) populateVoiceDialog();
    });
  }

  window.openListeningTask = (item, retry=false) => {
    if (retry) (item.skill ? drillSessionAnswers : mondaiSessionAnswers)[item.id] = "retry";
    tts.stop();
    if (item.skill) {
      activeSkill = "all";
      activeDrillId = item.id;
      router.go("drills");
    } else {
      activeMondaiType = item.type;
      activeItemId = item.id;
      showScriptOverride = showSpokenOptionsText = false;
      router.go("mondai");
    }
  };
  window.listeningText = listeningText;

  function init() {
    initTheme();
    initDialogs();
    bindEvents();
    renderMp3Studio();

    router = initRouter(["overview", "drills", "mondai", "mp3"], view => {
      window.DailyStudy?.leave(view);
      currentView = view;
      tts.stop();
      if (view === "overview") renderOverview();
      if (view === "drills") renderDrills();
      if (view === "mondai") renderMondai();
    });
  }

  window.addEventListener("DOMContentLoaded", init);
})();
