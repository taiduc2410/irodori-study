(() => {
  let pacedSession = null;
  let cachedVoices = [];
  const voiceListeners = new Set();

  // AI Neural Audio Bundle cache (lessonNum -> ArrayBuffer)
  const bundleCache = new Map();
  let silenceBuffer = null;
  let singleAudioEl = null;
  let singleBlobUrl = null;
  let singleStopHandler = null;

  function getCatalog() {
    return window.IRODORI_VOCAB_AUDIO || null;
  }

  function isSupported() {
    return "speechSynthesis" in window;
  }

  function refreshVoices() {
    if (!isSupported()) return [];
    const list = window.speechSynthesis.getVoices();
    if (list && list.length) {
      cachedVoices = list;
      voiceListeners.forEach(fn => fn(cachedVoices));
    }
    return cachedVoices;
  }

  if (isSupported()) {
    refreshVoices();
    window.speechSynthesis.addEventListener?.("voiceschanged", refreshVoices);
  }

  function scoreVoice(voice, prefix) {
    const name = (voice.name || "").toLowerCase();
    const lang = (voice.lang || "").toLowerCase();
    let score = 0;
    if (lang.startsWith(prefix)) score += 100;
    if (prefix === "vi") {
      if (name.includes("hoaimy") || name.includes("namminh")) score += 50;
      if (name.includes("natural") || name.includes("online")) score += 40;
      if (name.includes("google") && name.includes("tiếng việt")) score += 45;
    } else if (prefix === "ja") {
      if (name.includes("nanami") || name.includes("keita")) score += 50;
      if (name.includes("natural") || name.includes("online")) score += 40;
      if (name.includes("google") && name.includes("日本語")) score += 45;
    }
    return score;
  }

  function getVoicesFor(prefix) {
    const voices = cachedVoices.length ? cachedVoices : refreshVoices();
    return voices
      .filter(v => (v.lang || "").toLowerCase().startsWith(prefix))
      .sort((a, b) => scoreVoice(b, prefix) - scoreVoice(a, prefix));
  }

  function hasVietnameseVoice() {
    return Boolean(getCatalog()) || getVoicesFor("vi").length > 0;
  }

  function pickVoice(language) {
    const prefix = language.split("-")[0].toLowerCase();
    const candidates = getVoicesFor(prefix);
    if (!candidates.length) return null;
    const savedURI =
      prefix === "vi"
        ? window.IrodoriState?.state.viVoiceURI
        : window.IrodoriState?.state.jaVoiceURI;
    if (savedURI) {
      const exact = candidates.find(v => v.voiceURI === savedURI || v.name === savedURI);
      if (exact) return exact;
    }
    return candidates[0];
  }

  const AUDIO_VER = "v2";

  async function fetchArrayBuffer(url) {
    const sep = url.includes("?") ? "&" : "?";
    const res = await fetch(`${url}${sep}${AUDIO_VER}`);
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return res.arrayBuffer();
  }

  async function loadBundle(lessonNum) {
    if (bundleCache.has(lessonNum)) return bundleCache.get(lessonNum);
    const catalog = getCatalog();
    const url = catalog?.bundles?.[lessonNum];
    if (!url) throw new Error("Missing bundle");
    const promise = fetchArrayBuffer(url).catch(err => {
      bundleCache.delete(lessonNum);
      throw err;
    });
    bundleCache.set(lessonNum, promise);
    return promise;
  }

  async function loadSilence() {
    if (silenceBuffer) return silenceBuffer;
    const catalog = getCatalog();
    if (!catalog?.silenceUrl) throw new Error("Missing silence");
    silenceBuffer = await fetchArrayBuffer(catalog.silenceUrl);
    return silenceBuffer;
  }

  function findAiClip(text, wordId, lang = "ja-JP") {
    const catalog = getCatalog();
    if (!catalog) return null;
    const isVi = lang.toLowerCase().startsWith("vi");
    if (wordId) {
      const entry = isVi ? catalog.vi?.[wordId] : catalog.ja?.[wordId];
      if (entry) return entry;
    }
    if (!isVi && text) {
      return catalog.text?.[text] || catalog.text?.[String(text).trim()] || null;
    }
    return null;
  }

  function getSingleAudioEl() {
    if (!singleAudioEl) {
      singleAudioEl = new Audio();
      singleAudioEl.preload = "auto";
    }
    return singleAudioEl;
  }

  function stopSingleAudio() {
    if (!singleAudioEl) return;
    if (singleStopHandler) {
      singleAudioEl.removeEventListener("timeupdate", singleStopHandler);
      singleStopHandler = null;
    }
    singleAudioEl.pause();
  }

  function speakWithBrowserTTS(text, { lang = "ja-JP", rate, onError } = {}) {
    if (!isSupported()) {
      onError?.("Trình duyệt này chưa hỗ trợ phát âm.");
      return;
    }
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = rate || window.IrodoriState?.state.speechRate || 0.9;
    const voice = pickVoice(lang);
    if (voice) utterance.voice = voice;
    utterance.onerror = event => {
      if (event.error !== "interrupted" && event.error !== "canceled") {
        onError?.("Không phát được giọng đọc trên thiết bị này.");
      }
    };
    window.speechSynthesis.speak(utterance);
  }

  async function playAiClip(entry, rate) {
    const catalog = getCatalog();
    const [lessonNum, offset, length, durMs, startMs] = entry;
    const audio = getSingleAudioEl();
    stopSingleAudio();

    try {
      const buf = await loadBundle(lessonNum);
      const slice = buf.slice(offset, offset + length);
      if (singleBlobUrl) URL.revokeObjectURL(singleBlobUrl);
      singleBlobUrl = URL.createObjectURL(new Blob([slice], { type: "audio/mpeg" }));
      audio.src = singleBlobUrl;
      audio.playbackRate = rate;
      await audio.play();
      return true;
    } catch {
      // Fallback for file:// where fetch() is blocked by CORS: seek directly inside the bundle MP3
      try {
        const bundleUrl = catalog.bundles[lessonNum];
        const startSec = (startMs || 0) / 1000;
        const endSec = startSec + (durMs || 1500) / 1000;
        audio.src = bundleUrl;
        audio.playbackRate = rate;
        await new Promise((resolve, reject) => {
          const onMeta = () => {
            audio.currentTime = startSec;
            resolve();
          };
          audio.addEventListener("loadedmetadata", onMeta, { once: true });
          audio.addEventListener("error", reject, { once: true });
          audio.load();
        });
        singleStopHandler = () => {
          if (audio.currentTime >= endSec - 0.02) {
            stopSingleAudio();
          }
        };
        audio.addEventListener("timeupdate", singleStopHandler);
        await audio.play();
        return true;
      } catch {
        return false;
      }
    }
  }

  function speak(text, { wordId, lang = "ja-JP", rate, onError } = {}) {
    stopPaced(false);
    const playbackRate = rate || window.IrodoriState?.state.speechRate || 0.95;
    const clip = findAiClip(text, wordId, lang);
    if (clip) {
      playAiClip(clip, playbackRate).then(ok => {
        if (!ok) speakWithBrowserTTS(text, { lang, rate: playbackRate, onError });
      });
      return;
    }
    speakWithBrowserTTS(text, { lang, rate: playbackRate, onError });
  }

  /* ==================== BACKGROUND & SLEEP-LOOP AUDIO TRACK ENGINE ==================== */
  function updateMediaSession(title, audioEl, onStop) {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = new MediaMetadata({
        title: title || "Luyện nghe từ vựng",
        artist: "Irodori Note · Giọng AI",
        album: "Irodori Sơ cấp 2",
        artwork: [
          { src: "assets/icons/icon-192.png", sizes: "192x192", type: "image/png" },
          { src: "assets/icons/icon-512.png", sizes: "512x512", type: "image/png" }
        ]
      });
      navigator.mediaSession.setActionHandler("play", () => audioEl.play().catch(() => {}));
      navigator.mediaSession.setActionHandler("pause", () => audioEl.pause());
      navigator.mediaSession.setActionHandler("stop", () => onStop?.());
      navigator.mediaSession.setActionHandler("seekbackward", details => {
        audioEl.currentTime = Math.max(0, audioEl.currentTime - (details.seekOffset || 10));
      });
      navigator.mediaSession.setActionHandler("seekforward", details => {
        audioEl.currentTime = Math.min(audioEl.duration || 0, audioEl.currentTime + (details.seekOffset || 10));
      });
    } catch {
      // Ignore unsupported MediaSession actions
    }
  }

  function clearMediaSession() {
    if (!("mediaSession" in navigator)) return;
    try {
      navigator.mediaSession.metadata = null;
      navigator.mediaSession.playbackState = "none";
    } catch {}
  }

  function stopPaced(notify = true) {
    const session = pacedSession;
    if (!session) return;
    session.stopped = true;
    if (session.sleepTimer) clearTimeout(session.sleepTimer);
    if (session.countdownInterval) clearInterval(session.countdownInterval);
    if (session.audioEl) {
      session.audioEl.pause();
      session.audioEl.onplay = null;
      session.audioEl.onpause = null;
      session.audioEl.ontimeupdate = null;
      session.audioEl.onended = null;
      session.audioEl.loop = false;
    }
    if (session.blobUrl) {
      URL.revokeObjectURL(session.blobUrl);
    }
    session.fallbackStop?.();
    if (isSupported()) window.speechSynthesis.cancel();
    clearMediaSession();
    pacedSession = null;
    if (notify) {
      session.callbacks?.onControlsChange?.(false, false);
      session.callbacks?.onStop?.();
    } else {
      session.callbacks?.onControlsChange?.(false, false);
    }
  }

  function togglePaced() {
    const session = pacedSession;
    if (!session) return;
    if (session.fallbackToggle) {
      session.fallbackToggle();
      return;
    }
    const audioEl = session.audioEl;
    if (!audioEl) return;
    if (audioEl.paused) {
      audioEl.play().catch(() => {});
    } else {
      audioEl.pause();
    }
  }

  function setPacedLoop(loopEnabled) {
    if (pacedSession?.audioEl) {
      pacedSession.loop = Boolean(loopEnabled);
      pacedSession.audioEl.loop = Boolean(loopEnabled);
    }
  }

  function setPacedRate(rate) {
    if (pacedSession?.audioEl) {
      pacedSession.audioEl.playbackRate = Number(rate) || 1;
    }
  }

  function formatRemain(ms) {
    const totalSec = Math.max(0, Math.ceil(ms / 1000));
    const m = Math.floor(totalSec / 60);
    const s = totalSec % 60;
    return `${m}:${String(s).padStart(2, "0")}`;
  }

  async function startPaced(words, options, callbacks) {
    if (!words.length) {
      callbacks?.onError?.("Không có từ vựng trong phạm vi đã chọn.");
      return;
    }

    stopSingleAudio();
    stopPaced(false);

    const audioEl = options.audioEl || new Audio();
    const catalog = getCatalog();
    const delaySec = Math.max(1, Number(options.getDelaySeconds?.() || 5));
    const readVi = Boolean(options.shouldReadVietnamese?.());
    const loop = Boolean(options.shouldLoop?.());
    const repeatJa = Number(options.getRepeatJa?.() || 1);
    const sleepMinutes = Number(options.getSleepMinutes?.() || 0);
    const rate = Number(options.getPlaybackRate?.() || window.IrodoriState?.state.speechRate || 0.95);
    const scopeLabel = options.scopeLabel || "Luyện nghe từ vựng";

    const session = {
      words,
      audioEl,
      blobUrl: null,
      loop,
      loopCount: 1,
      lastTime: 0,
      stopped: false,
      sleepDeadline: sleepMinutes > 0 ? Date.now() + sleepMinutes * 60000 : 0,
      sleepTimer: null,
      countdownInterval: null,
      callbacks
    };
    pacedSession = session;

    callbacks?.onControlsChange?.(true, false);
    callbacks?.onProgress?.(0, words.length);
    callbacks?.onStatus?.("Đang ghép âm thanh AI phát nền cho phiên nghe...");

    // IMPORTANT for iOS Safari: Prime the <audio> element synchronously inside the user tap gesture
    // so iOS allows playback after the async fetch finishes and keeps playing on Lock Screen!
    if (catalog?.silenceUrl) {
      try {
        audioEl.src = catalog.silenceUrl;
        audioEl.loop = false;
        audioEl.play().catch(() => {});
      } catch {}
    }

    // Try building a single seamless continuous AI Neural MP3 track (works 100% locked on iOS/Android!)
    if (catalog) {
      try {
        const neededLessons = new Set();
        const playableWords = [];
        for (const w of words) {
          const jaClip = findAiClip(w.word, w.id, "ja-JP");
          if (jaClip) {
            neededLessons.add(jaClip[0]);
            const viClip = readVi ? findAiClip(w.meaning, w.id, "vi-VN") : null;
            if (viClip) neededLessons.add(viClip[0]);
            playableWords.push({ word: w, jaClip, viClip });
          }
        }

        if (!playableWords.length) throw new Error("No AI clips in scope");

        const [silBuf] = await Promise.all([
          loadSilence(),
          ...Array.from(neededLessons).map(n => loadBundle(n))
        ]);
        if (session.stopped || pacedSession !== session) return;

        const halfSil = silBuf.slice(0, Math.floor(silBuf.byteLength / 2 / 144) * 144);
        const silMs = catalog.silenceMs || 1008;
        const halfSilMs = Math.round((halfSil.byteLength / 144) * 24);
        const parts = [];
        const timeline = [];
        let cursorMs = 0;

        for (let i = 0; i < playableWords.length; i++) {
          const { word, jaClip, viClip } = playableWords[i];
          const jaBundle = await loadBundle(jaClip[0]);
          const jaSlice = jaBundle.slice(jaClip[1], jaClip[1] + jaClip[2]);
          const jaDurMs = jaClip[3] || 1400;

          const jaStart = cursorMs / 1000;
          parts.push(jaSlice);
          cursorMs += jaDurMs;

          if (repeatJa >= 2) {
            parts.push(halfSil);
            cursorMs += halfSilMs;
            parts.push(jaSlice);
            cursorMs += jaDurMs;
          }

          for (let s = 0; s < delaySec; s++) {
            parts.push(silBuf);
            cursorMs += silMs;
          }

          const viStart = cursorMs / 1000;
          if (readVi && viClip) {
            const viBundle = await loadBundle(viClip[0]);
            const viSlice = viBundle.slice(viClip[1], viClip[1] + viClip[2]);
            const viDurMs = viClip[3] || 1400;
            parts.push(viSlice);
            cursorMs += viDurMs;
            parts.push(silBuf);
            cursorMs += silMs;
            parts.push(halfSil);
            cursorMs += halfSilMs;
          } else {
            parts.push(halfSil);
            cursorMs += halfSilMs;
          }

          timeline.push({
            word,
            index: i,
            jaStart,
            viStart,
            end: cursorMs / 1000
          });
        }

        const blob = new Blob(parts, { type: "audio/mpeg" });
        const blobUrl = URL.createObjectURL(blob);
        session.blobUrl = blobUrl;

        audioEl.pause();
        audioEl.src = blobUrl;
        audioEl.loop = loop;
        audioEl.playbackRate = rate;

        // Sleep timer setup
        const checkSleepExpired = () => {
          if (session.sleepDeadline && Date.now() >= session.sleepDeadline) {
            stopPaced(false);
            callbacks?.onStatus?.("Đã tự động dừng theo hẹn giờ ngủ. Chúc bạn ngủ ngon! 🌙");
            callbacks?.onSleepRemain?.("");
            return true;
          }
          return false;
        };

        if (session.sleepDeadline) {
          session.sleepTimer = setTimeout(checkSleepExpired, sleepMinutes * 60000);
          session.countdownInterval = setInterval(() => {
            if (checkSleepExpired()) return;
            callbacks?.onSleepRemain?.(formatRemain(session.sleepDeadline - Date.now()));
          }, 1000);
          callbacks?.onSleepRemain?.(formatRemain(session.sleepDeadline - Date.now()));
        } else {
          callbacks?.onSleepRemain?.("");
        }

        const syncDisplay = () => {
          if (session.stopped || pacedSession !== session) return;
          if (checkSleepExpired()) return;
          const t = audioEl.currentTime || 0;
          if (session.loop && t + 1.5 < session.lastTime) {
            session.loopCount++;
          }
          session.lastTime = t;

          let active = timeline[0];
          for (let i = 0; i < timeline.length; i++) {
            if (t >= timeline[i].jaStart && t < timeline[i].end) {
              active = timeline[i];
              break;
            }
          }
          if (active) {
            const showMeaning = t >= active.viStart;
            callbacks?.onWord?.(active.word, active.index, timeline.length, showMeaning);
            callbacks?.onProgress?.(active.index + 1, timeline.length);
            const loopText = session.loop ? ` · Lượt lặp #${session.loopCount}` : "";
            const phaseText = showMeaning ? "Nghĩa tiếng Việt" : "Nghe tiếng Nhật & tự nhớ";
            callbacks?.onStatus?.(`Từ ${active.index + 1}/${timeline.length} · ${phaseText}${loopText}`);
          }
        };

        audioEl.ontimeupdate = syncDisplay;
        audioEl.onplay = () => {
          callbacks?.onControlsChange?.(true, false);
          if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "playing";
          syncDisplay();
        };
        audioEl.onpause = () => {
          if (!session.stopped && !audioEl.ended) {
            callbacks?.onControlsChange?.(true, true);
            if ("mediaSession" in navigator) navigator.mediaSession.playbackState = "paused";
            callbacks?.onStatus?.("Đã tạm dừng phát.");
          }
        };
        audioEl.onended = () => {
          if (session.loop || session.stopped) return;
          const total = timeline.length;
          stopPaced(false);
          callbacks?.onProgress?.(total, total);
          callbacks?.onComplete?.(true, total);
        };

        updateMediaSession(
          `${scopeLabel}${loop ? " (Lặp lại)" : ""}`,
          audioEl,
          () => stopPaced(true)
        );

        await audioEl.play();
        callbacks?.onTrackReady?.(true);
        return;
      } catch (err) {
        // If fetch() failed (e.g. file:// protocol on PC), fall through to sequential browser fallback
        if (session.stopped || pacedSession !== session) return;
      }
    }

    // Fallback (only for custom-only word lists or file:// desktop without server)
    callbacks?.onStatus?.("Đang dùng chế độ đọc từng từ (hãy mở bản web HTTPS trên iPhone để phát nền khi tắt màn hình).");
    runSequentialFallback(session, words, delaySec, readVi, loop, callbacks);
  }

  async function runSequentialFallback(session, words, delaySec, readVi, loop, callbacks) {
    let paused = false;
    let resumeFn = null;
    session.fallbackToggle = () => {
      paused = !paused;
      callbacks?.onControlsChange?.(true, paused);
      if (!paused && resumeFn) { resumeFn(); resumeFn = null; }
    };
    session.fallbackStop = () => {
      paused = false;
      if (resumeFn) { resumeFn(); resumeFn = null; }
    };

    const waitMs = ms => new Promise(resolve => {
      const id = setTimeout(resolve, ms);
      if (session.stopped) { clearTimeout(id); resolve(); }
    });

    do {
      for (let i = 0; i < words.length; i++) {
        if (paused) await new Promise(r => { resumeFn = r; });
        if (session.stopped) return;
        const w = words[i];
        callbacks?.onWord?.(w, i, words.length, false);
        callbacks?.onProgress?.(i + 1, words.length);
        callbacks?.onStatus?.(`Từ ${i + 1}/${words.length} · Đang đọc tiếng Nhật`);
        const jaClip = findAiClip(w.word, w.id, "ja-JP");
        if (jaClip) await playAiClip(jaClip, window.IrodoriState?.state.speechRate || 0.95);
        else speakWithBrowserTTS(w.reading || w.word, { lang: "ja-JP" });

        await waitMs(delaySec * 1000);
        if (session.stopped) return;

        callbacks?.onWord?.(w, i, words.length, true);
        if (readVi) {
          const viClip = findAiClip(w.meaning, w.id, "vi-VN");
          if (viClip) await playAiClip(viClip, 1);
          await waitMs(1800);
        }
      }
    } while (session.loop && !session.stopped);

    if (!session.stopped && pacedSession === session) {
      stopPaced(false);
      callbacks?.onComplete?.(true, words.length);
    }
  }

  window.IrodoriSpeech = {
    isSupported,
    refreshVoices,
    getVoicesFor,
    hasVietnameseVoice,
    hasAiVoices: () => Boolean(getCatalog()),
    pickVoice,
    speak,
    startPaced,
    togglePaced,
    stopPaced,
    setPacedLoop,
    setPacedRate,
    isPacedActive: () => Boolean(pacedSession),
    onVoicesChanged(fn) {
      voiceListeners.add(fn);
      return () => voiceListeners.delete(fn);
    }
  };
})();
