import {THREE, GLTFLoader} from './vendor.js';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const clamp=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const root=document.documentElement, rev=$('.reversal-runway'), orbit=$('.orbit-runway'), rs=$('.reversal-stage'), os=$('.orbit-stage');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
let queued=false, currentYear=0, currentPhase=-1, orbitP=0, orbitAngle=0, renderer, scene,camera,model,modelReady=false, modelStarted=false, orbitOnscreen=false;
const texts=[['「那誰不想每天','呲個大牙樂呢？」','爆紅之前','李佳錡，廣州21歲收藏者。從初中開始收藏 Labubu，朋友嫌棄的笑容，恰恰是她喜歡的地方。'],['「終於看到','我們小孩了。」','爆紅之初','自己喜歡多年的角色終於被大眾看見，她最初感到興奮。'],['她反而希望，','它不要<span class="orbit-red">那麼紅</span>。','爭議出現之後','網絡出現將 Labubu 與「魔丸」聯繫起來的二次創作及外貌批評，她反而希望它不要受到過多關注。（訪問內容轉述）']];
function navHeight(){return $('.story-nav')?.getBoundingClientRect().height||48}
function progress(run,stage){return clamp((navHeight()-run.getBoundingClientRect().top)/Math.max(1,run.offsetHeight-stage.offsetHeight))}
function goto(run,stage,p){let top=scrollY+run.getBoundingClientRect().top-navHeight();window.scrollTo({top:top+Math.max(0,run.offsetHeight-stage.offsetHeight)*p,behavior:reduce.matches?'auto':'smooth'})}
function updateRev(p){let t=smooth((p-.22)/.55),year=p>=.5?1:0;$('.char-lab').style.setProperty('--char-height',`${50+43*t}%`);$('.char-mol').style.setProperty('--char-height',`${88-70*t}%`);$('.reversal-year').textContent=year?'2025':'2023';if(currentYear!==year||!rs.dataset.ready){rs.dataset.ready='1';currentYear=year;$('.rev-label').textContent=year?'2025':'2023';$('#rev-head').innerHTML=year?'兩年後，<br>局勢逆轉。':'當時的主角，<br>還是 Molly。';$('#rev-lab-value').textContent=year?'約434,000':'1,033';$('#rev-mol-value').textContent=year?'6,532':'1,818';$('#rev-ratio').textContent=year?'66.4×':'1.76×';$('#rev-ratio').style.color=year?'#5365b5':'#ad6438';$('#rev-text').textContent=year?'Labubu 的平均話題熱度約為 Molly 的 66.4 倍。':'Molly 的平均話題熱度約為 Labubu 的 1.76 倍。';$$('[data-year]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.year===(year?'2025':'2023'))));}}
function setPhase(i){if(i===currentPhase)return;currentPhase=i;let d=texts[i];$('#orbit-quote').innerHTML=`<span class="quote-line">${d[0]}</span><span class="quote-line">${d[1]}</span>`;$('#orbit-phase').textContent=`0${i+1} / 03 · ${d[2]}`;$('#orbit-description').textContent=d[3];$$('[data-orbit]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.orbit===i)));}
function updateOrbit(p){
  orbitP=p;
  // Three complete orbits, each with a front hold. The last 18% is one continuous camera transition.
  const phase=Math.min(2,Math.floor(p/.25)),local=clamp((p-phase*.25)/.25);setPhase(phase);
  const q=smooth((local-.14)/.70);orbitAngle=q*Math.PI*2;
  const z=Math.cos(orbitAngle),x=Math.sin(orbitAngle),space=$('.orbit-space'),rx=space.clientWidth*(innerWidth<781?.21:.32),ry=space.clientHeight*.27;
  const box=$('#orbit-quote'),depth=(z+1)/2,frontY=space.clientHeight*.28,cy=z*ry+(frontY-ry);
  box.style.transform=`translate(-50%,-50%) translate(${x*rx}px,${cy}px) scale(${.55+.45*depth})`;
  box.style.zIndex=z<-.05?'2':'4';box.style.opacity=String(.36+.64*depth);
  const fade=smooth((p-.82)/.035),zoom=smooth((p-.855)/.075),out=smooth((p-.94)/.055);
  const red=$('.orbit-red-transition'),next=$('.orbit-next-cover'),veil=$('.orbit-red-veil'),stageRect=os.getBoundingClientRect();
  const source=box.querySelector('.orbit-red');
  if(source){const r=source.getBoundingClientRect();const sx=r.left+r.width/2-stageRect.left,sy=r.top+r.height/2-stageRect.top;const font=parseFloat(getComputedStyle(source).fontSize)||40;
    // Overlay starts at the exact position and size of the original red phrase.
    const move=smooth((p-.82)/.035);red.style.left=`${sx+(os.clientWidth/2-sx)*move}px`;red.style.top=`${sy+(os.clientHeight/2-sy)*move}px`;red.style.fontSize=`${font}px`;red.style.transform=`translate(-50%,-50%) scale(${Math.exp(Math.log(1+Math.max(os.clientWidth/Math.max(r.width,1),os.clientHeight/Math.max(r.height,1))*4)*zoom)})`;
  }
  os.style.setProperty('--orbit-opacity',String(1-fade));os.style.setProperty('--orbit-zoom',String(1-.30*fade));
  if(source)source.style.visibility=p>=.82?'hidden':'visible';
  red.style.visibility=p>=.82&&p<.935?'visible':'hidden';red.style.opacity=p>=.82&&p<.935?'1':'0';
  // The solid red bridge covers the exact instant when the two oversized titles exchange.
  const mask=smooth((p-.905)/.023)*(1-smooth((p-.94)/.023));veil.style.opacity=String(mask);
  next.style.visibility=p>=.93?'visible':'hidden';next.style.opacity=p>=.93?'1':'0';next.style.setProperty('--chapter-scale',String(Math.exp(Math.log(11)*(1-out))));next.style.setProperty('--chapter-copy',String(smooth((p-.969)/.025)));next.setAttribute('aria-hidden',String(p<.985));
  $('.orbit-context').inert=p>=.85;
  if(model&&modelReady){model.rotation.y=.22*Math.sin(orbitAngle);if(orbitOnscreen)renderer.render(scene,camera);}
}
function update(){queued=false;root.style.setProperty('--cine-nav',navHeight()+'px');if(root.classList.contains('reading-mode')||reduce.matches)return; if(!root.classList.contains('motion-paused'))updateRev(progress(rev,rs));const p=progress(orbit,os);updateOrbit(root.classList.contains('motion-paused')?(p>=.90?1:Math.min(2,Math.floor(p/.25))*.25+.02):p);}
function schedule(){if(!queued){queued=true;requestAnimationFrame(update)}}
$$('[data-year]').forEach(b=>b.onclick=()=>{let p=b.dataset.year==='2023'?0:1;if(root.classList.contains('motion-paused'))updateRev(p);else goto(rev,rs,p)});$$('[data-orbit]').forEach(b=>b.onclick=()=>{let p=+b.dataset.orbit*.25+.025;if(root.classList.contains('motion-paused'))updateOrbit(p);else goto(orbit,os,p)});
$('#rev-table-toggle').onclick=()=>{let el=$('#rev-table');el.hidden=!el.hidden;$('#rev-table-toggle').setAttribute('aria-expanded',String(!el.hidden));};
function initModel(){if(modelStarted)return;modelStarted=true;let host=$('#orbit-model'),msg=$('#orbit-loading');try{scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,1,.01,100);camera.position.set(0,.13,5.1);camera.lookAt(0,0,0);renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.6));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;host.append(renderer.domElement);scene.add(new THREE.HemisphereLight(0xffffff,0xb6ad8d,3));let key=new THREE.DirectionalLight(0xfff4e4,3.1);key.position.set(3,5,5);scene.add(key);let fill=new THREE.DirectionalLight(0xe6efff,1.5);fill.position.set(-3,2,-2);scene.add(fill);function resize(){if(!host.clientWidth||!host.clientHeight)return;renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();if(modelReady)renderer.render(scene,camera)}new ResizeObserver(resize).observe(host);resize();new GLTFLoader().load('./assets/labubu.gltf',g=>{let m=g.scene,bb=new THREE.Box3().setFromObject(m),size=bb.getSize(new THREE.Vector3()),center=bb.getCenter(new THREE.Vector3()),scale=2.85/size.y;let pivot=new THREE.Group();m.scale.setScalar(scale);m.position.copy(center.multiplyScalar(-scale));pivot.add(m);scene.add(pivot);model=pivot;modelReady=true;$('#orbit-poster').hidden=true;msg.hidden=true;resize();updateOrbit(orbitP);},undefined,()=>{msg.textContent='3D 載入失敗，顯示靜態預覽';renderer.domElement.remove();});}catch(e){msg.textContent='此瀏覽器不支援 WebGL，顯示靜態預覽';}}
new IntersectionObserver(es=>{orbitOnscreen=es[0].isIntersecting;if(orbitOnscreen){initModel();schedule();}},{rootMargin:'350px 0px'}).observe(os);
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);new MutationObserver(schedule).observe(root,{attributes:true,attributeFilter:['class']});if($('.story-nav'))new ResizeObserver(schedule).observe($('.story-nav'));setPhase(0);updateRev(0);schedule();
