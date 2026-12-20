(() => {
  const { $, esc, lessonCode, showToast } = window.IrodoriUtils;
  let currentTopic = "Tất cả";
  let playbackRate = 1;

  function setTopic(topic) {
    currentTopic = topic;
    render();
  }

  function setPlaybackRate(rate) {
    playbackRate = Number(rate) || 1;
    document.querySelectorAll("#kaiwa-grid audio, #dialogue-audio-list audio").forEach(audio => {
      audio.playbackRate = playbackRate;
    });
    document.querySelectorAll("[data-kaiwa-speed]").forEach(btn => {
      btn.classList.toggle("selected", Number(btn.dataset.kaiwaSpeed) === playbackRate);
    });
  }

  function render() {
    const lessons = window.IrodoriState.lessons;
    const media = window.IRODORI_MEDIA;
    const topics = ["Tất cả", ...new Set(lessons.map(l => l.topic))];

    $("#kaiwa-topic-filters").innerHTML = topics
      .map(topic => `<button class="filter-pill ${topic === currentTopic ? "selected" : ""}" data-kaiwa-topic="${esc(topic)}">${esc(topic)}</button>`)
      .join("");

    const visible = currentTopic === "Tất cả" ? lessons : lessons.filter(l => l.topic === currentTopic);
    $("#kaiwa-result-count").textContent = `${visible.length} bài hội thoại`;

    $("#kaiwa-grid").innerHTML = visible
      .map(lesson => {
        const tracks = media.kaiwa[lesson.n] || [];
        const speakingPractice = lesson.n === 16;
        const trackName = speakingPractice ? "Luyện nói" : "Kaiwa";
        return `
          <article class="kaiwa-card" id="kaiwa-lesson-${lesson.n}">
            <div class="lesson-card-top">
              <span class="lesson-number">BÀI ${lessonCode(lesson.n)}</span>
              <span class="kaiwa-mark" aria-hidden="true">${speakingPractice ? "話す" : "会話"}</span>
            </div>
            <span class="lesson-topic">${esc(lesson.topic)}</span>
            <h3>${esc(lesson.title)}</h3>
            <div class="kaiwa-tracks">
              ${tracks
                .map(
                  (src, index) => `
                <div class="kaiwa-track">
                  <label for="kaiwa-${lesson.n}-${index}">${trackName}${tracks.length > 1 ? ` ${index + 1}` : ""}</label>
                  <audio id="kaiwa-${lesson.n}-${index}" controls preload="none" src="${esc(src)}" aria-label="${trackName} bài ${lesson.n}${tracks.length > 1 ? ` phần ${index + 1}` : ""}"></audio>
                </div>`
                )
                .join("")}
            </div>
            <div class="kaiwa-card-actions">
              <button type="button" class="button button-outline" data-study-lesson="${lesson.n}">Ôn từ bài này</button>
              <button type="button" class="button button-primary" data-open-dialogue="${lesson.n}">${speakingPractice ? "Đọc nội dung" : "Đọc hội thoại"} <span>↗</span></button>
            </div>
          </article>`;
      })
      .join("");

    $("#kaiwa-grid")
      .querySelectorAll("audio")
      .forEach(audio => {
        audio.playbackRate = playbackRate;
        audio.addEventListener("loadedmetadata", () => {
          audio.playbackRate = playbackRate;
        });
        audio.addEventListener("error", () =>
          showToast("Không đọc được file nghe offline. Hãy kiểm tra thư mục assets/audio.")
        );
      });
  }

  window.IrodoriKaiwaView = {
    render,
    setTopic,
    setPlaybackRate,
    getPlaybackRate: () => playbackRate
  };
})();
