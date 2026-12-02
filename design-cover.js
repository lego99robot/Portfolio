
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


