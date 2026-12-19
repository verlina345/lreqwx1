/* ============================================================
   CLASSY — общее меню сайта
   ------------------------------------------------------------
   Меню хранится ЗДЕСЬ, в одном месте. Подключаешь этот файл на
   любой странице — и меню появляется само. Поэтому если нужно
   добавить пункт, править надо только этот файл, а не каждую
   страницу по отдельности.

   Какая страница открыта — скрипт понимает по атрибуту
   data-page у тега <body> (например, data-page="home").
   ============================================================ */

/* Иконки нарисованы кодом (SVG), поэтому не нужны картинки. */
const ICON = {
  home: `<path d="M4 10.6 12 4l8 6.6"/><path d="M6.4 9.2V19a1 1 0 0 0 1 1h9.2a1 1 0 0 0 1-1V9.2"/>`,
  materials: `<path d="M8 3.5h5.6L18.5 8.4V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/><path d="M13.4 3.6v5h5"/>`,
  help: `<circle cx="12" cy="12" r="8.4"/><path d="M9.8 9.7a2.3 2.3 0 1 1 3.5 2c-.6.4-1.3.9-1.3 1.7v.3"/><circle cx="12" cy="17" r=".95" fill="currentColor" stroke="none"/>`,
  calendar: `<rect x="3.8" y="5.6" width="16.4" height="14.9" rx="2.4"/><path d="M3.8 10.3h16.4M8.5 3.4v3.7M15.5 3.4v3.7"/>`,
  communities: `<path d="M4 6.6h8.2a1.6 1.6 0 0 1 1.6 1.6v4.6a1.6 1.6 0 0 1-1.6 1.6H9l-3.4 2.7v-2.7H4a1.6 1.6 0 0 1-1.6-1.6V8.2A1.6 1.6 0 0 1 4 6.6Z"/><path d="M17.2 9.2h2.2a1.6 1.6 0 0 1 1.6 1.6v4.6a1.6 1.6 0 0 1-1.6 1.6h-1v2.6l-3.2-2.6"/>`,
  cabinet: `<circle cx="12" cy="8.1" r="3.5"/><path d="M5 19.9c0-3.5 3.1-5.6 7-5.6s7 2.1 7 5.6"/>`,
  exit: `<path d="M9.5 4.5H6.5A1.5 1.5 0 0 0 5 6v12a1.5 1.5 0 0 0 1.5 1.5h3"/><path d="M15 8.2l3.8 3.8-3.8 3.8"/><path d="M18.6 12H9.6"/>`,
  bell: `<path d="M7.3 10.3a4.7 4.7 0 0 1 9.4 0c0 3 .8 4.6 1.6 5.4.3.3.1.9-.4.9H6.1c-.5 0-.7-.6-.4-.9.8-.8 1.6-2.4 1.6-5.4Z"/><path d="M10.4 19.3a1.85 1.85 0 0 0 3.2 0"/>`,
  search: `<circle cx="11" cy="11" r="6.4"/><path d="M15.7 15.7 20 20"/>`,
  bookmark: `<path d="M6.6 4.6h10.8v14.9l-5.4-3.3-5.4 3.3Z"/>`,
  pen: `<path d="M4.2 19.8h4.1L18 10.1a2.05 2.05 0 0 0-2.9-2.9L5.3 16.9Z"/><path d="M14.4 7.9l2.9 2.9"/>`
};

/* Список пунктов меню. Чтобы добавить пункт — добавь строку сюда. */
const NAV = [
  { id: "home",        label: "Главная",        icon: "home" },
  { id: "materials",   label: "Материалы",      icon: "materials" },
  { id: "help",        label: "Помощь",         icon: "help" },
  { id: "calendar",    label: "Календарь",      icon: "calendar" },
  { id: "communities", label: "Сообщества",     icon: "communities" }
];

/* Файл страницы, если она уже сделана.
   У остальных ссылка пока "пустая" (href="#") — раздел появится позже.

   Пока «Личный кабинет» — единственная готовая страница с профилем,
   он ведёт на неё. Когда появится отдельный кабинет, поменяй адрес. */
const URLS = {
  home: "index.html",
  materials: "materials.html",
  cabinet: "profile.html",
  communities: "communities.html",
  calendar: "calendar.html",
  help: "help.html"
};

function svg(name, size) {
  const s = size || 27;
  return `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none"
    stroke="currentColor" stroke-width="1.7" stroke-linecap="round"
    stroke-linejoin="round">${ICON[name]}</svg>`;
}

