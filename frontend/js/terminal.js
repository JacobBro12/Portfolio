function initTerminal() {
  const body = document.getElementById('terminal-body');
  const input = document.getElementById('terminal-input');
  const windowEl = document.querySelector('.terminal-window');
  if (!body || !input) return;

  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  function printHtml(html, className) {
    const line = document.createElement('p');
    line.className = 'terminal-line' + (className ? ' ' + className : '');
    line.innerHTML = html;
    body.appendChild(line);
    body.scrollTop = body.scrollHeight;
  }

  function printCommandEcho(cmd) {
    printHtml('<span class="terminal-prompt-inline">jacob@kali:~$</span>' + escapeHtml(cmd), 'terminal-command');
  }

  function getLang() {
    return (typeof getCurrentLang === 'function') ? getCurrentLang() : 'en';
  }

  function getData() {
    return (typeof PORTFOLIO_DATA !== 'undefined') ? PORTFOLIO_DATA : null;
  }

  function getStrings() {
    const lang = getLang();
    return (typeof TRANSLATIONS !== 'undefined' && TRANSLATIONS[lang]) ? TRANSLATIONS[lang].terminal : null;
  }

  function buildCommands() {
    const lang = getLang();
    const data = getData();
    const strings = getStrings();

    return {
      help: () => {
        printHtml(strings ? strings.help : 'Available commands:');
        ['help', 'whoami', 'about', 'skills', 'projects', 'experience', 'contact', 'social', 'clear'].forEach((c) => {
          printHtml('&nbsp;&nbsp;<span class="terminal-highlight">' + c + '</span>');
        });
      },
      whoami: () => {
        if (!data) return;
        printHtml(escapeHtml(data.fullName + ' \u2014 ' + data.role[lang]));
      },
      about: () => {
        if (!data) return;
        printHtml(escapeHtml(data.aboutText[lang]));
      },
      skills: () => {
        if (!data) return;
        ['frontend', 'backend', 'tools'].forEach((cat) => {
          const names = data.skills[cat].map((s) => s.name).join(', ');
          printHtml('<span class="terminal-highlight">' + cat + ':</span> ' + escapeHtml(names));
        });
      },
      projects: () => {
        if (!data) return;
        data.projects.forEach((p, i) => {
          printHtml((i + 1) + '. <span class="terminal-highlight">' + escapeHtml(p.title) + '</span> \u2014 ' + escapeHtml(p.tags.join(', ')));
        });
      },
      experience: () => {
        if (!data) return;
        data.experience.forEach((e) => {
          printHtml('<span class="terminal-highlight">' + escapeHtml(e.role[lang]) + '</span> @ ' + escapeHtml(e.company) + ' (' + escapeHtml(e.period[lang]) + ')');
        });
      },
      contact: () => {
        if (!data) return;
        printHtml('Email: ' + escapeHtml(data.email));
        printHtml('Telegram: ' + escapeHtml(data.socials.telegram));
      },
      social: () => {
        if (!data) return;
        printHtml('GitHub: ' + escapeHtml(data.socials.github));
        printHtml('LinkedIn: ' + escapeHtml(data.socials.linkedin));
        printHtml('Instagram: ' + escapeHtml(data.socials.instagram));
      },
      date: () => {
        printHtml(escapeHtml(new Date().toString()));
      },
      sudo: () => {
        printHtml(strings ? strings.sudo : "Nice try, but you don't have root access here.", 'terminal-muted');
      },
      clear: () => {
        body.innerHTML = '';
      }
    };
  }

  input.addEventListener('keydown', (event) => {
    if (event.key !== 'Enter') return;

    const raw = input.value.trim();
    if (!raw) return;

    printCommandEcho(raw);
    input.value = '';

    const commands = buildCommands();
    const key = raw.toLowerCase().split(' ')[0];
    const strings = getStrings();

    if (commands[key]) {
      commands[key]();
    } else {
      const notFound = strings ? strings.notFound : 'command not found:';
      const hint = strings ? strings.notFoundHint : 'Type <span class="terminal-highlight">help</span> for available commands.';
      printHtml(notFound + ' ' + escapeHtml(key) + '. ' + hint, 'terminal-error');
    }
  });

  if (windowEl) {
    windowEl.addEventListener('click', (event) => {
      if (event.target !== input) {
        input.focus();
      }
    });
  }
}
