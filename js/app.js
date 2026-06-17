document.addEventListener("DOMContentLoaded", () => {
  const themeToggle = document.getElementById("theme-toggle");
  const btnPlay = document.getElementById("btn-play");
  const btnStop = document.getElementById("btn-stop");
  const cassette = document.querySelector(".cassette");
  const status = document.getElementById("status");
  const playlist = document.getElementById("playlist");

  let isPlaying = false;

  themeToggle?.addEventListener("click", () => {
    const theme = window.TapeMasterTheme.toggleTheme();
    themeToggle.setAttribute(
      "aria-label",
      theme === "dark" ? "Включить светлую тему" : "Включить тёмную тему"
    );
  });

  function setPlaying(playing) {
    isPlaying = playing;
    cassette?.classList.toggle("cassette--playing", playing);
    if (btnPlay) {
      btnPlay.textContent = playing ? "⏸" : "▶";
      btnPlay.setAttribute("aria-label", playing ? "Пауза" : "Воспроизведение");
    }
    if (status) {
      status.textContent = playing ? "Воспроизведение..." : "Готов к воспроизведению";
    }
  }

  btnPlay?.addEventListener("click", () => setPlaying(!isPlaying));
  btnStop?.addEventListener("click", () => setPlaying(false));

  playlist?.addEventListener("click", (event) => {
    const item = event.target.closest(".playlist__item");
    if (!item) return;

    playlist.querySelectorAll(".playlist__item").forEach((el) => {
      el.classList.remove("playlist__item--active");
    });
    item.classList.add("playlist__item--active");
    setPlaying(true);
  });
});
