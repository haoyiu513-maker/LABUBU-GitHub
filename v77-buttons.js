/* From Uiverse.io by shokat_2650 - https://uiverse.io/shokat_2650/massive-snail-29
MIT License, Copyright (c) shokat_2650 (Shokat Javed)
Preserve existing button nodes and their listeners, including dynamically generated chart controls. */
const decorate = button => {
 if (!button.matches('button') || button.matches('.game-launcher,.uiverse-madflows-press,.shopping-phone-launch,.shopping-close') || button.closest('svg')) return;
 if (button.children.length && !button.querySelector(':scope > .shokat-label')) return;
 button.classList.add('uiverse-shokat');
 if (!button.querySelector(':scope > .shokat-label')) {
  const span=document.createElement('span'); span.className='shokat-label';span.textContent=button.textContent;button.replaceChildren(span);
 }
};
const scan = node => {
 if (!(node instanceof Element)) return;
 if (node.matches('button')) decorate(node);
 node.querySelectorAll('button').forEach(decorate);
};
scan(document.body);
// Existing scripts update labels with textContent; restore the decorative span without replacing the button.
new MutationObserver(records=>{
 for(const rec of records){
  if(rec.target instanceof Element && rec.target.matches('button')) decorate(rec.target);
  for(const added of rec.addedNodes) scan(added);
 }
}).observe(document.body,{childList:true,subtree:true});
const nav=document.querySelector('.story-nav');
if(nav){const sync=()=>document.documentElement.style.setProperty('--v77-nav-height',`${nav.getBoundingClientRect().height}px`);new ResizeObserver(sync).observe(nav);sync();}
