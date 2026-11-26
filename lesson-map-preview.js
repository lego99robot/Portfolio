(() => {
  const opener = document.getElementById('lesson-map-open');
  const aiOpener = document.getElementById('ai-map-open');
  let returnFocus = opener;
  const dialog = document.getElementById('lesson-map-dialog');
  if (!opener || !dialog) return;
  const close = dialog.querySelector('.lesson-map-close');
  const buttons = [...dialog.querySelectorAll('[data-map-page]')];
  const panels = [...dialog.querySelectorAll('[data-map-panel]')];
  function show(page) {
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.mapPage === page)));
    panels.forEach(panel => { panel.hidden = panel.dataset.mapPanel !== page; });
    dialog.scrollTop = 0;
  }
  buttons.forEach(button => button.addEventListener('click', () => show(button.dataset.mapPage)));
  dialog.querySelector('[data-map-next]').addEventListener('click', () => { show('review'); buttons[1].focus(); });
  function openMap(source, page = 'map') { returnFocus = source; show(page); dialog.showModal(); close.focus(); }
  opener.addEventListener('click', () => openMap(opener));
  if (aiOpener) aiOpener.addEventListener('click', () => openMap(aiOpener, 'review'));
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => returnFocus.focus());
})();
