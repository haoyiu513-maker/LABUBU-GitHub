import * as THREE from 'three';
import { GLTFLoader } from './vendor/GLTFLoader.js';
import { OrbitControls } from './vendor/OrbitControls.js';
import { evaluate } from './rules.mjs';

const $ = id => document.getElementById(id);
const money = n => new Intl.NumberFormat('en-HK', { style: 'currency', currency: 'HKD', maximumFractionDigits: 2 }).format(n);

let data = [], limit = 5, selected = null, answers = [], token = 0;
let current, renderer, controls, scene, camera;
let machineScene, machineCamera, machineRenderer, machineControls, machineObject;

function stamps() {
  $('stamps').replaceChildren(...Array.from({ length: limit }, (_, i) => {
    let el = document.createElement('div');
    let ans = answers[i];
    el.className = 'stamp ' + (ans ? (ans.won ? 'won' : 'missed') : '');
    
    if (ans && ans.won) {
      el.innerHTML = `<img src="assets/stamp-win.png" alt="答對了" class="stamp-img">`;
    } else if (ans && !ans.won) {
      el.innerHTML = `<img src="assets/stamp-lose.png" alt="差一點點" class="stamp-img">`;
    } else {
      el.innerHTML = '<span class="stamp-question">?</span>';
    }
    
    el.title = ans ? (ans.won ? '獲得印仔' : '未獲印仔') : '未作答';
    return el;
  }));
  $('score').textContent = `${answers.filter(a => a.won).length} / ${limit} 印仔`;
}

function slots() {
  $('slots').replaceChildren(...data.map((r, i) => {
    let b = document.createElement('button');
    b.type = 'button';
    b.className = 'hotspot' + (selected?.id === r.id ? ' active' : '') + (answers.some(a => a.id === r.id) ? ' done' : '');
    b.disabled = answers.some(a => a.id === r.id) || answers.length >= limit;
    b.setAttribute('aria-label', `${i + 1} ${r.name_en}`);
    b.title = r.name_en;
    b.textContent = ''; 
    b.onclick = () => select(r);
    return b;
  }));
  positionHotspots();
}

function select(r) {
  if (answers.some(a => a.id === r.id) || answers.length >= limit) return;
  selected = r;
  $('round').textContent = `第 ${answers.length + 1} / ${limit} 回合`;
  $('paneltitle').textContent = r.name_en;
  $('question').innerHTML = `<p>${r.name_cn}</p><p>官方原價<br><span class="retail">${money(r.official_price_hkd)}</span></p>`;
  $('viewer').hidden = false;
  $('guessform').hidden = false;
  $('guess').value = '';
  $('reveal').replaceChildren();
  slots();
  loadModel(r.model);
  $('guess').focus();
}

function finish() {
  $('results').hidden = false;
  $('resultbody').replaceChildren();
  let p = document.createElement('p');
  p.textContent = `完成 ${limit} 回合，收集 ${answers.filter(a => a.won).length} 個印仔！`;
  $('resultbody').append(p);
  for (const a of answers) {
    let row = document.createElement('div');
    row.className = 'resultrow';
    for (const t of [data.find(r => r.id === a.id).name_en, `你估 ${money(a.guess)}`, `${a.won ? '✦' : '×'} ${money(a.actual)}`]) {
      let s = document.createElement('span');
      s.textContent = t;
      row.append(s);
    }
    $('resultbody').append(row);
  }
  $('round').textContent = '挑戰完成';
  slots();
}

