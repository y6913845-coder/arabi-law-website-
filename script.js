const switcher = document.getElementById('langSwitch');
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.main-nav');

function setLanguage(lang){
  const isEnglish = lang === 'en';
  document.documentElement.lang = lang;
  document.documentElement.dir = isEnglish ? 'ltr' : 'rtl';
  document.body.setAttribute('lang', lang);
  document.body.setAttribute('dir', isEnglish ? 'ltr' : 'rtl');
  document.querySelectorAll('[data-ar][data-en]').forEach(el => {
    el.innerHTML = isEnglish ? el.dataset.en : el.dataset.ar;
  });
  switcher.textContent = isEnglish ? 'عربي' : 'EN';
  switcher.setAttribute('aria-label', isEnglish ? 'Switch to Arabic' : 'Switch to English');
  document.title = isEnglish
    ? 'Mohamed Mahmoud Hassan El Araby Law Office'
    : 'مكتب الأستاذ محمد محمود حسن العربي للمحاماة';
  try { localStorage.setItem('arabi-law-language', lang); } catch(e) {}
}

switcher.addEventListener('click', () => {
  setLanguage(document.documentElement.lang === 'ar' ? 'en' : 'ar');
});
menuToggle.addEventListener('click', () => nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
let initial = 'ar';
try { initial = localStorage.getItem('arabi-law-language') || 'ar'; } catch(e) {}
setLanguage(initial);
