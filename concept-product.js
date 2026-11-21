(() => {
  const mark = document.querySelector('.ai-word');
  if (!mark) return;
  let introTimer;
  let interacted = false;
  function setLogo(show) {
    mark.classList.toggle('shows-logo', show);
    mark.setAttribute('aria-pressed', String(show));
  }
  function stopIntro() {
    interacted = true;
    clearTimeout(introTimer);
  }
  function startIntro() {
    if (interacted) return;
    setLogo(true);
    introTimer = setTimeout(() => setLogo(false), 1600);
  }
  mark.addEventListener('click', () => { stopIntro(); setLogo(!mark.classList.contains('shows-logo')); });
  mark.addEventListener('pointerleave', () => { stopIntro(); setLogo(false); });
  mark.addEventListener('blur', () => { stopIntro(); setLogo(false); });
  mark.addEventListener('keydown', event => {
    if (event.key === 'Escape') { stopIntro(); setLogo(false); }
  });
  if (document.readyState === 'complete') startIntro();
  else window.addEventListener('load', startIntro, { once: true });
})();

(() => {
  const tabs = [...document.querySelectorAll('[role="tab"]')];
  function showTab(tab, moveFocus = false) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
    try { sessionStorage.setItem('portfolio-active-tab', tab.id); } catch {}
    if (moveFocus) tab.focus();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
  const isReload = performance.getEntriesByType('navigation')[0]?.type === 'reload';
  if (isReload) {
    try {
      const savedTab = document.getElementById(sessionStorage.getItem('portfolio-active-tab'));
      if (savedTab && tabs.includes(savedTab)) {
        tabs.forEach(item => { const active = item === savedTab; item.setAttribute('aria-selected', String(active)); item.tabIndex = active ? 0 : -1; document.getElementById(item.getAttribute('aria-controls')).hidden = !active; });
      }
      const y = Number(sessionStorage.getItem('portfolio-scroll-y'));
      if (Number.isFinite(y)) window.addEventListener('load', () => requestAnimationFrame(() => window.scrollTo(0, y)), { once: true });
    } catch {}
  }
  window.addEventListener('pagehide', () => { try { sessionStorage.setItem('portfolio-scroll-y', String(window.scrollY)); } catch {} });
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => showTab(tab));
    tab.addEventListener('keydown', event => {
      let next;
      if (event.key === 'ArrowRight') next = (index + 1) % tabs.length;
      else if (event.key === 'ArrowLeft') next = (index - 1 + tabs.length) % tabs.length;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      showTab(tabs[next], true);
    });
  });
  document.querySelector('[data-go="ai"]').addEventListener('click', () => showTab(document.getElementById('tab-ai'), true));
  const steps = [
    { label:'ШАГ 01 / ВЫБРАТЬ ВИДЕО', title:'Начать с интереса', description:'Пользователь выбирает видео самостоятельно и добавляет ссылку на YouTube или Shorts.', icon:'▶', visual:'your video', note:'интерес → практика' },
    { label:'ШАГ 02 / ПОЛУЧИТЬ РАЗБОР', title:'Понять содержание', description:'Выбранный режим помогает получить основную мысль видео, слова или живые выражения для практики.', icon:'✦', visual:'смысл + речь', note:'видео → материал' },
    { label:'ШАГ 03 / МАТЕРИАЛ ДЛЯ ПРАКТИКИ', title:'Лексика и вопросы', description:'Результат разбора содержит материал для практики: слова и выражения, а в мини-уроке — вопросы на понимание видео.', icon:'＋', visual:'лексика + вопросы', note:'разбор → материал' },
    { label:'ШАГ 04 / ВЫБРАТЬ ПРАКТИКУ', title:'Выбрать свой путь', description:'Продолжите в уроке с последовательными заданиями или перейдите в тетрадь: создайте текст с выбранными выражениями и потренируйтесь в пересказе.', icon:'↗', visual:'урок / тетрадь', note:'материал → практика' }
  ];
  const stepButtons = [...document.querySelectorAll('.journey-step')];
  stepButtons.forEach(button => button.addEventListener('click', () => {
    const step = steps[Number(button.dataset.step)];
    stepButtons.forEach(item => { const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active)); });
    document.getElementById('step-label').textContent = step.label;
    document.getElementById('step-title').textContent = step.title;
    document.getElementById('step-description').textContent = step.description;
    const visual = document.getElementById('step-visual');
    visual.querySelector('span').textContent = step.icon;
    visual.querySelector('strong').textContent = step.visual;
    visual.querySelector('small').textContent = step.note;
  }));
  const paths = {
    lesson: {label:'ТРАЕКТОРИЯ / УРОК', image:'assets/lesson.png', alt:'Фрагмент урока Video2English: самостоятельный ответ и обратная связь', title:'Понять → вспомнить → применить', copy:'Пользователь отвечает на вопрос, вспоминает лексику и составляет собственную фразу с материалом урока.'},
    notebook: {label:'ТРАЕКТОРИЯ / ТЕТРАДЬ', image:'assets/notebook.png', alt:'Фрагмент тетради Video2English: создание текста с выбранными выражениями', title:'Сохранить → создать → пересказать', copy:'Пользователь сохраняет выражения, создаёт текст по теме и работает с пересказом и обратной связью.'}
  };
  const pathButtons = [...document.querySelectorAll('.path-choice')];
  pathButtons.forEach(button => button.addEventListener('click', () => {
    const path = paths[button.dataset.path];
    pathButtons.forEach(item => {const active = item === button; item.classList.toggle('active', active); item.setAttribute('aria-pressed', String(active));});
    document.getElementById('path-label').textContent = path.label;
    const image = document.getElementById('path-image'); image.src = path.image; image.alt = path.alt;
    document.getElementById('path-title').textContent = path.title;
    document.getElementById('path-copy').textContent = path.copy;
  }));
  const card = document.querySelector('.journey-card');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {if (entries.some(entry => entry.isIntersecting)) {card.classList.add('in-view'); observer.disconnect();}}, {threshold:.2});
    observer.observe(card);
  } else card.classList.add('in-view');
})();

