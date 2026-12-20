(() => {
  let toastTimer = null;

  const $ = selector => document.querySelector(selector);
  const $$ = selector => Array.from(document.querySelectorAll(selector));
  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[char]);

  const lessonCode = n => String(n).padStart(2, "0");

  function shuffle(list) {
    const arr = [...list];
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
  }

  function normalizeJapanese(text) {
    return String(text || "")
      .trim()
      .toLowerCase()
      .replace(/[\s　・、。,.\-〜~]/g, "");
  }

  window.IrodoriUtils = {
    $,
    $$,
    esc,
    lessonCode,
    shuffle,
    showToast,
    normalizeJapanese
  };
})();
