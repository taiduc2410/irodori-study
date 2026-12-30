// Shared by all books. Each request owns its clip, late voice lookup and utterance.
(() => {
  const synth = window.speechSynthesis;
  const supported = !!(synth?.getVoices && synth.speak && window.SpeechSynthesisUtterance);
  const listeners = new Set();
  const bundles = new Map();
  let active = null;
  let player = null;

  function refreshVoices() {
    try { return supported ? Array.from(synth.getVoices()) : []; }
    catch { return []; }
  }

  function changed() {
    const voices = refreshVoices();
    listeners.forEach(fn => fn(voices));
  }
  if (supported) {
    refreshVoices(); // Start discovery before the first tap.
    if (synth.addEventListener) synth.addEventListener("voiceschanged", changed);
    else synth.onvoiceschanged = changed;
    window.addEventListener("pageshow", changed);
    window.addEventListener("online", changed);
    window.addEventListener("offline", changed);
  }

  function score(v) {
    const name = v.name || "";
    return (v.localService ? 100 : 0) +
      (/premium|enhanced|natural|neural|高品質/i.test(name) ? 30 : 0) +
      (/nanami|keita|hoaimy|namminh|google/i.test(name) ? 10 : 0);
  }

  function getVoicesFor(prefix) {
    const match = prefix === "ja" ? /^ja(?:[-_]jp)?$/i : /^vi(?:[-_]vn)?$/i;
    return refreshVoices()
      .filter(v => match.test(v.lang) && (navigator.onLine !== false || v.localService !== false))
      .sort((a, b) => score(b) - score(a));
  }

  function genderOf(v) {
    const name = v?.name || "";
    if (/nanami|kyoko|kyōko|haruka|ayumi|sayaka|mayu|aoi|shiori|o-ren|female|mizuki|hikari|misaki|女性|きょうこ/i.test(name)) return "F";
    if (/keita|otoya|ichiro|daichi|naoki|hattori|\bmale\b|takumi|kenji|男性|おとや/i.test(name)) return "M";
    return "?";
  }

  function pick(prefix, saved, role) {
    const voices = getVoicesFor(prefix);
    const exact = saved && voices.find(v => v.voiceURI === saved || v.name === saved);
    if (exact) return exact;
    if (role === "M" || role === "F") {
      const match = voices.find(v => genderOf(v) === role);
      if (match) return match;
      const unknown = voices.filter(v => genderOf(v) === "?");
      if (unknown.length) return unknown[role === "F" && unknown.length > 1 ? 1 : 0];
    }
    return voices[0] || null;
  }

  function stop() {
    const job = active;
    active = null;
    job?.cancel?.();
  }

  // No await before speak() on an already populated list (Safari tap activation).
  function say(job, text, { lang, role, saved, rate, onError }) {
    const vi = lang === "vi-VN";
    const missing = vi
      ? "Thiếu giọng tiếng Việt. Hãy cài giọng Tiếng Việt rồi thử lại."
      : "Chưa có giọng Nhật. Hãy tải giọng 日本語 (ja-JP) trong cài đặt thiết bị rồi nhấn nghe lại.";
    if (!supported) {
      onError?.("Trình duyệt chưa hỗ trợ đọc văn bản. Bạn vẫn có thể nghe các bản MP3.");
      return Promise.resolve(false);
    }
    return new Promise(resolve => {
      let poll, timer, utterance;
      function clear() {
        clearInterval(poll);
        clearTimeout(timer);
        listeners.delete(tryVoice);
      }
      function finish(ok, message) {
        if (!job.cancel) return;
        clear();
        job.cancel = null;
        if (utterance) utterance.onend = utterance.onerror = null;
        resolve(ok);
        if (message) onError?.(message);
      }
      job.cancel = () => {
        finish(false);
        if (utterance) synth.cancel();
      };
      function tryVoice() {
        if (active !== job || utterance) return;
        const voice = pick(vi ? "vi" : "ja", saved, role);
        if (!voice) return;
        clear();
        const failed = "Không phát được giọng " + (vi ? "Việt" : "Nhật") + ". Hãy nhấn nghe lại hoặc tải giọng trên thiết bị.";
        try {
          utterance = new SpeechSynthesisUtterance(text);
          utterance.lang = lang;
          utterance.voice = voice;
          utterance.pitch = 1;
          utterance.rate = rate;
          utterance.onend = () => finish(true);
          utterance.onerror = () => finish(false, failed);
          timer = setTimeout(() => {
            finish(false, failed);
            synth.cancel();
          }, 6000 + text.length * 450 / rate);
          if (synth.paused) synth.resume?.();
          synth.speak(utterance);
        } catch { finish(false, failed); }
      }
      listeners.add(tryVoice);
      poll = setInterval(tryVoice, 100); // Some iOS versions never emit voiceschanged.
      timer = setTimeout(() => finish(false, missing), 1800);
      tryVoice();
    });
  }

  async function fetchArrayBuffer(url) {
    const res = await fetch(url + (url.includes("?") ? "&" : "?") + "v2");
    if (!res.ok) throw new Error("HTTP " + res.status);
    return res.arrayBuffer();
  }

  function getBundleUrl(n) {
    return window.IRODORI_VOCAB_AUDIO?.bundles?.[n] || window.BOOKS_AI_AUDIO?.bundles?.[n] || "";
  }

  function loadBundle(n) {
    if (!bundles.has(n)) {
      const url = getBundleUrl(n);
      if (!url) throw new Error("Missing bundle");
      bundles.set(n, fetchArrayBuffer(url).catch(err => {
        bundles.delete(n);
        throw err;
      }));
    }
    return bundles.get(n);
  }

  function findAiClip(text, wordId, lang = "ja-JP", reading, roleOpts) {
    const catalog = window.IRODORI_VOCAB_AUDIO;
    const books = window.BOOKS_AI_AUDIO;
    if (!catalog && !books) return null;
    const role = typeof roleOpts === "string" ? roleOpts : roleOpts?.role;
    const strictRole = Boolean(roleOpts?.strictRole);

    // A custom word may share kanji with a different reading. Never borrow by spelling alone.
    if (lang === "vi-VN") {
      if (reading) return null;
      return wordId ? (catalog?.vi?.[wordId] || books?.vi?.[wordId] || null) : null;
    }

    const key = String(text ?? "").trim();
    if (!key) return null;

    if (strictRole && (role === "M" || role === "F" || role === "N")) {
      return books?.roleText?.[`${role}::${key}`] || null;
    }

    if (wordId) {
      const knownReading = books?.readings?.[wordId];
      if (reading && knownReading && reading !== knownReading) return null;
      if ((role === "M" || role === "F" || role === "N") && books?.roleText?.[`${role}::${key}`]) {
        return books.roleText[`${role}::${key}`];
      }
      if (catalog?.ja?.[wordId]) return catalog.ja[wordId];
      if (books?.ja?.[wordId]) return books.ja[wordId];
      if (!reading || !/^(jf-z-|io-)/.test(wordId)) return null;
    }

    if ((role === "M" || role === "F" || role === "N") && books?.roleText?.[`${role}::${key}`]) {
      if (reading && books?.wordReading?.[`${key}||${reading}`]) {
        return books.wordReading[`${key}||${reading}`];
      }
      return books.roleText[`${role}::${key}`];
    }

    if (reading) {
      if (books?.wordReading?.[`${key}||${reading}`]) return books.wordReading[`${key}||${reading}`];
      const clip = catalog?.text?.[key];
      const kanaClip = catalog?.text?.[reading];
      if (Array.isArray(clip) && kanaClip && kanaClip[0] === clip[0] && kanaClip[1] === clip[1]) {
        return clip;
      }
      return null;
    }

    const clip = catalog?.text?.[key] || books?.text?.[key];
    return Array.isArray(clip) ? clip : null;
  }

  async function playClip(job, entry, rate) {
    const [lesson, offset, size, duration, start] = entry;
    const file = location.protocol === "file:";
    const begin = start / 1000;
    const end = (start + duration) / 1000;
    if (!player) player = new Audio();
    const audio = player;
    let url;
    if (file) {
      // Direct file access can block fetch. Limit the native player to the requested clip.
      const bundleUrl = getBundleUrl(lesson);
      if (!bundleUrl) throw new Error("Missing bundle");
      url = bundleUrl + "#t=" + begin + "," + end;
    } else {
      const buf = await loadBundle(lesson);
      if (active !== job) return false;
      if (offset + size > buf.byteLength) throw new Error("Incomplete bundle");
      url = URL.createObjectURL(new Blob([buf.slice(offset, offset + size)], { type: "audio/mpeg" }));
    }
    return new Promise(resolve => {
      const timer = setTimeout(() => finish(false), 6000 + duration / rate);
      function finish(ok) {
        if (!job.cancel) return;
        job.cancel = null;
        clearTimeout(timer);
        audio.onended = audio.onerror = audio.ontimeupdate = audio.onloadedmetadata = audio.onpause = null;
        audio.pause();
        if (!file) URL.revokeObjectURL(url);
        resolve(ok);
      }
      job.cancel = () => finish(false);
      audio.onended = () => finish(true);
      audio.onerror = () => finish(false);
      if (file) {
        audio.onloadedmetadata = () => { audio.currentTime = begin; };
        audio.ontimeupdate = audio.onpause = () => {
          if (audio.currentTime >= end - 0.03) finish(true);
        };
      }
      try {
        audio.src = url;
        audio.playbackRate = rate;
        audio.play().catch(() => finish(false));
      } catch { finish(false); }
    });
  }

  async function play(text, options = {}) {
    stop();
    if (!text) return false;
    const job = active = {};
    const { reading, wordId, forceTts } = options;
    const lang = options.lang === "vi-VN" ? "vi-VN" : "ja-JP";
    const rate = Number(options.rate) || 1;
    try {
      const entry = !forceTts && findAiClip(text, wordId, lang, reading, {
        role: options.role,
        strictRole: options.strictRole
      });
      if (entry) {
        try { if (await playClip(job, entry, rate)) return true; }
        catch { /* Missing or unreadable MP3. Continue only with a matching voice. */ }
      }
      if (active !== job) return false;
      return await say(job, lang === "ja-JP" && reading ? reading : text, { ...options, lang, rate });
    } finally {
      if (active === job) active = null;
    }
  }

  window.StudyAudio = {
    supported, refreshVoices, getVoicesFor, genderOf, pick, play, stop,
    fetchArrayBuffer, loadBundle, findAiClip,
    onVoices(fn) { listeners.add(fn); return () => listeners.delete(fn); }
  };
})();