(() => {
  const opener = document.getElementById('open-mock');
  const dialog = document.getElementById('mock-dialog');
  const close = dialog.querySelector('.mock-dialog-close');
  opener.addEventListener('click', () => {
    const content = dialog.querySelector('.mock-dialog-content');
    if (!content.firstElementChild) {
      const clone = document.querySelector('.hero-art .product-mock').cloneNode(true);
      clone.style.removeProperty('transform');
      clone.querySelector('.mock-heading .mock-help')?.remove();
      clone.prepend(document.getElementById('mock-topbar-template').content.cloneNode(true));
      clone.querySelector('.mock-analyze > p').insertAdjacentHTML('beforeend', ' <span class="mock-inline-help" aria-hidden="true">?</span>');
      clone.querySelector('.mock-notebook > p').textContent = '5 слов · 4 заметки';
      const tags = clone.querySelectorAll('.mock-tags span');
      ['cut short', 'coachable', 'enduring it for you'].forEach((text, index) => tags[index].textContent = text);
      clone.querySelector('.mock-continue .mock-title strong').textContent = 'Последний урок · Выражения: Как отвечать на собеседовании';
      clone.querySelector('.mock-continue .mock-chip').textContent = 'Выполнено 1 из 3 заданий';
      const progress = clone.querySelectorAll('.mock-progress small');
      progress[0].textContent = '0/1 ответа проверено';
      progress[1].textContent = '0/14 слов распределено';
      content.append(clone);
    }
    dialog.showModal();
    document.body.style.overflow = 'hidden';
  });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });
  dialog.addEventListener('close', () => { document.body.style.overflow = ''; opener.focus(); });
})();

