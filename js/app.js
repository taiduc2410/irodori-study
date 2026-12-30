(() => {
  const { $, $$, esc, lessonCode, showToast } = window.IrodoriUtils;
  const S = window.IrodoriState;
  const media = window.IRODORI_MEDIA;

  let currentView = "home";
  let currentDialogueLesson = null;
  let editingWordId = null;

  function applyTheme(theme, persist = false) {
    const resolved = S.setTheme(theme, persist, showToast);
    document.documentElement.dataset.theme = resolved;
    const dark = resolved === "dark";
    const toggle = $("#theme-toggle");
    if (toggle) {
      toggle.setAttribute("aria-label", dark ? "Bật giao diện sáng" : "Bật giao diện tối");
      toggle.setAttribute("aria-pressed", String(dark));
      toggle.querySelector(".theme-toggle-icon").textContent = dark ? "☀" : "☾";
      toggle.querySelector(".theme-toggle-label").textContent = dark ? "Sáng" : "Tối";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#101216" : "#f5f6f8";
  }

  function populateLessonFilters() {
    const allCount = S.allWords().length;
    const dueCount = S.dueWords().length;
    const favCount = S.state.favorites.length;
    const options = S.lessons
      .map(lesson => {
        const count = S.allWords().filter(w => w.lesson === lesson.n).length;
        return `<option value="${lesson.n}">Bài ${lessonCode(lesson.n)} · ${esc(lesson.topic)} (${count})</option>`;
      })
      .join("");

    const prevReviewVal = $("#review-lesson-filter").value || "due";
    $("#review-lesson-filter").innerHTML = `
      <option value="due">Cần ôn hôm nay (${dueCount} từ)</option>
      <option value="audio">Có MP3 Nhật &amp; Việt</option>
      <option value="all">Tất cả bài học (${allCount} từ)</option>
      <option value="favorites">Từ đã đánh dấu ★ (${favCount} từ)</option>
      ${options}`;
    $("#review-lesson-filter").value = prevReviewVal;

    const prevVocabVal = $("#vocab-lesson-filter").value || "all";
    $("#vocab-lesson-filter").innerHTML = `<option value="all">Tất cả bài (${allCount})</option>${options}`;
    $("#vocab-lesson-filter").value = prevVocabVal;
  }

  function setView(view) {
    window.DailyStudy?.leave(view);
    currentView = view;
    $$(".view").forEach(section => section.classList.toggle("active", section.id === `view-${view}`));
    $$(".nav-item").forEach(button => button.classList.toggle("active", button.dataset.view === view));
    const names = {
      home: "Tổng quan",
      lessons: "Bài học",
      kaiwa: "Kaiwa",
      review: "Ôn tập",
      vocabulary: "Sổ từ vựng"
    };
    $("#page-crumb").textContent = names[view] || names.home;
    if (view === "home") window.IrodoriHomeView.render();
    if (view === "lessons") window.IrodoriLessonsView.render();
    if (view === "kaiwa") window.IrodoriKaiwaView.render();
    if (view === "review") window.IrodoriReviewView.renderScopeCount();
    if (view === "vocabulary") window.IrodoriVocabularyView.render();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function openReviewWithWords(words, mode = "flashcard") {
    setView("review");
    if (mode === "quiz") window.IrodoriReviewView.startQuiz(words);
    else if (mode === "typing") window.IrodoriReviewView.startTyping(words);
    else window.IrodoriReviewView.startFlashcards(words);
  }

  function openLessonReview(n, mode = "flashcard") {
    const lesson = S.lessons.find(item => item.n === Number(n));
    if (!lesson) return;
    $("#review-lesson-filter").value = String(lesson.n);
    window.IrodoriReviewView.renderScopeCount();
    const words = S.allWords().filter(w => w.lesson === lesson.n);
    openReviewWithWords(words, mode);
  }

  function openWordDialog(wordToEdit = null) {
    editingWordId = wordToEdit ? wordToEdit.id : null;
    const select = $("#add-word-lesson");
    select.innerHTML = S.lessons
      .map(lesson => `<option value="${lesson.n}">Bài ${lessonCode(lesson.n)} · ${esc(lesson.topic)}</option>`)
      .join("");

    const form = $("#add-word-form");
    form.reset();
    $("#word-dialog-title").innerHTML = wordToEdit ? "Chỉnh sửa <em>từ.</em>" : "Thêm từ <em>mới.</em>";
    $("#word-dialog-submit").innerHTML = wordToEdit ? "Cập nhật <span>✓</span>" : "Lưu từ <span>✓</span>";

    if (wordToEdit) {
      form.elements.word.value = wordToEdit.word;
      form.elements.reading.value = wordToEdit.reading;
      form.elements.meaning.value = wordToEdit.meaning;
      form.elements.kind.value = wordToEdit.kind || "Từ cá nhân";
      form.elements.lesson.value = String(wordToEdit.lesson);
    }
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
    $("#dialogue-page-tabs")
      .querySelectorAll("[data-dialogue-page]")
      .forEach(button => {
        button.classList.toggle("selected", Number(button.dataset.dialoguePage) === Number(page));
      });
  }

  function openDialogue(n) {
    const lesson = S.lessons.find(item => item.n === Number(n));
    if (!lesson) return;
    const tracks = media.kaiwa[lesson.n] || [];
    const pages = media.dialoguePages[lesson.n] || [];
    if (!pages.length || !media.dialoguePdfs[lesson.n]) {
      showToast("Chưa có trang lời thoại cho bài này.");
      return;
    }
    currentDialogueLesson = lesson.n;
    $("#dialogue-title").textContent = `Bài ${lessonCode(lesson.n)} · ${lesson.title}`;
    $("#dialogue-audio-list").innerHTML = tracks
      .map(
        (src, index) => `
      <label class="dialogue-audio-item" for="dialogue-audio-${index}">
        <span>${tracks.length > 1 ? `Phần ${index + 1}` : "Âm thanh hội thoại"}</span>
        <audio id="dialogue-audio-${index}" controls preload="none" src="${esc(src)}"></audio>
      </label>`
      )
      .join("");
    $("#dialogue-page-tabs").innerHTML =
      pages
        .map((page, idx) => `<button type="button" class="dialogue-page-tab" data-dialogue-page="${page}">${pages.length > 1 ? `Hội thoại ${idx + 1} · ` : ""}Trang ${page}</button>`)
        .join("") +
      `<button type="button" class="dialogue-page-tab dialogue-full-book-btn" data-open-book-page="${pages[0]}">📖 Mở giáo trình gốc ↗</button>`;

    const rate = window.IrodoriKaiwaView.getPlaybackRate();
    $("#dialogue-audio-list")
      .querySelectorAll("audio")
      .forEach(audio => {
        audio.playbackRate = rate;
        audio.addEventListener("loadedmetadata", () => { audio.playbackRate = rate; });
        audio.addEventListener("error", () => showToast("Không đọc được file nghe offline."));
      });
    setDialoguePage(pages[0]);
    $("#dialogue-dialog").showModal();
  }

  function openSettingsDialog() {
    $("#setting-daily-goal").value = S.state.dailyGoal;
    $("#setting-speech-rate").value = String(S.state.speechRate);
    $("#settings-dialog").showModal();
  }

  function downloadBackup() {
    const blob = new Blob([S.exportBackup()], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `irodori-note-backup-${S.localDate()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast("Đã tải xuống tệp sao lưu tiến độ học.");
  }

  function bindGlobalEvents() {
    document.addEventListener("click", event => {
      const nav = event.target.closest("[data-view]");
      if (nav) {
        event.preventDefault();
        setView(nav.dataset.view);
        return;
      }

      const action = event.target.closest("[data-action]");
      if (action) {
        const act = action.dataset.action;
        if (act === "start-review") openReviewWithWords(S.dueWords().length ? S.dueWords() : S.allWords(), "flashcard");
        if (act === "start-quiz") openReviewWithWords(S.allWords(), "quiz");
        if (act === "start-typing") openReviewWithWords(S.allWords(), "typing");
        if (act === "open-book") openBook();
        if (act === "open-settings") openSettingsDialog();
        return;
      }

      const bookPage = event.target.closest("[data-open-book-page]");
      if (bookPage) { openBook(Number(bookPage.dataset.openBookPage)); return; }

      const topic = event.target.closest("[data-topic]");
      if (topic) { window.IrodoriLessonsView.setTopic(topic.dataset.topic); return; }

      const toggleLesson = event.target.closest("[data-toggle-lesson]");
      if (toggleLesson) {
        const marked = S.toggleLessonLearned(toggleLesson.dataset.toggleLesson, showToast);
        window.IrodoriLessonsView.render();
        showToast(marked ? "Đã đánh dấu hoàn thành bài học ✓" : "Đã bỏ đánh dấu hoàn thành.");
        return;
      }

      const kaiwaTopic = event.target.closest("[data-kaiwa-topic]");
      if (kaiwaTopic) { window.IrodoriKaiwaView.setTopic(kaiwaTopic.dataset.kaiwaTopic); return; }

      const kaiwaSpeed = event.target.closest("[data-kaiwa-speed]");
      if (kaiwaSpeed) { window.IrodoriKaiwaView.setPlaybackRate(kaiwaSpeed.dataset.kaiwaSpeed); return; }

      const openKaiwa = event.target.closest("[data-open-kaiwa]");
      if (openKaiwa) {
        window.IrodoriKaiwaView.setTopic("Tất cả");
        setView("kaiwa");
        $(`#kaiwa-lesson-${Number(openKaiwa.dataset.openKaiwa)}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }

      const openDialogueBtn = event.target.closest("[data-open-dialogue]");
      if (openDialogueBtn) { openDialogue(openDialogueBtn.dataset.openDialogue); return; }

      const dialoguePage = event.target.closest("[data-dialogue-page]");
      if (dialoguePage) { setDialoguePage(dialoguePage.dataset.dialoguePage); return; }

      const studyLesson = event.target.closest("[data-study-lesson], [data-open-lesson]");
      if (studyLesson) {
        openLessonReview(studyLesson.dataset.studyLesson || studyLesson.dataset.openLesson, "flashcard");
        return;
      }

      const quizLesson = event.target.closest("[data-quiz-lesson]");
      if (quizLesson) {
        openLessonReview(quizLesson.dataset.quizLesson, "quiz");
        return;
      }

      const sectionStudy = event.target.closest("[data-study-vocab-section]");
      if (sectionStudy) {
        const [lessonNumber, sectionIndex] = sectionStudy.dataset.studyVocabSection.split(":").map(Number);
        const words = S.allWords().filter(w => w.lesson === lessonNumber && w.sectionIndex === sectionIndex);
        openReviewWithWords(words, "flashcard");
        return;
      }

      const sound = event.target.closest("[data-speak]");
      if (sound) {
        window.IrodoriSpeech.speak(sound.dataset.speak, {
          wordId: sound.dataset.wordId,
          reading: sound.dataset.reading,
          onError: showToast
        });
      }
    });

    document.addEventListener("keydown", event => {
      if (currentView === "review") window.IrodoriReviewView.handleKeydown(event);
    });

    $("#theme-toggle").addEventListener("click", () => {
      applyTheme(S.getTheme() === "dark" ? "light" : "dark", true);
    });

    // Word dialog
    $("#open-add-word").addEventListener("click", () => openWordDialog(null));
    $("#close-dialog").addEventListener("click", () => $("#word-dialog").close());
    $("#cancel-dialog").addEventListener("click", () => $("#word-dialog").close());
    $("#add-word-form").addEventListener("submit", event => {
      event.preventDefault();
      const form = new FormData(event.currentTarget);
      const payload = {
        lesson: Number(form.get("lesson")),
        word: String(form.get("word")).trim(),
        reading: String(form.get("reading")).trim(),
        meaning: String(form.get("meaning")).trim(),
        kind: String(form.get("kind") || "Từ cá nhân").trim()
      };
      if (!payload.word || !payload.reading || !payload.meaning) return;

      if (editingWordId) {
        S.updateCustomWord(editingWordId, payload, showToast);
        showToast("Đã cập nhật từ vựng.");
      } else {
        S.addCustomWord(payload, showToast);
        showToast("Đã thêm từ mới vào sổ tay.");
      }
      editingWordId = null;
      event.currentTarget.reset();
      $("#word-dialog").close();
      populateLessonFilters();
      window.IrodoriVocabularyView.render();
    });

    // Book & Dialogue dialogs
    $("#close-book").addEventListener("click", () => $("#book-dialog").close());
    $("#close-dialogue").addEventListener("click", () => $("#dialogue-dialog").close());
    $("#dialogue-dialog").addEventListener("close", () => {
      $("#dialogue-audio-list").querySelectorAll("audio").forEach(audio => audio.pause());
      $("#dialogue-frame").src = "about:blank";
    });

    // Progressive enhancement light-dismiss fallback when closedby="any" is unsupported
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      document.querySelectorAll('dialog[closedby="any"]').forEach(dialog => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", e => { pressedOutside = isOutside(e, dialog); });
        dialog.addEventListener("pointerup", e => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      });
    }

    // Settings & Backup dialog
    $("#close-settings").addEventListener("click", () => $("#settings-dialog").close());
    $("#settings-form").addEventListener("submit", event => {
      event.preventDefault();
      S.setDailyGoal($("#setting-daily-goal").value, showToast);
      S.setSpeechRate($("#setting-speech-rate").value, showToast);
      $("#settings-dialog").close();
      showToast("Đã lưu cài đặt học tập.");
    });
    $("#btn-export-backup").addEventListener("click", downloadBackup);
    $("#btn-import-backup").addEventListener("click", () => $("#import-backup-file").click());
    $("#import-backup-file").addEventListener("change", async event => {
      const file = event.target.files?.[0];
      if (!file) return;
      try {
        const text = await file.text();
        S.importBackup(text, showToast);
        populateLessonFilters();
        window.IrodoriHomeView.render();
        window.IrodoriVocabularyView.render();
        showToast("Đã khôi phục dữ liệu học tập thành công!");
        $("#settings-dialog").close();
      } catch (err) {
        showToast(err.message || "Không thể đọc tệp sao lưu.");
      }
      event.target.value = "";
    });
  }

  function init() {
    applyTheme(S.getTheme(), false);
    const date = new Intl.DateTimeFormat("vi-VN", {
      weekday: "long",
      day: "numeric",
      month: "long"
    }).format(new Date());
    $("#today-label").textContent = date.toLocaleUpperCase("vi-VN");

    S.subscribe(() => {
      window.IrodoriHomeView.render();
      populateLessonFilters();
      window.IrodoriReviewView.renderScopeCount();
    });

    populateLessonFilters();
    window.IrodoriReviewView.bindEvents();
    window.IrodoriVocabularyView.bindEvents(openWordDialog);
    bindGlobalEvents();

    window.IrodoriHomeView.render();
    window.IrodoriLessonsView.render();
    window.IrodoriVocabularyView.render();
    window.IrodoriReviewView.renderScopeCount();

    if (S.restoreError) showToast("Không đọc được dữ liệu học cũ; đã mở sổ tay trống.");
    if (S.themeRestoreError) showToast("Không đọc được tùy chọn giao diện; đang dùng giao diện sáng.");
  }

  window.IrodoriApp = {
    setView,
    openReviewWithWords,
    openLessonReview
  };

  init();
})();
