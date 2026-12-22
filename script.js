const bar = document.querySelector('#progress');
const nav = document.querySelector('#navbar');
const topButton = document.querySelector('#back-to-top');
function updateScroll() {
  bar.style.top = `${nav.offsetHeight}px`;
  bar.max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
  bar.value = scrollY;
  topButton.hidden = scrollY < 100;
}
new ResizeObserver(updateScroll).observe(document.body);
window.addEventListener('scroll', updateScroll, {passive:true});
window.addEventListener('resize', updateScroll);
topButton.onclick = () => window.scrollTo({top:0,behavior:'smooth'});
const menu = document.querySelector('#navbarNav');
const trigger = document.querySelector('.navbar-toggler');
function setMenu(open) {
  menu.classList.toggle('show',open);
  trigger.classList.toggle('collapsed',!open);
  trigger.setAttribute('aria-expanded',String(open));
  updateScroll();
}
trigger.onclick = () => setMenu(!menu.classList.contains('show'));
menu.addEventListener('click', event => { if(event.target.closest('a')) setMenu(false); });
document.querySelectorAll('[data-preview]').forEach(link => {
  link.onclick = event => {
    event.preventDefault();
    link.closest('li,article').querySelector('video').click();
  };
});
updateScroll();
const hardware = document.querySelector('#hardware');
function highlightLastSection() {
  if (scrollY + innerHeight < document.documentElement.scrollHeight - 2) return;
  document.querySelectorAll('[data-home-section-nav]').forEach(item => {
    const active = item.dataset.homeSectionNav === hardware.id;
    item.classList.toggle('active', active);
    item.firstElementChild.setAttribute('aria-current', active ? 'page' : 'false');
  });
}
window.addEventListener('scroll', highlightLastSection, {passive:true});