// Preserve the desktop composition instead of reflowing its internal cards.
(() => {
  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) fit(target);
  });
  function fit(viewport) {
    const canvas = viewport.querySelector('.product-mock');
    const scale = Math.min(1, viewport.clientWidth / 1040);
    if (!scale) return;
    canvas.style.transform = `scale(${scale})`;
    const height = viewport.closest('.hero-art') ? 555 : canvas.offsetHeight;
    viewport.style.height = `${height * scale + (viewport.offsetHeight - viewport.clientHeight)}px`;
  }
  function wrap(canvas) {
    const viewport = document.createElement('div');
    viewport.className = 'mock-viewport';
    canvas.before(viewport);
    viewport.append(canvas);
    if (viewport.closest('.hero-art')) viewport.append(document.getElementById('open-mock'));
    resize.observe(viewport);
    fit(viewport);
  }
  wrap(document.querySelector('.hero-art .product-mock'));
  const content = document.querySelector('.mock-dialog-content');
  new MutationObserver(() => {
    const canvas = content.querySelector(':scope > .product-mock');
    if (canvas) wrap(canvas);
  }).observe(content, { childList: true });
})();

// Illustrative URL entry for the first journey step; no request is sent.
(() => {
  const visual = document.getElementById('step-visual');
  const demo = document.createElement('div');
  demo.className = 'journey-url-demo';
  demo.innerHTML = '<div class="journey-url-title">Новый разбор</div><div class="journey-url-label">Вставьте ссылку на YouTube или Shorts</div><div class="journey-url-field"><code>youtube.com/shorts/demo123</code></div><div class="journey-url-note">Пример ссылки</div>';
  visual.append(demo);
  function update() {
    const first = document.querySelector('.journey-step[data-step="0"]').getAttribute('aria-pressed') === 'true';
    visual.classList.toggle('is-url-demo', first);
    visual.parentElement.classList.toggle('has-url-demo', first);
  }
  document.querySelectorAll('.journey-step').forEach(button => button.addEventListener('click', update));
  update();
})();

// A compact, illustrative analysis result for the second journey step.
(() => {
  const visual = document.getElementById('step-visual');
  const demo = document.createElement('div');
  demo.className = 'journey-analysis-demo';
  demo.innerHTML = '<div class="analysis-loading"><div class="analysis-caption">Разбираем видео<span class="analysis-dot"></span></div><i></i><i></i></div><div class="analysis-result"><div class="analysis-caption">Главная мысль</div><p>Как находить время для чтения каждый день.</p><div class="analysis-word"><div class="analysis-word-heading">Слово из видео <span class="analysis-level">B1</span></div><strong>coachable</strong><div class="analysis-translation">легко обучаемый</div><div class="analysis-definition">able to be taught or trained easily</div><div class="analysis-example">I am coachable.</div><div class="analysis-save"><div class="analysis-save-before">＋ Сохранить</div><div class="analysis-save-after">✓ Сохранено</div></div></div><div class="analysis-ready"><svg viewBox="0 0 20 20" aria-hidden="true"><path d="m4 10 4 4 8-8"/></svg>Разбор готов</div></div>';
  visual.append(demo);
  function update() {
    const active = document.querySelector('.journey-step[data-step="1"]').getAttribute('aria-pressed') === 'true';
    visual.classList.toggle('is-analysis-demo', active);
    visual.parentElement.classList.toggle('has-analysis-demo', active);
  }
  document.querySelectorAll('.journey-step').forEach(button => button.addEventListener('click', update));
  update();
})();

// Third step: a compact set of practice materials from the reading example.
(() => {
  const visual = document.getElementById('step-visual');
  const demo = document.createElement('div');
  demo.className = 'practice-material-demo';
  demo.innerHTML = '<div class="material-scene material-words"><div class="material-caption">Лексика из видео</div><div class="material-word"><b>make time for</b><div>находить время для</div></div><div class="material-word"><b>daily habit</b><div>ежедневная привычка</div></div></div><div class="material-scene material-question"><div class="material-caption">Ответьте своими словами,<br>используя выражение</div><div class="material-target"><mark>make time for</mark></div><div class="material-prompt">How do you make time for reading?</div><div class="material-answer"><div class="material-answer-label">Пример ответа</div>I <mark>make time for</mark> reading every evening.</div></div><div class="material-scene material-complete"><div class="material-check">✓</div><div class="material-complete-title">Материал для практики готов</div><div class="material-chips"><div>Лексика</div><div>Вопросы</div></div></div>';
  visual.append(demo);
  function update() {
    visual.classList.toggle('is-material-demo', document.querySelector('.journey-step[data-step="2"]').getAttribute('aria-pressed') === 'true');
  }
  document.querySelectorAll('.journey-step').forEach(button => button.addEventListener('click', update));
  update();
})();

