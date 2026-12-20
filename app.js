const header = document.querySelector('header');
const menu = document.querySelector('.menu');
const nav = document.querySelector('nav');
const small = matchMedia('(max-width:58rem)');
const links = [...nav.querySelectorAll('a')];
const sections = [...links.map(link => document.querySelector(link.hash)), document.querySelector('#kontak')];

function showMenu(open) {
  menu.hidden = !small.matches;
  nav.hidden = small.matches && !open;
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Tutup menu' : 'Buka menu');
}

function arrangeMenu() {
  if (small.matches) menu.after(nav);
  else header.querySelector('.brand').after(nav);
  showMenu(false);
}
arrangeMenu();
small.addEventListener('change', arrangeMenu);
menu.addEventListener('click', () => showMenu(nav.hidden));
document.addEventListener('click', event => {
  if (event.target.closest('a') || !header.contains(event.target)) showMenu(false);
});
header.addEventListener('focusout', event => {
  if (!header.contains(event.relatedTarget)) showMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && small.matches && !nav.hidden) {
    showMenu(false);
    menu.focus();
  }
});

let active;
function updateNav() {
  const anchor = header.offsetHeight + Math.min(150, innerHeight * .21);
  const current = sections.filter(section => section.getBoundingClientRect().top <= anchor).pop() || sections[0];
  if (active === current) return;
  active = current;
  for (const link of links) {
    if (link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
window.addEventListener('scroll', updateNav, {passive:true});
window.addEventListener('resize', updateNav);
window.addEventListener('load', updateNav);
document.querySelector('.projects').addEventListener('toggle', updateNav, true);
updateNav();
