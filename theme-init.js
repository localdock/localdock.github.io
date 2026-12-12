(function () {
  var key = "localdock-theme";
  var pref = "system";
  try {
    var stored = sessionStorage.getItem(key);
    if (stored === "light" || stored === "dark") {
      pref = stored;
    }
  } catch (e) {
    // Storage unavailable; fall back to system appearance.
  }
  try {
    var oldPreference = localStorage.getItem(key);
    if (oldPreference !== null) {
      localStorage.removeItem(key);
      if (pref === "system" && (oldPreference === "light" || oldPreference === "dark")) {
        pref = oldPreference;
        sessionStorage.setItem(key, pref);
      }
    }
  } catch (e) {
    // Keep the theme usable if browser storage is blocked.
  }
  var mql = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)");
  var resolved = pref === "system" ? (mql && mql.matches ? "dark" : "light") : pref;
  var root = document.documentElement;
  root.dataset.theme = resolved;
  root.dataset.themePreference = pref;
  root.classList.remove("light", "dark");
  root.classList.add(resolved);
  root.style.colorScheme = resolved;
  var meta = document.querySelector('meta[name="theme-color"]');
  if (meta) {
    meta.setAttribute("content", resolved === "dark" ? "#0d0e10" : "#ffffff");
  }
})();
