function initLoader() {
  const loader = document.getElementById('loader');
  const logEl = document.getElementById('boot-log');
  const app = document.getElementById('app');

  if (!loader || !app || !logEl) return;

  const techCount = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.technologiesCount) || 18;
  const projectCount = (typeof PORTFOLIO_DATA !== 'undefined' && PORTFOLIO_DATA.projects && PORTFOLIO_DATA.projects.length) || 6;

  const bootLines = [
    { text: 'Mounted /home/jacobdev', type: 'ok' },
    { text: 'Started Kernel Module Loader', type: 'ok' },
    { text: 'Starting Node.js Runtime...', type: 'pending' },
    { text: 'Started Node.js Runtime', type: 'ok' },
    { text: 'Starting React Renderer...', type: 'pending' },
    { text: 'Started React Renderer', type: 'ok' },
    { text: 'Loaded Skill Modules (' + techCount + ')', type: 'ok' },
    { text: 'Mounted /projects (' + projectCount + ' repositories)', type: 'ok' },
    { text: 'Starting Three.js Engine...', type: 'pending' },
    { text: 'Started Three.js Engine', type: 'ok' },
    { text: 'Reached target Full-Stack Developer', type: 'ok' },
    { text: 'Started portfolio.service', type: 'ok' }
  ];

  let skipped = false;
  let finished = false;

  function formatLine(line) {
    if (line.type === 'ok') {
      return '<span class="boot-ok">[  OK  ]</span> ' + line.text;
    }
    return '<span class="boot-pending">         ' + line.text + '</span>';
  }

  function typeInto(el, text, speed, callback) {
    let idx = 0;
    function step() {
      if (skipped) {
        el.textContent = text;
        if (callback) callback();
        return;
      }
      if (idx < text.length) {
        el.textContent += text.charAt(idx);
        idx++;
        setTimeout(step, speed);
      } else if (callback) {
        callback();
      }
    }
    step();
  }

  let i = 0;
  function printNextLine() {
    if (skipped) {
      finishLoading();
      return;
    }
    if (i < bootLines.length) {
      const row = document.createElement('div');
      row.innerHTML = formatLine(bootLines[i]);
      logEl.appendChild(row);
      i++;
      setTimeout(printNextLine, 70 + Math.random() * 110);
    } else {
      setTimeout(printLogin, 500);
    }
  }

  function printLogin() {
    if (skipped) {
      finishLoading();
      return;
    }

    const blank = document.createElement('div');
    blank.className = 'boot-blank';
    logEl.appendChild(blank);

    const loginLine = document.createElement('div');
    loginLine.innerHTML = 'jacobdev login: <span id="boot-username"></span><span class="boot-cursor"></span>';
    logEl.appendChild(loginLine);

    typeInto(document.getElementById('boot-username'), 'jacob', 110, () => {
      if (skipped) { finishLoading(); return; }
      setTimeout(() => {
        const cursor = loginLine.querySelector('.boot-cursor');
        if (cursor) cursor.remove();

        const passLine = document.createElement('div');
        passLine.innerHTML = 'Password: <span id="boot-password"></span><span class="boot-cursor"></span>';
        logEl.appendChild(passLine);

        typeInto(document.getElementById('boot-password'), '\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022', 60, () => {
          if (skipped) { finishLoading(); return; }
          setTimeout(() => {
            const cursor2 = passLine.querySelector('.boot-cursor');
            if (cursor2) cursor2.remove();

            const welcomeLine = document.createElement('div');
            welcomeLine.className = 'boot-welcome';
            welcomeLine.textContent = 'Welcome to JacobDev \u2014 Full-Stack Web Developer.';
            logEl.appendChild(welcomeLine);

            setTimeout(finishLoading, 700);
          }, 300);
        });
      }, 400);
    });
  }

  function finishLoading() {
    if (finished) return;
    finished = true;

    loader.classList.add('loader-hidden');
    document.body.classList.remove('no-scroll');
    app.classList.remove('app-hidden');

    if (window.revealHero) window.revealHero();
    if (window.updateHeroTagline && window.getCurrentLang) {
      window.updateHeroTagline(window.getCurrentLang());
    }

    window.PORTFOLIO_READY = true;

    setTimeout(() => {
      loader.remove();
    }, 700);
  }

  loader.addEventListener('click', () => {
    skipped = true;
  });

  printNextLine();
}
