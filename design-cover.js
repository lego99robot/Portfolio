
(() => {
  const panel = document.getElementById('panel-design');
  const dialog = panel.querySelector('.design-paper-dialog');
  let trigger;
  let previousOverflow;
  panel.querySelectorAll('[data-open-paper]').forEach(button => {
    button.addEventListener('click', () => {
      trigger = button;
      previousOverflow = document.body.style.overflow;
      dialog.showModal();
      dialog.scrollTop = 0;
      document.body.style.overflow = 'hidden';
    });
  });
  panel.querySelector('[data-close-paper]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) { const rect = dialog.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) dialog.close(); } });
  dialog.addEventListener('close', () => { document.body.style.overflow = previousOverflow; trigger?.focus({ preventScroll: true }); });
})();

(() => {
  const section = document.getElementById('design-scenario');
  const explanations = {
    material: ['Материал', 'Видео как отправная точка', 'В верхней части листа разбор видео обозначен как источник материала. От него расходятся два режима — урок и выражения. Уже здесь я связывала выбор режима с тем, что пользователь получит для дальнейшей практики.'],
    practice: ['Практика', 'От понимания — к своему ответу', 'В центре схемы я объединила понимание, запоминание и применение материала. Ниже записала идею сохранения собственного предложения вместе с исправленным вариантом. На бумаге я продумывала, как продолжить работу после получения обратной связи.'],
    results: ['Результаты', 'Вернуться к своей работе', 'Внизу листа обозначены карта урока и учебное зеркало. Так я закладывала два уровня просмотра результатов — отдельный урок и общую картину практики. Связи на схеме показывают, как выполненная работа возвращается в эти представления.']
  };
  const buttons = [...section.querySelectorAll('[data-paper-topic]')];
  const explanation = section.querySelector('.scenario-explanation');
  buttons.forEach(button => button.addEventListener('click', () => {
    const key = button.dataset.paperTopic;
    buttons.forEach(item => {
      const selected = item === button;
      item.setAttribute('aria-pressed', String(selected));
      item.querySelector('.scenario-topic-symbol').textContent = selected ? '−' : '+';
    });
    section.querySelector('.scenario-paper-focus').dataset.paperFocus = key;
    const [label, title, copy] = explanations[key];
    explanation.querySelector('.scenario-explanation-label').textContent = label;
    explanation.querySelector('h3').textContent = title;
    explanation.querySelector('.scenario-explanation-copy').textContent = copy;
  }));
})();


(() => {
  const root = document.getElementById('design-feedback');
  const example = root.querySelector('.feedback-design-example');
  let corrected = false;
  let focus = 'errors';
  const notes = {
    errors: 'Подсветка отмечает конкретные места в предложении. Рядом приведены пары «было → стало», чтобы замечание можно было сразу применить к своему ответу.',
    results: 'У каждого результата есть подпись и отдельная область. Цвет поддерживает разделение смысла, языка и использованного материала. Названия и статусы сохраняют значение без опоры только на цвет.',
    next: 'Статус сообщает, на каком этапе находится ответ. Под результатом показан следующий шаг. Переключите «Нужно исправить / Готово», чтобы увидеть изменение.'
  };
  function setFocus(key) {
    focus = key;
    example.dataset.designFocus = key;
    root.querySelectorAll('[data-feedback-lens]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.feedbackLens === key)));
    root.querySelectorAll('[data-feedback-result]').forEach(row => row.classList.toggle('is-emphasized', key === 'results' || (key === 'errors' && row.dataset.feedbackResult === 'language')));
    document.getElementById('feedback-design-note').textContent = notes[key];
  }
  function showAnswer(value) {
    corrected = value;
    root.querySelectorAll('[data-design-attempt]').forEach(button => button.setAttribute('aria-pressed', String((button.dataset.designAttempt === '2') === value)));
    document.getElementById('feedback-example-answer').innerHTML = value
      ? 'He promised, "If I <mark>get hired</mark>, I will go to the restaurant." He told me that he got a job <mark>at the first attempt</mark>.'
      : 'He <mark class="design-error">promise</mark>, If I <mark>get hired</mark> <mark class="design-error">i</mark> will go to the <mark class="design-error">resrourant</mark>. He <mark class="design-error">said me</mark> that he got a job <mark>at the first attempt</mark>.';
    const status = document.getElementById('feedback-example-status');
    status.textContent = value ? 'Готово' : 'Нужно исправить';
    status.classList.toggle('is-ready', value);
    document.getElementById('feedback-language-title').textContent = value ? 'Исправления внесены' : 'Что нужно исправить';
    document.getElementById('feedback-language-copy').textContent = value ? 'Исправлены форма глагола, орфография, оформление прямой речи и конструкция told me.' : 'promise → promised · resrourant → restaurant · said me → told me. Прямая речь — в кавычках, местоимение I — с заглавной буквы.';
    document.getElementById('feedback-next-copy').textContent = value ? 'Фраза готова — можно завершить урок' : 'Исправьте фразу и проверьте ещё раз';
    document.getElementById('feedback-next-button').textContent = value ? 'Вернуться к исходному ответу' : 'Показать исправленный ответ →';
    setFocus(focus);
  }
  root.querySelectorAll('[data-feedback-lens]').forEach(button => button.addEventListener('click', () => setFocus(button.dataset.feedbackLens)));
  root.querySelectorAll('[data-design-attempt]').forEach(button => button.addEventListener('click', () => showAnswer(button.dataset.designAttempt === '2')));
  document.getElementById('feedback-next-button').addEventListener('click', () => showAnswer(!corrected));
  showAnswer(false);
})();
