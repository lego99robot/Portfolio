// Each portfolio project is an independent panel. Add projects using the same ARIA contract.
function wireTabs(tablist, onChange) {
  const tabs = [...tablist.querySelectorAll('[role="tab"]')];
  function activate(tab, focus = false) {
    for (const item of tabs) {
      const selected = item === tab;
      item.setAttribute('aria-selected', String(selected));
      item.tabIndex = selected ? 0 : -1;
      document.getElementById(item.getAttribute('aria-controls')).hidden = !selected;
    }
    if (focus) tab.focus();
    onChange?.(tab);
  }
  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => activate(tab));
    tab.addEventListener('keydown', (event) => {
      const vertical = tablist.getAttribute('aria-orientation') === 'vertical';
      const next = vertical ? 'ArrowDown' : 'ArrowRight';
      const previous = vertical ? 'ArrowUp' : 'ArrowLeft';
      if (![next, previous, 'Home', 'End'].includes(event.key)) return;
      event.preventDefault();
      let target = index;
      if (event.key === next) target = (index + 1) % tabs.length;
      if (event.key === previous) target = (index - 1 + tabs.length) % tabs.length;
      if (event.key === 'Home') target = 0;
      if (event.key === 'End') target = tabs.length - 1;
      activate(tabs[target], true);
    });
  });
  return activate;
}

wireTabs(document.querySelector('.project-tabs'), (tab) => {
  document.body.dataset.project = tab.dataset.project;
});

const demoTabs = document.querySelector('.demo-steps');
const activateStep = wireTabs(demoTabs);
const narrowLayout = window.matchMedia('(max-width: 800px)');
function updateOrientation() {
  demoTabs.setAttribute('aria-orientation', narrowLayout.matches ? 'horizontal' : 'vertical');
}
updateOrientation();
narrowLayout.addEventListener('change', updateOrientation);

document.querySelectorAll('[data-next]').forEach((button) => {
  button.addEventListener('click', () => {
    const step = button.dataset.next;
    activateStep(document.getElementById(`step-${step}`));
    document.getElementById(`demo-${step}`).focus({ preventScroll: true });
  });
});

const savedWords = new Set();
document.querySelectorAll('.save-word').forEach((button) => {
  button.addEventListener('click', () => {
    const word = button.dataset.word;
    if (savedWords.has(word)) savedWords.delete(word);
    else savedWords.add(word);
    const saved = savedWords.has(word);
    button.setAttribute('aria-pressed', String(saved));
    button.setAttribute('aria-label', `${saved ? 'Убрать из сохранённых' : 'Сохранить'} ${word}`);
    button.textContent = saved ? '✓' : '+';
    document.getElementById('save-status').textContent = `Сохранено: ${savedWords.size} из 3 · только в этом демо`;
  });
});

const input = document.getElementById('practice-text');
const feedback = document.getElementById('practice-feedback');
function updateInput() {
  document.getElementById('char-count').textContent = `${input.value.length} / 400`;
  feedback.textContent = '';
  delete feedback.dataset.state;
}
input.addEventListener('input', updateInput);
document.getElementById('fill-example').addEventListener('click', () => {
  input.value = 'I want to make time for learning English every day.';
  updateInput();
  input.focus({ preventScroll: true });
});
document.getElementById('practice-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const text = input.value.trim();
  const found = /\bmake\s+time\s+for\b/i.test(text);
  const continuation = /\bmake\s+time\s+for\s+[a-z]/i.test(text);
  feedback.dataset.state = found && continuation ? 'success' : 'hint';
  feedback.textContent = found && continuation
    ? 'Выражение make time for найдено в вашей фразе. Следующий шаг в сервисе — обратная связь по смыслу и языку.'
    : found
      ? 'Выражение на месте. Добавьте, для чего вы хотите найти время: например, reading или my friends.'
      : 'Попробуйте использовать make time for. Начните с «I want to make time for…» и добавьте свою мысль.';
});

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

// Real product screens from the presentation; modal keeps keyboard focus inside.
const screenDialog = document.getElementById('screen-dialog');
const previewImage = document.getElementById('preview-image');
const previewCaption = document.getElementById('screen-caption');
let previewTrigger = null;
document.querySelectorAll('[data-preview]').forEach((button) => {
  button.addEventListener('click', () => {
    previewTrigger = button;
    previewImage.src = button.dataset.preview;
    previewImage.alt = button.querySelector('img').alt;
    previewCaption.textContent = button.dataset.caption;
    screenDialog.showModal();
  });
});
document.getElementById('close-preview').addEventListener('click', () => screenDialog.close());
screenDialog.addEventListener('click', (event) => {
  if (event.target !== screenDialog) return;
  const bounds = screenDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) screenDialog.close();
});
screenDialog.addEventListener('close', () => previewTrigger?.focus({ preventScroll: true }));
