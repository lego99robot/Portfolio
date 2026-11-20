(()=>{const root=document.querySelector('.ai-orbit');if(!root)return;const detail=document.querySelector('.orbit-detail');const buttons=[...root.querySelectorAll('[data-role]')];const texts={model:['ИИ · содержание и обратная связь','Анализирует транскрипт, готовит учебный материал и вопросы. Проверяет ответы пользователя с опорой на материалы и критерии урока.'],check:['Код · управление и проверка','Управляет этапами работы, проверяет входные данные и структуру ответа ИИ. Для некоторых заданий самостоятельно определяет, использована ли нужная лексика.'],data:['Материалы, ответы и прогресс','Сохраняют материал урока, критерии проверки, ответы и прогресс. На их основе сервис показывает карту урока и отчёты о практике.']};let selected;function select(key){if(selected===key)return;selected=key;buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.role===key)));detail.firstElementChild.textContent=texts[key][0];detail.querySelector('p').textContent=texts[key][1]}

const dot=root.querySelector('.orbit-particle');
const status=root.querySelector('.orbit-status');
const control=root.querySelector('.orbit-replay');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
// Invisible connectors stay inside the node shapes, preserving the original visible curves.
function connector(d){const p=document.createElementNS('http://www.w3.org/2000/svg','path');p.setAttribute('d',d);return p}
const paths=[root.querySelector('#context-route'),connector('M240 145 L285 150'),root.querySelector('#result-route'),connector('M715 150 L760 145')];
const lengths=paths.map(p=>p.getTotalLength()),total=lengths.reduce((a,b)=>a+b,0);
const landmarks={model:lengths[0],check:lengths[0]+lengths[1]+lengths[2]/2,data:0};
let frame=0,last=0,distance=0,visible=false,paused=false;
status.textContent='Контекст → ИИ → проверка кодом → сохранение';
function draw(){
 let i=0,offset=distance;
 while(i<paths.length-1 && offset>lengths[i]){offset-=lengths[i];i++}
 const point=paths[i].getPointAtLength(offset);
 dot.setAttribute('cx',point.x);dot.setAttribute('cy',point.y);
 dot.setAttribute('opacity',motion.matches?'0':'1');
 buttons.forEach(b=>{
  const gap=Math.abs(distance-landmarks[b.dataset.role]);
  const near=Math.min(gap,total-gap);
  const pulse=motion.matches?0:near<95?(1+Math.cos(Math.PI*near/95))/2:0;
  b.style.setProperty('--orbit-pulse',pulse.toFixed(4));
 });
}
function tick(now){
 if(last)distance=(distance+Math.min(now-last,50)*total/14500)%total;
 last=now;draw();frame=requestAnimationFrame(tick);
}
function sync(){
 cancelAnimationFrame(frame);last=0;
 control.textContent=paused?'Продолжить анимацию':'Приостановить анимацию';
 control.disabled=motion.matches;
 draw();
 if(visible&&!document.hidden&&!paused&&!motion.matches)frame=requestAnimationFrame(tick);
}
buttons.forEach(b=>{
 b.addEventListener('click',()=>select(b.dataset.role));
 b.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')select(b.dataset.role)});
 b.addEventListener('focus',()=>select(b.dataset.role));
});
control.addEventListener('click',()=>{paused=!paused;sync()});
motion.addEventListener('change',sync);
document.addEventListener('visibilitychange',sync);
new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;sync()},{threshold:.15}).observe(root);
select('model');sync();
})();
