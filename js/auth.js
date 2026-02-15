(function () {
  const STORAGE_KEY_USER = 'fmc650_user';
  const STORAGE_KEY_USERS = 'fmc650_users';

  function getMessageEl() {
    return document.getElementById('auth-message');
  }

  function showMessage(text, type) {
    var el = getMessageEl();
    if (!el) return;
    el.textContent = text;
    el.className = 'auth-hint' + (type ? ' ' + type : '');
  }

  function clearMessage() {
    showMessage('', '');
  }

  function getStoredUser() {
    try {
      var data = localStorage.getItem(STORAGE_KEY_USER);
      return data ? JSON.parse(data) : null;
    } catch (e) {
      return null;
    }
  }

  function setStoredUser(user) {
    localStorage.setItem(STORAGE_KEY_USER, JSON.stringify(user));
  }

  function getRegisteredUsers() {
    try {
      var data = localStorage.getItem(STORAGE_KEY_USERS);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  function saveRegisteredUser(user) {
    var users = getRegisteredUsers();
    var idx = users.findIndex(function (u) { return u.email === user.email; });
    if (idx >= 0) users[idx] = user;
    else users.push(user);
    localStorage.setItem(STORAGE_KEY_USERS, JSON.stringify(users));
  }

  function redirectIfLoggedIn() {
    if (getStoredUser()) {
      window.location.href = 'machines.html';
    }
  }

  document.querySelectorAll('.auth-tab').forEach(function (tab) {
    tab.addEventListener('click', function () {
      var target = this.getAttribute('data-tab');
      document.querySelectorAll('.auth-tab').forEach(function (t) {
        t.classList.toggle('active', t.getAttribute('data-tab') === target);
      });
      document.querySelectorAll('.auth-form').forEach(function (form) {
        form.classList.toggle('active', form.id === 'form-' + target);
      });
      clearMessage();
    });
  });

  document.getElementById('form-login').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessage();
    var email = document.getElementById('login-email').value.trim();
    var password = document.getElementById('login-password').value;
    var users = getRegisteredUsers();
    var user = users.find(function (u) { return u.email === email && u.password === password; });
    if (user) {
      setStoredUser({ email: user.email, name: user.name, password: user.password });
      window.location.href = 'machines.html';
      return;
    }
    showMessage('Email or password is incorrect.', 'error');
  });

  document.getElementById('form-register').addEventListener('submit', function (e) {
    e.preventDefault();
    clearMessage();
    var name = document.getElementById('reg-name').value.trim();
    var email = document.getElementById('reg-email').value.trim();
    var password = document.getElementById('reg-password').value;
    if (password.length < 6) {
      showMessage('Password must be at least 6 characters.', 'error');
      return;
    }
    var user = { email: email, name: name, password: password };
    saveRegisteredUser(user);
    setStoredUser(user);
    showMessage('Account created. Signing you in...', 'success');
    setTimeout(function () {
      window.location.href = 'machines.html';
    }, 800);
  });

  redirectIfLoggedIn();
})();
