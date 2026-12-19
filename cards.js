/* ============================================================
   CLASSY — карточки материалов
   ------------------------------------------------------------
   Все материалы сайта хранятся ЗДЕСЬ, одним списком.
   Добавить материал — дописать строку в MATERIALS.

   Метка show говорит, в каких блоках материал показывать:
     popular     — «Популярные материалы» на Главной
     recommended — «Рекомендуем тебе» на Главной
     recent      — «Последние публикации» на Главной
     all         — страница «Материалы» (полный каталог)
   ============================================================ */

/* Три типа файлов: иконка и цвет. Чтобы добавить тип — допиши сюда. */
const TYPE_ICON = {
  doc: {
    cls: "mc-ico--blue",
    svg: `<path d="M8 3.5h5.6L18.5 8.4V20a1 1 0 0 1-1 1H8a1 1 0 0 1-1-1V4.5a1 1 0 0 1 1-1Z"/>
          <path d="M13.4 3.6v5h5"/>`
  },
  pres: {
    cls: "mc-ico--pink",
    svg: `<rect x="4" y="4.5" width="6.4" height="5.4" rx="1.2"/>
          <rect x="13.6" y="4.5" width="6.4" height="5.4" rx="1.2"/>
          <rect x="4" y="14.1" width="6.4" height="5.4" rx="1.2"/>
          <rect x="13.6" y="14.1" width="6.4" height="5.4" rx="1.2"/>`
  },
  book: {
    cls: "mc-ico--green",
    svg: `<path d="M12 6.6C10.5 5.2 8.4 4.6 4.6 4.6v13c3.8 0 5.9.7 7.4 2 1.5-1.3 3.6-2 7.4-2v-13c-3.8 0-5.9.6-7.4 2Z"/>
          <path d="M12 6.6v13"/>`
  },
  test: {
    cls: "mc-ico--violet",
    svg: `<rect x="5.5" y="4" width="13" height="16" rx="2.2"/>
          <path d="M9 9h6M9 13h6M9 17h3.5"/>`
  }
};

/* Иконка закладки — используется дважды в карточке */
const BOOKMARK = `<path d="M6.6 4.6h10.8v14.9l-5.4-3.3-5.4 3.3Z"/>`;

/* ------------------------------------------------------------
   САМИ МАТЕРИАЛЫ
   title    — название
   subject  — предмет
   grade    — класс
   author   — имя автора
   initials — буквы для аватарки
   av       — цвет аватарки (1…5)
   saves    — сколько раз сохранили
   show     — где показывать (см. список выше)
   ------------------------------------------------------------ */
const MATERIALS = [
  {
    type: "doc",
    title: "Конспект по теореме Пифагора",
    subject: "Математика", grade: "8 класс",
    author: "Аня Ковалёва", initials: "АК", av: 1, saves: 128,
    show: ["popular", "recent", "all"]
  },
  {
    type: "pres",
    title: "Презентация «Строение клетки»",
    subject: "Биология", grade: "9 класс",
    author: "Миша Орлов", initials: "МО", av: 2, saves: 96,
    show: ["popular", "all"]
  },
  {
    type: "book",
    title: "Учебник: История России, §12",
    subject: "История", grade: "7 класс",
    author: "Даша Лебедева", initials: "ДЛ", av: 3, saves: 74,
    show: ["popular", "all"]
  },
  {
    type: "doc",
    title: "Шпаргалка: времена английского",
    subject: "Английский язык", grade: "6 класс",
    author: "Тимур Асланов", initials: "ТА", av: 4, saves: 210,
    show: ["popular", "recent", "all"]
  },
  {
    type: "doc",
    title: "Лабораторная: реакция нейтрализации",
    subject: "Химия", grade: "8 класс",
    author: "Соня Гринько", initials: "СГ", av: 5, saves: 63,
    show: ["recent", "all"]
  },
  {
    type: "pres",
    title: "Сочинение «Образ Татьяны»",
    subject: "Литература", grade: "9 класс",
    author: "Лиза Морозова", initials: "ЛМ", av: 2, saves: 152,
    show: ["recommended", "all"]
  },
  {
    type: "book",
    title: "Алгебра: сборник задач с ответами",
    subject: "Математика", grade: "7 класс",
    author: "Илья Петров", initials: "ИП", av: 4, saves: 187,
    show: ["recommended", "recent", "all"]
  },
  {
    type: "pres",
    title: "Экосистемы и цепи питания",
    subject: "Биология", grade: "11 класс",
    author: "Вера Сидорова", initials: "ВС", av: 3, saves: 41,
    show: ["recommended", "all"]
  },
  {
    type: "doc",
    title: "Правила: приставки и предлоги",
    subject: "Русский язык", grade: "5 класс",
    author: "Кирилл Новиков", initials: "КН", av: 1, saves: 89,
    show: ["all"]
  },
  {
    type: "test",
    title: "Тест по геометрии: углы и треугольники",
    subject: "Геометрия", grade: "7 класс",
    author: "Настя Волкова", initials: "НВ", av: 3, saves: 57,
    show: ["all"]
  },
  {
    type: "doc",
    title: "Сочинение-описание: осенний лес",
    subject: "Литература", grade: "8 класс",
    author: "Аня Ковалёва", initials: "АК", av: 1, saves: 45,
    show: ["all"]
  },
  {
    type: "test",
    title: "Тест: квадратные уравнения",
    subject: "Математика", grade: "8 класс",
    author: "Аня Ковалёва", initials: "АК", av: 1, saves: 38,
    show: ["all"]
  }
];

