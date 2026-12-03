// Accessible mobile navigation, with all links visible if JavaScript is disabled.
const toggle = document.querySelector('.menu-toggle');
const links = document.querySelector('#nav-links');
const mobile = window.matchMedia('(max-width: 700px)');
function setOpen(open) {
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = mobile.matches && !open;
}
function syncMenu() {
  toggle.hidden = !mobile.matches;
  setOpen(!mobile.matches);
}
toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
links.addEventListener('click', event => {
  if (mobile.matches && event.target.closest('a')) setOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && mobile.matches && toggle.getAttribute('aria-expanded') === 'true') {
    setOpen(false);
    toggle.focus();
  }
});
mobile.addEventListener('change', syncMenu);
syncMenu();
