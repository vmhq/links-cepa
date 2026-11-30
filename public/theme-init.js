(function () {
  var STORAGE_KEY = 'cepa-theme';
  var THEME_COLORS = {
    light: '#f6f8fb',
    dark: '#080c15',
  };

  function applyTheme(resolved) {
    var isDark = resolved === 'dark';
    var root = document.documentElement;
    root.classList.toggle('dark', isDark);
    root.style.colorScheme = isDark ? 'dark' : 'light';

    var themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
      themeMeta.setAttribute('content', THEME_COLORS[isDark ? 'dark' : 'light']);
    }
  }

  window.__cepaTheme = {
    storageKey: STORAGE_KEY,
    colors: THEME_COLORS,
    apply: applyTheme,
  };

  try {
    var stored = window.localStorage.getItem(STORAGE_KEY);
    var mode = stored === 'light' || stored === 'dark' || stored === 'system' ? stored : 'system';
    var prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(mode === 'dark' || (mode === 'system' && prefersDark) ? 'dark' : 'light');
  } catch (_error) {
    // Ignore storage or matchMedia access restrictions
  }
})();
