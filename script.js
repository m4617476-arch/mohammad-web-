const langToggle = document.getElementById('langToggle');
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.desktop-nav');
let currentLang = 'fa';

function setLanguage(lang) {
  currentLang = lang;
  const isEnglish = lang === 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  document.body.lang = lang;
  document.body.dir = isEnglish ? 'ltr' : 'rtl';
  document.querySelectorAll('[data-fa][data-en]').forEach((el) => {
    const value = el.dataset[isEnglish ? 'en' : 'fa'];
    if (value !== undefined) el.innerHTML = value;
  });
  langToggle.innerHTML = isEnglish ? 'FA <span>↗</span>' : 'EN <span>↗</span>';
  langToggle.setAttribute('aria-label', isEnglish ? 'تغییر زبان به فارسی' : 'Switch language to English');
  document.title = isEnglish
    ? 'Mohammad Hossein Rafiei | Web Designer & Developer'
    : 'محمدحسین رفیعی | طراح وب و برنامه‌نویس';
  localStorage.setItem('portfolio-language', lang);
}

langToggle.addEventListener('click', () => setLanguage(currentLang === 'fa' ? 'en' : 'fa'));
menuToggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(open));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

document.getElementById('year').textContent = new Date().getFullYear();
const savedLang = localStorage.getItem('portfolio-language');
if (savedLang === 'en') setLanguage('en');
