(() => {
  const mark = document.querySelector('.ai-word');
  function setLogo(show) {
    mark.classList.toggle('shows-logo', show);
    mark.setAttribute('aria-pressed', String(show));
  }
  mark.addEventListener('click', () => setLogo(!mark.classList.contains('shows-logo')));
  mark.addEventListener('pointerleave', () => setLogo(false));
  mark.addEventListener('blur', () => setLogo(false));
  mark.addEventListener('keydown', event => {
    if (event.key === 'Escape') setLogo(false);
  });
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
    if (moveFocus) tab.focus();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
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
    { label:'ШАГ 01 / СВОЁ ВИДЕО', title:'Начать с интереса', description:'Пользователь выбирает видео самостоятельно и добавляет ссылку на YouTube или Shorts.', icon:'▶', visual:'your video', note:'интерес → практика' },
    { label:'ШАГ 02 / РАЗБОР', title:'Понять контекст', description:'Выбранный режим помогает получить основную мысль видео, слова или живые выражения для практики.', icon:'✦', visual:'смысл + речь', note:'видео → материал' },
    { label:'ШАГ 03 / ВЫРАЖЕНИЯ', title:'Выбрать полезное', description:'Слова и выражения можно сохранить, чтобы вернуться к ним в уроке или тетради.', icon:'＋', visual:'make time for', note:'выражение → тетрадь' },
    { label:'ШАГ 04 / ПРАКТИКА', title:'Применить своими словами', description:'Урок и тетрадь ведут к самостоятельному ответу, работе с выражениями и обратной связи.', icon:'↗', visual:'your own words', note:'материал → практика' }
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
