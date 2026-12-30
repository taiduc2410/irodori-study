(() => {
  const { $, esc, lessonCode, showToast } = window.IrodoriUtils;

  function getFiltered() {
    const S = window.IrodoriState;
    const search = ($("#vocab-search")?.value || "").trim().toLocaleLowerCase();
    const filter = $("#vocab-filter")?.value || "all";
    const lessonFilter = $("#vocab-lesson-filter")?.value || "all";

    return S.allWords().filter(word => {
      const matchesSearch =
        !search ||
        `${word.word} ${word.reading} ${word.meaning} ${word.kind}`.toLocaleLowerCase().includes(search);
      const matchesLesson = lessonFilter === "all" || word.lesson === Number(lessonFilter);
      const matchesFilter =
        filter === "all" ||
        (filter === "due" && S.isDue(word.id)) ||
        (filter === "known" && S.isKnown(word.id)) ||
        (filter === "favorites" && S.isFavorite(word.id)) ||
        (filter === "custom" && word.custom);
      return matchesSearch && matchesLesson && matchesFilter;
    });
  }

  let limit = 30;
  function render() {
    const S = window.IrodoriState;
    const filtered = getFiltered();
    $("#vocab-result-count").textContent = `${filtered.length} từ`;

    let more = $("#more-words");
    if (!more) {
      more = document.createElement("button");
      more.id = "more-words";
      more.className = "study-link";
      more.onclick = () => { limit += 30; render(); };
      $(".vocab-table-wrap").after(more);
      for (const sel of ["#vocab-search","#vocab-filter","#vocab-lesson-filter"]) {
        $(sel).addEventListener("input", () => { limit = 30; }, true);
      }
    }
    more.hidden = filtered.length <= limit;
    more.textContent = "Xem thêm · còn " + (filtered.length - limit) + " từ";
    $("#vocab-table-body").innerHTML = filtered.slice(0,limit)
      .map(word => {
        const known = S.isKnown(word.id);
        const mastered = S.isMastered(word.id);
        const fav = S.isFavorite(word.id);
        const statusClass = mastered ? "status-mastered" : known ? "status-known" : "";
        const statusLabel = mastered ? "Thành thạo" : known ? "Đã nhớ" : "Cần ôn";

        return `
          <tr>
            <td>
              <button type="button" class="star-btn ${fav ? "active" : ""}" data-toggle-fav="${esc(word.id)}" aria-label="Đánh dấu ${esc(word.word)}">${fav ? "★" : "☆"}</button>
            </td>
            <td>
              <div class="table-word">
                <b>${esc(word.word)}</b>
                <small>${esc(word.reading)}</small>
              </div>
            </td>
            <td>
              <div>${esc(word.meaning)}</div>
              <small class="table-kind">${esc(word.kind || "Từ vựng")}</small>
            </td>
            <td><span class="table-lesson">${word.custom ? "Cá nhân" : `Bài ${lessonCode(word.lesson)}`}</span></td>
            <td><span class="status-pill ${statusClass}">${statusLabel}</span></td>
            <td class="table-actions-cell">
              <button type="button" class="table-sound" data-speak="${esc(word.word)}" data-word-id="${esc(word.id)}" aria-label="Nghe ${esc(word.word)}" title="Nghe tiếng Nhật">♫</button>
              ${
                word.custom
                  ? `<button type="button" class="table-action-btn" data-edit-word="${esc(word.id)}" aria-label="Sửa từ" title="Chỉnh sửa">✎</button>
                     <button type="button" class="table-action-btn danger" data-delete-word="${esc(word.id)}" aria-label="Xóa từ" title="Xóa từ">✕</button>`
                  : known
                    ? `<button type="button" class="table-action-btn" data-reset-word="${esc(word.id)}" aria-label="Ôn lại từ này" title="Đặt lại trạng thái cần ôn">↺</button>`
                    : ""
              }
            </td>
          </tr>`;
      })
      .join("");

    $("#vocab-empty").classList.toggle("hidden", filtered.length > 0);
  }

  function bindEvents(onEditWord) {
    $("#vocab-search").addEventListener("input", render);
    $("#vocab-lesson-filter").addEventListener("change", render);
    $("#vocab-filter").addEventListener("change", render);

    $("#vocab-table-body").addEventListener("click", event => {
      const favBtn = event.target.closest("[data-toggle-fav]");
      if (favBtn) {
        const added = window.IrodoriState.toggleFavorite(favBtn.dataset.toggleFav, showToast);
        render();
        showToast(added ? "Đã đánh dấu ★ từ quan trọng." : "Đã bỏ đánh dấu.");
        return;
      }

      const editBtn = event.target.closest("[data-edit-word]");
      if (editBtn) {
        const word = window.IrodoriState.state.customWords.find(w => w.id === editBtn.dataset.editWord);
        if (word) onEditWord(word);
        return;
      }

      const delBtn = event.target.closest("[data-delete-word]");
      if (delBtn) {
        if (window.confirm("Bạn có chắc muốn xóa từ cá nhân này không?")) {
          window.IrodoriState.deleteCustomWord(delBtn.dataset.deleteWord, showToast);
          render();
          showToast("Đã xóa từ khỏi sổ tay.");
        }
        return;
      }

      const resetBtn = event.target.closest("[data-reset-word]");
      if (resetBtn) {
        window.IrodoriState.resetWordProgress(resetBtn.dataset.resetWord, showToast);
        render();
        showToast("Đã chuyển từ về trạng thái cần ôn.");
      }
    });

    $("#review-vocab-results").addEventListener("click", () => {
      const words = getFiltered();
      if (!words.length) {
        showToast("Không có từ nào trong danh sách đang lọc.");
        return;
      }
      window.IrodoriApp.openReviewWithWords(words, "flashcard");
    });

    $("#quiz-vocab-results").addEventListener("click", () => {
      const words = getFiltered();
      if (words.length < 4) {
        showToast("Cần ít nhất 4 từ trong danh sách lọc để làm trắc nghiệm.");
        return;
      }
      window.IrodoriApp.openReviewWithWords(words, "quiz");
    });
  }

  window.IrodoriVocabularyView = {
    getFiltered,
    render,
    bindEvents
  };
})();
