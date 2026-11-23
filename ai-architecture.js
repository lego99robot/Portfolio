(() => {
  const scenarios = {
    video: {
      cards: [['На входе', 'Транскрипт видео', 'Текст с таймкодами, название видео и выбранный режим анализа.'], ['Задача ИИ', 'Подготовить материал', 'Выделить лексику. Для мини-урока — подготовить вопросы и критерии оценки ответа.'], ['Контроль кода', 'Проверить и сохранить', 'Проверить формат ответа ИИ и наличие цитат в транскрипте. Сохранить материал и критерии урока.'], ['Результат', 'Материал для практики', 'Разбор содержания, слова и выражения из видео, а для мини-урока — также вопросы и критерии оценки.']],
      note: 'Два режима: «Мини-урок Shorts» и «Охотник за выражениями». Для разбора нужен доступный транскрипт: модель работает с текстом речи.'
    },
    lesson: {
      cards: [['На входе', 'Ответ пользователя', 'Вопрос, собственный ответ и сохранённые критерии урока.'], ['Задача ИИ', 'Проверить смысл и язык', 'Оценить переданные мысли и уместность выражений. Объяснить языковые ошибки.'], ['Контроль кода', 'Найти материал', 'Найти лексику с учётом поддерживаемых форм, сохранить попытку и обновить состояние практики.'], ['Результат', 'Обратная связь', 'Смысл, язык и использование материала показаны отдельно. Пользователь может повторить попытку.']],
      note: 'Критерии уже сохранены в уроке до ответа пользователя. Проверка смысла не требует дословного воспроизведения образца.'
    },
    notebook: {
      cards: [['На входе', 'Лексика и настройки', 'Выбранные выражения, тема, уровень и стиль будущего текста.'], ['Задача ИИ', 'Создать текст', 'Подготовить текст с выбранной лексикой для чтения и последующего пересказа.'], ['Следующий запрос к ИИ', 'Проверить пересказ', 'Получить исходный текст и ответ пользователя, проверить пересказ и подготовить обратную связь.'], ['Контроль кода', 'Сохранить практику', 'Управлять состояниями интерфейса и сохранять материал и результаты работы.']],
      note: 'В тетради два отдельных этапа работы ИИ: генерация текста и проверка пересказа. Между ними пользователь читает материал и пишет свой ответ.'
    }
  };
  const flow = document.getElementById('ai-flow');
  if (!flow) return;
  const buttons = [...document.querySelectorAll('[data-ai-scenario]')];
  let current = 'video';
  function render(key) {
    current = key;
    try { sessionStorage.setItem('portfolio-ai-scenario', key); } catch {}
    const reason = document.querySelector('.ai-code-reason');
    reason.hidden = key !== 'lesson';
    if (key !== 'lesson') reason.open = false;
    buttons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.aiScenario === key)));
    flow.replaceChildren(...scenarios[key].cards.map((card, index) => {
      const article = document.createElement('article');
      article.style.setProperty('--delay', `${index * 180}ms`);
      ['span', 'h3', 'p'].forEach((tag, i) => { const element = document.createElement(tag); element.textContent = card[i]; if (i === 0) element.className = 'ai-label'; article.append(element); });
      return article;
    }));
    document.getElementById('ai-scenario-note').textContent = scenarios[key].note;
  }
  buttons.forEach(button => button.addEventListener('click', () => render(button.dataset.aiScenario)));
  document.querySelector('.ai-replay').addEventListener('click', () => render(current));
  try { if (performance.getEntriesByType('navigation')[0]?.type === 'reload') current = sessionStorage.getItem('portfolio-ai-scenario') || current; } catch {}
  if (!scenarios[current]) current = 'video';
  render(current);
})();

(()=>{const story=document.querySelector('.review-story');if(!story)return;const observer=new IntersectionObserver(entries=>{if(entries.some(entry=>entry.isIntersecting)){story.classList.add('story-visible');observer.disconnect()}},{threshold:.15});observer.observe(story)})();
