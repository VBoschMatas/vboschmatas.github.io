// Botó de tema clar/fosc. Fa servir la mateixa clau que PAC3.html,
// així l'elecció es manté en passar d'una pàgina a l'altra.
(function () {
  const KEY = 'tema-hotels';
  const root = document.documentElement;
  const system = matchMedia('(prefers-color-scheme: dark)');

  // S'executa al <head>, abans de pintar la pàgina, per evitar un flaix.
  const stored = localStorage.getItem(KEY);
  if (stored) root.setAttribute('data-theme', stored);

  function isDark() {
    const chosen = root.getAttribute('data-theme');
    return chosen ? chosen === 'dark' : system.matches;
  }

  document.addEventListener('DOMContentLoaded', function () {
    const btn = document.getElementById('themeBtn');
    function refresh() { btn.textContent = isDark() ? 'Tema clar' : 'Tema fosc'; }
    btn.addEventListener('click', function () {
      const next = isDark() ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      localStorage.setItem(KEY, next);
      refresh();
    });
    system.addEventListener('change', refresh);
    refresh();
  });
})();
