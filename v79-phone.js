// Shopping mini-game: keep the iframe alive and use a native modal dialog.
const openBtn=document.getElementById('openShoppingGameBtn');
const closeBtn=document.getElementById('closeShoppingGameBtn');
const dialog=document.getElementById('shoppingGameModal');
const frame=document.getElementById('shoppingGameIframe');
if(openBtn&&closeBtn&&dialog&&frame){
 const send=type=>frame.contentWindow?.postMessage({type},location.origin);
 openBtn.addEventListener('click',()=>{
  if(dialog.open)return;
  if(!frame.hasAttribute('src'))frame.src=frame.dataset.src;
  dialog.showModal();document.documentElement.classList.add('shopping-game-open');
  openBtn.setAttribute('aria-expanded','true');send('shopping-resume');closeBtn.focus({preventScroll:true});
 });
 closeBtn.addEventListener('click',()=>dialog.close());
 dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();}});
 dialog.addEventListener('close',()=>{document.documentElement.classList.remove('shopping-game-open');openBtn.setAttribute('aria-expanded','false');send('shopping-pause');openBtn.focus({preventScroll:true});});
 frame.addEventListener('load',()=>send(dialog.open?'shopping-resume':'shopping-pause'));
 addEventListener('message',e=>{if(e.source===frame.contentWindow&&e.origin===location.origin&&e.data?.type==='shopping-close'&&dialog.open)dialog.close();});
 openBtn.setAttribute('aria-expanded','false');
}
