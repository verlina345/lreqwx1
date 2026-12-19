/* ============================================================
   CLASSY — календарь
   ------------------------------------------------------------
   Что работает по-настоящему:
     • стрелки листают месяцы;
     • клик по дню показывает события этого дня;
     • «сегодня» обведено, у дней с событиями есть точка.

   Что пока НЕ работает (нужен сервер):
     • события нельзя добавлять и редактировать;
     • список событий не сохраняется после перезагрузки.

   События берутся от сегодняшнего дня, поэтому календарь
   всегда выглядит «живым», какой бы ни была дата.
   ============================================================ */

const MONTHS_NOM = [
  "Январь", "Февраль", "Март", "Апрель", "Май", "Июнь",
  "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"
];

const MONTHS_GEN = [
  "января", "февраля", "марта", "апреля", "мая", "июня",
  "июля", "августа", "сентября", "октября", "ноября", "декабря"
];

const WEEKDAYS_FULL = [
  "воскресенье", "понедельник", "вторник", "среда",
  "четверг", "пятница", "суббота"
];

const TYPE_LABEL = {
  test: "Контрольная",
  homework: "Домашнее задание",
  project: "Проект",
  meeting: "Встреча"
};

/* --- вспомогательные функции --- */

function pad(n) {
  return String(n).padStart(2, "0");
}

function isoKey(date) {
  return date.getFullYear() + "-" + pad(date.getMonth() + 1) + "-" + pad(date.getDate());
}

function addDays(date, days) {
  const copy = new Date(date);
  copy.setDate(copy.getDate() + days);
  return copy;
}

/* «2 события», а не «2 событие» */
function plural(count, one, few, many) {
  const tens = count % 100;
  if (tens >= 11 && tens <= 14) return many;
  const last = count % 10;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

/* --- данные --- */

const TODAY = new Date();

const EVENTS = [
  { date: isoKey(TODAY),            time: "14:00", title: "Классный час",                 type: "meeting"  },
  { date: isoKey(addDays(TODAY, 1)), time: "12:00", title: "Сдать доклад по биологии",    type: "homework" },
  { date: isoKey(addDays(TODAY, 2)), time: "09:00", title: "Контрольная по алгебре",      type: "test"     },
  { date: isoKey(addDays(TODAY, 3)), time: "16:00", title: "Проект: экология города",     type: "project"  },
  { date: isoKey(addDays(TODAY, 5)), time: "10:30", title: "Тест по английскому",         type: "test"     },
  { date: isoKey(addDays(TODAY, 8)), time: "18:00", title: "Родительское собрание",       type: "meeting"  }
];

/* какой месяц открыт и какой день выбран */
const view = { year: TODAY.getFullYear(), month: TODAY.getMonth() };
let selectedKey = isoKey(TODAY);

/* --- отрисовка месяца --- */

function renderMonth() {
  const year = view.year;
  const month = view.month;

  document.getElementById("calendar-month").textContent =
    MONTHS_NOM[month] + " " + year;

  /* с какого дня недели начинается месяц (понедельник — первый) */
  const startOffset = (new Date(year, month, 1).getDay() + 6) % 7;
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let html = "";

  /* пустые клетки перед первым числом */
  for (let i = 0; i < startOffset; i++) {
    html += `<div class="calendar-day is-empty"></div>`;
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const key = year + "-" + pad(month + 1) + "-" + pad(day);
    const classes = ["calendar-day"];
    if (key === isoKey(TODAY)) classes.push("is-today");
    if (key === selectedKey) classes.push("is-selected");

    const hasEvents = EVENTS.some(function (e) { return e.date === key; });
    const dot = hasEvents ? `<span class="day-dot"></span>` : "";

    html += `<button class="${classes.join(" ")}" type="button"
      data-date="${key}">${day}${dot}</button>`;
  }

  document.getElementById("calendar-grid").innerHTML = html;
}

/* --- отрисовка событий выбранного дня --- */

function renderEvents() {
  const parts = selectedKey.split("-").map(Number);
  const year = parts[0];
  const month = parts[1] - 1;
  const day = parts[2];
  const date = new Date(year, month, day);

  const list = EVENTS
    .filter(function (e) { return e.date === selectedKey; })
    .sort(function (a, b) { return a.time.localeCompare(b.time); });

  document.getElementById("events-date").textContent =
    day + " " + MONTHS_GEN[month] + ", " + WEEKDAYS_FULL[date.getDay()];

  document.getElementById("events-sub").textContent = list.length
    ? list.length + " " + plural(list.length, "событие", "события", "событий")
    : "свободный день";

  const box = document.getElementById("events-list");

  if (!list.length) {
    box.innerHTML = `<p class="events-empty">
      На этот день ничего не запланировано.<br>
      Выбери другой день в календаре.
    </p>`;
    return;
  }

  box.innerHTML = list.map(function (e) {
    return `
      <div class="event-item">
        <span class="event-dot event-dot--${e.type}"></span>
        <span class="event-text">
          <span class="event-title">${e.title}</span>
          <span class="event-meta">${e.time} · ${TYPE_LABEL[e.type]}</span>
        </span>
      </div>`;
  }).join("");
}

/* --- запуск --- */

document.addEventListener("DOMContentLoaded", function () {
  renderMonth();
  renderEvents();

  /* стрелки: предыдущий / следующий месяц */
  document.getElementById("cal-prev").addEventListener("click", function () {
    view.month -= 1;
    if (view.month < 0) { view.month = 11; view.year -= 1; }
    renderMonth();
  });

  document.getElementById("cal-next").addEventListener("click", function () {
    view.month += 1;
    if (view.month > 11) { view.month = 0; view.year += 1; }
    renderMonth();
  });

  /* клик по дню */
  document.getElementById("calendar-grid").addEventListener("click", function (e) {
    const cell = e.target.closest(".calendar-day[data-date]");
    if (!cell) return;
    selectedKey = cell.dataset.date;
    renderMonth();
    renderEvents();
  });
});