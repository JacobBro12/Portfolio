const SOCIAL_ICONS = {
  gmail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg>',
  instagram: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" stroke="none"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="6" cy="6" r="2.3"/><circle cx="6" cy="18" r="2.3"/><circle cx="18" cy="6" r="2.3"/><path d="M6 8.3V16"/><path d="M8.3 6H13a4 4 0 0 1 4 4"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M7.5 10.5v6"/><path d="M7.5 7.5v.01"/><path d="M11.5 16.5v-4a2 2 0 0 1 4 0v4"/><path d="M11.5 10.5v6"/></svg>'
};

function getSocialEntries() {
  return [
    { key: 'gmail', url: PORTFOLIO_DATA.socials.gmail, labelKey: 'email' },
    { key: 'telegram', url: PORTFOLIO_DATA.socials.telegram, labelKey: 'telegram' },
    { key: 'instagram', url: PORTFOLIO_DATA.socials.instagram, labelKey: 'instagram' },
    { key: 'github', url: PORTFOLIO_DATA.socials.github, labelKey: 'github' },
    { key: 'linkedin', url: PORTFOLIO_DATA.socials.linkedin, labelKey: 'linkedin' }
  ];
}

function renderPersonalContent(lang) {
  const roleEl = document.getElementById('hero-role');
  if (roleEl) roleEl.textContent = PORTFOLIO_DATA.role[lang];

  const aboutTextEl = document.getElementById('about-text');
  if (aboutTextEl) aboutTextEl.textContent = PORTFOLIO_DATA.aboutText[lang];

  const yearsEl = document.getElementById('stat-years');
  const projectsEl = document.getElementById('stat-projects');
  const techEl = document.getElementById('stat-tech');
  if (yearsEl) yearsEl.setAttribute('data-target', PORTFOLIO_DATA.yearsExperience);
  if (projectsEl) projectsEl.setAttribute('data-target', PORTFOLIO_DATA.projectsCompleted);
  if (techEl) techEl.setAttribute('data-target', PORTFOLIO_DATA.technologiesCount);
}

function buildSkillItem(skill) {
  return `
    <div class="skill-item">
      <div class="skill-item-header">
        <span class="skill-name">${skill.name}</span>
        <span class="skill-percent">${skill.level}%</span>
      </div>
      <div class="skill-bar">
        <div class="skill-bar-fill" data-target-width="${skill.level}"></div>
      </div>
    </div>
  `;
}

function renderSkills() {
  const frontendList = document.getElementById('skills-frontend-list');
  const backendList = document.getElementById('skills-backend-list');
  const toolsList = document.getElementById('skills-tools-list');

  if (frontendList) frontendList.innerHTML = PORTFOLIO_DATA.skills.frontend.map(buildSkillItem).join('');
  if (backendList) backendList.innerHTML = PORTFOLIO_DATA.skills.backend.map(buildSkillItem).join('');
  if (toolsList) toolsList.innerHTML = PORTFOLIO_DATA.skills.tools.map(buildSkillItem).join('');

  if (window.PORTFOLIO_READY) {
    document.querySelectorAll('.skill-bar-fill').forEach((el) => {
      el.style.width = el.getAttribute('data-target-width') + '%';
    });
  }
}

function buildProjectCard(project, lang, index) {
  const revealClass = window.PORTFOLIO_READY ? 'reveal revealed' : 'reveal';
  const delay = (index % 3) * 0.12;
  return `
    <div class="project-card tilt-card ${revealClass}" style="transition-delay:${delay}s">
      <div class="project-image">
        <img src="${project.image}" alt="${project.title}" loading="lazy">
        <div class="project-image-overlay"></div>
      </div>
      <div class="project-content">
        <h3 class="project-title">${project.title}</h3>
        <p class="project-desc">${project.description[lang]}</p>
        <div class="project-tags">${project.tags.map((t) => `<span class="tag">${t}</span>`).join('')}</div>
        <div class="project-links">
          <a href="${project.demoUrl}" class="project-link" target="_blank" rel="noopener" data-i18n="projects.demo">Live Demo</a>
          <a href="${project.codeUrl}" class="project-link" target="_blank" rel="noopener" data-i18n="projects.code">Source Code</a>
        </div>
      </div>
    </div>
  `;
}

function renderProjects(lang) {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;
  grid.innerHTML = PORTFOLIO_DATA.projects.map((p, i) => buildProjectCard(p, lang, i)).join('');

  if (window.initTiltCards) window.initTiltCards();

  if (!window.PORTFOLIO_READY && window.observeReveal) {
    grid.querySelectorAll('.reveal').forEach(window.observeReveal);
  }
}

function buildTimelineItem(exp, lang, index) {
  const revealClass = window.PORTFOLIO_READY ? 'reveal revealed' : 'reveal';
  const delay = index * 0.1;
  return `
    <div class="timeline-item ${revealClass}" style="transition-delay:${delay}s">
      <span class="timeline-marker"></span>
      <div class="timeline-content">
        <span class="timeline-period">${exp.period[lang]}</span>
        <h3 class="timeline-role">${exp.role[lang]}</h3>
        <span class="timeline-company">${exp.company}</span>
        <p class="timeline-desc">${exp.description[lang]}</p>
      </div>
    </div>
  `;
}

function renderExperience(lang) {
  const timeline = document.getElementById('experience-timeline');
  if (!timeline) return;
  timeline.innerHTML = PORTFOLIO_DATA.experience.map((exp, i) => buildTimelineItem(exp, lang, i)).join('');

  if (!window.PORTFOLIO_READY && window.observeReveal) {
    timeline.querySelectorAll('.reveal').forEach(window.observeReveal);
  }
}

function renderHeroSocials() {
  const container = document.getElementById('hero-socials');
  if (!container) return;
  container.innerHTML = getSocialEntries().map((s) => `
    <a href="${s.url}" target="_blank" rel="noopener" aria-label="${s.labelKey}">${SOCIAL_ICONS[s.key]}</a>
  `).join('');
}

function renderContactLinks(lang) {
  const container = document.getElementById('contact-links');
  if (!container) return;

  const valueMap = {
    gmail: PORTFOLIO_DATA.email,
    telegram: '@' + PORTFOLIO_DATA.socials.telegram.split('/').pop(),
    instagram: '@' + PORTFOLIO_DATA.socials.instagram.split('/').pop(),
    github: '@' + PORTFOLIO_DATA.socials.github.split('/').pop(),
    linkedin: PORTFOLIO_DATA.socials.linkedin.replace('https://', '')
  };

  container.innerHTML = getSocialEntries().map((s) => `
    <a href="${s.url}" class="contact-link-item" target="_blank" rel="noopener">
      <span class="contact-link-icon">${SOCIAL_ICONS[s.key]}</span>
      <span class="contact-link-text">
        <span class="contact-link-label">${TRANSLATIONS[lang].social[s.labelKey]}</span>
        <span class="contact-link-value">${valueMap[s.key]}</span>
      </span>
    </a>
  `).join('');
}

function renderDynamicSections(lang) {
  renderPersonalContent(lang);
  renderSkills();
  renderProjects(lang);
  renderExperience(lang);
  renderHeroSocials();
  renderContactLinks(lang);
}
