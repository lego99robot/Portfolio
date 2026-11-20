(() => {
  const opener = document.getElementById('mirror-open');
  const dialog = document.getElementById('mirror-dialog');
  if (!opener || !dialog) return;
  const close = dialog.querySelector('.mirror-close');
  opener.addEventListener('click', () => { dialog.showModal(); close.focus(); });
  close.addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => opener.focus());
})();