// Fourth step: two practice routes, with the choice left to the learner.
(() => {
  const visual = document.getElementById('step-visual');
  const demo = document.createElement('div');
  demo.className = 'practice-route-demo';
  demo.innerHTML = '<div class="route-option route-lesson"><div class="route-name">Урок</div><div class="route-steps">Понять → вспомнить → применить</div><div class="route-note">Пошаговая практика</div></div><div class="route-option route-notebook"><div class="route-name">Тетрадь</div><div class="route-steps">Выражения → текст → пересказ</div><div class="route-note">Самостоятельная работа</div></div>';
  visual.append(demo);
  function update() {
    visual.classList.toggle('is-route-demo', document.querySelector('.journey-step[data-step="3"]').getAttribute('aria-pressed') === 'true');
  }
  document.querySelectorAll('.journey-step').forEach(button => button.addEventListener('click', update));
  update();
})();

// Centre each connector between the numbered nodes, independently of label width.
(() => {
  const row = document.querySelector('.journey-steps');
  const nodes = [...row.querySelectorAll('.node')];
  const lines = [...row.querySelectorAll('.connector')];
  function alignConnectors() {
    lines.forEach((line, index) => {
      line.style.left = '0px';
      if (!line.getClientRects().length) return;
      const start = nodes[index].getBoundingClientRect();
      const end = nodes[index + 1].getBoundingClientRect();
      const bounds = line.getBoundingClientRect();
      const midpoint = (start.left + start.width / 2 + end.left + end.width / 2) / 2;
      line.style.left = `${midpoint - bounds.left - bounds.width / 2}px`;
    });
  }
  new ResizeObserver(alignConnectors).observe(row);
  alignConnectors();
})();

// Brief ring pulse on each step activation, including repeated clicks.
(() => {
  document.querySelectorAll('.journey-step').forEach(button => {
    const node = button.querySelector('.node');
    let timer;
    button.addEventListener('click', () => {
      clearTimeout(timer);
      node.classList.remove('step-pulse');
      void node.offsetWidth;
      node.classList.add('step-pulse');
      timer = setTimeout(() => node.classList.remove('step-pulse'), 1100);
    });
  });
})();

// Match all decision cards to the tallest content, including collapsed rows.
(() => {
  const list = document.querySelector('.decision-list');
  let lastWidth = 0;
  function equalize() {
    const width = list.getBoundingClientRect().width;
    if (!width) return;
    const probe = list.cloneNode(true);
    probe.setAttribute('aria-hidden', 'true');
    probe.inert = true;
    Object.assign(probe.style, {position:'absolute', visibility:'hidden', pointerEvents:'none', width:`${width}px`, left:'0', top:'0'});
    probe.querySelectorAll('details').forEach(item => item.open = true);
    probe.querySelectorAll('.decision-body > div').forEach(card => card.style.height = 'auto');
    list.parentElement.append(probe);
    const height = Math.ceil(Math.max(...[...probe.querySelectorAll('.decision-body > div')].map(card => card.getBoundingClientRect().height)));
    probe.remove();
    list.querySelectorAll('.decision-body > div').forEach(card => card.style.height = `${height}px`);
  }
  new ResizeObserver(() => {
    const width = list.getBoundingClientRect().width;
    if (width !== lastWidth) { lastWidth = width; equalize(); }
  }).observe(list);
  document.fonts.ready.then(equalize);
})();

// Decorative slide markers follow visibility without changing reading or focus order.
(() => {
  const labels = document.querySelectorAll('.section-index');
  if (!('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => entry.target.classList.toggle('is-in-view', entry.isIntersecting));
  }, { rootMargin: '-130px 0px -15% 0px', threshold: 0.5 });
  labels.forEach(label => observer.observe(label));
})();