$('guessform').onsubmit = e => {
  e.preventDefault();
  if (!selected || answers.some(a => a.id === selected.id)) return;
  let guess = Number($('guess').value);
  if (!$('guess').value.trim() || !Number.isFinite(guess) || guess < 0) return;
  let actual = selected.secondhand_max_hkd, result = evaluate(selected.official_price_hkd, actual, guess);
  answers.push({ id: selected.id, guess, actual, ...result });
  $('guessform').hidden = true;
  $('reveal').innerHTML = `<strong class="${result.won ? 'good' : 'miss'}">${result.won ? '答中！獲得印仔 ✦' : '差少少，下隻再試！'}</strong><div class="answer">${money(actual)}</div><p>記錄最高二手價<br>比原價高 ${money(result.difference)}，溢價 ${result.premium.toFixed(1)}%<br>你嘅誤差 ${(result.error * 100).toFixed(1)}%</p>`;
  stamps();
  slots();
  if (answers.length === limit) finish();
  else $('round').textContent = `完成 ${answers.length} / ${limit}，再揀一隻`;
};

function restart(n = limit) {
  limit = n;
  answers = [];
  selected = null;
  $('five').setAttribute('aria-pressed', n === 5);
  $('nine').setAttribute('aria-pressed', n === 9);
  $('viewer').hidden = true;
  $('guessform').hidden = true;
  $('results').hidden = true;
  $('reveal').replaceChildren();
  $('question').innerHTML = '<p>撳左邊任何一隻公仔，睇官方原價，再估佢嘅最高二手價。</p>';
  $('paneltitle').textContent = '呢隻值幾多？';
  $('round').textContent = '選擇第一款';
  stamps();
  slots();
}

$('restart').onclick = () => {
  if (!answers.length || confirm('重新開始會清除今局印仔，確定？')) restart();
};
for (const [id, n] of [['five', 5], ['nine', 9]]) {
  $(id).onclick = () => {
    if (limit !== n && (!answers.length || confirm('切換回合會開始新一局，確定？'))) restart(n);
  };
}

function dispose(o) {
  o.traverse(n => {
    n.geometry?.dispose();
    for (const m of [].concat(n.material || [])) {
      for (const v of Object.values(m)) if (v?.isTexture) v.dispose();
      m.dispose();
    }
  });
}

async function loadModel(path) {
  let my = ++token;
  $('loading').textContent = '載入 3D 模型…';
  if (!renderer) return;
  try {
    let gltf = await new GLTFLoader().loadAsync(path);
    if (my !== token) { dispose(gltf.scene); return; }
    if (current) { scene.remove(current); dispose(current); }
    current = gltf.scene;
    let box = new THREE.Box3().setFromObject(current), size = box.getSize(new THREE.Vector3()), center = box.getCenter(new THREE.Vector3()), scale = 3 / Math.max(size.x, size.y, size.z);
    current.scale.multiplyScalar(scale);
    current.position.copy(center.multiplyScalar(-scale));
    scene.add(current);
    camera.position.set(0, .1, 5);
    controls.target.set(0, 0, 0);
    controls.update();
    $('loading').textContent = '拖曳可旋轉';
  } catch (e) {
    $('loading').textContent = '模型載入失敗';
    console.error(e);
  }
}

// 右側公仔 3D 初始化（保持原本，因為公仔喺紫色背景幾好睇）
try {
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(42, 1, .01, 100);
  renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  $('canvas').append(renderer.domElement);
  
  controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.minDistance = 2;
  controls.maxDistance = 9;
  
  scene.add(new THREE.HemisphereLight(0xffffff, 0x847659, 3));
  let key = new THREE.DirectionalLight(0xffffff, 4);
  key.position.set(3, 5, 4);
  scene.add(key);
  
  new ResizeObserver(() => {
    let el = $('canvas');
    if (!el.clientWidth || !el.clientHeight) return;
    renderer.setSize(el.clientWidth, el.clientHeight);
    camera.aspect = el.clientWidth / el.clientHeight;
    camera.updateProjectionMatrix();
  }).observe($('canvas'));
  
  renderer.setAnimationLoop(() => {
    controls.update();
    renderer.render(scene, camera);
  });
  
  $('rotate').onclick = () => {
    controls.autoRotate = !controls.autoRotate;
    $('rotate').setAttribute('aria-pressed', controls.autoRotate);
  };
} catch (e) {
  $('loading').textContent = '此瀏覽器未能啟用 3D';
}

