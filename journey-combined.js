
(() => {
  const root = document.getElementById('v2e-journey-combined');
  if (!root) return;
  const stage = root.querySelector('#vj-example-stage');
  const label = root.querySelector('#vj-example-label');
  const title = root.querySelector('#vj-example-title');
  const description = root.querySelector('#vj-example-description');
  const map = root.querySelector('.vj-map');
  const connections = root.querySelector('.vj-connections');
  const sceneButtons = Array.from(root.querySelectorAll('[data-scene]'));
  const example = root.querySelector('.vj-example');
  const exampleAnchor = document.createComment('original example position');
  example.before(exampleAnchor);
  example.id = 'vj-inline-example';
  let mobileExpanded = false;
  function placeExample() {
    const mobileLayout = window.matchMedia('(max-width: 640px)').matches;
    const activeButton = sceneButtons.find(button => button.dataset.scene === selected);
    if (mobileLayout && activeButton) activeButton.after(example);
    else exampleAnchor.after(example);
    example.hidden = mobileLayout && !mobileExpanded;
    map.classList.toggle('has-inline-example', mobileLayout && !example.hidden);
    sceneButtons.forEach(button => {
      button.setAttribute('aria-controls', example.id);
      button.setAttribute('aria-expanded', String(mobileLayout && !example.hidden && button.dataset.scene === selected));
    });
  }
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let selected = 'lesson-apply';
  let mode = 'shorts';
  let pendingTrace = false;
  const expression = '<span class="vj-expression">make time for</span>';
  const meta = (left, right) => '<div class="vj-demo-meta"><span>' + left + '</span><span class="vj-demo-badge">' + right + '</span></div>';
  const result = (heading, text) => '<div class="vj-demo-feedback"><strong>' + heading + '</strong>' + text + '</div>';
  const scenes = {
    video: {
      label: 'ОБЩИЙ ЭТАП / ВИДЕО', title: 'Начать со своего интереса',
      description: 'Ссылка на видео и режим задают начало сценария.',
      render: () => meta('НОВЫЙ РАЗБОР', 'Два режима') + '<h4 class="vj-demo-title">Добавить видео</h4><div class="vj-demo-field">youtube.com/shorts/example</div><span class="vj-demo-label">Режим анализа</span><div class="vj-options"><button type="button" class="vj-option cursor-interaction" data-mode="shorts" aria-pressed="' + (mode === 'shorts') + '">Мини-урок Shorts</button><button type="button" class="vj-option cursor-interaction" data-mode="expressions" aria-pressed="' + (mode === 'expressions') + '">Охотник за выражениями</button></div>' + result(mode === 'shorts' ? 'Содержание и лексика' : 'Выражения из речи', mode === 'shorts' ? 'Материал для короткого урока.' : 'Идиомы, коллокации и фразовые глаголы.')
    },
    analysis: {
      label: 'ОБЩИЙ ЭТАП / РАЗБОР', title: 'Получить материал для практики',
      description: 'Полезное выражение остаётся связанным с контекстом видео.',
      render: () => meta('ФРАГМЕНТ ВИДЕО', 'Пример разбора') + '<div class="vj-demo-field">I try to <mark>make time for</mark> reading.</div><span class="vj-demo-label">Полезное выражение</span>' + expression + '<p class="vj-demo-paragraph">Находить время для чего-либо</p>' + result('Дальше — практика', 'Урок с заданиями или работа в тетради.')
    },
    'lesson-meaning': {
      label: 'УРОК / ПОНИМАНИЕ', title: 'Передать основную мысль',
      description: 'Вопрос по видео и ответ своими словами.',
      render: () => meta('ПОНЯТЬ СОДЕРЖАНИЕ', 'Шаг 1 из 3') + '<h4 class="vj-demo-title">What does the speaker make time for?</h4><span class="vj-demo-label">Свой ответ</span><div class="vj-demo-field">The speaker makes time for reading.</div>' + result('Смысл передан', 'Названо занятие из фрагмента видео.')
    },
    'lesson-words': {
      label: 'УРОК / ЛЕКСИКА', title: 'Вспомнить выражение',
      description: 'Пользователь отмечает, что помнит и к чему хочет вернуться.',
      render: () => meta('ВСПОМНИТЬ ЛЕКСИКУ', 'Шаг 2 из 3') + '<h4 class="vj-demo-title">Что означает это выражение?</h4>' + expression + '<div class="vj-options"><button type="button" class="vj-option cursor-interaction" data-word="know" aria-pressed="true">Знаю</button><button type="button" class="vj-option cursor-interaction" data-word="repeat" aria-pressed="false">На повторение</button></div><div class="vj-demo-feedback" id="vj-word-feedback"><strong>Отмечено: знаю</strong>Находить время для чего-либо.</div>'
    },
    'lesson-apply': {
      label: 'УРОК / СВОЯ ФРАЗА', title: 'Применить выражение в своём ответе',
      description: 'Из материала видео — в собственный контекст.',
      render: () => meta('ПРИМЕНИТЬ', 'Шаг 3 из 3') + '<span class="vj-demo-label">Выражение из видео</span>' + expression + '<span class="vj-demo-label">Свой пример</span><div class="vj-demo-field">I <mark>make time for</mark> English every morning.</div><button type="button" class="vj-demo-action cursor-interaction" data-show-feedback="lesson" aria-expanded="false" aria-controls="vj-sample-feedback">Показать пример проверки</button><div class="vj-demo-feedback" id="vj-sample-feedback" hidden><strong>Выражение использовано уместно</strong>Фраза понятна; языковых ошибок в примере нет.</div>'
    },
    'lesson-feedback': {
      label: 'УРОК / ОБРАТНАЯ СВЯЗЬ', title: 'Увидеть результат своей попытки',
      description: 'Язык и использование материала показаны отдельно.',
      render: () => meta('ПРИМЕР ПРОВЕРКИ', 'Своя фраза') + '<div class="vj-demo-field">I <mark>make time for</mark> English every morning.</div><div class="vj-demo-line"><span>Выражение</span><strong>Найдено</strong></div><div class="vj-demo-line"><span>Уместность</span><strong>Подходит к контексту</strong></div><div class="vj-demo-line"><span>Язык</span><strong>Без ошибок в примере</strong></div>'
    },
    'notebook-save': {
      label: 'ТЕТРАДЬ / ВЫРАЖЕНИЯ', title: 'Собрать свой материал',
      description: 'Выбранное выражение сохраняется для дальнейшей работы.',
      render: () => meta('МОЯ ТЕТРАДЬ', 'Сохранённое') + '<h4 class="vj-demo-title">Выражения из видео</h4>' + expression + '<p class="vj-demo-paragraph">Находить время для чего-либо</p><div class="vj-demo-field">I try to make time for reading.</div>'
    },
    'notebook-text': {
      label: 'ТЕТРАДЬ / ТЕКСТ', title: 'Создать текст с выражением',
      description: 'Тема, уровень и стиль задают основу для пересказа.',
      render: () => meta('ТЕКСТ ДЛЯ ПРАКТИКИ', 'A2 · разговорный') + '<span class="vj-demo-label">Тема: чтение</span><div class="vj-demo-field">I <mark>make time for</mark> reading every evening. A few pages help me relax after a busy day.</div><span class="vj-demo-label">Использованное выражение</span>' + expression
    },
    'notebook-retell': {
      label: 'ТЕТРАДЬ / ПЕРЕСКАЗ', title: 'Пересказать своими словами',
      description: 'Пользователь пишет свой вариант по созданному тексту.',
      render: () => meta('ПРАКТИКА ПЕРЕСКАЗА', 'Свой ответ') + '<span class="vj-demo-label">Пересказ</span><div class="vj-demo-field">I <mark>make time for</mark> books in the evening. Reading helps me relax.</div><button type="button" class="vj-demo-action cursor-interaction" data-show-feedback="notebook" aria-expanded="false" aria-controls="vj-sample-feedback">Показать пример проверки</button><div class="vj-demo-feedback" id="vj-sample-feedback" hidden><strong>Основные мысли сохранены</strong>Названы чтение вечером и отдых после дня.</div>'
    },
    'notebook-feedback': {
      label: 'ТЕТРАДЬ / ОБРАТНАЯ СВЯЗЬ', title: 'Сопоставить пересказ с текстом',
      description: 'Обратная связь показывает переданные мысли и языковые особенности.',
      render: () => meta('ПРИМЕР ПРОВЕРКИ', 'Пересказ') + '<div class="vj-demo-line"><span>Содержание</span><strong>Основные мысли переданы</strong></div><div class="vj-demo-line"><span>Выражение</span><strong>make time for</strong></div><div class="vj-demo-line"><span>Язык</span><strong>Без ошибок в примере</strong></div>' + result('Своими словами', 'Формулировки отличаются от исходного текста.')
    }
  };

  function drawConnections(animate) {
    const bounds = map.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    const rect = element => {
      const r = element.getBoundingClientRect();
      return { left: r.left - bounds.left, right: r.right - bounds.left, top: r.top - bounds.top, bottom: r.bottom - bounds.top, x: r.left - bounds.left + r.width / 2, y: r.top - bounds.top + r.height / 2 };
    };
    const first = rect(root.querySelector('[data-scene="video"]'));
    const second = rect(root.querySelector('[data-scene="analysis"]'));
    const lesson = rect(root.querySelector('[data-lane="lesson"]'));
    const notebook = rect(root.querySelector('[data-lane="notebook"]'));
    const mobile = window.matchMedia('(max-width: 640px)').matches;
    const common = mobile
      ? `M ${first.x} ${first.bottom} L ${second.x} ${second.top - 4}`
      : `M ${first.right} ${first.y} L ${second.left - 4} ${second.y}`;
    const branchY = second.bottom + 29;
    const branch = destination => {
      if (mobile) {
        const gutter = 5;
        return `M ${second.x} ${second.bottom} L ${second.x} ${second.bottom + 10} Q ${second.x} ${second.bottom + 16} ${second.x - 6} ${second.bottom + 16} L ${gutter + 6} ${second.bottom + 16} Q ${gutter} ${second.bottom + 16} ${gutter} ${second.bottom + 22} L ${gutter} ${destination.top - 10} Q ${gutter} ${destination.top - 4} ${gutter + 6} ${destination.top - 4} L ${destination.x} ${destination.top - 4}`;
      }
      return `M ${second.x} ${second.bottom} C ${second.x} ${branchY + 7}, ${destination.x} ${branchY - 7}, ${destination.x} ${destination.top - 4}`;
    };
    const branchLesson = branch(lesson);
    const branchNotebook = branch(notebook);
    connections.setAttribute('viewBox', `0 0 ${bounds.width} ${bounds.height}`);
    const activeBranch = selected.startsWith('lesson-') ? branchLesson : selected.startsWith('notebook-') ? branchNotebook : '';
    const prefix = 'vj-map-' + root.id;
    const line = (path, active, marker) => `<path d="${path}" fill="none" stroke="${active ? '#9a86c8' : '#d9d4e4'}" stroke-width="${active ? '1.5' : '1'}" stroke-linecap="round" stroke-linejoin="round"${marker ? ` marker-end="url(#${prefix}-arrow)"` : ''}${active ? ' data-active-trace="true"' : ''}/>`;
    connections.innerHTML = `<defs><marker id="${prefix}-arrow" markerWidth="5" markerHeight="5" refX="4" refY="2.5" orient="auto"><path d="M .5 .5 L 3.5 2.5 L .5 4.5" fill="none" stroke="#a18bc8" stroke-width=".8"/></marker></defs>` + line(common, selected !== 'video', true) + line(branchLesson, false, true) + line(branchNotebook, false, true) + (activeBranch ? line(activeBranch, true, true) : '');
    if (animate && !reduceMotion.matches) {
      connections.querySelectorAll('[data-active-trace]').forEach(path => {
        const length = path.getTotalLength();
        path.style.strokeDasharray = String(length);
        path.animate([{ strokeDashoffset: length }, { strokeDashoffset: 0 }], { duration: 650, easing: 'ease-out', fill: 'both' });
      });
    }
  }

  function renderScene(animate = true) {
    const scene = scenes[selected];
    label.textContent = scene.label;
    title.textContent = scene.title;
    description.textContent = scene.description;
    stage.innerHTML = scene.render();
    if (animate && !reduceMotion.matches) {
      stage.classList.remove('vj-new-scene');
      void stage.offsetWidth;
      stage.classList.add('vj-new-scene');
    }
    sceneButtons.forEach(button => {
      const isSelected = button.dataset.scene === selected;
      button.setAttribute('aria-pressed', String(isSelected));
      const mark = button.querySelector('.vj-selected-mark');
      if (mark) mark.remove();
      if (isSelected && button.classList.contains('vj-step')) {
        const arrow = document.createElement('span');
        arrow.className = 'vj-selected-mark';
        arrow.setAttribute('aria-hidden', 'true');
        arrow.textContent = '↗';
        button.appendChild(arrow);
      }
    });
    root.querySelectorAll('[data-lane]').forEach(lane => lane.setAttribute('data-active', String(selected.startsWith(lane.dataset.lane + '-'))));
    placeExample();
    pendingTrace = animate;
    requestAnimationFrame(() => { drawConnections(pendingTrace); pendingTrace = false; });
  }

  root.addEventListener('click', event => {
    const lane = event.target.closest('[data-lane]');
    if (lane && root.contains(lane) && !event.target.closest('button') && !event.target.closest('.vj-example')) {
      const previous = lane.querySelector('[data-scene][aria-pressed="true"]');
      const target = previous || lane.querySelector('[data-scene]');
      if (target) { selected = target.dataset.scene; renderScene(); }
      return;
    }
    const sceneButton = event.target.closest('[data-scene]');
    if (sceneButton && root.contains(sceneButton)) { mobileExpanded = selected === sceneButton.dataset.scene ? !mobileExpanded : true; selected = sceneButton.dataset.scene; renderScene(); return; }
    const modeButton = event.target.closest('[data-mode]');
    if (modeButton && root.contains(modeButton)) { mode = modeButton.dataset.mode; renderScene(); stage.querySelector('[data-mode="' + mode + '"]').focus(); return; }
    const wordButton = event.target.closest('[data-word]');
    if (wordButton && root.contains(wordButton)) {
      stage.querySelectorAll('[data-word]').forEach(button => button.setAttribute('aria-pressed', String(button === wordButton)));
      const feedback = stage.querySelector('#vj-word-feedback');
      feedback.innerHTML = wordButton.dataset.word === 'know' ? '<strong>Отмечено: знаю</strong>Находить время для чего-либо.' : '<strong>Добавлено на повторение</strong>К выражению можно вернуться позже.';
      feedback.setAttribute('aria-live', 'polite');
      return;
    }
    const feedbackButton = event.target.closest('[data-show-feedback]');
    if (feedbackButton && root.contains(feedbackButton)) {
      const feedback = stage.querySelector('#vj-sample-feedback');
      const opening = feedback.hidden;
      feedback.hidden = !opening;
      feedbackButton.setAttribute('aria-expanded', String(opening));
      feedbackButton.textContent = opening ? 'Скрыть результат примера' : 'Показать пример проверки';
      feedback.setAttribute('aria-live', 'polite');
      if (opening && !reduceMotion.matches) feedback.animate([{ transform: 'translateY(5px)', opacity: .75 }, { transform: 'translateY(0)', opacity: 1 }], { duration: 240, easing: 'ease-out' });
    }
  });
  const observer = new ResizeObserver(() => drawConnections(false));
  observer.observe(map);
  window.addEventListener('resize', placeExample);
  renderScene(false);
})();
