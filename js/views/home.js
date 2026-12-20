(() => {
  const { $, esc, lessonCode } = window.IrodoriUtils;

  function render() {
    const S = window.IrodoriState;
    const words = S.allWords();
    const known = words.filter(w => S.isKnown(w.id)).length;
    const mastered = words.filter(w => S.isMastered(w.id)).length;
    const due = S.dueWords().length;
    const learned = S.state.learnedLessons.length;
    const todayCount = S.getTodayCount();
    const dailyGoal = S.state.dailyGoal;
    const goalPct = Math.min(100, Math.round((todayCount / dailyGoal) * 100));

    $("#stat-words").textContent = words.length;
    $("#stat-known").textContent = known;
    $("#stat-due").textContent = due;
    $("#stat-mastered").textContent = mastered;
    $("#due-count").textContent = due;
    $("#streak-count").textContent = S.state.streak;
    $("#lesson-progress-label").textContent = `${learned} / 18 bài đã học`;
    $("#lesson-progress-bar").style.width = `${Math.round((learned / 18) * 100)}%`;

    // Daily goal widget
    const goalLabel = $("#daily-goal-label");
    const goalBar = $("#daily-goal-bar");
    const goalPctEl = $("#daily-goal-pct");
    const goalSub = $("#daily-goal-sub");
    if (goalLabel) goalLabel.textContent = `${todayCount} / ${dailyGoal} lượt`;
    if (goalBar) goalBar.style.width = `${goalPct}%`;
    if (goalPctEl) goalPctEl.textContent = `${goalPct}%`;
    if (goalSub) {
      goalSub.textContent =
        todayCount >= dailyGoal
          ? "Tuyệt vời! Bạn đã đạt mục tiêu hôm nay."
          : `Còn ${dailyGoal - todayCount} lượt ôn để hoàn thành mục tiêu hôm nay.`;
    }

    // 7-day activity chart
    const chart = $("#weekly-activity");
    if (chart) {
      const week = S.getWeeklyActivity();
      const max = Math.max(dailyGoal, ...week.map(d => d.count), 5);
      chart.innerHTML = week
        .map(day => {
          const height = day.count > 0 ? Math.max(12, Math.round((day.count / max) * 100)) : 4;
          const reached = day.count >= dailyGoal;
          return `
            <div class="activity-col ${day.isToday ? "today" : ""}" title="${day.date}: ${day.count} lượt ôn">
              <span class="activity-count">${day.count || ""}</span>
              <div class="activity-bar-track">
                <span class="activity-bar-fill ${reached ? "reached" : ""}" style="height:${height}%"></span>
              </div>
              <small>${esc(day.label)}</small>
            </div>`;
        })
        .join("");
    }

    // Smart "Continue learning" preview: prioritize unlearned lessons first
    const unlearned = S.lessons.filter(l => !S.state.learnedLessons.includes(l.n));
    const previewList = (unlearned.length >= 3 ? unlearned : [...unlearned, ...S.lessons.filter(l => S.state.learnedLessons.includes(l.n))]).slice(0, 3);
    $("#lesson-preview").innerHTML = previewList
      .map(lesson => {
        const done = S.state.learnedLessons.includes(lesson.n);
        const wordCount = words.filter(w => w.lesson === lesson.n).length;
        return `
          <button class="preview-lesson" data-open-lesson="${lesson.n}">
            <span class="preview-num">${lessonCode(lesson.n)}</span>
            <span class="preview-info">
              <small>${esc(lesson.topic)} · ${wordCount} từ</small>
              <b>${esc(lesson.title)}</b>
            </span>
            <span class="preview-status ${done ? "done" : ""}">${done ? "✓" : "→"}</span>
          </button>`;
      })
      .join("");
  }

  window.IrodoriHomeView = { render };
})();
