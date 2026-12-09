(function () {
  const bootScreen = document.getElementById('bootScreen');
  const bootBody = document.getElementById('bootBody');
  const bootSkip = document.getElementById('bootSkip');
  if (!bootScreen || !bootBody) return;

  const SEEN_KEY = 'kp-boot-seen';
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const dismiss = () => {
    bootScreen.classList.add('boot-hidden');
    document.documentElement.style.overflow = '';
    sessionStorage.setItem(SEEN_KEY, '1');
    setTimeout(() => bootScreen.remove(), 550);
  };

  if (sessionStorage.getItem(SEEN_KEY)) {
    bootScreen.remove();
    return;
  }

  document.documentElement.style.overflow = 'hidden';

  const PROMPT = 'kyle@potter ~ % ';
  const script = [
    { cmd: 'whoami' },
    { out: 'kyle potter — technical site reliability engineering manager', cls: 'boot-dim' },
    { gap: true },
    { cmd: './launch-portfolio.sh' },
    { out: '[ok] authenticating session', cls: 'boot-ok' },
    { out: '[ok] mounting experience/', cls: 'boot-ok' },
    { out: '[ok] compiling skills.json', cls: 'boot-ok' },
    { out: '[ok] verifying FedRAMP compliance posture', cls: 'boot-ok' },
    { out: '[ok] establishing secure connection', cls: 'boot-ok' },
    { gap: true },
    { out: 'portfolio ready — welcome.', cls: 'boot-dim' },
  ];

  let skip = reduceMotion;
  let history = '';

  const escapeHtml = (str) =>
    str.replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));

  const paint = (current) => {
    bootBody.innerHTML = history + current + '<span class="boot-cursor"></span>';
  };

  const sleep = (ms) => (skip ? Promise.resolve() : new Promise((r) => setTimeout(r, ms)));

  const typeLine = async (text) => {
    let cur = '';
    for (const ch of text) {
      if (skip) { cur = text; break; }
      cur += ch;
      paint(`<span class="boot-prompt">${PROMPT}</span>${escapeHtml(cur)}`);
      await sleep(26);
    }
    history += `<span class="boot-prompt">${PROMPT}</span>${escapeHtml(text)}\n`;
    paint('');
  };

  const outLine = async (text, cls) => {
    await sleep(140);
    history += `<span class="${cls}">${escapeHtml(text)}</span>\n`;
    paint('');
  };

  const run = async () => {
    for (const line of script) {
      if (line.cmd) await typeLine(line.cmd);
      else if (line.out) await outLine(line.out, line.cls);
      else if (line.gap) { history += '\n'; paint(''); }
    }
    await sleep(500);
    dismiss();
  };

  const triggerSkip = () => {
    if (skip) return;
    skip = true;
  };

  bootSkip.addEventListener('click', triggerSkip);
  bootScreen.addEventListener('click', triggerSkip);
  window.addEventListener('keydown', triggerSkip, { once: true });

  run();
})();
