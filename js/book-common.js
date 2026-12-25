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

  /* ---------- Reuse existing offline AI Neural MP3 bundle when available ---------- */
  const aiBundleCache = new Map();
  let sharedAudioEl = null;
  let sharedBlobUrl = null;
  let sharedStopWatch = null;

  function stopSharedAudio() {
    if (!sharedAudioEl) return;
    if (sharedStopWatch) {
      sharedAudioEl.removeEventListener("timeupdate", sharedStopWatch);
      sharedStopWatch = null;
    }
    sharedAudioEl.pause();
  }

  async function tryPlayPrebundledAi(text, rate = 1) {
    const catalog = window.IRODORI_VOCAB_AUDIO;
    if (!catalog || !text) return false;
    const entry = catalog.text?.[text] || catalog.text?.[String(text).trim()];
    if (!entry) return false;
    const [lessonNum, offset, length, durMs, startMs] = entry;
    const url = catalog.bundles?.[lessonNum];
    if (!url) return false;

    if (!sharedAudioEl) {
      sharedAudioEl = new Audio();
      sharedAudioEl.preload = "auto";
    }
    stopSharedAudio();

    try {
      let buf = aiBundleCache.get(lessonNum);
      if (!buf) {
        const res = await fetch(`${url}?v2`);
        if (!res.ok) throw new Error("fetch failed");
        buf = await res.arrayBuffer();
        aiBundleCache.set(lessonNum, buf);
      }
      const slice = buf.slice(offset, offset + length);
      if (sharedBlobUrl) URL.revokeObjectURL(sharedBlobUrl);
      sharedBlobUrl = URL.createObjectURL(new Blob([slice], { type: "audio/mpeg" }));
      sharedAudioEl.src = sharedBlobUrl;
      sharedAudioEl.playbackRate = rate;
      await sharedAudioEl.play();
      return true;
    } catch {
      // Fallback for file:// where fetch() is blocked by CORS
      try {
        const startSec = (startMs || 0) / 1000;
        const endSec = startSec + (durMs || 1500) / 1000;
        sharedAudioEl.src = url;
        sharedAudioEl.playbackRate = rate;
        await new Promise((resolve, reject) => {
          sharedAudioEl.addEventListener("loadedmetadata", () => {
            sharedAudioEl.currentTime = startSec;
            resolve();
          }, { once: true });
          sharedAudioEl.addEventListener("error", reject, { once: true });
          sharedAudioEl.load();
        });
        sharedStopWatch = () => {
          if (sharedAudioEl.currentTime >= endSec - 0.02) stopSharedAudio();
        };
        sharedAudioEl.addEventListener("timeupdate", sharedStopWatch);
        await sharedAudioEl.play();
        return true;
      } catch {
        return false;
      }
    }
  }

  /* ---------- Japanese TTS (Web Speech API, free & offline-capable) ---------- */
  const FEMALE = ["nanami", "kyoko", "haruka", "ayumi", "sayaka", "mayu", "aoi", "shiori", "o-ren", "female", "mizuki", "hikari", "misaki"];
  const MALE = ["keita", "otoya", "ichiro", "daichi", "naoki", "hattori", "male", "takumi", "kenji", "show"];
  let voiceCache = [];
  const voiceListeners = new Set();
  const ttsSupported = "speechSynthesis" in window;

  function refreshVoices() {
    if (!ttsSupported) return [];
    const list = window.speechSynthesis.getVoices() || [];
    if (list.length) {
      voiceCache = list;
      voiceListeners.forEach(fn => fn());
    }
    return voiceCache;
  }
  if (ttsSupported) {
    refreshVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
  }

  function jaVoices() {
    const list = voiceCache.length ? voiceCache : refreshVoices();
    const score = v => {
      const n = (v.name || "").toLowerCase();
      let s = 0;
      if (n.includes("natural") || n.includes("online")) s += 40;
      if (n.includes("nanami") || n.includes("keita")) s += 30;
      if (n.includes("google")) s += 20;
      return s;
    };
    return list
      .filter(v => (v.lang || "").toLowerCase().replace("_", "-").startsWith("ja"))
      .sort((a, b) => score(b) - score(a));
  }

  const genderOf = v => {
    const n = (v?.name || "").toLowerCase();
    if (MALE.some(k => n.includes(k))) return "M";
    if (FEMALE.some(k => n.includes(k))) return "F";
    return "?";
  };

  function voiceSettings() {
    return load(VOICE_KEY, { M: "", F: "", N: "", rate: 1 });
  }

  function setVoiceSettings(patch) {
    save(VOICE_KEY, { ...voiceSettings(), ...patch });
  }

  /* Returns { voice, pitch } for a speaker role: "M" male, "F" female, "N" narrator */
  function voiceFor(role = "N") {
    const all = jaVoices();
    const saved = voiceSettings();
    const byUri = uri => all.find(v => v.voiceURI === uri || v.name === uri);
    if (saved[role] && byUri(saved[role])) return { voice: byUri(saved[role]), pitch: 1 };
    const males = all.filter(v => genderOf(v) === "M");
    const females = all.filter(v => genderOf(v) !== "M");
    if (role === "M") {
      if (males.length) return { voice: males[0], pitch: 1 };
      return { voice: all[0] || null, pitch: 0.72 };
    }
    if (role === "F") {
      if (females.length) return { voice: females[0], pitch: 1.06 };
      return { voice: all[0] || null, pitch: 1.24 };
    }
    if (females.length > 1) return { voice: females[1], pitch: 1 };
    return { voice: females[0] || all[0] || null, pitch: 0.96 };
  }

  let speakToken = 0;

  function stopSpeech() {
    speakToken++;
    stopSharedAudio();
    if (ttsSupported) window.speechSynthesis.cancel();
  }

  function speakOnce(text, { role = "N", rate } = {}) {
    return new Promise(resolve => {
      if (!ttsSupported || !text) return resolve(false);
      const u = new SpeechSynthesisUtterance(text);
      const { voice, pitch } = voiceFor(role);
      u.lang = "ja-JP";
      if (voice) u.voice = voice;
      u.pitch = pitch;
      u.rate = Number(rate || voiceSettings().rate || 1);
      let finished = false;
      const done = ok => {
        if (finished) return;
        finished = true;
        clearTimeout(guard);
        resolve(ok);
      };
      const guard = setTimeout(() => done(true), (String(text).length * 260) / u.rate + 4000);
      u.onend = () => done(true);
      u.onerror = () => done(false);
      window.speechSynthesis.speak(u);
    });
  }

  function wait(ms, token) {
    return new Promise(resolve => {
      const id = setTimeout(resolve, ms);
      if (token !== speakToken) { clearTimeout(id); resolve(); }
    });
  }

  /* Speak one text now: tries prebundled AI audio first (if single word/sentence matches), else browser TTS */
  async function speak(text, opts = {}) {
    stopSpeech();
    const rate = Number(opts.rate || voiceSettings().rate || 1);
    if (!opts.forceTts && await tryPlayPrebundledAi(text, rate)) {
      return true;
    }
    if (!ttsSupported) {
      toast("Trình duyệt chưa hỗ trợ giọng đọc tiếng Nhật.");
      return false;
    }
    if (!jaVoices().length) toast("Thiết bị chưa có giọng tiếng Nhật – hãy cài giọng 日本語 trong cài đặt hệ thống.");
    return speakOnce(text, { ...opts, rate });
  }

  /* Speak a multi-segment script: [{ role, text, pause, meta }] ; calls onLine(index, seg) ; resolves true if completed */
  async function speakScript(segments, { rate, onLine } = {}) {
    stopSpeech();
    const token = speakToken;
    if (!ttsSupported) {
      toast("Trình duyệt chưa hỗ trợ giọng đọc tiếng Nhật.");
      return false;
    }
    if (!jaVoices().length) toast("Thiết bị chưa có giọng tiếng Nhật – hãy cài giọng 日本語 trong cài đặt hệ thống.");
    for (let i = 0; i < segments.length; i++) {
      if (token !== speakToken) return false;
      const seg = segments[i];
      onLine?.(i, seg);
      if (seg.text) await speakOnce(seg.text, { role: seg.role, rate });
      if (token !== speakToken) return false;
      await wait(seg.pause ?? 450, token);
    }
    onLine?.(-1, null);
    return token === speakToken;
  }

  window.BookCommon = {
    $, $$, esc, shuffle, toast, load, save,
    initTheme, initDialogs, initRouter,
    tts: {
      supported: ttsSupported,
      jaVoices, genderOf, voiceFor, voiceSettings, setVoiceSettings,
      speak, speakScript, stop: stopSpeech,
      onVoices(fn) { voiceListeners.add(fn); return () => voiceListeners.delete(fn); }
    }
  };
})();
