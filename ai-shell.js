(() => {
 const shell=document.querySelector('.ai-shell');if(!shell)return;
 const content={model:['ИИ · работа с содержанием','Для проверки вопроса по видео модель получает ответ пользователя и сохранённые смысловые критерии. Языковые ошибки оцениваются отдельно.'],check:['Код · контроль и правила','Код проверяет формат ответа модели и цитаты в транскрипте. В собственной фразе пользователя код отдельно находит выражения урока, а ИИ оценивает их уместность.'],data:['Данные · сохранение и возвращение','Материалы и критерии становятся контекстом следующих проверок. В уроке сохраняются ответы и обратная связь; одинаковый ответ получает сохранённый результат. Это не дообучение модели.']};
 const buttons=[...shell.querySelectorAll('[data-role]')];
 function select(button){const key=button.dataset.role;shell.dataset.focus=key;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));shell.querySelector('.ai-shell-detail-label').textContent=content[key][0];shell.querySelector('.ai-shell-detail p').textContent=content[key][1];}
 buttons.forEach(button=>{button.addEventListener('click',()=>select(button));button.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')select(button)});button.addEventListener('focus',()=>select(button));});
})();
