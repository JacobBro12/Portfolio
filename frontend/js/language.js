let currentLang = 'en';

function getNestedTranslation(obj, path) {
  return path.split('.').reduce((acc, part) => (acc && acc[part] !== undefined ? acc[part] : null), obj);
}

function applyStaticTranslations(lang) {
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    const key = el.getAttribute('data-i18n');
    const value = getNestedTranslation(TRANSLATIONS[lang], key);
    if (value !== null) el.textContent = value;
  });
}

function updateLangToggleUI(lang) {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('is-active', btn.getAttribute('data-lang-btn') === lang);
  });
}

function setLanguage(lang, isInitial) {
  currentLang = lang;
  document.documentElement.setAttribute('lang', lang);
  document.documentElement.setAttribute('data-lang', lang);
  localStorage.setItem('jacobdev-lang', lang);

  applyStaticTranslations(lang);
  renderDynamicSections(lang);
  updateLangToggleUI(lang);

  if (!isInitial && window.updateHeroTagline) {
    window.updateHeroTagline(lang);
  }
}

function detectInitialLanguage() {
  const stored = localStorage.getItem('jacobdev-lang');
  return stored === 'uz' ? 'uz' : 'en';
}

function initLanguageToggle() {
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const lang = btn.getAttribute('data-lang-btn');
      if (lang !== currentLang) {
        setLanguage(lang);
      }
    });
  });
}

function getCurrentLang() {
  return currentLang;
}
