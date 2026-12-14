import {THREE, GLTFLoader} from './vendor.js';
// Use the same height targets as V7.2, with both models grounded at the figure baseline.
const stage=document.querySelector('.character-stage');
const host=document.querySelector('#reversal-3d');
const figures=[...stage.querySelectorAll('.character')];
const urls=['./assets/labubu.gltf','./assets/molly.glb'];
let renderer,scene,camera,started=false,visible=false,queued=false;
const models=[null,null];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
function schedule(){if(!queued){queued=true;requestAnimationFrame(draw)}}
function draw(){
 queued=false;
 if(!renderer||!visible||!stage.clientWidth||!stage.clientHeight)return;
 const w=host.clientWidth,h=host.clientHeight;if(!w||!h)return;
 const rect=host.getBoundingClientRect();
 if(renderer.domElement.clientWidth!==w||renderer.domElement.clientHeight!==h||renderer.getSize(new THREE.Vector2()).x!==w||renderer.getSize(new THREE.Vector2()).y!==h)renderer.setSize(w,h,false);
 camera.left=-w/2;camera.right=w/2;camera.top=h/2;camera.bottom=-h/2;camera.updateProjectionMatrix();
 // Cap both heights by the same factor if the available width would otherwise clip one figure.
 const target=figures.map(f=>f.clientHeight*(parseFloat(getComputedStyle(f).getPropertyValue('--char-height'))||50)/100);
 const fit=Math.min(1,...models.map((m,i)=>m?figures[i].clientWidth*.96/(target[i]*m.userData.width):1));
 for(let i=0;i<models.length;i++){
  const m=models[i];if(!m)continue;
  const b=figures[i].getBoundingClientRect();
  m.scale.setScalar(target[i]*fit);
  m.position.set(b.left+b.width/2-rect.left-w/2,h/2-(b.bottom-rect.top),0);
 }
 try{renderer.render(scene,camera);for(let i=0;i<models.length;i++){if(models[i])figures[i].classList.add('model-ready');}}catch(e){console.warn('Reversal 3D rendering failed',e);fallback();}
}
function fallback(){figures.forEach(f=>f.classList.remove('model-ready'));host.replaceChildren();if(renderer){renderer.dispose();renderer=null;}}
function init(){
 if(started||reduced.matches||document.documentElement.classList.contains('reading-mode'))return;started=true;
 try{
  scene=new THREE.Scene();camera=new THREE.OrthographicCamera(-1,1,1,-1,.1,20000);camera.position.set(0,0,5000);camera.lookAt(0,0,0);
  renderer=new THREE.WebGLRenderer({alpha:true,antialias:true,powerPreference:'low-power'});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.setClearColor(0,0);renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;host.append(renderer.domElement);
  renderer.domElement.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback();},{once:true});
  scene.add(new THREE.HemisphereLight(0xffffff,0xb6ad8d,3));
  const key=new THREE.DirectionalLight(0xfff4e4,3.1);key.position.set(3000,5000,5000);scene.add(key);
  const fill=new THREE.DirectionalLight(0xe6efff,1.5);fill.position.set(-3000,2000,-2000);scene.add(fill);
  // Sequential requests avoid decoding both high-poly files simultaneously.
  const loader=new GLTFLoader();
  (async()=>{for(let i=0;i<urls.length;i++){try{const g=await loader.loadAsync(urls[i]);if(!renderer)return;
   const original=g.scene;const bounds=new THREE.Box3().setFromObject(original);const size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());if(!Number.isFinite(size.y)||size.y<=0)throw new Error('Invalid model height');
   const unit=new THREE.Group();original.scale.multiplyScalar(1/size.y);original.position.sub(new THREE.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(1/size.y));unit.add(original);unit.userData.width=size.x/size.y;models[i]=unit;scene.add(unit);schedule();
  }catch(e){console.warn('Reversal model unavailable:',urls[i],e);}}})();
 }catch(e){console.warn('Reversal WebGL unavailable:',e);fallback();}
}
const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){init();schedule();}},{rootMargin:'350px 0px'});observer.observe(stage);
new ResizeObserver(schedule).observe(stage);
// Existing year scroll controller writes --char-height; observe those changes including paused button interaction.
const mutation=new MutationObserver(schedule);figures.forEach(f=>mutation.observe(f,{attributes:true,attributeFilter:['style']}));
new MutationObserver(()=>{if(visible){init();schedule();}}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
