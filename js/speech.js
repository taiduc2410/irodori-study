(() => {
  let pacedSequence = null;
  let cachedVoices = [];
  const voiceListeners = new Set();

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
      if (name.includes("vietnam") || name.includes("tiếng việt")) score += 20;
    } else if (prefix === "ja") {
      if (name.includes("nanami") || name.includes("keita")) score += 50;
      if (name.includes("natural") || name.includes("online")) score += 40;
      if (name.includes("google") && name.includes("日本語")) score += 45;
      if (name.includes("haruka") || name.includes("ayumi") || name.includes("kyoko")) score += 25;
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
    return getVoicesFor("vi").length > 0;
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

  function speak(text, { lang = "ja-JP", rate, onError } = {}) {
    if (!isSupported()) {
      onError?.("Trình duyệt này chưa hỗ trợ phát âm. Bạn vẫn có thể nghe Kaiwa trong app.");
      return;
    }
    stopPaced(false);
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

  function speakInSequence(text, language, sequence, onError) {
    return new Promise(resolve => {
      const voice = pickVoice(language);
      // Guard: Never let a foreign/English voice butcher Vietnamese text when no vi-VN voice exists
      if (language.toLowerCase().startsWith("vi") && !voice) {
        resolve(false);
        return;
      }
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = voice?.lang || language;
      const baseRate = window.IrodoriState?.state.speechRate || 0.9;
      utterance.rate = language.startsWith("ja") ? baseRate : Math.min(1.0, baseRate + 0.05);
      if (voice) utterance.voice = voice;
      let finished = false;
      const finish = () => {
        if (finished) return;
        finished = true;
        sequence.finishSpeech = null;
        resolve(true);
      };
      utterance.onend = finish;
      utterance.onerror = event => {
        if (!sequence.stopped && event.error !== "interrupted" && event.error !== "canceled") {
          onError?.("Không phát được giọng đọc trên thiết bị này.");
        }
        finish();
      };
      sequence.finishSpeech = finish;
      window.speechSynthesis.speak(utterance);
      if (sequence.paused) window.speechSynthesis.pause();
    });
  }

  function stopPaced(notify = true) {
    const sequence = pacedSequence;
    if (!sequence) return;
    sequence.stopped = true;
    sequence.paused = false;
    sequence.stopDelay?.();
    sequence.resumeResolver?.();
    sequence.finishSpeech?.();
    if (isSupported()) window.speechSynthesis.cancel();
    pacedSequence = null;
    if (notify) sequence.callbacks?.onStop?.();
    else sequence.callbacks?.onControlsChange?.(false, false);
  }

  function togglePaced() {
    const sequence = pacedSequence;
    if (!sequence) return;
    sequence.paused = !sequence.paused;
    if (sequence.paused) {
      window.speechSynthesis.pause();
      sequence.pauseDelay?.();
      sequence.callbacks?.onControlsChange?.(true, true);
      sequence.callbacks?.onStatus?.("Đã tạm dừng.");
      return;
    }
    window.speechSynthesis.resume();
    sequence.resumeDelay?.();
    sequence.resumeResolver?.();
    sequence.resumeResolver = null;
    sequence.callbacks?.onControlsChange?.(true, false);
    sequence.callbacks?.onStatus?.("Đang tiếp tục.");
  }

  async function startPaced(words, options, callbacks) {
    if (!isSupported()) {
      callbacks?.onError?.("Trình duyệt này chưa hỗ trợ phát âm.");
      return;
    }
    if (!words.length) {
      callbacks?.onError?.("Không có từ vựng trong phạm vi đã chọn.");
      return;
    }
    refreshVoices();
    stopPaced(false);
    const sequence = { words, paused: false, stopped: false, callbacks };
    pacedSequence = sequence;
    callbacks?.onControlsChange?.(true, false);
    callbacks?.onProgress?.(0, words.length);
    callbacks?.onStatus?.(`Bắt đầu đọc ${words.length} từ tiếng Nhật.`);

    for (let index = 0; index < words.length; index++) {
      await waitUntilResumed(sequence);
      if (sequence.stopped) break;
      const word = words[index];
      callbacks?.onWord?.(word, index, words.length, false);
      callbacks?.onStatus?.(`Đang đọc từ ${index + 1} / ${words.length}`);
      await speakInSequence(word.reading || word.word, "ja-JP", sequence, callbacks?.onError);
      if (sequence.stopped) break;

      callbacks?.onStatus?.(`Tự nhớ nghĩa · ${index + 1} / ${words.length}`);
      await waitPacedDelay((options.getDelaySeconds?.() || 5) * 1000, sequence);
      if (sequence.stopped) break;

      callbacks?.onWord?.(word, index, words.length, true);
      if (options.shouldReadVietnamese?.()) {
        if (hasVietnameseVoice()) {
          callbacks?.onStatus?.(`Đang đọc nghĩa tiếng Việt · ${index + 1} / ${words.length}`);
          await speakInSequence(word.meaning, "vi-VN", sequence, callbacks?.onError);
        } else {
          callbacks?.onStatus?.(`Hiển thị nghĩa · ${index + 1} / ${words.length} (chưa có giọng Việt trên thiết bị)`);
          await waitPacedDelay(2200, sequence);
        }
        if (sequence.stopped) break;
      } else {
        await waitPacedDelay(1200, sequence);
      }
      callbacks?.onProgress?.(index + 1, words.length);
      await waitPacedDelay(350, sequence);
    }

    if (pacedSequence !== sequence) return;
    const completed = !sequence.stopped;
    pacedSequence = null;
    callbacks?.onControlsChange?.(false, false);
    callbacks?.onComplete?.(completed, words.length);
  }

  window.IrodoriSpeech = {
    isSupported,
    refreshVoices,
    getVoicesFor,
    hasVietnameseVoice,
    pickVoice,
    speak,
    startPaced,
    togglePaced,
    stopPaced,
    isPacedActive: () => Boolean(pacedSequence),
    onVoicesChanged(fn) {
      voiceListeners.add(fn);
      return () => voiceListeners.delete(fn);
    }
  };
})();
