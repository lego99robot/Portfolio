
(() => {
 const section=document.getElementById('brand-development');
 const buttons=[...section.querySelectorAll('[data-brand-stage]')];
 function showStage(key){
   buttons.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.brandStage===key)));
   section.querySelectorAll('[data-brand-panel]').forEach(panel=>{panel.hidden=panel.dataset.brandPanel!==key});
 }
 buttons.forEach(button=>button.addEventListener('click',()=>showStage(button.dataset.brandStage)));
 section.querySelectorAll('[data-brand-next]').forEach(button=>button.addEventListener('click',()=>{showStage(button.dataset.brandNext);buttons.find(item=>item.dataset.brandStage===button.dataset.brandNext).focus({preventScroll:true})}));
 const navButtons=[...section.querySelectorAll('[data-brand-nav]')];
 navButtons.forEach(button=>button.addEventListener('click',()=>{navButtons.forEach(item=>item.setAttribute('aria-pressed',String(item===button)));section.querySelector('#brand-demo-screen-title').textContent=button.dataset.brandNav}));
 const dialog=section.querySelector('dialog');
 let trigger,previousOverflow;
 section.querySelectorAll('[data-brand-image]').forEach(button=>button.addEventListener('click',()=>{
  trigger=button;const image=section.querySelector('#brand-full-image');image.src=button.dataset.brandImage;image.alt=button.dataset.brandImageTitle;section.querySelector('#brand-image-title').textContent=button.dataset.brandImageTitle;
  previousOverflow=document.body.style.overflow;dialog.showModal();dialog.scrollTop=0;document.body.style.overflow='hidden';
 }));
 section.querySelector('[data-brand-close]').addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',event=>{if(event.target!==dialog)return;const rect=dialog.getBoundingClientRect();if(event.clientX<rect.left||event.clientX>rect.right||event.clientY<rect.top||event.clientY>rect.bottom)dialog.close()});
 dialog.addEventListener('close',()=>{document.body.style.overflow=previousOverflow;trigger?.focus({preventScroll:true})});
})();
