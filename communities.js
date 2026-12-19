/* ============================================================
   CLASSY — сообщества
   ------------------------------------------------------------
   Список сообществ хранится ЗДЕСЬ. Добавить сообщество —
   дописать один блок в COMMUNITIES.

   Что работает по-настоящему:
     • кнопки-теги фильтруют карточки;
     • «Вступить» переключается в «Вы участник» и меняет число.

   Что пока НЕ работает (нужен сервер):
     • вступление не сохраняется после перезагрузки;
     • «Создать сообщество» ничего не создаёт.
   ============================================================ */

const COMMUNITIES = [
  {
    name: "Математический клуб", tag: "Наука", initials: "МК", av: 1, members: 248,
    desc: "Олимпиадные задачи, разбор контрольных и подготовка к ОГЭ."
  },
  {
    name: "Код и алгоритмы", tag: "ИТ", initials: "КА", av: 4, members: 512,
    desc: "Python, веб-разработка и олимпиадное программирование."
  },
  {
    name: "English speaking club", tag: "Языки", initials: "ES", av: 2, members: 187,
    desc: "Разговорные встречи, фильмы и разбор грамматики."
  },
  {
    name: "Художественная мастерская", tag: "Искусство", initials: "ХМ", av: 5, members: 96,
    desc: "Рисунок, композиция и доброжелательный разбор работ."
  },
  {
    name: "Музыкальная гостиная", tag: "Музыка", initials: "МГ", av: 3, members: 134,
    desc: "Обсуждаем треки, делимся нотами и своими записями."
  },
  {
    name: "Химия без скуки", tag: "Химия", initials: "ХС", av: 1, members: 205,
    desc: "Опыты, задачи и понятное объяснение сложных реакций."
  },
  {
    name: "Биология и экология", tag: "Наука", initials: "БЭ", av: 3, members: 178,
    desc: "Живая природа, школьные проекты и наблюдения."
  },
  {
    name: "Шахматный клуб", tag: "Наука", initials: "ШК", av: 4, members: 121,
    desc: "Разбор партий, задачи и турниры между учениками."
  },
  {
    name: "Театральная студия", tag: "Искусство", initials: "ТС", av: 2, members: 88,
    desc: "Сценарии, репетиции и разбор спектаклей."
  }
];

/* «248 участников», а не «248 участник» — склоняем правильно */
function plural(count, one, few, many) {
  const tens = count % 100;
  if (tens >= 11 && tens <= 14) return many;
  const last = count % 10;
  if (last === 1) return one;
  if (last >= 2 && last <= 4) return few;
  return many;
}

function membersText(count) {
  return count + " " + plural(count, "участник", "участника", "участников");
}

/* Собирает HTML одной карточки сообщества */
function communityCard(c) {
  return `
    <article class="community-card" data-members="${c.members}">
      <div class="cc-top">
        <span class="cc-avatar av--${c.av}">${c.initials}</span>
        <span class="cc-tag">${c.tag}</span>
      </div>
      <h3 class="cc-title">${c.name}</h3>
      <p class="cc-desc">${c.desc}</p>
      <div class="cc-foot">
        <span class="cc-members">${membersText(c.members)}</span>
        <button class="cc-join" type="button">Вступить</button>
      </div>
    </article>`;
}

/* Показывает сообщества, оставляя только выбранный тег */
function renderCommunities(tag) {
  const box = document.querySelector("[data-communities]");
  if (!box) return;

  const list = !tag || tag === "Все"
    ? COMMUNITIES
    : COMMUNITIES.filter(function (c) { return c.tag === tag; });

  box.innerHTML = list.map(communityCard).join("");
}

/* Кнопки-теги */
function setupTags() {
  const cloud = document.querySelector(".filters-cloud");
  if (!cloud) return;

  cloud.addEventListener("click", function (e) {
    const chip = e.target.closest(".cloud-chip");
    if (!chip) return;

    cloud.querySelectorAll(".cloud-chip").forEach(function (btn) {
      btn.classList.toggle("is-active", btn === chip);
    });

    renderCommunities(chip.dataset.tag);
  });
}

/* Вступление в сообщество */
document.addEventListener("click", function (e) {
  const btn = e.target.closest(".cc-join");
  if (!btn) return;

  const card = btn.closest(".community-card");
  const joined = btn.classList.toggle("is-joined");
  btn.textContent = joined ? "Вы участник" : "Вступить";

  const base = Number(card.dataset.members);
  const count = joined ? base + 1 : base;
  card.querySelector(".cc-members").textContent = membersText(count);
});

document.addEventListener("DOMContentLoaded", function () {
  renderCommunities("Все");
  setupTags();
});
