(() => {
  const KEY = "irodori-note-v1";
  const THEME_KEY = "irodori-theme-v1";
  const lessons = window.IRODORI_LESSONS || [];

  const baseWords = lessons.flatMap(lesson => [
    ...lesson.words.map((word, index) => ({
      id: `l${lesson.n}-${index}`,
      lesson: lesson.n,
      word: word[0],
      reading: word[1],
      meaning: word[2],
      kind: word[3] || "Từ vựng",
      custom: false
    })),
    ...(lesson.vocabularySections || []).flatMap((section, sectionIndex) =>
      section.words.map((word, index) => ({
        id: `l${lesson.n}-section-${sectionIndex}-${index}`,
        lesson: lesson.n,
        word: word[0],
        reading: word[1],
        meaning: word[2],
        kind: word[3] || "Từ vựng",
        sectionIndex,
        sectionTitle: section.title,
        custom: false
      }))
    )
  ]);

  // Enrich old entries in place. Their IDs, MP3 offsets and review history stay valid.
  const byId = new Map(baseWords.map(w => [w.id, w]));
  (window.IRODORI_A2 || []).forEach(({words}, index) => {
    for (const [id, word, reading, meaning, tags, refs] of words) {
      let entry = byId.get(id);
      if (!entry) {
        entry = {id, word, reading, meaning, lesson:index+1, custom:false,
          kind: tags.includes("title") ? "Tiêu đề" : tags.includes("kanji") ? "Kanji" : "Irodori A2"};
        baseWords.push(entry);
        byId.set(id, entry);
      }
      entry.tags = tags;
      entry.refs = refs;
    }
  });

  const defaultState = {
    words: {},
    customWords: [],
    learnedLessons: [],
    favorites: [],
    dailyGoal: 15,
    history: {},
    streak: 0,
    lastStudy: "",
    speechRate: 0.9,
    jaVoiceURI: "",
    viVoiceURI: ""
  };

  let restoreError = false;
  let state;
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) || "{}");
    state = { ...defaultState, ...raw };
    if (!Array.isArray(state.customWords) || !Array.isArray(state.learnedLessons)) {
      throw new Error("Invalid study data");
    }
    if (!Array.isArray(state.favorites)) state.favorites = [];
    if (!state.history || typeof state.history !== "object") state.history = {};
    if (typeof state.dailyGoal !== "number" || state.dailyGoal < 5) state.dailyGoal = 15;
    if (typeof state.speechRate !== "number" || state.speechRate < 0.5 || state.speechRate > 1.5) state.speechRate = 0.9;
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

  const listeners = new Set();

  function localDate(date = new Date()) {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  }

  function addDays(date, days) {
    const next = new Date(date);
    next.setDate(next.getDate() + days);
    return next;
  }

  function notify() {
    listeners.forEach(fn => fn());
  }

  function save(onError) {
    try {
      localStorage.setItem(KEY, JSON.stringify(state));
    } catch {
      onError?.("Không thể lưu tiến độ. Hãy kiểm tra dung lượng trình duyệt.");
    }
    notify();
  }

  function allWords() {
    return [...baseWords, ...state.customWords];
  }

  function wordState(id) {
    return state.words[id] || {};
  }

  function isDue(id) {
    const item = wordState(id);
    return !item.due || item.due <= localDate();
  }

  function isKnown(id) {
    const item = wordState(id);
    return (item.repetitions || 0) > 0 && !isDue(id);
  }

  function isMastered(id) {
    const item = wordState(id);
    return (item.repetitions || 0) >= 3 && !isDue(id);
  }

  function isFavorite(id) {
    return state.favorites.includes(id);
  }

  function dueWords() {
    return allWords().filter(word => isDue(word.id));
  }

  function computeNextSRS(item, quality) {
    const reps = item.repetitions || 0;
    const ease = typeof item.ease === "number" ? item.ease : 2.5;
    const prevInterval = item.interval || 0;

    if (quality === "again") {
      return { repetitions: 0, interval: 0, ease: Math.max(1.3, ease - 0.2) };
    }
    if (quality === "hard") {
      const interval = reps === 0 ? 1 : Math.max(1, Math.round(prevInterval * 1.2) || 2);
      return { repetitions: Math.max(1, reps), interval, ease: Math.max(1.3, ease - 0.15) };
    }
    if (quality === "easy") {
      const interval = reps === 0 ? 4 : reps === 1 ? 7 : Math.max(7, Math.round(prevInterval * ease * 1.3));
      return { repetitions: reps + 1, interval, ease: Math.min(3.0, ease + 0.15) };
    }
    // "good"
    let interval;
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 3;
    else if (reps === 2) interval = 7;
    else interval = Math.max(10, Math.round(prevInterval * ease));
    return { repetitions: reps + 1, interval, ease };
  }

  function previewNextInterval(wordId, quality) {
    const { interval } = computeNextSRS(wordState(wordId), quality);
    if (interval <= 0) return "Hôm nay";
    if (interval === 1) return "1 ngày";
    return `${interval} ngày`;
  }

  function touchStudyActivity(now = new Date()) {
    const today = localDate(now);
    state.history[today] = (state.history[today] || 0) + 1;
    if (state.lastStudy !== today) {
      const yesterday = localDate(addDays(now, -1));
      state.streak = state.lastStudy === yesterday ? state.streak + 1 : 1;
      state.lastStudy = today;
    }
  }

  function recordReview(word, quality, onError) {
    const now = new Date();
    const next = computeNextSRS(wordState(word.id), quality);
    const due = localDate(addDays(now, next.interval));
    state.words[word.id] = {
      repetitions: next.repetitions,
      interval: next.interval,
      ease: Number(next.ease.toFixed(2)),
      due
    };
    if (quality !== "again" && !state.learnedLessons.includes(word.lesson)) {
      state.learnedLessons.push(word.lesson);
    }
    touchStudyActivity(now);
    save(onError);
  }

  function recordPracticeHit(onError) {
    touchStudyActivity(new Date());
    save(onError);
  }

  function toggleFavorite(id, onError) {
    const idx = state.favorites.indexOf(id);
    if (idx >= 0) state.favorites.splice(idx, 1);
    else state.favorites.push(id);
    save(onError);
    return idx < 0;
  }

  function toggleLessonLearned(lessonNum, onError) {
    const n = Number(lessonNum);
    const idx = state.learnedLessons.indexOf(n);
    if (idx >= 0) state.learnedLessons.splice(idx, 1);
    else state.learnedLessons.push(n);
    save(onError);
    return idx < 0;
  }

  function addCustomWord({ word, reading, meaning, lesson, kind }, onError) {
    const entry = {
      id: `custom-${Date.now()}`,
      lesson: Number(lesson) || 1,
      word: String(word).trim(),
      reading: String(reading).trim(),
      meaning: String(meaning).trim(),
      kind: String(kind || "Từ cá nhân").trim(),
      custom: true
    };
    state.customWords.push(entry);
    save(onError);
    return entry;
  }

  function updateCustomWord(id, { word, reading, meaning, lesson, kind }, onError) {
    const target = state.customWords.find(item => item.id === id);
    if (!target) return null;
    target.word = String(word).trim();
    target.reading = String(reading).trim();
    target.meaning = String(meaning).trim();
    target.lesson = Number(lesson) || 1;
    target.kind = String(kind || "Từ cá nhân").trim();
    save(onError);
    return target;
  }

  function deleteCustomWord(id, onError) {
    const before = state.customWords.length;
    state.customWords = state.customWords.filter(item => item.id !== id);
    delete state.words[id];
    state.favorites = state.favorites.filter(fav => fav !== id);
    if (state.customWords.length !== before) save(onError);
    return state.customWords.length !== before;
  }

  function resetWordProgress(id, onError) {
    delete state.words[id];
    save(onError);
  }

  function setDailyGoal(goal, onError) {
    state.dailyGoal = Math.max(5, Math.min(200, Number(goal) || 15));
    save(onError);
  }

  function setSpeechRate(rate, onError) {
    state.speechRate = Math.max(0.6, Math.min(1.3, Number(rate) || 0.9));
    save(onError);
  }

  function setVoicePrefs({ jaVoiceURI, viVoiceURI }, onError) {
    if (typeof jaVoiceURI === "string") state.jaVoiceURI = jaVoiceURI;
    if (typeof viVoiceURI === "string") state.viVoiceURI = viVoiceURI;
    save(onError);
  }

  function getTodayCount() {
    return state.history[localDate()] || 0;
  }

  function getWeeklyActivity() {
    const today = new Date();
    const dayNames = ["CN", "T2", "T3", "T4", "T5", "T6", "T7"];
    const result = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(today, -i);
      const key = localDate(d);
      result.push({
        date: key,
        label: i === 0 ? "Nay" : dayNames[d.getDay()],
        count: state.history[key] || 0,
        isToday: i === 0
      });
    }
    return result;
  }

  const ALL_STORE_KEYS = [
    "soumatome-n3-v1",
    "shinkanzen-n3-v1",
    "daily-v2-irodori",
    "daily-v2-soumatome",
    "daily-v2-shinkanzen",
    "daily-last-v2",
    "daily-player-v2",
    "book-voice-v1"
  ];

  function exportBackup() {
    const stores = { [KEY]: state };
    for (const k of ALL_STORE_KEYS) {
      try {
        const raw = localStorage.getItem(k);
        if (raw !== null) stores[k] = JSON.parse(raw);
      } catch {}
    }
    return JSON.stringify({
      app: "Irodori Note",
      version: 3,
      exportedAt: new Date().toISOString(),
      data: state,
      stores
    }, null, 2);
  }

  function importBackup(jsonText, onError) {
    const parsed = JSON.parse(jsonText);
    const incoming = parsed?.data && typeof parsed.data === "object"
      ? parsed.data
      : parsed?.stores?.[KEY] && typeof parsed.stores[KEY] === "object"
      ? parsed.stores[KEY]
      : parsed;
    if (!incoming || !Array.isArray(incoming.customWords) || !Array.isArray(incoming.learnedLessons)) {
      throw new Error("Tệp sao lưu không đúng định dạng Irodori Note.");
    }
    state = {
      ...defaultState,
      ...incoming,
      favorites: Array.isArray(incoming.favorites) ? incoming.favorites : [],
      history: incoming.history && typeof incoming.history === "object" ? incoming.history : {}
    };
    if (parsed?.stores && typeof parsed.stores === "object") {
      for (const k of ALL_STORE_KEYS) {
        if (Object.hasOwn(parsed.stores, k)) {
          try { localStorage.setItem(k, JSON.stringify(parsed.stores[k])); } catch {}
        }
      }
    }
    save(onError);
  }

  function getTheme() {
    return currentTheme;
  }

  function setTheme(theme, persist = true, onError) {
    currentTheme = theme === "dark" ? "dark" : "light";
    if (persist) {
      try { localStorage.setItem(THEME_KEY, currentTheme); }
      catch { onError?.("Không thể lưu giao diện. Trình duyệt đang chặn bộ nhớ."); }
    }
    return currentTheme;
  }

  window.IrodoriState = {
    get state() { return state; },
    get restoreError() { return restoreError; },
    get themeRestoreError() { return themeRestoreError; },
    lessons,
    baseWords,
    allWords,
    wordState,
    isDue,
    isKnown,
    isMastered,
    isFavorite,
    dueWords,
    localDate,
    previewNextInterval,
    recordReview,
    recordPracticeHit,
    toggleFavorite,
    toggleLessonLearned,
    addCustomWord,
    updateCustomWord,
    deleteCustomWord,
    resetWordProgress,
    setDailyGoal,
    setSpeechRate,
    setVoicePrefs,
    getTodayCount,
    getWeeklyActivity,
    exportBackup,
    importBackup,
    getTheme,
    setTheme,
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    }
  };
})();
