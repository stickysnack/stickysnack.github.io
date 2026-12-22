const systemTheme = matchMedia('(prefers-color-scheme: dark)');
const root = document.documentElement;
let choice = localStorage.getItem('theme') || 'system';
function applyTheme() {
  root.dataset.themeSetting = choice;
  root.dataset.theme = choice === 'system' ? (systemTheme.matches ? 'dark' : 'light') : choice;
  root.style.colorScheme = root.dataset.theme;
}
applyTheme();
systemTheme.addEventListener('change', applyTheme);
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('#light-toggle');
  toggle.onclick = () => {
    choice = {system:'light', light:'dark', dark:'system'}[choice];
    localStorage.setItem('theme', choice);
    root.classList.add('transition');
    applyTheme();
    setTimeout(() => root.classList.remove('transition'), 500);
  };
});
