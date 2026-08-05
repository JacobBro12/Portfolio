function initCustomCursor() {
  const dot = document.getElementById('cursor-dot');
  const ring = document.getElementById('cursor-ring');
  if (!dot || !ring) return;
  if (!window.matchMedia('(pointer: fine)').matches) return;

  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  window.addEventListener('mousemove', (event) => {
    mouseX = event.clientX;
    mouseY = event.clientY;
    dot.style.transform = `translate(${mouseX}px, ${mouseY}px) translate(-50%, -50%)`;
  });

  function trackRing() {
    ringX += (mouseX - ringX) * 0.16;
    ringY += (mouseY - ringY) * 0.16;
    ring.style.transform = `translate(${ringX}px, ${ringY}px) translate(-50%, -50%)`;
    requestAnimationFrame(trackRing);
  }
  trackRing();

  function bindHoverTargets() {
    document.querySelectorAll('a, button, input, textarea, .tilt-card').forEach((el) => {
      el.addEventListener('mouseenter', () => ring.classList.add('cursor-hover'));
      el.addEventListener('mouseleave', () => ring.classList.remove('cursor-hover'));
    });
  }
  bindHoverTargets();
  window.bindCursorHoverTargets = bindHoverTargets;
}

function initTiltCards() {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = 'true';

    card.addEventListener('mousemove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const rotateX = ((y - rect.height / 2) / (rect.height / 2)) * -6;
      const rotateY = ((x - rect.width / 2) / (rect.width / 2)) * 6;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    });

    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0)';
    });
  });

  if (window.bindCursorHoverTargets) window.bindCursorHoverTargets();
}
window.initTiltCards = initTiltCards;

let revealObserver = null;

function initScrollReveal() {
  revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal').forEach((el) => {
    if (!el.closest('#home')) {
      revealObserver.observe(el);
    }
  });
}

function observeReveal(el) {
  if (revealObserver && !el.closest('#home') && !el.classList.contains('revealed')) {
    revealObserver.observe(el);
  }
}
window.observeReveal = observeReveal;

function revealHero() {
  document.querySelectorAll('#home .reveal').forEach((el) => el.classList.add('revealed'));
}
window.revealHero = revealHero;

function animateCount(el, target, duration) {
  const start = 0;
  const startTime = performance.now();

  function step(now) {
    const progress = Math.min((now - startTime) / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const value = Math.floor(start + (target - start) * eased);
    el.textContent = value;
    if (progress < 1) {
      requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }
  requestAnimationFrame(step);
}

function initStatCounters() {
  const statsContainer = document.querySelector('.about-stats');
  if (!statsContainer) return;

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.stat-number').forEach((el) => {
          const target = parseInt(el.getAttribute('data-target'), 10) || 0;
          animateCount(el, target, 1400);
        });
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  statObserver.observe(statsContainer);
}

function initSkillBars() {
  const skillsSection = document.getElementById('skills');
  if (!skillsSection) return;

  const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        document.querySelectorAll('.skill-bar-fill').forEach((el) => {
          const target = el.getAttribute('data-target-width') || 0;
          el.style.width = target + '%';
        });
        skillsObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  skillsObserver.observe(skillsSection);
}

let taglineTimeoutId = null;

function typeText(el, text, speed) {
  el.textContent = '';
  let i = 0;
  function step() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      taglineTimeoutId = setTimeout(step, speed);
    }
  }
  step();
}

function updateHeroTagline(lang) {
  const el = document.getElementById('hero-tagline-text');
  if (!el) return;
  const text = PORTFOLIO_DATA.tagline[lang];

  if (taglineTimeoutId) clearTimeout(taglineTimeoutId);

  if (window.PORTFOLIO_READY) {
    el.textContent = text;
  } else {
    typeText(el, text, 38);
  }
}
window.updateHeroTagline = updateHeroTagline;
