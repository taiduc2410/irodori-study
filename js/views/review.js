(() => {
  const { $, $$, esc, lessonCode, shuffle, showToast, normalizeJapanese } = window.IrodoriUtils;

  let activeMode = "flashcard"; // flashcard | quiz | typing | listening
  let sessionWords = [];
  let cardIndex = 0;
  let revealed = false;
  let showKana = true;
  let reverseCard = false; // false: JP -> VI, true: VI -> JP

  // Quiz state
  let quizQueue = [];
  let quizIndex = 0;
  let quizScore = 0;
  let quizDirection = "jp-vi"; // jp-vi | vi-jp
  let quizAnswered = false;

  // Typing state
  let typingQueue = [];
  let typingIndex = 0;
  let typingScore = 0;
  let typingChecked = false;
  let typingHintLevel = 0;

  // Listening quiz state
  let listeningWord = null;
  let listeningStreak = 0;

  function getScopeWords() {
    const S = window.IrodoriState;
    const scope = $("#review-lesson-filter")?.value || "all";
    if (scope === "audio") return S.allWords().filter(w => window.StudyAudio.findAiClip(w.word, w.id, "ja-JP", w.reading));
    if (scope === "all") return S.allWords();
    if (scope === "due") return S.dueWords();
    if (scope === "favorites") return S.allWords().filter(w => S.isFavorite(w.id));
    return S.allWords().filter(w => w.lesson === Number(scope));
  }

  function renderScopeCount() {
    const count = getScopeWords().length;
    const el = $("#review-scope-count");
    if (el) el.textContent = `${count} từ trong phạm vi đã chọn`;
  }

  function setMode(mode) {
    activeMode = mode;
    $$("[data-review-mode]").forEach(btn => {
      const isSelected = btn.dataset.reviewMode === mode;
      btn.classList.toggle("selected", isSelected);
      btn.setAttribute("aria-selected", String(isSelected));
    });
    $$(".review-panel").forEach(panel => {
      panel.classList.toggle("hidden", panel.id !== `panel-${mode}`);
    });
    if (mode !== "listening") {
      window.IrodoriSpeech.stopPaced(false);
    }
    if (mode === "quiz" && !quizQueue.length) startQuiz();
    if (mode === "typing" && !typingQueue.length) startTyping();
    if (mode === "listening" && !listeningWord) startListeningQuiz();
  }

  /* ==================== 1. FLASHCARD SRS ==================== */
  function startFlashcards(customWords = null) {
    window.IrodoriSpeech.stopPaced(false);
    const words = customWords !== null ? customWords : getScopeWords();
    sessionWords = shuffle(words);
    cardIndex = 0;
    revealed = false;
    setMode("flashcard");
    renderFlashcardLayout();
    renderCard();
  }

  function renderFlashcardLayout() {
    const empty = sessionWords.length === 0;
    $("#review-empty").classList.toggle("hidden", !empty);
    $("#flashcard-stage").classList.toggle("hidden", empty);
    updateSessionProgress();
  }

  function updateSessionProgress() {
    const total = sessionWords.length;
    const done = Math.min(cardIndex, total);
    $("#session-done").textContent = done;
    $("#session-remaining").textContent = `${Math.max(total - done, 0)} từ còn lại`;
    $("#session-progress-bar").style.width = `${total ? Math.round((done / total) * 100) : 0}%`;
  }

  function renderCard() {
    const S = window.IrodoriState;
    const word = sessionWords[cardIndex];
    if (!word) return;

    $("#card-position").textContent = `${cardIndex + 1} / ${sessionWords.length}`;
    $("#card-lesson").textContent = word.custom ? "TỪ CỦA BẠN" : `IRODORI · BÀI ${lessonCode(word.lesson)}`;
    $("#card-kind").textContent = word.kind || "Từ vựng";

    const favBtn = $("#star-card");
    if (favBtn) {
      const fav = S.isFavorite(word.id);
      favBtn.classList.toggle("active", fav);
      favBtn.textContent = fav ? "★" : "☆";
      favBtn.setAttribute("aria-label", fav ? "Bỏ đánh dấu từ" : "Đánh dấu từ quan trọng");
    }

    if (!reverseCard) {
      // JP -> VI
      $("#card-reading").textContent = showKana || revealed ? word.reading : "•••••";
      $("#card-word").textContent = word.word;
      $("#card-meaning-label").textContent = "NGHĨA TIẾNG VIỆT";
      $("#card-meaning").textContent = revealed ? word.meaning : "Bấm vào thẻ hoặc nhấn Space để hiện nghĩa";
    } else {
      // VI -> JP
      $("#card-reading").textContent = revealed ? word.reading : "NHỚ TỪ TIẾNG NHẬT";
      $("#card-word").textContent = revealed ? word.word : word.meaning;
      $("#card-meaning-label").textContent = revealed ? "NGHĨA TIẾNG VIỆT" : "GỢI Ý";
      $("#card-meaning").textContent = revealed ? word.meaning : "Bấm vào thẻ hoặc nhấn Space để xem đáp án";
    }

    $("#card-meaning").classList.toggle("is-placeholder", !revealed);
    $("#reveal-card").classList.toggle("hidden", revealed);

    // Update SRS interval labels on rating buttons
    ["again", "hard", "good", "easy"].forEach(quality => {
      const span = $(`#rate-${quality}-hint`);
      if (span) span.textContent = S.previewNextInterval(word.id, quality);
    });
  }

  function flipCard() {
    if (!sessionWords[cardIndex]) return;
    revealed = !revealed;
    renderCard();
  }

  function rateCard(quality) {
    const word = sessionWords[cardIndex];
    if (!word) return;
    window.IrodoriState.recordReview(word, quality, showToast);

    // If forgotten ("again"), re-insert a few cards later so user practices it again in this session
    if (quality === "again" && sessionWords.length > 1) {
      const insertAt = Math.min(cardIndex + 4, sessionWords.length);
      sessionWords.splice(insertAt, 0, word);
    }

    cardIndex++;
    revealed = false;
    updateSessionProgress();

    if (cardIndex < sessionWords.length) {
      renderCard();
    } else {
      showToast("Hoàn thành phiên ôn tập! Bạn làm tốt lắm! ✨");
      sessionWords = [];
      renderFlashcardLayout();
    }
  }

  function toggleStarCurrentCard() {
    const word = sessionWords[cardIndex];
    if (!word) return;
    const starred = window.IrodoriState.toggleFavorite(word.id, showToast);
    renderCard();
    showToast(starred ? "Đã đánh dấu ★ từ quan trọng." : "Đã bỏ đánh dấu từ.");
  }

  /* ==================== 2. MULTIPLE CHOICE QUIZ ==================== */
  function startQuiz(customWords = null) {
    const pool = customWords !== null ? customWords : getScopeWords();
    if (!pool.length) {
      showToast("Không có từ trong phạm vi này.");
      return;
    }
    quizQueue = shuffle(pool).slice(0, Math.min(15, pool.length));
    quizIndex = 0;
    quizScore = 0;
    quizAnswered = false;
    setMode("quiz");
    renderQuizQuestion();
  }

  function renderQuizQuestion() {
    const all = window.IrodoriState.allWords();
    const current = quizQueue[quizIndex];
    if (!current) {
      $("#quiz-box").classList.add("hidden");
      $("#quiz-summary").classList.remove("hidden");
      const pct = Math.round((quizScore / quizQueue.length) * 100);
      $("#quiz-final-score").textContent = `${quizScore} / ${quizQueue.length} (${pct}%)`;
      return;
    }

    $("#quiz-box").classList.remove("hidden");
    $("#quiz-summary").classList.add("hidden");
    $("#quiz-progress").textContent = `Câu ${quizIndex + 1} / ${quizQueue.length}`;
    $("#quiz-score-badge").textContent = `Đúng: ${quizScore}`;

    const distractors = shuffle(all.filter(w => w.word !== current.word && w.reading !== current.reading && w.meaning !== current.meaning)).slice(0, 3);
    const options = shuffle([current, ...distractors]);

    const isJpToVi = quizDirection === "jp-vi";
    $("#quiz-prompt-eyebrow").textContent = isJpToVi ? `BÀI ${lessonCode(current.lesson)} · CHỌN NGHĨA ĐÚNG` : `BÀI ${lessonCode(current.lesson)} · CHỌN TỪ TIẾNG NHẬT`;
    $("#quiz-prompt-word").textContent = isJpToVi ? current.word : current.meaning;
    $("#quiz-prompt-reading").textContent = isJpToVi ? current.reading : current.kind;
    $("#quiz-speak-btn").classList.toggle("hidden", !isJpToVi);

    $("#quiz-options").innerHTML = options
      .map(
        (opt, i) => `
      <button type="button" class="quiz-option" data-quiz-answer="${esc(opt.id)}">
        <span class="quiz-option-key">${i + 1}</span>
        <span class="quiz-option-text">
          <b>${esc(isJpToVi ? opt.meaning : opt.word)}</b>
          ${!isJpToVi ? `<small>${esc(opt.reading)}</small>` : ""}
        </span>
      </button>`
      )
      .join("");

    $("#quiz-feedback").textContent = "";
    $("#quiz-feedback").className = "quiz-feedback";
    $("#quiz-next-btn").classList.add("hidden");
    quizAnswered = false;
  }

  function handleQuizAnswer(selectedId, buttonEl) {
    if (quizAnswered) return;
    quizAnswered = true;
    const current = quizQueue[quizIndex];
    const correct = selectedId === current.id;
    window.DailyStudy?.mistake(current.id, !correct);

    if (correct) {
      quizScore++;
      window.IrodoriState.recordPracticeHit(showToast);
      $("#quiz-feedback").textContent = `Chính xác! ${current.word} (${current.reading}) = ${current.meaning}`;
      $("#quiz-feedback").className = "quiz-feedback correct";
    } else {
      $("#quiz-feedback").textContent = `Chưa đúng. Đáp án: ${current.word} (${current.reading}) — ${current.meaning}`;
      $("#quiz-feedback").className = "quiz-feedback incorrect";
    }

    $$("#quiz-options .quiz-option").forEach(btn => {
      btn.disabled = true;
      const item = window.IrodoriState.allWords().find(w => w.id === btn.dataset.quizAnswer);
      if (item) {
        const note = document.createElement("small");
        note.textContent = item.word + " · " + item.reading + " — " + item.meaning;
        btn.append(note);
      }
      if (btn.dataset.quizAnswer === current.id) btn.classList.add("answer-correct");
      else if (btn === buttonEl && !correct) btn.classList.add("answer-wrong");
    });

    $("#quiz-score-badge").textContent = `Đúng: ${quizScore}`;
    $("#quiz-next-btn").classList.remove("hidden");
  }

  /* ==================== 3. TYPING PRACTICE ==================== */
  function startTyping(customWords = null) {
    const pool = customWords !== null ? customWords : getScopeWords();
    if (!pool.length) {
      showToast("Không có từ nào trong phạm vi để luyện gõ.");
      return;
    }
    typingQueue = shuffle(pool).slice(0, Math.min(12, pool.length));
    typingIndex = 0;
    typingScore = 0;
    typingChecked = false;
    typingHintLevel = 0;
    setMode("typing");
    renderTypingQuestion();
  }

  function renderTypingQuestion() {
    const current = typingQueue[typingIndex];
    if (!current) {
      $("#typing-box").classList.add("hidden");
      $("#typing-summary").classList.remove("hidden");
      const pct = Math.round((typingScore / typingQueue.length) * 100);
      $("#typing-final-score").textContent = `${typingScore} / ${typingQueue.length} (${pct}%)`;
      return;
    }

    $("#typing-box").classList.remove("hidden");
    $("#typing-summary").classList.add("hidden");
    $("#typing-progress").textContent = `Câu ${typingIndex + 1} / ${typingQueue.length}`;
    $("#typing-score-badge").textContent = `Đúng: ${typingScore}`;
    $("#typing-lesson-tag").textContent = `BÀI ${lessonCode(current.lesson)} · ${current.kind}`;
    $("#typing-meaning").textContent = current.meaning;
    $("#typing-hint-text").textContent = "";
    $("#typing-feedback").textContent = "";
    $("#typing-feedback").className = "quiz-feedback";

    const input = $("#typing-input");
    input.value = "";
    input.disabled = false;
    input.focus();

    $("#typing-check-btn").classList.remove("hidden");
    $("#typing-next-btn").classList.add("hidden");
    typingChecked = false;
    typingHintLevel = 0;
  }

  function checkTypingAnswer() {
    if (typingChecked) {
      typingIndex++;
      renderTypingQuestion();
      return;
    }
    const current = typingQueue[typingIndex];
    if (!current) return;
    const raw = $("#typing-input").value;
    const normalized = normalizeJapanese(raw);
    if (!normalized) {
      showToast("Hãy nhập cách đọc (hiragana/katakana) hoặc chữ Kanji.");
      return;
    }

    const expectedWord = normalizeJapanese(current.word);
    const expectedReading = normalizeJapanese(current.reading);
    const isCorrect = normalized === expectedWord || normalized === expectedReading;

    typingChecked = true;
    $("#typing-input").disabled = true;
    $("#typing-check-btn").classList.add("hidden");
    $("#typing-next-btn").classList.remove("hidden");

    if (isCorrect) {
      typingScore++;
      window.IrodoriState.recordPracticeHit(showToast);
      $("#typing-feedback").textContent = `Chính xác! ${current.word} (${current.reading})`;
      $("#typing-feedback").className = "quiz-feedback correct";
      window.IrodoriSpeech.speak(current.word, { wordId: current.id, onError: showToast });
    } else {
      $("#typing-feedback").textContent = `Đáp án đúng: ${current.word} (${current.reading})`;
      $("#typing-feedback").className = "quiz-feedback incorrect";
    }
    $("#typing-score-badge").textContent = `Đúng: ${typingScore}`;
  }

  function giveTypingHint() {
    const current = typingQueue[typingIndex];
    if (!current || typingChecked) return;
    typingHintLevel++;
    const kana = current.reading || current.word;
    const revealChars = Math.min(kana.length, typingHintLevel * 2);
    const masked = kana.slice(0, revealChars) + "○".repeat(Math.max(0, kana.length - revealChars));
    $("#typing-hint-text").textContent = `Gợi ý cách đọc: ${masked}`;
  }

  /* ==================== 4. LISTENING QUIZ & PACED AUDIO ==================== */
  function startListeningQuiz() {
    const pool = getScopeWords();
    const all = window.IrodoriState.allWords();
    if (pool.length < 1 || all.length < 4) {
      showToast("Cần ít nhất 4 từ để bắt đầu luyện nghe.");
      return;
    }
    listeningWord = pool[Math.floor(Math.random() * pool.length)];
    const distractors = shuffle(all.filter(w => w.word !== listeningWord.word && w.reading !== listeningWord.reading && w.meaning !== listeningWord.meaning)).slice(0, 3);
    const options = shuffle([listeningWord, ...distractors]);

    $("#listen-feedback").textContent = "";
    $("#listen-feedback").className = "listen-feedback";
    $("#listen-options").innerHTML = options
      .map(option => `<button type="button" class="listen-option" data-listen-answer="${esc(option.id)}">${esc(option.meaning)}</button>`)
      .join("");
    $("#listen-question").classList.remove("hidden");
    $("#listen-streak").textContent = `Chuỗi đúng: ${listeningStreak}`;
    window.IrodoriSpeech.speak(listeningWord.word, { wordId: listeningWord.id, onError: showToast });
  }

  function handleListeningAnswer(selectedId, btnEl) {
    if (!listeningWord) return;
    const correct = selectedId === listeningWord.id;
    window.DailyStudy?.mistake(listeningWord.id, !correct);
    if (correct) {
      listeningStreak++;
      window.IrodoriState.recordPracticeHit(showToast);
    } else {
      listeningStreak = 0;
    }
    $("#listen-streak").textContent = `Chuỗi đúng: ${listeningStreak}`;
    $("#listen-feedback").textContent = correct
      ? `Đúng rồi! ${listeningWord.word} (${listeningWord.reading}) — よくできました。`
      : `Chưa đúng. Đáp án: ${listeningWord.word} (${listeningWord.reading}) = ${listeningWord.meaning}`;
    $("#listen-feedback").className = `listen-feedback ${correct ? "correct" : "incorrect"}`;

    $$("#listen-options .listen-option").forEach(opt => {
      opt.disabled = true;
      if (opt.dataset.listenAnswer === listeningWord.id) opt.classList.add("answer-correct");
      else if (opt === btnEl && !correct) opt.classList.add("answer-wrong");
    });
  }

  function startPacedListening() {
    const words = getScopeWords();
    const scopeSelect = $("#review-lesson-filter");
    const scopeLabel = scopeSelect?.options?.[scopeSelect.selectedIndex]?.text || "Luyện nghe từ vựng";
    const audioEl = $("#paced-audio-player");

    window.IrodoriSpeech.startPaced(
      words,
      {
        audioEl,
        scopeLabel,
        getDelaySeconds: () => Number($("#read-aloud-delay").value) || 5,
        getRepeatJa: () => Number($("#read-aloud-repeat-ja")?.value) || 1,
        getPlaybackRate: () => Number($("#read-aloud-speed")?.value) || 1,
        getSleepMinutes: () => Number($("#read-aloud-sleep")?.value) || 0,
        shouldReadVietnamese: () => $("#read-aloud-vietnamese").checked,
        shouldLoop: () => $("#read-aloud-loop")?.checked
      },
      {
        onError: showToast,
        onTrackReady: ready => {
          $("#paced-audio-wrap")?.classList.toggle("hidden", !ready);
        },
        onSleepRemain: text => {
          const box = $("#sleep-countdown");
          const val = $("#sleep-countdown-val");
          if (!box || !val) return;
          box.classList.toggle("hidden", !text);
          val.textContent = text;
        },
        onControlsChange: (active, paused) => {
          $("#read-aloud-start").disabled = active;
          $("#read-aloud-pause").disabled = !active;
          $("#read-aloud-stop").disabled = !active;
          $("#read-aloud-pause").textContent = paused ? "▶ Tiếp tục" : "⏸ Tạm dừng";
        },
        onProgress: (done, total) => {
          $("#read-aloud-progress").max = total;
          $("#read-aloud-progress").value = done;
        },
        onStatus: msg => {
          $("#read-aloud-status").textContent = msg;
        },
        onWord: (word, index, total, showMeaning) => {
          const preview = $("#paced-now-playing");
          if (!preview) return;
          preview.classList.remove("hidden");
          $("#paced-word-jp").textContent = word.word;
          $("#paced-word-kana").textContent = word.reading;
          $("#paced-word-vi").textContent = showMeaning ? word.meaning : "… tự nhớ nghĩa …";
        },
        onStop: () => {
          $("#sleep-countdown")?.classList.add("hidden");
          $("#read-aloud-status").textContent = "Đã dừng chế độ nghe nền.";
        },
        onComplete: (completed, total) => {
          $("#sleep-countdown")?.classList.add("hidden");
          $("#read-aloud-status").textContent = completed
            ? `Đã nghe xong ${total} từ.`
            : "Đã dừng chế độ nghe nền.";
        }
      }
    );
  }

  function bindEvents() {
    $$("[data-review-mode]").forEach(btn => {
      btn.addEventListener("click", () => setMode(btn.dataset.reviewMode));
    });

    $("#review-lesson-filter").addEventListener("change", () => {
      renderScopeCount();
      if (activeMode === "quiz") startQuiz();
      else if (activeMode === "typing") startTyping();
    });

    $("#start-selected-review").addEventListener("click", () => {
      if (activeMode === "flashcard") startFlashcards();
      else if (activeMode === "quiz") startQuiz();
      else if (activeMode === "typing") startTyping();
      else startListeningQuiz();
    });

    // Flashcard controls
    $("#reveal-card").addEventListener("click", () => { revealed = true; renderCard(); });
    $("#flashcard").addEventListener("click", event => {
      if (event.target.closest("button")) return;
      flipCard();
    });
    $("#speak-card").addEventListener("click", () => {
      const w = sessionWords[cardIndex];
      if (w) window.IrodoriSpeech.speak(w.word, { wordId: w.id, onError: showToast });
    });
    $("#star-card").addEventListener("click", toggleStarCurrentCard);
    $("#toggle-kana").addEventListener("click", () => {
      showKana = !showKana;
      $("#toggle-kana").classList.toggle("selected", showKana);
      $("#toggle-kana").textContent = showKana ? "Hiện cách đọc" : "Ẩn cách đọc";
      renderCard();
    });
    $("#toggle-reverse").addEventListener("click", () => {
      reverseCard = !reverseCard;
      $("#toggle-reverse").classList.toggle("selected", reverseCard);
      $("#toggle-reverse").textContent = reverseCard ? "Việt → Nhật" : "Nhật → Việt";
      revealed = false;
      renderCard();
    });

    $$("[data-rate]").forEach(btn => {
      btn.addEventListener("click", () => rateCard(btn.dataset.rate));
    });

    // Quiz controls
    $("#quiz-direction").addEventListener("change", e => {
      quizDirection = e.target.value;
      startQuiz();
    });
    $("#quiz-speak-btn").addEventListener("click", () => {
      const current = quizQueue[quizIndex];
      if (current) window.IrodoriSpeech.speak(current.word, { wordId: current.id, onError: showToast });
    });
    $("#quiz-options").addEventListener("click", e => {
      const btn = e.target.closest("[data-quiz-answer]");
      if (btn) handleQuizAnswer(btn.dataset.quizAnswer, btn);
    });
    $("#quiz-next-btn").addEventListener("click", () => {
      quizIndex++;
      renderQuizQuestion();
    });
    $("#quiz-restart-btn").addEventListener("click", () => startQuiz());

    // Typing controls
    $("#typing-form").addEventListener("submit", e => {
      e.preventDefault();
      checkTypingAnswer();
    });
    $("#typing-hint-btn").addEventListener("click", giveTypingHint);
    $("#typing-skip-btn").addEventListener("click", () => {
      const current = typingQueue[typingIndex];
      if (current && !typingChecked) {
        typingChecked = true;
        $("#typing-input").disabled = true;
        $("#typing-feedback").textContent = `Đáp án: ${current.word} (${current.reading})`;
        $("#typing-feedback").className = "quiz-feedback incorrect";
        $("#typing-check-btn").classList.add("hidden");
        $("#typing-next-btn").classList.remove("hidden");
      }
    });
    $("#typing-next-btn").addEventListener("click", () => {
      typingIndex++;
      renderTypingQuestion();
    });
    $("#typing-restart-btn").addEventListener("click", () => startTyping());

    // Listening controls
    $("#start-listening").addEventListener("click", startListeningQuiz);
    $("#play-question").addEventListener("click", () => {
      if (listeningWord) window.IrodoriSpeech.speak(listeningWord.word, { wordId: listeningWord.id, onError: showToast });
    });
    $("#listen-options").addEventListener("click", e => {
      const btn = e.target.closest("[data-listen-answer]");
      if (btn) handleListeningAnswer(btn.dataset.listenAnswer, btn);
    });
    $("#read-aloud-start").addEventListener("click", startPacedListening);
    $("#read-aloud-pause").addEventListener("click", () => window.IrodoriSpeech.togglePaced());
    $("#read-aloud-stop").addEventListener("click", () => window.IrodoriSpeech.stopPaced(true));
    $("#read-aloud-loop")?.addEventListener("change", e => {
      window.IrodoriSpeech.setPacedLoop(e.target.checked);
    });
    $("#read-aloud-speed")?.addEventListener("change", e => {
      window.IrodoriSpeech.setPacedRate(e.target.value);
    });
  }

  function handleKeydown(event) {
    if (activeMode !== "flashcard" || !sessionWords[cardIndex]) return;
    if (event.target.matches("input, textarea, select")) return;
    if (event.code === "Space") {
      event.preventDefault();
      flipCard();
    } else if (event.key === "1") {
      rateCard("again");
    } else if (event.key === "2") {
      rateCard("hard");
    } else if (event.key === "3") {
      rateCard("good");
    } else if (event.key === "4") {
      rateCard("easy");
    } else if (event.key.toLowerCase() === "s") {
      const w = sessionWords[cardIndex];
      window.IrodoriSpeech.speak(w.word, { wordId: w.id, onError: showToast });
    } else if (event.key.toLowerCase() === "f") {
      toggleStarCurrentCard();
    }
  }

  window.IrodoriReviewView = {
    bindEvents,
    renderScopeCount,
    setMode,
    startFlashcards,
    startQuiz,
    startTyping,
    handleKeydown
  };
})();