// 載入資料
try {
  let res = await fetch('./data.json');
  data = await res.json();
  if (data.length !== 9) throw Error('Expected 9 products');
  restart();
} catch (e) {
  console.error(e);
  $('question').textContent = '資料載入失敗，請按 README 啟動網站。';
}

// 星星定位點
const anchors = [
  [-0.75, 0.24], [-0.55, 0.24], [-0.35, 0.24],
  [-0.75, -0.08], [-0.55, -0.08], [-0.35, -0.08],
  [-0.75, -0.40], [-0.55, -0.40], [-0.35, -0.40]
];

function positionHotspots() {
  if (!machineObject || !machineCamera) return;
  const buttons = $('slots').children;
  for (let i = 0; i < buttons.length; i++) {
    let v = new THREE.Vector3(anchors[i][0], anchors[i][1], 0.39);
    machineObject.localToWorld(v);
    v.project(machineCamera);
    buttons[i].style.left = `${(v.x + 1) * 50}%`;
    buttons[i].style.top = `${(1 - v.y) * 50}%`;
    buttons[i].style.display = v.z > 1 ? 'none' : '';
  }
}

// 左側販賣機 3D 初始化：★ 完美平衡光度與質感
try {
  machineScene = new THREE.Scene();
  machineCamera = new THREE.PerspectiveCamera(35, 1, .01, 100);
  machineRenderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  machineRenderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  machineRenderer.outputColorSpace = THREE.SRGBColorSpace;
  
  // 用返 ACES 光影，但曝光調到 1.0 (唔會死白)
  machineRenderer.toneMapping = THREE.ACESFilmicToneMapping;
  machineRenderer.toneMappingExposure = 1.0; 
  
  $('machineCanvas').append(machineRenderer.domElement);
  
  machineControls = new OrbitControls(machineCamera, machineRenderer.domElement);
  machineControls.enableDamping = true;
  machineControls.minDistance = 3.5;
  machineControls.maxDistance = 8;
  machineControls.maxPolarAngle = Math.PI * .62;
  machineControls.minPolarAngle = Math.PI * .38;
  
  // 完美光線：環境光 + 主光（數值調到適中，唔會黑又唔會爆光）
  machineScene.add(new THREE.HemisphereLight(0xffffff, 0x877b82, 1.8)); 
  let light = new THREE.DirectionalLight(0xffffff, 2.5); 
  light.position.set(2, 5, 4); // 斜斜地打光
  machineScene.add(light);
  
  new ResizeObserver(() => {
    let el = $('machineCanvas');
    machineRenderer.setSize(el.clientWidth, el.clientHeight);
    machineCamera.aspect = el.clientWidth / el.clientHeight;
    machineCamera.updateProjectionMatrix();
    positionHotspots();
  }).observe($('machineCanvas'));
  
  machineRenderer.setAnimationLoop(() => {
    machineControls.update();
    positionHotspots();
    machineRenderer.render(machineScene, machineCamera);
  });
  
  $('resetMachine').onclick = () => {
    machineCamera.position.set(0, .1, 5.3);
    machineControls.target.set(0, 0, 0);
    machineControls.update();
  };
  
  new GLTFLoader().load('assets/machine.glb', g => {
    machineObject = g.scene;
    let box = new THREE.Box3().setFromObject(machineObject);
    let size = box.getSize(new THREE.Vector3());
    let center = box.getCenter(new THREE.Vector3());
    let scale = 3 / Math.max(size.x, size.y, size.z);
    
    machineObject.scale.multiplyScalar(scale);
    machineObject.position.copy(center.multiplyScalar(-scale));
    
    machineScene.add(machineObject);
    $('resetMachine').click();
    $('machineLoading').textContent = '你嘅原本 3D 模型';
    positionHotspots();
  }, undefined, () => {
    $('machineLoading').textContent = '販賣機模型載入失敗';
  });
  
} catch (e) {
  $('machineLoading').textContent = '呢個瀏覽器未能顯示 3D 模型';
  console.error(e);
}