// Alterna entre tema claro e escuro, persistindo a escolha em localStorage.
const THEME_STORAGE_KEY = 'ac-portfolio-theme';

function applyTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
}

function toggleTheme() {
  const current = document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  const next = current === 'dark' ? 'light' : 'dark';
  try {
    localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch (err) {
    // localStorage indisponível (ex: modo privado) — o tema ainda muda para esta sessão
  }
  applyTheme(next);
}
