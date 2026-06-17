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
      meta.setAttribute("content", theme === "dark" ? "#0f172a" : "#2b7de9");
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

  function updateToggleLabel(toggle, theme) {
    toggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"
    );
    toggle.setAttribute(
      "title",
      theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"
    );
  }

  function bindToggle() {
    const toggle = document.getElementById("theme-toggle");
    if (!toggle) return;

    updateToggleLabel(toggle, getCurrentTheme());

    toggle.addEventListener("click", () => {
      updateToggleLabel(toggle, toggleTheme());
    });
  }

  initTheme();

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", bindToggle);
  } else {
    bindToggle();
  }

  window.TapeMasterTheme = {
    getCurrentTheme,
    setTheme,
    toggleTheme,
  };
})();
