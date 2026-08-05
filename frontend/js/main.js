const API_BASE_URL = 'http://localhost:5000/api';

window.PORTFOLIO_READY = false;

function showToast(message, type) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast' + (type === 'error' ? ' toast-error' : '');
  toast.textContent = message;
  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(24px)';
    setTimeout(() => toast.remove(), 350);
  }, 4200);
}

function initNavbarScroll() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  function onScroll() {
    navbar.classList.toggle('is-scrolled', window.scrollY > 40);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const links = document.getElementById('nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('is-open');
    toggle.classList.toggle('is-active', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  links.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      links.classList.remove('is-open');
      toggle.classList.remove('is-active');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initFooterYear() {
  const el = document.getElementById('footer-year');
  if (el) el.textContent = new Date().getFullYear();
}

function initContactForm() {
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('contact-submit-btn');
  const submitText = document.getElementById('contact-submit-text');
  if (!form) return;

  form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const message = document.getElementById('contact-message').value.trim();

    const lang = getCurrentLang();
    const t = TRANSLATIONS[lang].contact;

    submitBtn.disabled = true;
    submitText.textContent = t.sending;

    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        showToast(t.success, 'success');
        form.reset();
      } else {
        showToast((data.errors && data.errors[0]) || t.error, 'error');
      }
    } catch (err) {
      showToast(t.offline, 'error');
    } finally {
      submitBtn.disabled = false;
      submitText.textContent = t.send;
    }
  });
}

function safeInit(fn) {
  try {
    fn();
  } catch (err) {
    console.error('Init step failed:', err);
  }
}

function init() {
  const initialLang = detectInitialLanguage();

  safeInit(initCustomCursor);
  safeInit(initScrollReveal);
  safeInit(() => setLanguage(initialLang, true));
  safeInit(initLanguageToggle);
  safeInit(initMobileNav);
  safeInit(initNavbarScroll);
  safeInit(initFooterYear);
  safeInit(initContactForm);
  safeInit(initStatCounters);
  safeInit(initSkillBars);
  safeInit(initHeroScene);
  safeInit(initLoader);
}

document.addEventListener('DOMContentLoaded', init);
