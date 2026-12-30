(() => {
  const { $, esc, lessonCode } = window.IrodoriUtils;
  let currentTopic = "Tất cả";

  function setTopic(topic) {
    currentTopic = topic;
    render();
  }

  function render() {
    const S = window.IrodoriState;
    const lessons = S.lessons;
    const allWords = S.allWords();
    const topics = ["Tất cả", ...new Set(lessons.map(l => l.topic))];

    $("#topic-filters").innerHTML = topics
      .map(topic => `<button class="filter-pill ${topic === currentTopic ? "selected" : ""}" data-topic="${esc(topic)}">${esc(topic)}</button>`)
      .join("");

    const visible = currentTopic === "Tất cả" ? lessons : lessons.filter(l => l.topic === currentTopic);
    $("#lesson-result-count").textContent = `${visible.length} bài học`;

    $("#lesson-grid").innerHTML = visible
      .map(lesson => {
        const done = S.state.learnedLessons.includes(lesson.n);
        const lessonWords = allWords.filter(w => w.lesson === lesson.n);
        const knownCount = lessonWords.filter(w => S.isKnown(w.id)).length;
        const pct = lessonWords.length ? Math.round((knownCount / lessonWords.length) * 100) : 0;

        const vocabularySections = lesson.vocabularySections || [];
        const sectionCount = vocabularySections.reduce((sum, s) => sum + s.words.length, 0);
        const grammarList = lesson.grammar || [];

        const vocabularySourceGroups = [
          { title: "Chuẩn bị từ vựng", pages: lesson.vocabularySourcePages?.prepare || [] },
          { title: "Xác nhận từ vựng & nghe lại", pages: lesson.vocabularySourcePages?.confirm || [] }
        ].filter(group => group.pages.length);

        const vocabularySourceLinks = vocabularySourceGroups.length
          ? `<div class="lesson-vocab-source">
              <span class="lesson-vocab-source-title">Trang từ vựng trong giáo trình</span>
              ${vocabularySourceGroups
                .map(
                  group => `
                <div class="lesson-vocab-source-group">
                  <span>${esc(group.title)}</span>
                  <div>${group.pages.map(page => `<button type="button" data-open-book-page="${page}" aria-label="Mở trang ${page} trong giáo trình">${page} →</button>`).join("")}</div>
                </div>`
                )
                .join("")}
            </div>`
          : "";

        const vocabularyDetails =
          vocabularySections.length || vocabularySourceGroups.length
            ? `<details class="lesson-vocab-activities">
                <summary>
                  <span>Từ vựng theo hoạt động</span>
                  <small>${sectionCount ? `${vocabularySections.length} nhóm · ${sectionCount} từ` : `${vocabularySourceGroups.length} mục`}</small>
                </summary>
                <div class="lesson-vocab-groups">
                  ${vocabularySections
                    .map(
                      (section, sectionIndex) => `
                    <section class="lesson-vocab-group">
                      <div class="lesson-vocab-group-head">
                        <h4>${esc(section.title)}</h4>
                        <button type="button" class="vocab-group-review" data-study-vocab-section="${lesson.n}:${sectionIndex}">Ôn nhóm →</button>
                      </div>
                      <ul>${section.words
                        .map(
                          (word, index) => `
                        <li>
                          <span><b>${esc(word[0])}</b><small>${esc(word[1])} · ${esc(word[2])}</small></span>
                          <button type="button" class="vocab-group-sound" data-speak="${esc(word[0])}" data-word-id="l${lesson.n}-section-${sectionIndex}-${index}" aria-label="Nghe ${esc(word[0])}">♫</button>
                        </li>`
                        )
                        .join("")}</ul>
                    </section>`
                    )
                    .join("")}
                  ${vocabularySourceLinks}
                </div>
              </details>`
            : "";

        const grammarDetails = grammarList.length
          ? `<details class="lesson-vocab-activities lesson-grammar-box">
              <summary>
                <span>Ngữ pháp trọng tâm</span>
                <small>${grammarList.length} mẫu câu</small>
              </summary>
              <div class="lesson-grammar-list">
                ${grammarList
                  .map(
                    (item, index) => `
                  <div class="grammar-item">
                    <div class="grammar-head">
                      <code class="grammar-pattern">${esc(item.pattern)}</code>
                      <button type="button" class="vocab-group-sound" data-speak="${esc(item.example)}" data-word-id="l${lesson.n}-grammar-${index}" data-reading="${esc(item.reading)}" aria-label="Nghe ví dụ">♫</button>
                    </div>
                    <p class="grammar-meaning">${esc(item.meaning)}</p>
                    <div class="grammar-example">
                      <b>${esc(item.example)}</b>
                      <small>${esc(item.translation)}</small>
                    </div>
                  </div>`
                  )
                  .join("")}
              </div>
            </details>`
          : "";

        return `
          <article class="lesson-card">
            <div class="lesson-card-top">
              <span class="lesson-number">BÀI ${lessonCode(lesson.n)}</span>
              <button type="button" class="lesson-state-btn ${done ? "completed" : ""}" data-toggle-lesson="${lesson.n}" title="Bấm để đánh dấu đã học">
                ${done ? "✓ ĐÃ HỌC" : "○ CHƯA HỌC"}
              </button>
            </div>
            <span class="lesson-topic">${esc(lesson.topic)}</span>
            <h3 lang="ja">${esc(window.IRODORI_A2[lesson.n-1].title)}</h3><p>${esc(lesson.title)}</p>
            <button class="study-link" data-unit-open="${lesson.n-1}">Từ tiêu đề và nghe theo bài →</button>
            <div class="lesson-mastery">
              <span>${knownCount} / ${lessonWords.length} từ đã nhớ</span>
              <div class="mini-bar"><span style="width:${pct}%"></span></div>
            </div>
            <div class="lesson-vocab">${lesson.words.slice(0, 6).map(word => `<span>${esc(word[0])}</span>`).join("")}</div>
            ${vocabularyDetails}
            ${grammarDetails}
            <div class="lesson-card-actions">
              <button type="button" class="button button-primary" data-study-lesson="${lesson.n}">Thẻ từ <span>→</span></button>
              <button type="button" class="button button-outline" data-quiz-lesson="${lesson.n}">Trắc nghiệm</button>
              <button type="button" class="button button-outline" data-open-kaiwa="${lesson.n}">Kaiwa</button>
            </div>
          </article>`;
      })
      .join("");
  }

  window.IrodoriLessonsView = { render, setTopic };
})();
