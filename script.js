'use strict';
document.documentElement.classList.add('js');
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');
const links = [...nav.querySelectorAll('a[href^="#"]')];
function setMenu(open) {
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  nav.classList.toggle('open', open);
}
toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
links.forEach(link => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', e => { if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { setMenu(false); toggle.focus(); } });
window.matchMedia('(min-width: 761px)').addEventListener('change', () => setMenu(false));
const sections = links.map(link => document.querySelector(link.hash)).filter(Boolean);
let pending = false;
function updateNav() {
  const line = document.querySelector('.header').offsetHeight + 100;
  let current = sections.filter(section => section.getBoundingClientRect().top <= line).at(-1);
  if (window.scrollY > 100 && window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) current = sections.at(-1);
  links.forEach(link => { if (current && link.hash === '#' + current.id) link.setAttribute('aria-current', 'location'); else link.removeAttribute('aria-current'); });
  pending = false;
}
window.addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(updateNav); } }, { passive: true });
updateNav();
document.getElementById('year').textContent = new Date().getFullYear();
const config = window.PORTFOLIO_CONTACT || {};
const methods = document.getElementById('contact-methods');
function addContact(label, value, href) {
  const link = document.createElement('a');
  link.textContent = `${label}: ${value}`;
  link.href = href;
  methods.append(link);
}
const email = String(config.email || '').trim();
const phone = String(config.phone || '').trim();
if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) addContact('Email', email, 'mailto:' + email);
if (/^\+?[\d ()-]{7,25}$/.test(phone)) addContact('Phone', phone, 'tel:' + phone.replace(/[^+\d]/g, ''));
if (methods.children.length) { methods.hidden = false; document.getElementById('contact-note').hidden = true; }
