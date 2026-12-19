/* ============================================================
   CLASSY — поиск по частым вопросам
   ------------------------------------------------------------
   Человек печатает слово — остаются только те вопросы,
   в которых это слово встречается.

   Обрати внимание: сами вопросы в HTML сделаны тегом <details>.
   Браузер раскрывает и сворачивает их САМ, без единой строчки
   нашего кода. Скрипт нужен только для поиска.
   ============================================================ */

(function () {
  const input = document.getElementById("help-search");
  const empty = document.getElementById("help-empty");
  if (!input) return;

  /* все вопросы страницы — список */
  const items = Array.prototype.slice.call(document.querySelectorAll(".faq-item"));

  input.addEventListener("input", function () {
    const query = input.value.trim().toLowerCase();
    let found = 0;

    items.forEach(function (item) {
      /* в textContent попадает и вопрос, и ответ */
      const match = item.textContent.toLowerCase().indexOf(query) !== -1;
      item.hidden = !match;
      if (match) found += 1;
    });

    /* если поиск «ничего не нашёл» — показываем подсказку */
    empty.hidden = found > 0;
  });
})();