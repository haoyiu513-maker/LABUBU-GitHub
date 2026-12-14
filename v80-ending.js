// Reuse the original Labubu GLTF for the closing scene; progressive enhancement.
import { THREE, GLTFLoader } from './vendor.js';
const host=document.getElementById('final-labubu');
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let started=false,visible=false,renderer,scene,camera,model,raf=0;
const staticMode=()=>reduced.matches||document.documentElement.classList.contains('reading-mode')||document.documentElement.classList.contains('motion-paused');
function draw(){if(renderer&&model)renderer.render(scene,camera)}
function tick(){raf=0;if(!visible||staticMode()||!model)return;model.rotation.y+=.004;draw();raf=requestAnimationFrame(tick)}
function schedule(){if(visible&&model&&!staticMode()&&!raf)raf=requestAnimationFrame(tick);else if(raf&&(!visible||staticMode())){cancelAnimationFrame(raf);raf=0;draw()}}
function start(){if(started||!host||staticMode())return;started=true;try{
  scene=new THREE.Scene();camera=new THREE.PerspectiveCamera(36,1,.01,100);camera.position.set(0,.13,5.8);camera.lookAt(0,0,0);
  renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});renderer.setPixelRatio(Math.min(devicePixelRatio,1.5));renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.4;
  renderer.domElement.setAttribute('aria-hidden','true');renderer.domElement.style.visibility='hidden';host.append(renderer.domElement);
  scene.add(new THREE.HemisphereLight(0xffffff,0xb6ad8d,3));const key=new THREE.DirectionalLight(0xfff4e4,3.1);key.position.set(3,5,5);scene.add(key);const fill=new THREE.DirectionalLight(0xe6efff,1.5);fill.position.set(-3,2,-2);scene.add(fill);
  const resize=()=>{if(!host.clientWidth||!host.clientHeight)return;renderer.setSize(host.clientWidth,host.clientHeight);camera.aspect=host.clientWidth/host.clientHeight;camera.updateProjectionMatrix();draw()};new ResizeObserver(resize).observe(host);resize();
  new GLTFLoader().load('./assets/labubu.gltf',g=>{const m=g.scene,bb=new THREE.Box3().setFromObject(m),size=bb.getSize(new THREE.Vector3()),center=bb.getCenter(new THREE.Vector3()),scale=2.85/size.y;model=new THREE.Group();m.scale.setScalar(scale);m.position.copy(center.multiplyScalar(-scale));model.add(m);scene.add(model);resize();renderer.domElement.style.visibility='visible';host.querySelector('img').hidden=true;schedule()},undefined,()=>{renderer.domElement.remove();renderer.dispose();renderer=null});
}catch(e){renderer?.domElement.remove();renderer?.dispose();renderer=null;}}
if(host){new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)start();schedule()},{threshold:.08}).observe(host);new MutationObserver(()=>{if(visible)start();schedule()}).observe(document.documentElement,{attributes:true,attributeFilter:['class']});reduced.addEventListener('change',()=>{if(visible)start();schedule()})}
