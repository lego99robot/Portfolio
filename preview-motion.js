(() => {
  const root = document.querySelector('.motion-preview');
  if (!root) return;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const pause = root.querySelector('.motion-pause');
  const replay = root.querySelector('.motion-replay');
  const progress = root.querySelector('.motion-progress span');
  const url = root.querySelector('[data-type="url"]');
  const practice = root.querySelector('[data-type="practice"]');
  const duration = 14500;
  let elapsed = 0, previous = 0, raf = 0, visible = false, started = false, paused = false;
  const type = (text, from, length) => text.slice(0, Math.floor(text.length * Math.max(0, Math.min(1, (elapsed - from) / length))));
  function render() {
    root.dataset.scene = elapsed < 1900 ? '0' : elapsed < 5500 ? '1' : elapsed < 9500 ? '2' : elapsed < 13500 ? '3' : '4';
    url.textContent = type('youtube.com/shorts/example', 2350, 1900);
    practice.textContent = type('I make time for English every morning.', 10100, 2300);
    root.classList.toggle('is-submitting', elapsed >= 4550 && elapsed < 5500);
    root.classList.toggle('is-highlighted', elapsed >= 6400);
    root.classList.toggle('is-expression-saved', elapsed >= 7900);
    root.querySelector('.motion-save-label').textContent = elapsed >= 7900 ? 'Сохранено' : 'Сохранить';
    progress.style.transform = `scaleX(${elapsed / duration})`;
    pause.textContent = elapsed >= duration ? 'Готово' : paused ? 'Продолжить' : 'Пауза';
    pause.disabled = elapsed >= duration;
  }
  function tick(now) {
    raf = 0;
    if (!visible || paused || document.hidden || elapsed >= duration || reduced.matches) { previous = 0; return; }
    if (previous) elapsed = Math.min(duration, elapsed + now - previous);
    previous = now;
    render();
    if (elapsed < duration) raf = requestAnimationFrame(tick);
  }
  function resume() {
    previous = 0;
    if (!raf && visible && !paused && !document.hidden && elapsed < duration && !reduced.matches) raf = requestAnimationFrame(tick);
  }
  pause.addEventListener('click', () => { paused = !paused; render(); resume(); });
  replay.addEventListener('click', () => { elapsed = 0; paused = false; render(); resume(); });
  function preference() {
    if (reduced.matches) { elapsed = duration; cancelAnimationFrame(raf); raf = 0; render(); }
    root.querySelector('.motion-controls').hidden = reduced.matches;
  }
  preference();
  if (!reduced.matches) render();
  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting;
    if (visible) { started = true; resume(); }
  }, { threshold: .25 }).observe(root);
  document.addEventListener('visibilitychange', () => { if (started) resume(); });
  reduced.addEventListener('change', preference);
})();
