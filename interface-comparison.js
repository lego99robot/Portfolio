
(() => {
 const section=document.getElementById('interface-comparison');
 const examples={
  home:{title:'Главный экран',before:'Ранний компоновочный макет',context:'До — ранний макет структуры и цветовых областей главного экрана. После — соответствующий экран текущего MVP с подписями, действиями и состояниями практики.',changes:[['От областей — к понятным задачам','В раннем макете намечены основные зоны. В MVP они получили названия и содержание — новый разбор, повторение, тетрадь и продолжение урока.'],['Действия получили контекст','Вместо условных кнопок — подписанные действия рядом с материалом: «Начать разбор», «Открыть», «Карта урока» и «Открыть урок».'],['Прогресс стал читаемым','Три цветных элемента нижнего блока превратились в карточки «Смысл», «Слова» и «Практика» с пояснениями текущего состояния.']]},
  analysis:{title:'Результат разбора',before:'Ранняя версия',context:'В обеих версиях — «Охотник за выражениями», открытый транскрипт и результат разбора отрывка о пабе The Admiralty.',changes:[['Сохранение в карточке','В карточках выражений появились заметные кнопки «Сохранить». Действие находится рядом с переводом и примером из видео.'],['Выгрузка результата','Рядом с копированием появились PDF и TXT. Пользователь видит доступные форматы в панели действий результата.'],['Яснее назначение элементов','В интерфейсе подписаны категории и найденные выражения, а опорные цитаты связаны с таймкодами. Это помогает ориентироваться внутри разбора.']]},
  notebook:{title:'Тетрадь',before:'Ранний вариант мастерской',context:'В обеих версиях — мастерская письма до начала пересказа, текст об Innovation, уровень A2 и простой разговорный стиль.',changes:[['Параметры рядом с текстом','В мастерской теперь видны тема, выбранная лексика, уровень и стиль. Пользователь может уточнить исходные параметры в том же окне.'],['Сохранение рядом с созданием','Действие «Сохранить в заметки» перенесено к кнопке создания текста. Справа остаётся переход к практике пересказа.'],['Спокойнее фон и контраст','Текст и элементы управления расположены на светлых непрозрачных поверхностях. Цвет помогает разделить области чтения и практики.']]}
 };
 let current='home';
 const dialog=section.querySelector('dialog');
 let trigger,previousOverflow;
 function select(key){
  current=key;const item=examples[key];
  section.querySelector('.analysis-overview').hidden=key!=='analysis';
  section.querySelector('[data-compare-side=after]').hidden=key==='analysis';
  section.querySelector('.analysis-viewport').scrollTop=0;
  section.querySelectorAll('[data-interface-compare]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.interfaceCompare===key)));
  section.querySelector('#compare-context').textContent=item.context;
  section.querySelector('#compare-before-label').textContent=item.before;
  for(const side of ['before','after']){const img=section.querySelector('#compare-'+side+'-image');img.src='assets/interface-comparison/'+key+'-'+side+(side==='before'&&key!=='home'?'.jpg':'.png');img.alt=item.title+' — '+(side==='before'?item.before:'текущий MVP');section.querySelector('[data-compare-side="'+side+'"]').setAttribute('aria-label','Увеличить '+img.alt);}
  const changes=section.querySelector('#compare-changes');changes.replaceChildren();
  item.changes.forEach(([title,copy])=>{const article=document.createElement('article');const heading=document.createElement('h3');heading.textContent=title;const p=document.createElement('p');p.textContent=copy;article.append(heading,p);changes.append(article)});
 }
 section.querySelectorAll('[data-interface-compare]').forEach(button=>button.addEventListener('click',()=>select(button.dataset.interfaceCompare)));
 section.querySelectorAll('[data-compare-side], [data-overview-open]').forEach(button=>button.addEventListener('click',()=>{
  trigger=button;const overview=button.hasAttribute('data-overview-open');
  dialog.classList.toggle('overview-dialog',overview);
  const side=overview?'after':button.dataset.compareSide;const original=overview?section.querySelector('.analysis-viewport img'):button.querySelector('img');
  section.querySelector('#compare-dialog-title').textContent=examples[current].title+' · '+(side==='before'?'До — '+examples[current].before:'После — текущий MVP');
  const img=section.querySelector('#compare-dialog-image');img.src=original.src;img.alt=original.alt;
  previousOverflow=document.body.style.overflow;dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';
 }));
 section.querySelector('[data-compare-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;trigger?.focus({preventScroll:true})});
 select('home');
})();
