(function () {
  const STORAGE_KEY = 'fmc650_user';

  function getStoredUser() {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  }

  function redirectToLogin() {
    window.location.href = 'index.html';
  }

  function requireAuth() {
    if (!getStoredUser()) {
      redirectToLogin();
      return null;
    }
    return getStoredUser();
  }

  function logout() {
    localStorage.removeItem(STORAGE_KEY);
    redirectToLogin();
  }

  // Expose for use in pages
  window.fmc650 = window.fmc650 || {};
  window.fmc650.getUser = getStoredUser;
  window.fmc650.requireAuth = requireAuth;
  window.fmc650.logout = logout;
})();
