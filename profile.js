/* ============================================================
   CLASSY — профиль показывает того, кто вошёл
   ------------------------------------------------------------
   Если человек вошёл — подставляем его имя, класс и его материалы.
   Если нет — остаётся пример профиля из макета.
   ============================================================ */

document.addEventListener("DOMContentLoaded", function () {
  if (typeof Store === "undefined") return;

  const user = Store.currentUser();
  if (!user) return;

  const fullName = user.firstName + " " + user.lastName;

  const avatar = document.querySelector(".profile-avatar");
  if (avatar) avatar.textContent = Store.initialsOf(user);

  const name = document.querySelector(".profile-name");
  if (name) name.textContent = fullName;

  const meta = document.querySelector(".profile-meta");
  if (meta) meta.textContent = user.grade + " · это твой профиль";

  const about = document.querySelector(".profile-about");
  if (about) {
    about.textContent =
      "Ты вошёл в CLASSY. Скоро здесь можно будет рассказать о себе, " +
      "выбрать интересы и собрать все свои материалы в одном месте.";
  }

  /* материалы показываем этого автора, а не пример из макета */
  const box = document.querySelector('[data-materials="author"]');
  if (box) {
    box.dataset.author = fullName;
    if (typeof renderCards === "function") renderCards();
  }

  /* Кнопка «Выйти». На телефоне меню слева скрыто, и без неё
     из аккаунта было бы не выйти. */
  const actions = document.querySelector(".profile-actions");
  if (actions && !document.getElementById("profile-logout")) {
    const out = document.createElement("button");
    out.className = "btn-outline";
    out.id = "profile-logout";
    out.type = "button";
    out.textContent = "Выйти";
    out.addEventListener("click", function () {
      Store.logout();
      window.location.href = "index.html";
    });
    actions.appendChild(out);
  }
});