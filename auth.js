/* ============================================================
   CLASSY — страница входа и регистрации
   ------------------------------------------------------------
   Две формы в одном окне: «Вход» и «Регистрация».
   Переключение — обычные кнопки-вкладки.
   ============================================================ */

(function () {
  if (typeof Store === "undefined") return;

  const tabs = document.querySelectorAll(".auth-tab");
  const formLogin = document.getElementById("form-login");
  const formRegister = document.getElementById("form-register");
  const signedBox = document.getElementById("auth-signed");

  /* --- если человек уже вошёл --- */
  const user = Store.currentUser();
  if (user) {
    if (signedBox) {
      signedBox.hidden = false;
      document.getElementById("auth-signed-name").textContent =
        user.firstName + " " + user.lastName;
    }
    formLogin.hidden = true;
    formRegister.hidden = true;
    document.querySelector(".auth-tabs").hidden = true;
    return;
  }

  /* --- переключение вкладок --- */
  function setMode(mode) {
    tabs.forEach(function (tab) {
      tab.classList.toggle("is-active", tab.dataset.mode === mode);
    });
    formLogin.hidden = mode !== "login";
    formRegister.hidden = mode !== "register";
  }

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () { setMode(tab.dataset.mode); });
  });

  /* --- помощники --- */

  function showError(box, text) {
    box.textContent = text;
    box.hidden = false;
  }

  function hideError(box) {
    box.hidden = true;
    box.textContent = "";
  }

  function looksLikeEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  /* --- вход --- */

  formLogin.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorBox = document.getElementById("login-error");
    hideError(errorBox);

    const email = document.getElementById("login-email").value.trim();
    const password = document.getElementById("login-password").value;

    if (!email || !password) {
      showError(errorBox, "Заполни почту и пароль.");
      return;
    }

    const result = Store.login(email, password);

    if (!result.ok) {
      showError(errorBox, result.message);
      return;
    }

    window.location.href = "index.html";
  });

  /* --- регистрация --- */

  formRegister.addEventListener("submit", function (e) {
    e.preventDefault();

    const errorBox = document.getElementById("register-error");
    hideError(errorBox);

    const firstName = document.getElementById("reg-first").value.trim();
    const lastName = document.getElementById("reg-last").value.trim();
    const grade = document.getElementById("reg-grade").value;
    const email = document.getElementById("reg-email").value.trim();
    const password = document.getElementById("reg-password").value;

    if (firstName.length < 2) {
      showError(errorBox, "Напиши имя — хотя бы две буквы.");
      return;
    }
    if (lastName.length < 2) {
      showError(errorBox, "Напиши фамилию.");
      return;
    }
    if (!looksLikeEmail(email)) {
      showError(errorBox, "Почта выглядит неправильно. Пример: anya@school.ru");
      return;
    }
    if (password.length < 6) {
      showError(errorBox, "Пароль должен быть не короче 6 символов.");
      return;
    }

    const result = Store.register({
      firstName: firstName,
      lastName: lastName,
      grade: grade,
      email: email,
      password: password
    });

    if (!result.ok) {
      showError(errorBox, result.message);
      return;
    }

    window.location.href = "profile.html";
  });
})();