/* Нижняя часть меню: если человек вошёл — показываем его имя,
   если нет — предлагаем войти. */
function footerHtml(current) {
  const user = typeof Store !== "undefined" ? Store.currentUser() : null;

  if (user) {
    const active = current === "cabinet" ? " is-active" : "";
    return `
      <a class="nav-item${active}" href="profile.html">
        <span class="nav-avatar">${Store.initialsOf(user)}</span>
        <span>${user.firstName}</span>
      </a>
      <a class="nav-item" href="#" id="nav-logout">
        ${svg("exit")}<span>Выйти</span>
      </a>`;
  }

  const cabinetActive = current === "cabinet" ? " is-active" : "";
  return `
    <a class="nav-item" href="auth.html">
      ${svg("exit")}<span>Войти</span>
    </a>
    <a class="nav-item${cabinetActive}" href="profile.html">
      ${svg("cabinet")}<span>Личный кабинет</span>
    </a>`;
}

/* Порядок кнопок в нижней панели телефона.
   Пять разделов + шестая кнопка — «Кабинет» или «Войти». */
const MOBILE_ORDER = ["home", "materials", "communities", "calendar", "help"];

/* Нижняя панель для телефона. На компьютере она скрыта через CSS. */
function renderMobileNav() {
  const current = document.body.dataset.page || "";
  const user = typeof Store !== "undefined" ? Store.currentUser() : null;

  const tabs = MOBILE_ORDER
    .map(function (id) {
      return NAV.find(function (entry) { return entry.id === id; });
    })
    .filter(function (entry) { return entry && URLS[entry.id]; })
    .map(function (entry) {
      const active = entry.id === current ? " is-active" : "";
      return `<a class="mtab${active}" href="${URLS[entry.id]}">
        ${svg(entry.icon, 22)}<span>${entry.label}</span>
      </a>`;
    })
    .join("");

  const cabinetActive = current === "cabinet" ? " is-active" : "";
  const cabinet = user
    ? `<a class="mtab${cabinetActive}" href="profile.html">
         <span class="mtab-avatar">${Store.initialsOf(user)}</span>
         <span>Кабинет</span>
       </a>`
    : `<a class="mtab${cabinetActive}" href="auth.html">
         ${svg("cabinet", 22)}<span>Войти</span>
       </a>`;

  const nav = document.createElement("nav");
  nav.className = "mobile-tabs";
  nav.innerHTML = tabs + cabinet;
  document.body.appendChild(nav);
}

function renderSidebar() {
  const aside = document.getElementById("sidebar");
  if (!aside) return;

  const current = document.body.dataset.page || "";

  const item = (entry) => {
    const done = Boolean(URLS[entry.id]);
    const active = entry.id === current ? " is-active" : "";
    const soon = done ? "" : " is-soon";
    const href = done ? ` href="${URLS[entry.id]}"` : ` href="#"`;
    const note = done ? "" : ` title="Раздел появится позже"`;
    return `<a class="nav-item${active}${soon}"${href}${note}>
      ${svg(entry.icon)}<span>${entry.label}</span>
    </a>`;
  };

  aside.innerHTML = `
    <a class="brand" href="${URLS.home}">
      <svg class="brand-mark" viewBox="0 0 40 40" aria-label="CLASSY">
        <defs>
          <linearGradient id="mark" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#6FB8FF"/>
            <stop offset="1" stop-color="#2E8BF3"/>
          </linearGradient>
        </defs>
        <rect width="40" height="40" rx="11" fill="url(#mark)"/>
        <path d="M25 13.6a7.6 7.6 0 1 0 0 12.8" fill="none" stroke="#fff"
              stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="26.6" cy="20" r="2.2" fill="#fff"/>
      </svg>
      <span class="brand-name">CLASSY</span>
    </a>
    <nav class="nav">${NAV.map(item).join("")}</nav>
    <div class="nav-footer">${footerHtml(current)}</div>`;

  /* Пункты, которые ещё не готовы, не должны перекидывать на пустую страницу. */
  aside.querySelectorAll("a.is-soon").forEach((link) => {
    link.addEventListener("click", (e) => e.preventDefault());
  });

  /* «Выйти» — забываем, кто вошёл, и возвращаемся на главную */
  const logout = aside.querySelector("#nav-logout");
  if (logout) {
    logout.addEventListener("click", (e) => {
      e.preventDefault();
      Store.logout();
      window.location.href = "index.html";
    });
  }
}

document.addEventListener("DOMContentLoaded", function () {
  renderSidebar();
  renderMobileNav();
});
