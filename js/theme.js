(function () {
  const STORAGE_KEY = "tape-master-theme";

  function getSystemTheme() {
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark"
      : "light";
  }

  function getStoredTheme() {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored === "light" || stored === "dark" ? stored : null;
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#0c0a09" : "#f4f1ea");
    }
  }

  function getCurrentTheme() {
    return document.documentElement.getAttribute("data-theme") || getSystemTheme();
  }

  function setTheme(theme, persist) {
    applyTheme(theme);
    if (persist !== false) {
      localStorage.setItem(STORAGE_KEY, theme);
    }
  }

  function toggleTheme() {
    const next = getCurrentTheme() === "dark" ? "light" : "dark";
    setTheme(next);
    return next;
  }

  function initTheme() {
    if (!document.querySelector('meta[name="theme-color"]')) {
      const meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }

    const stored = getStoredTheme();
    applyTheme(stored || getSystemTheme());

    window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (event) => {
      if (!getStoredTheme()) {
        applyTheme(event.matches ? "dark" : "light");
      }
    });
  }

  initTheme();

  window.TapeMasterTheme = {
    getCurrentTheme,
    setTheme,
    toggleTheme,
  };
})();