/* Материалы, добавленные через форму, лежат в памяти браузера.
   Достаём их и ставим в начало списка — новые сверху.
   Благодаря этому они появляются и в каталоге, и на главной,
   и в профиле автора, и переживают перезагрузку страницы. */
if (typeof Store !== "undefined") {
  const added = Store.materials();
  for (let i = added.length - 1; i >= 0; i--) {
    MATERIALS.unshift(added[i]);
  }
}

/* Собирает HTML одной карточки из объекта материала */
function materialCard(m) {
  const icon = TYPE_ICON[m.type];

  return `
    <article class="material-card"${m.fileName ? ` title="Файл: ${m.fileName}"` : ""}>
      <div class="mc-top">
        <span class="mc-ico ${icon.cls}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">${icon.svg}</svg>
        </span>
        <button class="mc-save" type="button" aria-label="Сохранить материал" aria-pressed="false">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
               stroke-linecap="round" stroke-linejoin="round">${BOOKMARK}</svg>
        </button>
      </div>
      <h3 class="mc-title">${m.title}</h3>
      <p class="mc-meta">${m.subject} · ${m.grade}</p>
      <div class="mc-foot">
        <span class="mc-author">
          <span class="mc-avatar av--${m.av}">${m.initials}</span>
          <span class="mc-name"><a href="profile.html">${m.author}</a></span>
        </span>
        <span class="mc-saves">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"
               stroke-linecap="round" stroke-linejoin="round">${BOOKMARK}</svg>
          ${m.saves}
        </span>
      </div>
    </article>`;
}

/* Находит на странице все блоки с data-materials и наполняет их */
function renderCards() {
  document.querySelectorAll("[data-materials]").forEach(function (box) {
    const key = box.dataset.materials;
    let list;

    if (key === "all") {
      list = MATERIALS;
    } else if (key === "author") {
      /* «все материалы этого автора» — для страницы профиля */
      list = MATERIALS.filter(function (m) {
        return m.author === box.dataset.author;
      });
    } else {
      list = MATERIALS.filter(function (m) { return m.show.includes(key); });
    }

    if (!list.length) {
      box.innerHTML = `<p class="cards-empty">Здесь пока пусто. Материалы появятся, когда их опубликуют.</p>`;
      return;
    }

    box.innerHTML = list.map(materialCard).join("");
  });
}

/* Закладка: один обработчик на все карточки сразу.
   Пока это только внешний вид — настоящие сохранения появятся
   вместе с базой данных. */
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".mc-save");
  if (!btn) return;
  btn.classList.toggle("is-saved");
  btn.setAttribute("aria-pressed", btn.classList.contains("is-saved"));
});

document.addEventListener("DOMContentLoaded", renderCards);
