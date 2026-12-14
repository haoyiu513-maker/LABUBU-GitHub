// Editable page code. Libraries are bundled locally in vendor.js; no CDN is required.
import { THREE, GLTFLoader, OrbitControls } from './vendor.js';

const container = document.getElementById('viewer');
const message = document.getElementById('loading');
const poster = document.getElementById('poster');
const motionButton = document.getElementById('motion');
const resetButton = document.getElementById('reset');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
let moving = !reduceMotion;

function startViewer() {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(36, 1, 0.01, 100);
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.4;
  container.appendChild(renderer.domElement);
  renderer.domElement.tabIndex = 0;
  renderer.domElement.setAttribute('role', 'img');
  renderer.domElement.setAttribute('aria-label', 'Labubu 3D：拖曳旋轉、滾輪縮放；左右方向鍵旋轉，上下方向鍵縮放');

  scene.add(new THREE.HemisphereLight(0xffffff, 0xb6ad8d, 3));
  const keyLight = new THREE.DirectionalLight(0xfff4e4, 3.1);
  keyLight.position.set(3, 5, 5);
  scene.add(keyLight);
  const fillLight = new THREE.DirectionalLight(0xe6efff, 1.5);
  fillLight.position.set(-3, 2, -2);
  scene.add(fillLight);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.07;
  controls.enablePan = false;
  // Keep ordinary scrolling available while the pointer is over the model.
  // Drag to rotate; hold Ctrl while using the wheel to zoom.
  controls.enableZoom = false;
  controls.minDistance = 3;
  controls.maxDistance = 7;
  controls.minPolarAngle = 0.35;
  controls.maxPolarAngle = Math.PI - 0.35;
  controls.autoRotateSpeed = 0.65;
  controls.touches.ONE = THREE.TOUCH.ROTATE;
  controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
  renderer.domElement.style.touchAction = 'pan-y';
  document.querySelector('.drag-hint').textContent = '拖曳旋轉 · Ctrl＋滾輪縮放';

  function updateMotion() {
    controls.autoRotate = moving;
    motionButton.textContent = moving ? 'Ⅱ 暫停轉動' : '▷ 開始轉動';
    motionButton.setAttribute('aria-pressed', String(moving));
  }
  function resetView() {
    camera.position.set(0, 0.2, 4.9);
    controls.target.set(0, 0, 0);
    controls.update();
  }
  function zoom(factor) {
    const offset = camera.position.clone().sub(controls.target).multiplyScalar(factor);
    offset.clampLength(controls.minDistance, controls.maxDistance);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }
  resetView();
  updateMotion();
  motionButton.addEventListener('click', () => { moving = !moving; updateMotion(); });
  resetButton.addEventListener('click', resetView);
  renderer.domElement.addEventListener('wheel', event => {
    if (!event.ctrlKey) return;
    event.preventDefault();
    zoom(event.deltaY > 0 ? 1.08 : 0.92);
  }, { passive: false });
  renderer.domElement.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key)) return;
    event.preventDefault();
    if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
      zoom(event.key === 'ArrowUp' ? 0.9 : 1.1);
      return;
    }
    moving = false;
    updateMotion();
    const offset = camera.position.clone().sub(controls.target);
    offset.applyAxisAngle(new THREE.Vector3(0, 1, 0), event.key === 'ArrowLeft' ? 0.15 : -0.15);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  });

  function resize() {
    const width = container.clientWidth, height = container.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  }
  new ResizeObserver(resize).observe(container);
  resize();

  let model, baseY = 0; let cameraPull = 0; const hero = document.querySelector("#p1");
  // This relative URL works with VS Code Live Server or the included local server.
  new GLTFLoader().load('./assets/labubu.gltf', gltf => {
    model = gltf.scene;
    const bounds = new THREE.Box3().setFromObject(model);
    const size = bounds.getSize(new THREE.Vector3());
    const center = bounds.getCenter(new THREE.Vector3());
    const scale = 2.85 / size.y;
    model.scale.setScalar(scale);
    model.position.copy(center.multiplyScalar(-scale));
    baseY = model.position.y;
    scene.add(model);
    poster.hidden = true;
    message.hidden = true;
  }, undefined, error => {
    console.error('Model load failed:', error);
    message.textContent = '暫時無法載入互動模型，你仍然可以查看靜態預覽及繼續閱讀。';
    message.classList.add('fallback');
    const retry=document.createElement('button'); retry.textContent='重試載入';retry.onclick=()=>location.reload();message.append(' ',retry);
    document.querySelector('.viewer-controls').hidden = true;
  });
  // A GLTF model uses several files; an indeterminate message avoids misleading percentages.
  message.textContent = '正在載入 3D Labubu…';
  const timer = new THREE.Timer();
  renderer.setAnimationLoop(() => {
    timer.update();
    if (document.hidden) return;
    if (model) model.position.y = baseY + (moving ? Math.sin(timer.getElapsed() * 1.6) * 0.035 : 0);
    // Scroll-scrub the camera distance while leaving normal drag and Ctrl+wheel intact.
    const b=hero.getBoundingClientRect();
    const targetPull=(reduceMotion||document.documentElement.classList.contains('motion-paused'))?cameraPull:Math.max(0,Math.min(1,(innerHeight*.75-b.bottom)/(innerHeight*.65)))*1.15;
    const delta=(targetPull-cameraPull)*.12;
    if(Math.abs(delta)>.0001){const off=camera.position.clone().sub(controls.target);off.setLength(Math.max(3,Math.min(7,off.length()+delta)));camera.position.copy(controls.target).add(off);cameraPull+=delta;}
    controls.update();
    if (b.bottom>0 && b.top<innerHeight) renderer.render(scene, camera);
  });
}

try {
  if (location.protocol === 'file:') {
    throw new Error('Use a local HTTP server, rather than double-clicking index.html.');
  }
  startViewer();
} catch (error) {
  console.error(error);
  message.textContent = location.protocol === 'file:'
    ? '請用 VS Code Live Server 開啟此資料夾。'
    : '目前顯示靜態預覽；3D 需要支援 WebGL 的瀏覽器及硬件加速。';
  message.classList.add('fallback');
  document.querySelector('.viewer-controls').hidden = true;
}
