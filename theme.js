// Runs before the first paint: the saved choice, else the phone's own setting.
(function () {
  var theme;
  try {
    theme = localStorage.getItem('theme');
  } catch {}
  if (!theme) theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  document.documentElement.dataset.theme = theme;
})();
