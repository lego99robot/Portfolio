(() => {
  const frame = document.querySelector('.lesson-chapter-frame:not(.notebook-chapter-frame)');
  const intro = frame?.querySelector('.lesson-scenario-intro');
  const links = [...(intro?.querySelectorAll('nav a[href^="#"]') || [])];
  if (!frame || !intro || !links.length) return;
  const header = document.querySelector('.header');
  const bar = document.createElement('div');
  bar.className = 'lesson-mobile-nav';
  const label = document.createElement('label');
  const select = document.createElement('select');
  select.id = 'lesson-mobile-select';
  label.htmlFor = select.id;
  label.textContent = '\u042d\u0442\u0430\u043f';
  const steps = links.map(link => {
    const target = document.getElementById(link.getAttribute('href').slice(1));
    if (!target) return null;
    const option = document.createElement('option');
    option.value = target.id;
    const number = link.querySelector('span')?.textContent.trim() || '';
    option.textContent = number + ' \u00b7 ' + link.textContent.replace(number, '').trim();
    select.append(option);
    return target;
  }).filter(Boolean);
  if (!steps.length) return;
  bar.append(label, select);
  intro.after(bar);
  const syncHeader = () => frame.style.setProperty('--lesson-header-space', `${Math.ceil(header?.getBoundingClientRect().height || 112)}px`);
  syncHeader();
  window.addEventListener('resize', syncHeader);
  select.addEventListener('change', () => {
    const target = document.getElementById(select.value);
    if (!target) return;
    target.scrollIntoView({behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start'});
  });
  let ticking = false;
  const syncStep = () => {
    ticking = false;
    if (window.innerWidth > 760) return;
    const threshold = (header?.getBoundingClientRect().height || 112) + bar.getBoundingClientRect().height + 30;
    let current = steps[0];
    for (const step of steps) if (step.getBoundingClientRect().top <= threshold) current = step;
    select.value = current.id;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) { ticking = true; requestAnimationFrame(syncStep); }
  }, {passive:true});
  window.addEventListener('resize', syncStep);
  syncStep();
})();