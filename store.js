/* ============================================================
   CLASSY — хранилище данных («черновик»)
   ------------------------------------------------------------
   Здесь собраны ВСЕ операции с данными: регистрация, вход,
   выход, кто сейчас вошёл.

   Сейчас данные лежат в localStorage — это память самого браузера.
   Плюс: работает сразу, без интернета и без сервера.
   Минус: у каждого браузера своя «база», и пароли не шифруются.

   Когда подключим настоящий Supabase, поменяется только начинка
   этих функций. Страницы и их код останутся прежними.

   ⚠ Пароли здесь хранятся открытым текстом — это допустимо только
   для демо. Настоящий Supabase хранит их зашифрованными.
   ============================================================ */

const Store = (function () {
  const KEY_USERS = "classy_users";
  const KEY_SESSION = "classy_session";
  const KEY_MATERIALS = "classy_materials";

  /* --- чтение и запись в память браузера --- */

  function read(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (err) {
      return fallback;
    }
  }

  function write(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (err) {
      /* например, если браузер запретил хранилище */
    }
  }

  /* --- пользователи --- */

  function allUsers() {
    return read(KEY_USERS, []);
  }

  /* две заглавные буквы для аватарки: «Аня Ковалёва» → «АК» */
  function initialsOf(user) {
    const first = (user.firstName || "?").charAt(0);
    const last = (user.lastName || "").charAt(0);
    return (first + last).toUpperCase();
  }

  function register(data) {
    const email = String(data.email || "").trim().toLowerCase();
    const users = allUsers();

    const busy = users.some(function (u) { return u.email === email; });
    if (busy) {
      return {
        ok: false,
        message: "Эта почта уже зарегистрирована. Попробуй войти."
      };
    }

    const user = {
      id: "u" + Date.now(),
      firstName: String(data.firstName || "").trim(),
      lastName: String(data.lastName || "").trim(),
      grade: String(data.grade || ""),
      email: email,
      password: String(data.password || ""),
      createdAt: new Date().toISOString()
    };

    users.push(user);
    write(KEY_USERS, users);
    write(KEY_SESSION, user.id);

    return { ok: true, user: user };
  }

  function login(email, password) {
    const clean = String(email || "").trim().toLowerCase();

    const user = allUsers().find(function (u) {
      return u.email === clean && u.password === String(password || "");
    });

    if (!user) {
      return { ok: false, message: "Неверная почта или пароль." };
    }

    write(KEY_SESSION, user.id);
    return { ok: true, user: user };
  }

  function logout() {
    try {
      localStorage.removeItem(KEY_SESSION);
    } catch (err) {
      /* ничего страшного */
    }
  }

  /* кто сейчас вошёл (или null) */
  function currentUser() {
    const id = read(KEY_SESSION, null);
    if (!id) return null;
    return allUsers().find(function (u) { return u.id === id; }) || null;
  }

  /* --- материалы, добавленные через форму «Загрузить материал» ---
     Файл целиком не сохраняем: в памяти браузера всего около 5 МБ.
     Запоминаем название, предмет, класс, тип, автора и имя файла. */

  function materials() {
    return read(KEY_MATERIALS, []);
  }

  function addMaterial(material) {
    const list = materials();

    const saved = Object.assign(
      {
        id: "m" + Date.now(),
        createdAt: new Date().toISOString()
      },
      material
    );

    list.unshift(saved);
    write(KEY_MATERIALS, list);
    return saved;
  }

  return {
    register: register,
    login: login,
    logout: logout,
    currentUser: currentUser,
    initialsOf: initialsOf,
    allUsers: allUsers,
    materials: materials,
    addMaterial: addMaterial
  };
})();