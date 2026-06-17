document.addEventListener("DOMContentLoaded", () => {
  const { categories, techniques, articles, calendar } = window.TapeMasterData;
  const FAV_KEY = "tape-master-favorites";

  const main = document.getElementById("main");
  const backBtn = document.getElementById("back-btn");
  const pageTitle = document.getElementById("page-title");
  const pageSubtitle = document.getElementById("page-subtitle");

  const state = {
    view: "home",
    categoryId: null,
    techniqueId: null,
  };

  function getFavorites() {
    try {
      const raw = localStorage.getItem(FAV_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch {
      return [];
    }
  }

  function saveFavorites(list) {
    localStorage.setItem(FAV_KEY, JSON.stringify(list));
  }

  function isFavorite(id) {
    return getFavorites().includes(id);
  }

  function toggleFavorite(id) {
    const list = getFavorites();
    const index = list.indexOf(id);
    if (index === -1) {
      list.push(id);
    } else {
      list.splice(index, 1);
    }
    saveFavorites(list);
  }

  function getCategory(id) {
    return categories.find((item) => item.id === id);
  }

  function getTechnique(id) {
    return techniques.find((item) => item.id === id);
  }

  function setHeader(title, subtitle, showBack) {
    pageTitle.textContent = title;
    pageSubtitle.textContent = subtitle;
    backBtn.hidden = !showBack;
  }

  function renderHome() {
    state.view = "home";
    state.categoryId = null;
    state.techniqueId = null;
    setHeader("Tape Master", "Персональный помощник по тейпированию", false);

    main.innerHTML = `
      <h2 class="section-title">Выберите раздел</h2>
      <div class="cards">
        ${categories
          .map(
            (cat) => `
          <button type="button" class="card" data-category="${cat.id}">
            <span class="card__icon">${cat.icon}</span>
            <h3 class="card__title">${cat.title}</h3>
            <p class="card__text">${cat.description}</p>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    main.querySelectorAll("[data-category]").forEach((btn) => {
      btn.addEventListener("click", () => openCategory(btn.dataset.category));
    });
  }

  function renderTechniqueList(list, emptyText) {
    if (!list.length) {
      return `<div class="empty">${emptyText}</div>`;
    }

    return `
      <div class="technique-list">
        ${list
          .map(
            (item) => `
          <article class="technique" data-technique="${item.id}">
            <div class="technique__body">
              <h3 class="technique__title">${item.title}</h3>
              <div class="technique__meta">
                <span class="tag">${item.zone}</span>
                <span class="tag">${item.difficulty}</span>
              </div>
              <p class="technique__desc">${item.description}</p>
            </div>
            <button
              type="button"
              class="fav-btn ${isFavorite(item.id) ? "fav-btn--active" : ""}"
              data-fav="${item.id}"
              aria-label="${isFavorite(item.id) ? "Убрать из избранного" : "Добавить в избранное"}"
            >${isFavorite(item.id) ? "★" : "☆"}</button>
          </article>
        `
          )
          .join("")}
      </div>
    `;
  }

  function openCategory(categoryId) {
    const category = getCategory(categoryId);
    if (!category) return;

    state.view = "category";
    state.categoryId = categoryId;
    state.techniqueId = null;
    setHeader(category.title, category.description, true);

    if (categoryId === "knowledge") {
      main.innerHTML = `
        <h2 class="section-title">База знаний</h2>
        <p class="section-desc">Основы и правила безопасного тейпирования</p>
        ${articles
          .map(
            (article) => `
          <article class="article">
            <h3 class="article__title">${article.title}</h3>
            <p class="article__text">${article.text}</p>
          </article>
        `
          )
          .join("")}
      `;
      return;
    }

    if (categoryId === "calendar") {
      main.innerHTML = `
        <h2 class="section-title">Календарь курсов</h2>
        <p class="section-desc">Ближайшие занятия и напоминания</p>
        <div class="calendar-list">
          ${calendar
            .map(
              (item) => `
            <div class="calendar-item">
              <div class="calendar-item__date">
                <span class="calendar-item__day">${item.day}</span>
                <span class="calendar-item__month">${item.month}</span>
              </div>
              <div>
                <h3 class="calendar-item__title">${item.title}</h3>
                <p class="calendar-item__text">${item.text}</p>
              </div>
            </div>
          `
            )
            .join("")}
        </div>
      `;
      return;
    }

    if (categoryId === "favorites") {
      const favItems = getFavorites()
        .map(getTechnique)
        .filter(Boolean);

      main.innerHTML = `
        <h2 class="section-title">Избранное</h2>
        <p class="section-desc">Ваши сохранённые техники</p>
        ${renderTechniqueList(favItems, "Пока нет сохранённых техник. Нажмите ☆ в любом разделе.")}
      `;
      bindTechniqueEvents();
      return;
    }

    const items = techniques.filter((item) => item.category === categoryId);
    main.innerHTML = `
      <h2 class="section-title">${category.title}</h2>
      <p class="section-desc">${category.description}</p>
      ${renderTechniqueList(items, "Техники для этого раздела скоро появятся.")}
    `;
    bindTechniqueEvents();
  }

  function openTechnique(techniqueId) {
    const technique = getTechnique(techniqueId);
    if (!technique) return;

    state.view = "technique";
    state.techniqueId = techniqueId;
    setHeader(technique.title, technique.zone, true);

    main.innerHTML = `
      <div class="detail">
        <section class="detail__header">
          <div class="detail__title-row">
            <h2 class="detail__title">${technique.title}</h2>
            <button
              type="button"
              class="fav-btn ${isFavorite(technique.id) ? "fav-btn--active" : ""}"
              data-fav="${technique.id}"
              aria-label="${isFavorite(technique.id) ? "Убрать из избранного" : "Добавить в избранное"}"
            >${isFavorite(technique.id) ? "★" : "☆"}</button>
          </div>
          <p class="detail__summary">${technique.description}</p>
        </section>

        <div class="info-grid">
          <div class="info-item">
            <span class="info-item__label">Зона</span>
            <span class="info-item__value">${technique.zone}</span>
          </div>
          <div class="info-item">
            <span class="info-item__label">Ношение</span>
            <span class="info-item__value">${technique.duration}</span>
          </div>
          <div class="info-item">
            <span class="info-item__label">Сложность</span>
            <span class="info-item__value">${technique.difficulty}</span>
          </div>
        </div>

        <section class="steps">
          <h3 class="steps__title">Пошаговая инструкция</h3>
          <ol class="steps__list">
            ${technique.steps.map((step) => `<li>${step}</li>`).join("")}
          </ol>
        </section>

        <aside class="tips">
          <h3 class="tips__title">Совет</h3>
          <p class="tips__text">${technique.tips}</p>
        </aside>
      </div>
    `;

    bindTechniqueEvents();
  }

  function bindTechniqueEvents() {
    main.querySelectorAll("[data-technique]").forEach((el) => {
      el.addEventListener("click", (event) => {
        if (event.target.closest("[data-fav]")) return;
        openTechnique(el.dataset.technique);
      });
    });

    main.querySelectorAll("[data-fav]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.stopPropagation();
        toggleFavorite(btn.dataset.fav);

        if (state.view === "technique") {
          openTechnique(state.techniqueId);
        } else if (state.categoryId === "favorites") {
          openCategory("favorites");
        } else if (state.categoryId) {
          openCategory(state.categoryId);
        }
      });
    });
  }

  function goBack() {
    if (state.view === "technique") {
      openCategory(state.categoryId);
      return;
    }
    renderHome();
  }

  backBtn.addEventListener("click", goBack);
  renderHome();
});
