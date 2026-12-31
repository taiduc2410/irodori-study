/* Shared helpers for the book launcher, Soumatome and Shinkanzen pages.
   Zero-cost: everything runs offline in the browser (localStorage + existing audio + Web Speech API). */
(() => {
  const THEME_KEY = "irodori-theme-v1";
  const VOICE_KEY = "book-voice-v1";
  let toastTimer = null;

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function toast(message) {
    const el = $("#toast");
    if (!el) return;
    el.textContent = message;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
  }

  function load(key, fallback) {
    try {
      const raw = JSON.parse(localStorage.getItem(key) || "null");
      return raw && typeof raw === "object" ? { ...fallback, ...raw } : { ...fallback };
    } catch {
      return { ...fallback };
    }
  }

  function save(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      toast("Không lưu được tiến độ (bộ nhớ trình duyệt bị chặn).");
    }
  }

  const BACKUP_KEYS = [
    "irodori-note-v1",
    "soumatome-n3-v1",
    "shinkanzen-n3-v1",
    "daily-v2-irodori",
    "daily-v2-soumatome",
    "daily-v2-shinkanzen",
    "daily-last-v2",
    "daily-player-v2",
    "book-voice-v1",
    "irodori-theme-v1"
  ];

  function localDate(date = new Date()) {
    const offset = date.getTimezoneOffset() * 60000;
    return new Date(date.getTime() - offset).toISOString().slice(0, 10);
  }

  // Share one daily study streak across Irodori, Soumatome and Shinkanzen.
  function touchStreak(now = new Date()) {
    try {
      const raw = JSON.parse(localStorage.getItem("irodori-note-v1") || "{}");
      const data = raw && typeof raw === "object" ? raw : {};
      if (!data.history || typeof data.history !== "object") data.history = {};
      const today = localDate(now);
      data.history[today] = (Number(data.history[today]) || 0) + 1;
      if (data.lastStudy !== today) {
        const y = new Date(now);
        y.setDate(y.getDate() - 1);
        const yesterday = localDate(y);
        data.streak = data.lastStudy === yesterday ? (Number(data.streak) || 0) + 1 : 1;
        data.lastStudy = today;
      }
      if (!Array.isArray(data.customWords)) data.customWords = [];
      if (!Array.isArray(data.learnedLessons)) data.learnedLessons = [];
      localStorage.setItem("irodori-note-v1", JSON.stringify(data));
    } catch {}
  }

  function exportAllProgress() {
    const bundle = {};
    for (const key of BACKUP_KEYS) {
      try {
        const val = localStorage.getItem(key);
        if (val !== null) bundle[key] = key === "irodori-theme-v1" ? val : JSON.parse(val);
      } catch {}
    }
    return JSON.stringify({
      app: "Nihongo Study Studio",
      version: 3,
      exportedAt: new Date().toISOString(),
      stores: bundle,
      data: bundle["irodori-note-v1"] || { customWords: [], learnedLessons: [] }
    }, null, 2);
  }

  function importAllProgress(jsonText) {
    const parsed = JSON.parse(jsonText);
    if (parsed?.stores && typeof parsed.stores === "object") {
      for (const key of BACKUP_KEYS) {
        if (Object.hasOwn(parsed.stores, key)) {
          const v = parsed.stores[key];
          localStorage.setItem(key, typeof v === "string" ? v : JSON.stringify(v));
        }
      }
      return;
    }
    const incoming = parsed?.data && typeof parsed.data === "object" ? parsed.data : parsed;
    if (!incoming || typeof incoming !== "object") {
      throw new Error("Tệp sao lưu không đúng định dạng.");
    }
    if (Array.isArray(incoming.customWords) || Array.isArray(incoming.learnedLessons)) {
      localStorage.setItem("irodori-note-v1", JSON.stringify(incoming));
      return;
    }
    throw new Error("Tệp sao lưu không đúng định dạng.");
  }

  /* ---------- Theme (shared across all 3 books) ---------- */
  function getTheme() {
    try {
      const t = localStorage.getItem(THEME_KEY);
      if (t === "dark" || t === "light") return t;
    } catch {}
    return "light";
  }

  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    const dark = theme === "dark";
    const btn = $("#theme-toggle");
    if (btn) {
      btn.setAttribute("aria-pressed", String(dark));
      btn.setAttribute("aria-label", dark ? "Bật giao diện sáng" : "Bật giao diện tối");
      const icon = btn.querySelector(".theme-toggle-icon");
      const label = btn.querySelector(".theme-toggle-label");
      if (icon) icon.textContent = dark ? "☀" : "☾";
      if (label) label.textContent = dark ? "Sáng" : "Tối";
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.content = dark ? "#101216" : "#f5f6f8";
  }

  function initTheme() {
    applyTheme(getTheme());
    $("#theme-toggle")?.addEventListener("click", () => {
      const next = getTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem(THEME_KEY, next); } catch {}
      applyTheme(next);
    });
  }

  /* ---------- Progressive enhancement light-dismiss for <dialog closedby="any"> ---------- */
  function initDialogs() {
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      const isOutside = (e, dialog) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      $$('dialog[closedby="any"]').forEach(dialog => {
        let pressedOutside = false;
        dialog.addEventListener("pointerdown", e => { pressedOutside = isOutside(e, dialog); });
        dialog.addEventListener("pointerup", e => {
          if (pressedOutside && isOutside(e, dialog)) dialog.close();
        });
      });
    }
  }

  /* ---------- Simple view router (hash based) ---------- */
  function initRouter(views, onChange) {
    const show = view => {
      if (!views.includes(view)) view = views[0];
      $$(".view").forEach(s => s.classList.toggle("active", s.id === `view-${view}`));
      $$("[data-view]").forEach(b => b.classList.toggle("active", b.dataset.view === view));
      onChange?.(view);
    };
    document.addEventListener("click", e => {
      const nav = e.target.closest("[data-view]");
      if (!nav) return;
      e.preventDefault();
      const view = nav.dataset.view;
      if (location.hash.slice(1) === view) show(view);
      else location.hash = view;
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
    window.addEventListener("hashchange", () => show(location.hash.slice(1)));
    show(location.hash.slice(1));
    return {
      go(view) {
        if (location.hash.slice(1) === view) show(view);
        else location.hash = view;
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
  }

  const audio = window.StudyAudio;
  const jaVoices = () => audio.getVoicesFor("ja");

  function voiceSettings() {
    return load(VOICE_KEY, { M: "", F: "", N: "", rate: 1 });
  }

  function setVoiceSettings(patch) {
    save(VOICE_KEY, { ...voiceSettings(), ...patch });
  }

  function voiceFor(role = "N") {
    return { voice: audio.pick("ja", voiceSettings()[role], role), pitch: 1 };
  }

  let speakToken = 0;
  let resetLine = null;

  function stopSpeech() {
    speakToken++;
    audio.stop();
    resetLine?.(-1, null, false);
    resetLine = null;
  }

  function speakOnce(text, opts = {}) {
    const settings = voiceSettings();
    const role = opts.role || "N";
    const saved = settings[role];
    return audio.play(text, {
      ...opts,
      role,
      saved,
      forceTts: opts.forceTts ?? Boolean(saved),
      rate: opts.rate || settings.rate,
      onError: toast
    });
  }

  function speak(text, opts = {}) {
    stopSpeech();
    return speakOnce(text, opts);
  }

  async function speakScript(segments, { rate, onLine } = {}) {
    stopSpeech();
    const token = speakToken;
    resetLine = onLine;
    for (let i = 0; i < segments.length; i++) {
      if (token !== speakToken) return false;
      const seg = segments[i];
      onLine?.(i, seg);
      // Match only speaker-specific AI recordings (M/F/N) so speaker roles stay consistent across lines.
      const ok = !seg.text || await speakOnce(seg.text, { role: seg.role, rate, strictRole: true });
      if (token !== speakToken) return false;
      if (!ok) {
        stopSpeech();
        return false;
      }
      await new Promise(resolve => setTimeout(resolve, seg.pause ?? 450));
    }
    if (token !== speakToken) return false;
    resetLine = null;
    onLine?.(-1, null, true);
    return true;
  }

  window.BookCommon = {
    $, $$, esc, shuffle, toast, load, save,
    touchStreak, exportAllProgress, importAllProgress, localDate,
    initTheme, initDialogs, initRouter,
    tts: {
      supported: audio.supported,
      jaVoices, genderOf: audio.genderOf, voiceFor, voiceSettings, setVoiceSettings,
      speak, speakScript, stop: stopSpeech,
      onVoices: audio.onVoices
    }
  };
})();
