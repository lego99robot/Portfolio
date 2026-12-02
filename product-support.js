
(() => {
  const section = document.getElementById('product-support');
  const switches = [...section.querySelectorAll('[data-support-mode]')];
  function showMode(mode) {
    switches.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.supportMode === mode)));
    section.querySelectorAll('[data-support-state]').forEach(state => { state.hidden = state.dataset.supportState !== mode; });
    const human = mode === 'human';
    section.querySelector('#support-chat-status').textContent = human ? 'Разговор с командой · помощник на паузе' : 'Помощник · справка сервиса';
    section.querySelector('#support-mode-note').textContent = human ? 'Обращение к создателю проекта через чат сервиса. Сообщение поступает в Telegram.' : 'Помощник объясняет, где найти функцию и как продолжить работу.';
    section.querySelector('#support-chat-foot').textContent = human ? 'Ответ придёт в чат сервиса. Мгновенный ответ не гарантирован.' : 'Вопросы по навигации и возможностям сервиса';
  }
  switches.forEach(button => button.addEventListener('click', () => showMode(button.dataset.supportMode)));
  section.querySelectorAll('[data-support-go]').forEach(button => button.addEventListener('click', () => {
    showMode(button.dataset.supportGo);
    switches.find(item => item.dataset.supportMode === button.dataset.supportGo).focus({preventScroll:true});
  }));
})();
