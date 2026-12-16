(() => {
  const lessons = window.IRODORI_LESSONS;
  const media = window.IRODORI_MEDIA;
  const KEY = "irodori-note-v1";
  const THEME_KEY = "irodori-theme-v1";
  const baseWords = lessons.flatMap(lesson => [
    ...lesson.words.map((word, index) => ({
      id: `l${lesson.n}-${index}`, lesson: lesson.n, word: word[0], reading: word[1],
      meaning: word[2], kind: word[3], custom: false
    })),
    ...(lesson.vocabularySections || []).flatMap((section, sectionIndex) => section.words.map((word, index) => ({
      id: `l${lesson.n}-section-${sectionIndex}-${index}`, lesson: lesson.n, word: word[0], reading: word[1],
      meaning: word[2], kind: word[3], sectionIndex, custom: false
    })))
  ]);
  const defaultState = { words: {}, customWords: [], learnedLessons: [], streak: 0, lastStudy: "" };
  let restoreError = false;
  let state;
  try {
    state = { ...defaultState, ...JSON.parse(localStorage.getItem(KEY) || "{}") };
    if (!Array.isArray(state.customWords) || !Array.isArray(state.learnedLessons)) throw new Error("Dữ liệu học không hợp lệ");
  } catch {
    state = { ...defaultState };
    restoreError = true;
  }
  let currentTheme = "light";
  let themeRestoreError = false;
  try {
    const savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme === "light" || savedTheme === "dark") currentTheme = savedTheme;
  } catch {
    themeRestoreError = true;
  }
  document.documentElement.dataset.theme = currentTheme;
  let currentView = "home";
  let currentTopic = "Tất cả";
  let currentKaiwaTopic = "Tất cả";
  let currentDialogueLesson = null;
  let sessionWords = [];
  let cardIndex = 0;
  let revealed = false;
  let listeningWord = null;
  let pacedSequence = null;
  let toastTimer;

  const $ = selector => document.querySelector(selector);
  const esc = value => String(value).replace(/[&<>"']/g, char => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]);
  const localDate = (date = new Date()) => {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  };
  const allWords = () => [...baseWords, ...state.customWords];
  const lessonCode = n => String(n).padStart(2, "0");
  const wordState = id => state.words[id] || {};
  const isDue = id => {
    const item = wordState(id);
    return !item.due || item.due <= localDate();
  };
  const dueWords = () => allWords().filter(word => isDue(word.id));
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(state)); }
    catch { showToast("Không thể lưu tiến độ. Hãy kiểm tra dung lượng trình duyệt."); }
    renderStats();
    renderLessonPreview();
  };
  const showToast = message => {
    const toast = $("#toast");
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
  };
  const updateTheme = persist => {
    document.documentElement.dataset.theme = currentTheme;
    const dark = currentTheme === "dark";
    const toggle = $("#theme-toggle");
    toggle.setAttribute("aria-label", dark ? "Bật giao diện sáng" : "Bật giao diện tối");
    toggle.setAttribute("aria-pressed", String(dark));
    toggle.querySelector(".theme-toggle-icon").textContent = dark ? "☀" : "☾";
    toggle.querySelector(".theme-toggle-label").textContent = dark ? "Giao diện sáng" : "Giao diện tối";
    document.querySelector('meta[name="theme-color"]').content = dark ? "#111a15" : "#f7f6f2";
    if (persist) {
      try { localStorage.setItem(THEME_KEY, currentTheme); }
      catch { showToast("Không thể lưu giao diện. Trình duyệt đang chặn bộ nhớ."); }
    }
  };

  function renderStats() {
    const words = allWords();
    const known = words.filter(word => wordState(word.id).repetitions > 0 && !isDue(word.id)).length;
    const learned = state.learnedLessons.length;
    $("#stat-words").textContent = words.length;
    $("#stat-known").textContent = known;
    $("#stat-due").textContent = dueWords().length;
    $("#due-count").textContent = dueWords().length;
    $("#streak-count").textContent = state.streak;
    $("#lesson-progress-label").textContent = `${learned} / 18 bài đã học`;
    $("#lesson-progress-bar").style.width = `${Math.round(learned / 18 * 100)}%`;
  }

  function getReviewScopeWords() {
    const lessonNumber = $("#review-lesson-filter").value;
    return lessonNumber === "all" ? allWords() : allWords().filter(word => word.lesson === Number(lessonNumber));
  }

  function renderReviewScope() {
    $("#review-scope-count").textContent = `${getReviewScopeWords().length} từ trong phạm vi đã chọn`;
  }

  function populateLessonFilters() {
    const allCount = allWords().length;
    const options = lessons.map(lesson => {
      const count = allWords().filter(word => word.lesson === lesson.n).length;
      return `<option value="${lesson.n}">Bài ${lessonCode(lesson.n)} · ${esc(lesson.topic)} (${count})</option>`;
    }).join("");
    $("#review-lesson-filter").innerHTML = `<option value="all">Tất cả bài học (${allCount} từ)</option>${options}`;
    $("#vocab-lesson-filter").innerHTML = `<option value="all">Tất cả bài (${allCount})</option>${options}`;
  }

  function renderLessonPreview() {
    $("#lesson-preview").innerHTML = lessons.slice(0, 3).map(lesson => `
      <button class="preview-lesson" data-open-lesson="${lesson.n}">
        <span class="preview-num">${String(lesson.n).padStart(2, "0")}</span>
        <span class="preview-info"><small>${esc(lesson.topic)}</small><b>${esc(lesson.title)}</b></span>
        <span class="preview-status ${state.learnedLessons.includes(lesson.n) ? "done" : ""}">${state.learnedLessons.includes(lesson.n) ? "✓" : "→"}</span>
      </button>`).join("");
  }

  function renderLessons() {
    const topics = ["Tất cả", ...new Set(lessons.map(lesson => lesson.topic))];
    $("#topic-filters").innerHTML = topics.map(topic => `<button class="filter-pill ${topic === currentTopic ? "selected" : ""}" data-topic="${esc(topic)}">${esc(topic)}</button>`).join("");
    const visible = currentTopic === "Tất cả" ? lessons : lessons.filter(lesson => lesson.topic === currentTopic);
    $("#lesson-result-count").textContent = `${visible.length} bài học`;
    $("#lesson-grid").innerHTML = visible.map(lesson => {
      const done = state.learnedLessons.includes(lesson.n);
      const vocabularySections = lesson.vocabularySections || [];
      const sectionCount = vocabularySections.reduce((total, section) => total + section.words.length, 0);
      const vocabularySourceGroups = [
        { title: "Chuẩn bị từ vựng", pages: lesson.vocabularySourcePages.prepare },
        { title: "Xác nhận từ vựng và nghe lại", pages: lesson.vocabularySourcePages.confirm }
      ].filter(group => group.pages.length);
      const vocabularySourceLinks = vocabularySourceGroups.length ? `
        <div class="lesson-vocab-source">
          <span class="lesson-vocab-source-title">Trang từ vựng trong bài</span>
          ${vocabularySourceGroups.map(group => `
            <div class="lesson-vocab-source-group"><span>${esc(group.title)}</span><div>${group.pages.map(page => `<button data-open-book-page="${page}" aria-label="Mở trang ${page} trong giáo trình">${page} →</button>`).join("")}</div></div>`).join("")}
        </div>` : "";
      const vocabularyDetails = vocabularySections.length || vocabularySourceGroups.length ? `
        <details class="lesson-vocab-activities">
          <summary><span>Từ vựng theo hoạt động</span><small>${sectionCount ? `${vocabularySections.length} nhóm · ${sectionCount} từ` : `${vocabularySourceGroups.length} mục`}</small></summary>
          <div class="lesson-vocab-groups">
            ${vocabularySections.map((section, sectionIndex) => `
              <section class="lesson-vocab-group">
                <div class="lesson-vocab-group-head"><h4>${esc(section.title)}</h4><button class="vocab-group-review" data-study-vocab-section="${lesson.n}:${sectionIndex}">Ôn nhóm →</button></div>
                <ul>${section.words.map(word => `
                  <li><span><b>${esc(word[0])}</b><small>${esc(word[1])} · ${esc(word[2])}</small></span><button class="vocab-group-sound" data-speak="${esc(word[1])}" aria-label="Nghe ${esc(word[0])}">♫</button></li>`).join("")}</ul>
              </section>`).join("")}
            ${vocabularySourceLinks}
          </div>
        </details>` : "";
      return `<article class="lesson-card">
        <div class="lesson-card-top"><span class="lesson-number">BÀI ${String(lesson.n).padStart(2, "0")}</span><span class="lesson-state ${done ? "completed" : ""}">${done ? "✓ ĐÃ HỌC" : "IRODORI"}</span></div>
        <span class="lesson-topic">${esc(lesson.topic)}</span><h3>${esc(lesson.title)}</h3>
        <div class="lesson-vocab">${lesson.words.map(word => `<span>${esc(word[0])}</span>`).join("")}</div>
        ${vocabularyDetails}
        <div class="lesson-card-actions"><button class="button button-primary lesson-study" data-study-lesson="${lesson.n}">Ôn từ <span>→</span></button><button class="button button-outline" data-open-kaiwa="${lesson.n}">Kaiwa <span>→</span></button></div>
      </article>`;
    }).join("");
  }

  function renderKaiwa() {
    const topics = ["Tất cả", ...new Set(lessons.map(lesson => lesson.topic))];
    $("#kaiwa-topic-filters").innerHTML = topics.map(topic => `<button class="filter-pill ${topic === currentKaiwaTopic ? "selected" : ""}" data-kaiwa-topic="${esc(topic)}">${esc(topic)}</button>`).join("");
    const visible = currentKaiwaTopic === "Tất cả" ? lessons : lessons.filter(lesson => lesson.topic === currentKaiwaTopic);
    $("#kaiwa-result-count").textContent = `${visible.length} bài hội thoại`;
    $("#kaiwa-grid").innerHTML = visible.map(lesson => {
      const tracks = media.kaiwa[lesson.n] || [];
      const speakingPractice = lesson.n === 16;
      const trackName = speakingPractice ? "Luyện nói" : "Kaiwa";
      return `<article class="kaiwa-card" id="kaiwa-lesson-${lesson.n}">
        <div class="lesson-card-top"><span class="lesson-number">BÀI ${lessonCode(lesson.n)}</span><span class="kaiwa-mark" aria-hidden="true">${speakingPractice ? "話す" : "会話"}</span></div>
        <span class="lesson-topic">${esc(lesson.topic)}</span>
        <h3>${esc(lesson.title)}</h3>
        <div class="kaiwa-tracks">${tracks.map((src, index) => `
          <div class="kaiwa-track">
            <label for="kaiwa-${lesson.n}-${index}">${trackName}${tracks.length > 1 ? ` ${index + 1}` : ""}</label>
            <audio id="kaiwa-${lesson.n}-${index}" controls preload="none" src="${esc(src)}" aria-label="${trackName} bài ${lesson.n}${tracks.length > 1 ? ` phần ${index + 1}` : ""}"></audio>
          </div>`).join("")}</div>
        <div class="kaiwa-card-actions"><button class="button button-outline" data-open-dialogue="${lesson.n}">${speakingPractice ? "Đọc nội dung bài" : "Đọc hội thoại"} <span>↗</span></button></div>
      </article>`;
    }).join("");
    $("#kaiwa-grid").querySelectorAll("audio").forEach(audio => {
      audio.addEventListener("error", () => showToast("Không đọc được file nghe offline. Hãy kiểm tra thư mục assets/audio."));
    });
  }

  function getFilteredVocabulary() {
    const search = $("#vocab-search").value.trim().toLocaleLowerCase();
    const filter = $("#vocab-filter").value;
    const lessonFilter = $("#vocab-lesson-filter").value;
    return allWords().filter(word => {
      const status = wordState(word.id);
      const matchesSearch = `${word.word} ${word.reading} ${word.meaning}`.toLocaleLowerCase().includes(search);
      const matchesLesson = lessonFilter === "all" || word.lesson === Number(lessonFilter);
      const matchesFilter = filter === "all" || (filter === "due" && isDue(word.id)) ||
        (filter === "known" && status.repetitions > 0 && !isDue(word.id)) || (filter === "custom" && word.custom);
      return matchesSearch && matchesLesson && matchesFilter;
    });
  }

  function renderVocabulary() {
    const filtered = getFilteredVocabulary();
    $("#vocab-result-count").textContent = `${filtered.length} từ`;
    $("#vocab-table-body").innerHTML = filtered.map(word => {
      const known = wordState(word.id).repetitions > 0 && !isDue(word.id);
      return `<tr><td><div class="table-word"><b>${esc(word.word)}</b><small>${esc(word.reading)}</small></div></td><td>${esc(word.meaning)}</td><td><span class="table-lesson">${word.custom ? "Cá nhân" : `Bài ${String(word.lesson).padStart(2, "0")}`}</span></td><td><span class="status-pill ${known ? "status-known" : ""}">${known ? "Đã nhớ" : "Cần ôn"}</span></td><td><button class="table-sound" data-speak="${esc(word.reading)}" aria-label="Nghe ${esc(word.word)}">♫</button></td></tr>`;
    }).join("");
    $("#vocab-empty").classList.toggle("hidden", filtered.length > 0);
  }

  function setView(view) {
    currentView = view;
    document.querySelectorAll(".view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
    document.querySelectorAll(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
    const names = { home: "Tổng quan", lessons: "Bài học", kaiwa: "Kaiwa", review: "Ôn tập", vocabulary: "Sổ từ vựng" };
    $("#page-crumb").textContent = names[view] || names.home;
    if (view === "lessons") renderLessons();
    if (view === "kaiwa") renderKaiwa();
    if (view === "review") renderReviewScope();
    if (view === "vocabulary") renderVocabulary();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setPacedReadControls(active, paused = false) {
    $("#read-aloud-start").disabled = active;
    $("#read-aloud-pause").disabled = !active;
    $("#read-aloud-stop").disabled = !active;
    $("#read-aloud-pause").textContent = paused ? "▶ Tiếp tục" : "⏸ Tạm dừng";
  }

  function stopPacedSequence(showStatus = true) {
    const sequence = pacedSequence;
    if (!sequence) return;
    sequence.stopped = true;
    sequence.paused = false;
    sequence.stopDelay?.();
    sequence.resumeResolver?.();
    sequence.finishSpeech?.();
    window.speechSynthesis.cancel();
    pacedSequence = null;
    setPacedReadControls(false);
    if (showStatus) $("#read-aloud-status").textContent = "Đã dừng chế độ nghe từ.";
  }

  function waitUntilResumed(sequence) {
    if (!sequence.paused || sequence.stopped) return Promise.resolve();
    return new Promise(resolve => { sequence.resumeResolver = resolve; });
  }

  function waitPacedDelay(milliseconds, sequence) {
    return new Promise(resolve => {
      let remaining = milliseconds;
      let timer = null;
      let startedAt = 0;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        if (timer !== null) clearTimeout(timer);
        sequence.pauseDelay = null;
        sequence.resumeDelay = null;
        sequence.stopDelay = null;
        resolve();
      };
      const schedule = () => {
        if (finished) return;
        if (sequence.stopped || remaining <= 0) { finish(); return; }
        if (sequence.paused) return;
        startedAt = Date.now();
        timer = setTimeout(() => {
          timer = null;
          remaining = 0;
          finish();
        }, remaining);
      };
      sequence.pauseDelay = () => {
        if (timer === null) return;
        clearTimeout(timer);
        timer = null;
        remaining = Math.max(0, remaining - (Date.now() - startedAt));
      };
      sequence.resumeDelay = schedule;
      sequence.stopDelay = finish;
      schedule();
    });
  }

  function speakInSequence(text, language, sequence) {
    return new Promise(resolve => {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = language;
      utterance.rate = language === "ja-JP" ? 0.88 : 0.92;
      const prefix = language.split("-")[0].toLowerCase();
      const voice = window.speechSynthesis.getVoices().find(item => item.lang.toLowerCase().startsWith(prefix));
      if (voice) utterance.voice = voice;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        sequence.finishSpeech = null;
        resolve();
      };
      utterance.onend = finish;
      utterance.onerror = event => {
        if (!sequence.stopped && event.error !== "interrupted" && event.error !== "canceled") {
          showToast("Không phát được giọng đọc trên thiết bị này.");
        }
        finish();
      };
      sequence.finishSpeech = finish;
      window.speechSynthesis.speak(utterance);
      if (sequence.paused) window.speechSynthesis.pause();
    });
  }

  async function runPacedSequence(sequence) {
    for (let index = 0; index < sequence.words.length; index++) {
      await waitUntilResumed(sequence);
      if (sequence.stopped) break;
      $("#read-aloud-status").textContent = `Đang đọc từ ${index + 1} / ${sequence.words.length}`;
      await speakInSequence(sequence.words[index].word, "ja-JP", sequence);
      if (sequence.stopped) break;
      $("#read-aloud-status").textContent = `Tự nhớ nghĩa · ${index + 1} / ${sequence.words.length}`;
      await waitPacedDelay(Number($("#read-aloud-delay").value) * 1000, sequence);
      if (sequence.stopped) break;
      if ($("#read-aloud-vietnamese").checked) {
        $("#read-aloud-status").textContent = `Đang đọc nghĩa tiếng Việt · ${index + 1} / ${sequence.words.length}`;
        await speakInSequence(sequence.words[index].meaning, "vi-VN", sequence);
        if (sequence.stopped) break;
      }
      $("#read-aloud-progress").value = index + 1;
      await waitPacedDelay(350, sequence);
    }
    if (pacedSequence !== sequence) return;
    const completed = !sequence.stopped;
    pacedSequence = null;
    setPacedReadControls(false);
    $("#read-aloud-status").textContent = completed
      ? `Đã đọc xong ${sequence.words.length} từ.`
      : "Đã dừng chế độ nghe từ.";
  }

  function startPacedSequence() {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này chưa hỗ trợ phát âm.");
      return;
    }
    const words = getReviewScopeWords();
    if (!words.length) {
      showToast("Không có từ vựng trong phạm vi đã chọn.");
      return;
    }
    stopPacedSequence(false);
    const sequence = { words, paused: false, stopped: false, index: 0 };
    pacedSequence = sequence;
    $("#read-aloud-progress").max = words.length;
    $("#read-aloud-progress").value = 0;
    setPacedReadControls(true);
    $("#read-aloud-status").textContent = `Bắt đầu đọc ${words.length} từ tiếng Nhật.`;
    runPacedSequence(sequence);
  }

  function togglePacedSequence() {
    const sequence = pacedSequence;
    if (!sequence) return;
    sequence.paused = !sequence.paused;
    if (sequence.paused) {
      window.speechSynthesis.pause();
      sequence.pauseDelay?.();
      setPacedReadControls(true, true);
      $("#read-aloud-status").textContent = "Đã tạm dừng.";
      return;
    }
    window.speechSynthesis.resume();
    sequence.resumeDelay?.();
    sequence.resumeResolver?.();
    sequence.resumeResolver = null;
    setPacedReadControls(true);
    $("#read-aloud-status").textContent = "Đang tiếp tục.";
  }

  function speak(text) {
    if (!("speechSynthesis" in window)) {
      showToast("Trình duyệt này chưa hỗ trợ phát âm. Bạn vẫn có thể nghe Kaiwa trong app.");
      return;
    }
    stopPacedSequence(false);
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "ja-JP";
    utterance.rate = 0.88;
    const japaneseVoice = window.speechSynthesis.getVoices().find(voice => voice.lang.toLowerCase().startsWith("ja"));
    if (japaneseVoice) utterance.voice = japaneseVoice;
    utterance.onerror = () => showToast("Không phát được giọng đọc trên thiết bị này.");
    window.speechSynthesis.speak(utterance);
  }

  function startReview(words = dueWords()) {
    stopPacedSequence(false);
    sessionWords = [...words].sort(() => Math.random() - 0.5);
    cardIndex = 0;
    revealed = false;
    $("#listen-question").classList.add("hidden");
    $("#review-empty").classList.toggle("hidden", sessionWords.length > 0);
    $(".session-bar").classList.toggle("hidden", sessionWords.length === 0);
    $(".flashcard").classList.toggle("hidden", sessionWords.length === 0);
    $(".review-controls").classList.toggle("hidden", sessionWords.length === 0);
    $(".review-side").classList.toggle("hidden", sessionWords.length === 0);
    $("#session-done").textContent = "0";
    $("#session-remaining").textContent = `${sessionWords.length} từ còn lại`;
    $("#session-progress-bar").style.width = "0%";
    setView("review");
    renderCard();
  }

  function renderCard() {
    const word = sessionWords[cardIndex];
    if (!word) return;
    $("#card-position").textContent = `${cardIndex + 1} / ${sessionWords.length}`;
    $("#card-lesson").textContent = word.custom ? "TỪ CỦA BẠN" : `IRODORI · BÀI ${String(word.lesson).padStart(2, "0")}`;
    $("#card-reading").textContent = word.reading;
    $("#card-word").textContent = word.word;
    $("#card-kind").textContent = word.kind || "Từ vựng";
    $("#card-meaning").textContent = revealed ? word.meaning : "Bấm vào thẻ để hiện nghĩa";
    $("#reveal-card").classList.toggle("hidden", revealed);
  }

  function recordAnswer(remembered) {
    const word = sessionWords[cardIndex];
    if (!word) return;
    const item = wordState(word.id);
    const now = new Date();
    if (remembered) {
      const repetitions = (item.repetitions || 0) + 1;
      const days = repetitions === 1 ? 1 : repetitions === 2 ? 3 : repetitions === 3 ? 7 : 14;
      const due = new Date(now);
      due.setDate(due.getDate() + days);
      state.words[word.id] = { repetitions, due: localDate(due) };
      if (!state.learnedLessons.includes(word.lesson)) state.learnedLessons.push(word.lesson);
    } else {
      state.words[word.id] = { repetitions: 0, due: localDate(now) };
    }
    const today = localDate(now);
    if (state.lastStudy !== today) {
      const yesterday = new Date(now);
      yesterday.setDate(yesterday.getDate() - 1);
      state.streak = state.lastStudy === localDate(yesterday) ? state.streak + 1 : 1;
      state.lastStudy = today;
    }
    save();
    cardIndex++;
    revealed = false;
    if (cardIndex < sessionWords.length) renderCard();
    else {
      $("#session-done").textContent = sessionWords.length;
      $("#session-remaining").textContent = "0 từ còn lại";
      $("#session-progress-bar").style.width = "100%";
      showToast("Hoàn thành phiên ôn tập. Bạn làm tốt lắm! ✨");
      sessionWords = [];
      $("#review-empty").classList.remove("hidden");
      $(".session-bar").classList.add("hidden");
      $(".flashcard").classList.add("hidden");
      $(".review-controls").classList.add("hidden");
      $(".review-side").classList.add("hidden");
    }
    const done = cardIndex;
    $("#session-done").textContent = done;
    $("#session-remaining").textContent = `${Math.max(sessionWords.length - done, 0)} từ còn lại`;
    $("#session-progress-bar").style.width = `${sessionWords.length ? done / sessionWords.length * 100 : 100}%`;
  }

  function startListening() {
    const words = allWords();
    if (words.length < 2) {
      showToast("Thêm ít nhất 2 từ để bắt đầu luyện nghe.");
      return;
    }
    listeningWord = words[Math.floor(Math.random() * words.length)];
    const options = [listeningWord];
    while (options.length < Math.min(4, words.length)) {
      const candidate = words[Math.floor(Math.random() * words.length)];
      if (!options.some(option => option.id === candidate.id)) options.push(candidate);
    }
    options.sort(() => Math.random() - 0.5);
    $("#listen-feedback").textContent = "";
    $("#listen-options").innerHTML = options.map(option => `<button class="listen-option" data-answer="${esc(option.id)}">${esc(option.meaning)}</button>`).join("");
    $("#listen-question").classList.remove("hidden");
    speak(listeningWord.reading);
  }

  function openLesson(n) {
    const lesson = lessons.find(item => item.n === Number(n));
    if (!lesson) return;
    $("#review-lesson-filter").value = String(lesson.n);
    renderReviewScope();
    startReview(allWords().filter(word => word.lesson === lesson.n));
  }

  function openDialog() {
    const select = $("#add-word-lesson");
    select.innerHTML = lessons.map(lesson => `<option value="${lesson.n}">Bài ${String(lesson.n).padStart(2, "0")} · ${esc(lesson.topic)}</option>`).join("");
    $("#word-dialog").showModal();
  }

  function openBook(page = 0) {
    const frame = $("#book-frame");
    frame.src = page ? `${media.textbook}#page=${page}` : media.textbook;
    $("#book-dialog").showModal();
  }

  function setDialoguePage(page) {
    if (currentDialogueLesson === null) return;
    const pages = media.dialoguePages[currentDialogueLesson] || [];
    const pageIndex = pages.indexOf(Number(page));
    const pdf = media.dialoguePdfs[currentDialogueLesson];
    if (pageIndex < 0 || !pdf) return;
    $("#dialogue-frame").src = `${pdf}#page=${pageIndex + 1}&toolbar=0&navpanes=0`;
    $("#dialogue-page-tabs").querySelectorAll("[data-dialogue-page]").forEach(button => {
      button.classList.toggle("selected", Number(button.dataset.dialoguePage) === Number(page));
    });
  }

  function openDialogue(n) {
    const lesson = lessons.find(item => item.n === Number(n));
    if (!lesson) return;
    const tracks = media.kaiwa[lesson.n] || [];
    const pages = media.dialoguePages[lesson.n] || [];
    if (!pages.length || !media.dialoguePdfs[lesson.n]) {
      showToast("Chưa có trang lời thoại cho bài này.");
      return;
    }
    currentDialogueLesson = lesson.n;
    $("#dialogue-title").textContent = `Bài ${lessonCode(lesson.n)} · ${lesson.title}`;
    $("#dialogue-audio-list").innerHTML = tracks.map((src, index) => `
      <label class="dialogue-audio-item" for="dialogue-audio-${index}">
        <span>${tracks.length > 1 ? `Phần ${index + 1}` : "Âm thanh hội thoại"}</span>
        <audio id="dialogue-audio-${index}" controls preload="none" src="${esc(src)}"></audio>
      </label>`).join("");
    $("#dialogue-page-tabs").innerHTML = pages.map((page, index) => `
      <button type="button" class="dialogue-page-tab" data-dialogue-page="${page}">Trang giáo trình ${page}</button>`).join("");
    $("#dialogue-audio-list").querySelectorAll("audio").forEach(audio => {
      audio.addEventListener("error", () => showToast("Không đọc được file nghe offline. Hãy kiểm tra thư mục assets/audio."));
    });
    setDialoguePage(pages[0]);
    $("#dialogue-dialog").showModal();
  }

  document.addEventListener("click", event => {
    const nav = event.target.closest("[data-view]");
    if (nav) { event.preventDefault(); setView(nav.dataset.view); }
    const action = event.target.closest("[data-action]");
    if (action?.dataset.action === "start-review") startReview();
    if (action?.dataset.action === "open-book") openBook();
    const bookPage = event.target.closest("[data-open-book-page]");
    if (bookPage) openBook(Number(bookPage.dataset.openBookPage));
    const topic = event.target.closest("[data-topic]");
    if (topic) { currentTopic = topic.dataset.topic; renderLessons(); }
    const kaiwaTopic = event.target.closest("[data-kaiwa-topic]");
    if (kaiwaTopic) { currentKaiwaTopic = kaiwaTopic.dataset.kaiwaTopic; renderKaiwa(); }
    const openKaiwa = event.target.closest("[data-open-kaiwa]");
    if (openKaiwa) {
      currentKaiwaTopic = "Tất cả";
      setView("kaiwa");
      $(`#kaiwa-lesson-${Number(openKaiwa.dataset.openKaiwa)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    const openDialogueButton = event.target.closest("[data-open-dialogue]");
    if (openDialogueButton) openDialogue(openDialogueButton.dataset.openDialogue);
    const dialoguePage = event.target.closest("[data-dialogue-page]");
    if (dialoguePage) setDialoguePage(dialoguePage.dataset.dialoguePage);
    const study = event.target.closest("[data-study-lesson], [data-open-lesson]");
    if (study) openLesson(study.dataset.studyLesson || study.dataset.openLesson);
    const sectionStudy = event.target.closest("[data-study-vocab-section]");
    if (sectionStudy) {
      const [lessonNumber, sectionIndex] = sectionStudy.dataset.studyVocabSection.split(":").map(Number);
      startReview(allWords().filter(word => word.lesson === lessonNumber && word.sectionIndex === sectionIndex));
    }
    const sound = event.target.closest("[data-speak]");
    if (sound) speak(sound.dataset.speak);
    const answer = event.target.closest("[data-answer]");
    if (answer && listeningWord) {
      const correct = answer.dataset.answer === listeningWord.id;
      $("#listen-feedback").textContent = correct ? "Đúng rồi! よくできました。" : `Chưa đúng. Đáp án là: ${listeningWord.meaning}`;
      $("#listen-feedback").className = `listen-feedback ${correct ? "correct" : "incorrect"}`;
      document.querySelectorAll(".listen-option").forEach(option => {
        option.disabled = true;
        if (option.dataset.answer === listeningWord.id) option.classList.add("answer-correct");
        else if (option === answer && !correct) option.classList.add("answer-wrong");
      });
    }
  });

  $("#reveal-card").addEventListener("click", () => { revealed = true; renderCard(); });
  $("#theme-toggle").addEventListener("click", () => {
    currentTheme = currentTheme === "dark" ? "light" : "dark";
    updateTheme(true);
  });
  $("#flashcard").addEventListener("click", event => {
    if (event.target.closest("button")) return;
    revealed = !revealed; renderCard();
  });
  $("#speak-card").addEventListener("click", () => sessionWords[cardIndex] && speak(sessionWords[cardIndex].reading));
  $("#known-card").addEventListener("click", () => recordAnswer(true));
  $("#again-card").addEventListener("click", () => recordAnswer(false));
  $("#start-listening").addEventListener("click", startListening);
  $("#play-question").addEventListener("click", () => listeningWord && speak(listeningWord.reading));
  $("#start-selected-review").addEventListener("click", () => startReview(getReviewScopeWords()));
  $("#review-lesson-filter").addEventListener("change", renderReviewScope);
  $("#read-aloud-start").addEventListener("click", startPacedSequence);
  $("#read-aloud-pause").addEventListener("click", togglePacedSequence);
  $("#read-aloud-stop").addEventListener("click", () => stopPacedSequence());
  $("#review-vocab-results").addEventListener("click", () => {
    const words = getFilteredVocabulary();
    if (!words.length) {
      showToast("Không có từ nào trong danh sách đang lọc.");
      return;
    }
    startReview(words);
  });
  $("#open-add-word").addEventListener("click", openDialog);
  $("#close-dialog").addEventListener("click", () => $("#word-dialog").close());
  $("#cancel-dialog").addEventListener("click", () => $("#word-dialog").close());
  $("#close-book").addEventListener("click", () => $("#book-dialog").close());
  $("#close-dialogue").addEventListener("click", () => $("#dialogue-dialog").close());
  $("#dialogue-dialog").addEventListener("close", () => {
    $("#dialogue-audio-list").querySelectorAll("audio").forEach(audio => audio.pause());
    $("#dialogue-frame").src = "about:blank";
  });
  $("#vocab-search").addEventListener("input", renderVocabulary);
  $("#vocab-lesson-filter").addEventListener("change", renderVocabulary);
  $("#vocab-filter").addEventListener("change", renderVocabulary);
  $("#add-word-form").addEventListener("submit", event => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const word = {
      id: `custom-${Date.now()}`, lesson: Number(form.get("lesson")),
      word: String(form.get("word")).trim(), reading: String(form.get("reading")).trim(),
      meaning: String(form.get("meaning")).trim(), kind: "Từ cá nhân", custom: true
    };
    if (!word.word || !word.reading || !word.meaning) return;
    state.customWords.push(word);
    save();
    event.currentTarget.reset();
    $("#word-dialog").close();
    renderVocabulary();
    showToast("Đã thêm từ mới vào sổ tay.");
  });

  const date = new Intl.DateTimeFormat("vi-VN", { weekday: "long", day: "numeric", month: "long" }).format(new Date());
  updateTheme(false);
  $("#today-label").textContent = date.toLocaleUpperCase("vi-VN");
  populateLessonFilters();
  renderReviewScope();
  renderStats();
  renderLessonPreview();
  renderLessons();
  renderVocabulary();
  if (restoreError) showToast("Không đọc được dữ liệu học cũ; đã mở sổ tay trống.");
  if (themeRestoreError) showToast("Không đọc được tùy chọn giao diện; đang dùng giao diện sáng.");
})();
