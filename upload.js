/* ============================================================
   CLASSY — окно «Загрузить материал»
   ------------------------------------------------------------
   Что уже работает по-настоящему:
     • открытие и закрытие окна (кнопка, крестик, «Отмена», Esc);
     • проверка, что название заполнено;
     • выбор типа материала;
     • выбор файла и перетаскивание его мышкой;
     • новая карточка появляется в каталоге.

   Что пока НЕ работает (нужен сервер с базой данных):
     • файл никуда не загружается — запоминается только его имя;
     • карточка живёт до перезагрузки страницы.
   ============================================================ */

(function () {
  const modal = document.getElementById("upload-modal");
  const openBtn = document.getElementById("upload-open");
  const form = document.getElementById("upload-form");
  if (!modal || !openBtn || !form) return;

  const closeBtn = document.getElementById("upload-close");
  const cancelBtn = document.getElementById("upload-cancel");
  const titleInput = document.getElementById("title-input");
  const titleError = document.getElementById("title-error");
  const subjectInput = document.getElementById("subject-select");
  const gradeInput = document.getElementById("grade-select");
  const fileInput = document.getElementById("file-input");
  const dropZone = document.getElementById("drop-zone");
  const dropTitle = document.getElementById("drop-title");
  const typeBox = document.getElementById("type-choice");

  const DROP_HINT = "Перетащи файл сюда или нажми, чтобы выбрать";
  let chosenType = "doc";

  /* ---------- открыть / закрыть ---------- */

  function openModal() {
    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    titleInput.focus();
  }

  function closeModal() {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    form.reset();
    titleError.hidden = true;
    dropTitle.textContent = DROP_HINT;
    chooseType("doc");
  }

  openBtn.addEventListener("click", openModal);
  closeBtn.addEventListener("click", closeModal);
  cancelBtn.addEventListener("click", closeModal);

  /* клик по тёмному фону вокруг окна */
  modal.addEventListener("click", function (e) {
    if (e.target === modal) closeModal();
  });

  /* клавиша Esc */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && modal.classList.contains("is-open")) closeModal();
  });

  /* ---------- выбор типа материала ---------- */

  function chooseType(type) {
    chosenType = type;
    typeBox.querySelectorAll(".choice").forEach(function (btn) {
      btn.classList.toggle("is-active", btn.dataset.type === type);
    });
  }

  typeBox.addEventListener("click", function (e) {
    const btn = e.target.closest(".choice");
    if (btn) chooseType(btn.dataset.type);
  });

  /* ---------- файл ---------- */

  function showFileName() {
    if (fileInput.files.length) {
      dropTitle.textContent = fileInput.files[0].name;
    }
  }

  fileInput.addEventListener("change", showFileName);

  ["dragenter", "dragover"].forEach(function (event) {
    dropZone.addEventListener(event, function (e) {
      e.preventDefault();
      dropZone.classList.add("is-over");
    });
  });

  ["dragleave", "drop"].forEach(function (event) {
    dropZone.addEventListener(event, function (e) {
      e.preventDefault();
      dropZone.classList.remove("is-over");
    });
  });

  dropZone.addEventListener("drop", function (e) {
    if (e.dataTransfer.files.length) {
      fileInput.files = e.dataTransfer.files;
      showFileName();
    }
  });

  /* ---------- публикация ---------- */

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const title = titleInput.value.trim();
    if (!title) {
      titleError.hidden = false;
      titleInput.focus();
      return;
    }
    titleError.hidden = true;

    /* кто загрузил: если вошёл — его имя, иначе «Гость» */
    const user = typeof Store !== "undefined" ? Store.currentUser() : null;
    const fullName = user ? user.firstName + " " + user.lastName : "Гость";

    const material = {
      type: chosenType,
      title: title,
      subject: subjectInput.value,
      grade: gradeInput.value,
      author: fullName,
      initials: user ? Store.initialsOf(user) : "Г",
      av: 4,
      saves: 0,
      fileName: fileInput.files.length ? fileInput.files[0].name : "",
      show: ["recent", "all"]
    };

    /* сохраняем в память браузера — материал переживёт перезагрузку */
    const saved = typeof Store !== "undefined"
      ? Store.addMaterial(material)
      : material;

    /* и сразу показываем в сетке, не дожидаясь перезагрузки */
    MATERIALS.unshift(saved);
    renderCards();

    closeModal();
    document.querySelector(".materials-grid")
      .scrollIntoView({ behavior: "smooth", block: "start" });
  });
})();
