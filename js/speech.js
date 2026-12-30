(() => {
  const audio = window.StudyAudio;
  const { refreshVoices, getVoicesFor, loadBundle, findAiClip, fetchArrayBuffer } = audio;
  const getCatalog = () => window.IRODORI_VOCAB_AUDIO || window.BOOKS_AI_AUDIO;
  const isSupported = () => audio.supported;
  let pacedSession = null;
  let silenceBuffer = null;

  function hasVietnameseVoice() {
    return Boolean(window.IRODORI_VOCAB_AUDIO?.vi || window.BOOKS_AI_AUDIO?.vi) || getVoicesFor("vi").length > 0;
  }

  function savedVoice(lang) {
    const state = window.IrodoriState?.state;
    return lang === "vi-VN" ? state?.viVoiceURI : state?.jaVoiceURI;
  }

  function pickVoice(lang) {
    return audio.pick(lang === "vi-VN" ? "vi" : "ja", savedVoice(lang));
  }

  async function loadSilence() {
    if (silenceBuffer) return silenceBuffer;
    const catalog = getCatalog();
    if (!catalog?.silenceUrl) throw new Error("Missing silence");
    silenceBuffer = await fetchArrayBuffer(catalog.silenceUrl);
    return silenceBuffer;
  }

  function speak(text, { wordId, reading, lang = "ja-JP", rate, onError } = {}) {
    stopPaced(false);
    if (lang === "ja-JP" && wordId && !reading) {
      reading = window.IrodoriState?.allWords().find(w => w.id === wordId)?.reading;
    }
    return audio.play(text, {
      wordId, reading, lang, onError, saved: savedVoice(lang),
      rate: rate || window.IrodoriState?.state.speechRate || 0.95
    });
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
      for (const name of ["play", "pause", "stop", "seekbackward", "seekforward"]) {
        navigator.mediaSession.setActionHandler(name, null);
      }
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
    audio.stop();
    session.callbacks?.onTrackReady?.(false);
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
      pacedSession.rate = Number(rate) || 1;
      pacedSession.audioEl.playbackRate = pacedSession.rate;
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

    audio.stop();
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
      rate, repeatJa,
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

    // Prime the track inside the tap handler for Safari.
    if (catalog?.silenceUrl && location.protocol !== "file:") {
      try {
        audioEl.src = catalog.silenceUrl;
        audioEl.loop = false;
        audioEl.play().catch(() => {});
      } catch {}
    }

    // Use one lock-screen track only when every requested clip is available.
    if (catalog && location.protocol !== "file:") {
      try {
        const neededLessons = new Set();
        const playableWords = [];
        for (const w of words) {
          const jaClip = findAiClip(w.word, w.id, "ja-JP", w.reading);
          if (jaClip) {
            neededLessons.add(jaClip[0]);
            const viClip = readVi ? findAiClip(w.meaning, w.id, "vi-VN") : null;
            if (viClip) neededLessons.add(viClip[0]);
            playableWords.push({ word: w, jaClip, viClip });
          }
        }

        if (playableWords.length !== words.length || (readVi && playableWords.some(w => !w.viClip))) {
          throw new Error("Mixed playlist");
        }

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
          if (jaClip[1] + jaClip[2] > jaBundle.byteLength) throw new Error("Incomplete JA clip");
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
            if (viClip[1] + viClip[2] > viBundle.byteLength) throw new Error("Incomplete VI clip");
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
        audioEl.loop = session.loop;
        audioEl.playbackRate = session.rate;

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
        if (!session.stopped) callbacks?.onTrackReady?.(true);
        return;
      } catch (err) {
        // Mixed list or unreadable track. Preserve word order in sequential mode.
        if (session.stopped || pacedSession !== session) return;
      }
    }

    audioEl.onplay = audioEl.onpause = audioEl.ontimeupdate = audioEl.onended = null;
    audioEl.pause();
    clearMediaSession();
    callbacks?.onTrackReady?.(false);
    callbacks?.onStatus?.("Đọc từng từ. Hãy giữ màn hình mở.");
    return runSequentialFallback(session, words, delaySec, readVi, callbacks);
  }

  async function runSequentialFallback(session, words, delaySec, readVi, callbacks) {
    let paused = false;
    let resume;
    let wake;
    session.fallbackToggle = () => {
      paused = !paused;
      callbacks?.onControlsChange?.(true, paused);
      if (!paused) resume?.();
    };
    session.fallbackStop = () => {
      paused = false;
      resume?.();
      wake?.();
    };
    // Pause at the next boundary so a delayed word cannot replace a newer session.
    const wait = async ms => {
      if (ms && !session.stopped) await new Promise(resolve => {
        const id = setTimeout(resolve, ms);
        wake = () => { clearTimeout(id); resolve(); };
      });
      if (paused) await new Promise(resolve => { resume = resolve; });
      return !session.stopped;
    };

    let viFailed = false;
    do {
      for (const [i, word] of words.entries()) {
        if (paused && !await wait()) return;
        if (session.stopped) return;
        const play = lang => audio.play(lang === "ja-JP" ? word.word : word.meaning, {
          wordId: word.id, reading: lang === "ja-JP" ? word.reading : undefined, lang, rate: session.rate,
          saved: savedVoice(lang), onError: callbacks?.onError
        });
        callbacks?.onWord?.(word, i, words.length, false);
        callbacks?.onProgress?.(i + 1, words.length);
        callbacks?.onStatus?.(`Từ ${i + 1}/${words.length} · Đọc từng từ · Giữ màn hình mở`);
        for (let n = 0; n < session.repeatJa; n++) {
          if (n && !await wait(500)) return;
          if (!await play("ja-JP")) {
            if (session.stopped) return;
            stopPaced(false);
            callbacks?.onStatus?.(`Đã dừng vì không phát được tiếng Nhật cho ${word.word}.`);
            return;
          }
        }
        if (!await wait(delaySec * 1000)) return;
        callbacks?.onWord?.(word, i, words.length, true);
        if (readVi && word.meaning && (!viFailed || findAiClip(word.meaning, word.id, "vi-VN"))) {
          if (!await play("vi-VN")) viFailed = true;
        }
        if (!await wait(readVi ? 1500 : 500)) return;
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
    onVoicesChanged: audio.onVoices
  };
})();
