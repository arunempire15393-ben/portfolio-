 import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { ACADEMY, CERTIFICATES, PROFILE, PROJECTS, SKILLS } from '../data/portfolioData.js';
import { playViceBack, playViceSelect } from '../utils/audio.js';
import { copyText } from '../utils/clipboard.js';

// 6 Glowing Wall Frames positioned around the GTA Safehouse interior
const G3D_FRAMES = [
  { id: 'about', label: 'ABOUT ME', subtitle: 'WHO I AM', color: 0xff2e93, hex: '#ff2e93', x: -5.8, z: -2.5, rotY: Math.PI / 2 },
  { id: 'academy', label: 'ACADEMY', subtitle: 'DEGREE & DIPLOMA', color: 0x818cf8, hex: '#818cf8', x: -3.2, z: -6.2, rotY: 0 },
  { id: 'certificates', label: 'CERTIFICATES', subtitle: 'COURSE & INTERNSHIP', color: 0xf472b6, hex: '#f472b6', x: 3.2, z: -6.2, rotY: 0 },
  { id: 'skills', label: 'SKILLS', subtitle: 'MERN STACK', color: 0x22d3ee, hex: '#22d3ee', x: 5.8, z: -2.5, rotY: -Math.PI / 2 },
  { id: 'projects', label: 'PROJECTS', subtitle: 'COMPLETED BUILDS', color: 0x2dd4bf, hex: '#2dd4bf', x: 5.8, z: 3.2, rotY: -Math.PI / 2 },
  { id: 'contact', label: 'CONTACT', subtitle: "LET'S CONNECT", color: 0xfbbf24, hex: '#fbbf24', x: -5.8, z: 3.2, rotY: Math.PI / 2 },
];

const world3d = {
  open: false,
  initialized: false,
  modalOpen: false,
  nearFrame: null,
  autoTarget: null,
  keys: { up: false, down: false, left: false, right: false, shift: false },
  pos: new THREE.Vector3(0, 0, 2.5),
  rotY: Math.PI,
  camYaw: 0,
  dragging: false,
  lastMouseX: 0,
  bounds: { minX: -6.5, maxX: 6.5, minZ: -6.5, maxZ: 6.5 },
  rafId: null,
  renderer: null,
  composer: null,
  scene: null,
  camera: null,
  playerRoot: null,
  mixer: null,
  actions: {},
  currentAnim: null,
  frameObjects: [],
  clickable: [],
  clock: null,
  getSoundOn: () => true,
  onToggleSound: () => {},
};

export function is3DWorldOpen() {
  return world3d.open;
}

// Normalize model height and snap bottom to y = 0
function normalizeToHeight(model, targetHeight) {
  const box = new THREE.Box3().setFromObject(model);
  const size = new THREE.Vector3();
  box.getSize(size);
  const scale = targetHeight / (size.y || 1);
  model.scale.setScalar(scale);
  const scaled = new THREE.Box3().setFromObject(model);
  model.position.y -= scaled.min.y;
  model.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
    }
  });
}

// Retarget Mixamo FBX animation tracks onto Avaturn GLB bone names
function retargetClipForAvatar(clip, avatarBoneNames) {
  const tracks = [];
  clip.tracks.forEach((track) => {
    const dotIdx = track.name.indexOf('.');
    if (dotIdx === -1) return;
    const rawBone = track.name.slice(0, dotIdx);
    const prop = track.name.slice(dotIdx + 1);

    // Strip "mixamorig:" or "mixamorig" prefix to match Avaturn bones
    const cleanBone = rawBone.replace(/^mixamorig:?/i, '');
    let targetBone = null;
    if (avatarBoneNames.has(rawBone)) targetBone = rawBone;
    else if (avatarBoneNames.has(cleanBone)) targetBone = cleanBone;
    else if (avatarBoneNames.has('mixamorig' + cleanBone)) targetBone = 'mixamorig' + cleanBone;
    else if (avatarBoneNames.has('mixamorig:' + cleanBone)) targetBone = 'mixamorig:' + cleanBone;

    if (!targetBone) return;
    // Keep only rotations (and ignore scale/position drift so character stays grounded)
    if (prop !== 'quaternion') return;

    const cloned = track.clone();
    cloned.name = `${targetBone}.${prop}`;
    tracks.push(cloned);
  });
  return new THREE.AnimationClip(clip.name, clip.duration, tracks);
}

function switchAnim(name) {
  if (world3d.currentAnim === name || !world3d.actions[name]) return;
  const next = world3d.actions[name];
  const prev = world3d.actions[world3d.currentAnim];
  next.reset().fadeIn(0.22).play();
  if (prev) prev.fadeOut(0.22);
  world3d.currentAnim = name;
}

function init3DScene() {
  if (world3d.initialized) return;
  world3d.initialized = true;

  const wrap = document.getElementById('game3d-canvas-wrap');
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x100b1e);

  const camera = new THREE.PerspectiveCamera(58, wrap.clientWidth / wrap.clientHeight, 0.1, 150);
  const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setSize(wrap.clientWidth, wrap.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  wrap.appendChild(renderer.domElement);

  // PBR RoomEnvironment Lighting (fixes black Avaturn skin/clothes & lights the house!)
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;

  scene.add(new THREE.HemisphereLight(0xfff1f2, 0x312e81, 1.35));
  const keyLight = new THREE.DirectionalLight(0xffe4d6, 1.4);
  keyLight.position.set(6, 12, 8);
  keyLight.castShadow = true;
  keyLight.shadow.mapSize.set(2048, 2048);
  scene.add(keyLight);

  // Subtle Vice City interior neon accents
  const pinkAccent = new THREE.PointLight(0xff2e93, 6, 18);
  pinkAccent.position.set(-4.5, 3.2, -3);
  scene.add(pinkAccent);

  const cyanAccent = new THREE.PointLight(0x22d3ee, 6, 18);
  cyanAccent.position.set(4.5, 3.2, 2);
  scene.add(cyanAccent);

  // Subtle Bloom (only neon frame trims glow; keeps faces/walls crisp)
  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloomPass = new UnrealBloomPass(
    new THREE.Vector2(wrap.clientWidth, wrap.clientHeight),
    0.35, // subtle realistic bloom
    0.4,
    0.92  // high threshold so skin/furniture stay sharp
  );
  composer.addPass(bloomPass);

  // Fallback Safety Floor (in case house.glb is still loading)
  const baseFloor = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    new THREE.MeshStandardMaterial({ color: 0x161426, roughness: 0.7 })
  );
  baseFloor.rotation.x = -Math.PI / 2;
  baseFloor.position.y = -0.02;
  baseFloor.receiveShadow = true;
  scene.add(baseFloor);

  const gltfLoader = new GLTFLoader();
  const fbxLoader = new FBXLoader();

  // 1. Load Real Furnished GTA House (assets/models/house.glb)
  gltfLoader.load(
    './assets/models/house.glb',
    (gltf) => {
      const house = gltf.scene;
      // Auto-scale house so longest horizontal dimension is ~18m and center at (0,0,0)
      const box = new THREE.Box3().setFromObject(house);
      const size = new THREE.Vector3();
      const center = new THREE.Vector3();
      box.getSize(size);
      box.getCenter(center);
      const maxSpan = Math.max(size.x, size.z) || 1;
      const scale = 18 / maxSpan;
      house.scale.setScalar(scale);

      const newBox = new THREE.Box3().setFromObject(house);
      const newCenter = new THREE.Vector3();
      newBox.getCenter(newCenter);
      house.position.x -= newCenter.x;
      house.position.z -= newCenter.z;
      house.position.y -= newBox.min.y;

      house.traverse((obj) => {
        if (obj.isMesh) {
          obj.receiveShadow = true;
          obj.castShadow = true;
        }
      });
      scene.add(house);
    },
    undefined,
    (err) => console.warn('Could not load ./assets/models/house.glb:', err)
  );

  // 2. Load Real Avaturn Character (assets/models/arun.glb) + Mixamo FBX Animations
  const playerRoot = new THREE.Group();
  scene.add(playerRoot);

  gltfLoader.load(
    './assets/models/arun.glb',
    (gltf) => {
      const avatar = gltf.scene;
      normalizeToHeight(avatar, 1.78);
      playerRoot.add(avatar);

      // Collect all bone names inside arun.glb
      const boneNames = new Set();
      avatar.traverse((obj) => {
        if (obj.isBone || obj.type === 'Bone') boneNames.add(obj.name);
      });

      world3d.mixer = new THREE.AnimationMixer(avatar);

      // Load Idle.fbx, Walking.fbx, Running.fbx and retarget onto arun.glb
      const animFiles = [
        { key: 'idle', path: './assets/models/Idle.fbx' },
        { key: 'walk', path: './assets/models/Walking.fbx' },
        { key: 'run', path: './assets/models/Running.fbx' },
      ];

      animFiles.forEach(({ key, path }) => {
        fbxLoader.load(
          path,
          (fbx) => {
            if (!fbx.animations || !fbx.animations.length) return;
            const retargeted = retargetClipForAvatar(fbx.animations[0], boneNames);
            world3d.actions[key] = world3d.mixer.clipAction(retargeted);
            if (key === 'idle' && !world3d.currentAnim) {
              world3d.actions.idle.play();
              world3d.currentAnim = 'idle';
            }
          },
          undefined,
          (err) => console.warn(`Could not load ${path}:`, err)
        );
      });
    },
    undefined,
    (err) => console.warn('Could not load ./assets/models/arun.glb:', err)
  );

  // 3. Mount 6 Clickable Glowing Portfolio Frames inside the House
  G3D_FRAMES.forEach((cfg) => {
    const g = new THREE.Group();
    g.position.set(cfg.x, 0, cfg.z);
    g.rotation.y = cfg.rotY;

    const back = new THREE.Mesh(
      new THREE.BoxGeometry(2.6, 1.7, 0.12),
      new THREE.MeshStandardMaterial({ color: 0x0b0e1e, emissive: cfg.color, emissiveIntensity: 0.9 })
    );
    back.position.y = 1.75;
    g.add(back);

    const c = document.createElement('canvas'); c.width = 512; c.height = 320;
    const ctx = c.getContext('2d');
    const gr = ctx.createLinearGradient(0, 0, 512, 320); gr.addColorStop(0, '#090d1f'); gr.addColorStop(1, '#181030');
    ctx.fillStyle = gr; ctx.fillRect(0, 0, 512, 320);
    ctx.strokeStyle = cfg.hex; ctx.lineWidth = 10; ctx.strokeRect(12, 12, 488, 296);
    ctx.fillStyle = cfg.hex; ctx.font = 'bold 24px Inter, sans-serif'; ctx.textAlign = 'center'; ctx.fillText(cfg.subtitle, 256, 108);
    ctx.fillStyle = '#ffffff'; ctx.font = '900 54px Impact, Arial Black, sans-serif'; ctx.fillText(cfg.label, 256, 182);
    ctx.fillStyle = 'rgba(255,255,255,0.8)'; ctx.font = 'bold 20px Inter, sans-serif'; ctx.fillText('CLICK OR PRESS [E] TO OPEN ▸', 256, 252);

    const scr = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), new THREE.MeshBasicMaterial({ map: new THREE.CanvasTexture(c) }));
    scr.position.set(0, 1.75, 0.08);
    scr.userData.frameId = cfg.id;
    g.add(scr);
    world3d.clickable.push(scr);

    const pad = new THREE.Mesh(
      new THREE.RingGeometry(0.65, 0.9, 32),
      new THREE.MeshBasicMaterial({ color: cfg.color, side: THREE.DoubleSide, transparent: true, opacity: 0.75 })
    );
    pad.rotation.x = -Math.PI / 2;
    pad.position.set(0, 0.04, 1.6);
    g.add(pad);
    scene.add(g);

    const padWorld = new THREE.Vector3(0, 0, 1.6)
      .applyAxisAngle(new THREE.Vector3(0, 1, 0), cfg.rotY)
      .add(new THREE.Vector3(cfg.x, 0, cfg.z));
    world3d.frameObjects.push({ cfg, pad, padWorld });
  });

  // Mouse Orbit Drag + Click Frame Raycaster
  const ray = new THREE.Raycaster();
  const ptr = new THREE.Vector2();
  let downX = 0;

  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!world3d.open || world3d.modalOpen) return;
    world3d.dragging = true;
    world3d.lastMouseX = e.clientX;
    downX = e.clientX;
  });

  window.addEventListener('pointerup', (e) => {
    if (!world3d.dragging) return;
    world3d.dragging = false;
    if (Math.abs(e.clientX - downX) < 6 && world3d.open && !world3d.modalOpen) {
      const rect = renderer.domElement.getBoundingClientRect();
      ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      ray.setFromCamera(ptr, camera);
      const hits = ray.intersectObjects(world3d.clickable);
      if (hits.length > 0) open3DFrameModal(hits[0].object.userData.frameId);
    }
  });

  window.addEventListener('pointermove', (e) => {
    if (!world3d.open || world3d.modalOpen) return;
    if (world3d.dragging) {
      world3d.camYaw -= (e.clientX - world3d.lastMouseX) * 0.006;
      world3d.lastMouseX = e.clientX;
      return;
    }
    const rect = renderer.domElement.getBoundingClientRect();
    ptr.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    ptr.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;
    ray.setFromCamera(ptr, camera);
    renderer.domElement.style.cursor = ray.intersectObjects(world3d.clickable).length > 0 ? 'pointer' : 'grab';
  });

  world3d.scene = scene;
  world3d.camera = camera;
  world3d.renderer = renderer;
  world3d.composer = composer;
  world3d.playerRoot = playerRoot;
  world3d.clock = new THREE.Clock();
}

function open3DFrameModal(id) {
  const cfg = G3D_FRAMES.find((f) => f.id === id);
  if (!cfg) return;
  world3d.modalOpen = true;
  playViceSelect(world3d.getSoundOn());
  document.getElementById('g3d-m-kicker').textContent = cfg.subtitle;
  document.getElementById('g3d-m-title').textContent = cfg.label;
  const body = document.getElementById('g3d-m-body');

  if (id === 'about') {
    body.innerHTML = `<p class="leading-relaxed bg-slate-900/70 border-l-2 border-pink-500 p-3.5 rounded-r">${PROFILE.summary}</p>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div class="p-3 rounded bg-slate-900/80 border border-white/10"><div class="text-[10px] font-bold uppercase text-pink-400">ROLE</div><div class="font-semibold text-white mt-0.5">${PROFILE.role}</div></div>
        <div class="p-3 rounded bg-slate-900/80 border border-white/10"><div class="text-[10px] font-bold uppercase text-cyan-400">LOCATION</div><div class="font-semibold text-white mt-0.5">${PROFILE.location}</div></div>
        <div class="p-3 rounded bg-slate-900/80 border border-white/10"><div class="text-[10px] font-bold uppercase text-emerald-400">STATUS</div><div class="font-semibold text-white mt-0.5">${PROFILE.status}</div></div>
        <div class="p-3 rounded bg-slate-900/80 border border-white/10"><div class="text-[10px] font-bold uppercase text-amber-400">LANGUAGES</div><div class="font-semibold text-white mt-0.5">${PROFILE.languages}</div></div>
      </div>`;
  } else if (id === 'academy') {
    body.innerHTML = ACADEMY.map((a) => `<div class="p-4 rounded-lg bg-slate-900/80 border border-indigo-400/30"><div class="text-[10px] font-extrabold uppercase text-indigo-300">${a.period}</div><div class="font-bold text-base text-white mt-0.5">${a.degree}</div><div class="text-xs font-semibold text-pink-300">${a.institution}</div><p class="text-xs text-slate-300 mt-1">${a.desc}</p></div>`).join('');
  } else if (id === 'certificates') {
    body.innerHTML = CERTIFICATES.map((c) => `<div class="p-4 rounded-lg bg-slate-900/80 border border-pink-400/30"><div class="flex items-center justify-between gap-2"><div class="font-bold text-base text-white">${c.title}</div><span class="px-2 py-0.5 rounded bg-pink-500/20 text-pink-300 text-[10px] font-extrabold">${c.tag}</span></div><div class="text-xs font-semibold text-amber-300 mt-0.5">${c.org}</div><p class="text-xs text-slate-300 mt-1.5">${c.detail}</p></div>`).join('');
  } else if (id === 'skills') {
    body.innerHTML = SKILLS.map((sk) => `<div class="p-3 rounded bg-slate-900/80 border border-white/10"><div class="flex justify-between text-xs mb-1"><span class="font-bold text-white">${sk.name}</span><span class="font-display text-cyan-300">${sk.pct}%</span></div><div class="skill-bar-track"><div class="skill-bar-fill" style="width:${sk.pct}%"></div></div><div class="text-[11px] text-slate-400 mt-1">${sk.detail}</div></div>`).join('');
  } else if (id === 'projects') {
    body.innerHTML = PROJECTS.map((p) => `<div class="p-4 rounded-lg bg-slate-900/85 border border-cyan-400/35"><div class="flex items-center justify-between gap-2"><div class="font-display text-xl text-white">${p.title}</div><a href="${p.repoUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded bg-cyan-500/25 hover:bg-cyan-400 text-cyan-200 hover:text-slate-950 text-[10px] font-extrabold uppercase shrink-0">REPO ▸</a></div><div class="text-xs text-cyan-300 mt-0.5">${p.subtitle}</div><ul class="mt-2 space-y-1">${p.bullets.map((b) => `<li class="text-xs text-slate-200 flex gap-2"><span class="text-cyan-400">▸</span><span>${b}</span></li>`).join('')}</ul></div>`).join('') + `<div class="pt-1"><a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="inline-flex items-center gap-2 px-4 py-2 rounded bg-gradient-to-r from-cyan-500 to-teal-500 text-slate-950 font-extrabold text-xs tracking-widest uppercase">VIEW GITHUB PROFILE ▸</a></div>`;
  } else if (id === 'contact') {
    body.innerHTML = `<div class="space-y-2.5"><div class="flex items-center justify-between p-3.5 rounded bg-slate-900/80 border border-white/10"><div><div class="text-[10px] font-bold uppercase text-pink-400">EMAIL</div><a href="mailto:${PROFILE.email}" class="text-sm font-semibold text-white">${PROFILE.email}</a></div><button type="button" id="g3d-copy-mail" class="px-3 py-1 rounded bg-white/10 hover:bg-pink-600 text-[10px] font-bold uppercase text-white">Copy</button></div><div class="p-3.5 rounded bg-slate-900/80 border border-white/10"><div class="text-[10px] font-bold uppercase text-emerald-400">LOCATION</div><div class="text-sm font-semibold text-white">${PROFILE.location}</div></div><div class="flex items-center justify-between p-3.5 rounded bg-slate-900/80 border border-white/10"><div><div class="text-[10px] font-bold uppercase text-amber-400">GITHUB</div><a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="text-sm font-semibold text-white">${PROFILE.githubDisplay}</a></div><a href="${PROFILE.githubUrl}" target="_blank" rel="noopener noreferrer" class="px-3 py-1 rounded bg-white/10 hover:bg-pink-600 text-[10px] font-bold uppercase text-white">Open</a></div></div>`;
    document.getElementById('g3d-copy-mail')?.addEventListener('click', () => { playViceSelect(world3d.getSoundOn()); copyText(PROFILE.email, 'Email'); });
  }
  document.getElementById('g3d-modal').classList.add('open');
}

function close3DFrameModal() {
  world3d.modalOpen = false;
  document.getElementById('g3d-modal').classList.remove('open');
  playViceBack(world3d.getSoundOn());
}

function draw3DRadar() {
  const c = document.getElementById('g3d-radar');
  if (!c) return;
  const ctx = c.getContext('2d'), w = c.width, h = c.height;
  ctx.fillStyle = '#091022'; ctx.fillRect(0, 0, w, h);
  const sc = 6.2, cx = w / 2, cy = h / 2;
  G3D_FRAMES.forEach((f) => {
    ctx.fillStyle = f.hex;
    ctx.beginPath();
    ctx.arc(cx + f.x * sc, cy + f.z * sc, 3.6, 0, Math.PI * 2);
    ctx.fill();
  });
  ctx.fillStyle = '#fff';
  ctx.beginPath();
  ctx.arc(cx + world3d.pos.x * sc, cy + world3d.pos.z * sc, 4.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#ff2e93';
  ctx.lineWidth = 2;
  ctx.stroke();
}

function loop3D() {
  if (!world3d.open) return;
  world3d.rafId = requestAnimationFrame(loop3D);
  const dt = Math.min(world3d.clock.getDelta(), 0.05);
  const elapsed = world3d.clock.getElapsedTime();

  if (world3d.mixer) world3d.mixer.update(dt);
  world3d.frameObjects.forEach((fo, i) => {
    fo.pad.material.opacity = 0.45 + 0.35 * Math.sin(elapsed * 3.2 + i);
  });

  let vx = 0, vz = 0;
  if (!world3d.modalOpen) {
    if (world3d.autoTarget) {
      const dx = world3d.autoTarget.x - world3d.pos.x;
      const dz = world3d.autoTarget.z - world3d.pos.z;
      const d = Math.hypot(dx, dz);
      if (d < 0.4) {
        const id = world3d.autoTarget.openId;
        world3d.autoTarget = null;
        open3DFrameModal(id);
      } else {
        vx = dx / d;
        vz = dz / d;
      }
    } else {
      let fwd = (world3d.keys.up ? 1 : 0) - (world3d.keys.down ? 1 : 0);
      let side = (world3d.keys.right ? 1 : 0) - (world3d.keys.left ? 1 : 0);
      if (fwd !== 0 || side !== 0) {
        const len = Math.hypot(fwd, side);
        fwd /= len; side /= len;
        const sin = Math.sin(world3d.camYaw);
        const cos = Math.cos(world3d.camYaw);
        vx = side * cos - fwd * sin;
        vz = -fwd * cos - side * sin;
      }
    }
  }

  const moving = Math.hypot(vx, vz) > 0.01;
  const sprinting = moving && world3d.keys.shift;
  const speed = sprinting ? 5.2 : 2.8;

  // Smooth Idle / Walk / Run Mixamo animation switching
  if (sprinting && world3d.actions.run) switchAnim('run');
  else if (moving && world3d.actions.walk) switchAnim('walk');
  else if (world3d.actions.idle) switchAnim('idle');

  if (moving) {
    world3d.pos.x = THREE.MathUtils.clamp(world3d.pos.x + vx * speed * dt, world3d.bounds.minX, world3d.bounds.maxX);
    world3d.pos.z = THREE.MathUtils.clamp(world3d.pos.z + vz * speed * dt, world3d.bounds.minZ, world3d.bounds.maxZ);
    const targetRot = Math.atan2(vx, vz);
    let diff = targetRot - world3d.rotY;
    while (diff > Math.PI) diff -= Math.PI * 2;
    while (diff < -Math.PI) diff += Math.PI * 2;
    world3d.rotY += diff * Math.min(1, dt * 12);
  }

  world3d.playerRoot.position.copy(world3d.pos);
  world3d.playerRoot.rotation.y = world3d.rotY;

  // Smooth GTA Interior Third-Person Follow Camera
 // Tighter indoor camera clamped inside room so it never clips through walls
  const camDist = 2.5;
  const camTarget = new THREE.Vector3(
    THREE.MathUtils.clamp(world3d.pos.x + Math.sin(world3d.camYaw) * camDist, -5.5, 5.5),
    2.0,
    THREE.MathUtils.clamp(world3d.pos.z + Math.cos(world3d.camYaw) * camDist, -5.5, 5.5)
  );
  world3d.camera.position.lerp(camTarget, Math.min(1, dt * 8));
  world3d.camera.lookAt(world3d.pos.x, 1.45, world3d.pos.z);

  // Proximity Prompt
  let closest = null, md = 2.4;
  world3d.frameObjects.forEach((fo) => {
    const d = world3d.pos.distanceTo(fo.padWorld);
    if (d < md) { md = d; closest = fo.cfg; }
  });
  world3d.nearFrame = closest;
  const pr = document.getElementById('g3d-prompt');
  const zn = document.getElementById('g3d-zone');
  if (closest) {
    pr.classList.remove('hidden'); pr.classList.add('flex');
    document.getElementById('g3d-prompt-label').textContent = `OPEN ${closest.label}`;
    zn.textContent = `${closest.label} • SAFEHOUSE`;
  } else {
    pr.classList.add('hidden'); pr.classList.remove('flex');
    zn.textContent = 'VICE SAFEHOUSE • INTERIOR';
  }

  draw3DRadar();
  world3d.renderer.render(world3d.scene, world3d.camera);
} 

export function open3DWorld() {
  playViceSelect(world3d.getSoundOn());
  const overlay = document.getElementById('game3d-overlay');
  const loader = document.getElementById('game3d-loader');
  overlay.classList.add('open');
  loader.classList.remove('done');
  init3DScene();

  if (world3d.renderer) {
    const wrap = document.getElementById('game3d-canvas-wrap');
    world3d.camera.aspect = wrap.clientWidth / wrap.clientHeight;
    world3d.camera.updateProjectionMatrix();
    world3d.renderer.setSize(wrap.clientWidth, wrap.clientHeight);
    world3d.composer.setSize(wrap.clientWidth, wrap.clientHeight);
  }
  world3d.open = true;
  if (world3d.clock) world3d.clock.start();
  if (world3d.rafId) cancelAnimationFrame(world3d.rafId);
  loop3D();

  let pct = 0;
  const fill = document.getElementById('g3d-load-fill');
  const pctEl = document.getElementById('g3d-load-pct');
  const txt = document.getElementById('g3d-load-text');
  fill.style.width = '0%'; pctEl.textContent = '0%';
  const t = setInterval(() => {
    pct = Math.min(100, pct + 20);
    fill.style.width = pct + '%'; pctEl.textContent = pct + '%';
    txt.textContent = pct < 50 ? 'LOADING GTA SAFEHOUSE...' : pct < 90 ? 'LOADING ARUN & MIXAMO RIG...' : 'READY!';
    if (pct >= 100) { clearInterval(t); setTimeout(() => loader.classList.add('done'), 260); }
  }, 140);
}

export function close3DWorld() {
  world3d.open = false;
  world3d.modalOpen = false;
  world3d.autoTarget = null;
  world3d.keys = { up: false, down: false, left: false, right: false, shift: false };
  if (world3d.rafId) cancelAnimationFrame(world3d.rafId);
  document.getElementById('g3d-modal').classList.remove('open');
  document.getElementById('game3d-overlay').classList.remove('open');
  playViceBack(world3d.getSoundOn());
}

export function init3DEvents({ getSoundOn, onToggleSound }) {
  world3d.getSoundOn = getSoundOn;
  world3d.onToggleSound = onToggleSound;

  document.getElementById('g3d-back-btn')?.addEventListener('click', close3DWorld);
  document.getElementById('g3d-m-close')?.addEventListener('click', close3DFrameModal);
  document.getElementById('g3d-modal')?.addEventListener('click', (e) => { if (e.target.id === 'g3d-modal') close3DFrameModal(); });
  document.getElementById('g3d-prompt')?.addEventListener('click', () => { if (world3d.nearFrame) open3DFrameModal(world3d.nearFrame.id); });
  document.getElementById('g3d-mic-btn')?.addEventListener('click', onToggleSound);

  document.querySelectorAll('.g3d-nav').forEach((b) => b.addEventListener('click', () => {
    const id = b.getAttribute('data-g3d-goto');
    const fo = world3d.frameObjects.find((f) => f.cfg.id === id);
    if (fo) { playViceSelect(getSoundOn()); world3d.autoTarget = { x: fo.padWorld.x, z: fo.padWorld.z, openId: id }; }
  }));

  document.querySelectorAll('.dpad3d-btn').forEach((btn) => {
    const d = btn.getAttribute('data-g3d-dir');
    btn.addEventListener('pointerdown', (e) => { e.preventDefault(); world3d.autoTarget = null; world3d.keys[d] = true; });
    btn.addEventListener('pointerup', () => { world3d.keys[d] = false; });
    btn.addEventListener('pointerleave', () => { world3d.keys[d] = false; });
  });

  const g3dKeyMap = { ArrowUp: 'up', KeyW: 'up', ArrowDown: 'down', KeyS: 'down', ArrowLeft: 'left', KeyA: 'left', ArrowRight: 'right', KeyD: 'right', ShiftLeft: 'shift', ShiftRight: 'shift' };
  window.addEventListener('keydown', (e) => {
    if (!world3d.open) return;
    if (e.key === 'Escape') { e.preventDefault(); if (world3d.modalOpen) close3DFrameModal(); else close3DWorld(); return; }
    if (e.key.toLowerCase() === 'm') { onToggleSound(); return; }
    if (world3d.modalOpen) return;
    if ((e.key.toLowerCase() === 'e' || e.key === 'Enter') && world3d.nearFrame) { open3DFrameModal(world3d.nearFrame.id); return; }
    const d = g3dKeyMap[e.code];
    if (d) { e.preventDefault(); world3d.autoTarget = null; world3d.keys[d] = true; }
  });
  window.addEventListener('keyup', (e) => {
    const d = g3dKeyMap[e.code];
    if (d) world3d.keys[d] = false;
  });
  window.addEventListener('resize', () => {
    if (world3d.open && world3d.renderer) {
      const wrap = document.getElementById('game3d-canvas-wrap');
      world3d.camera.aspect = wrap.clientWidth / wrap.clientHeight;
      world3d.camera.updateProjectionMatrix();
      world3d.renderer.setSize(wrap.clientWidth, wrap.clientHeight);
      world3d.composer.setSize(wrap.clientWidth, wrap.clientHeight);
    }
  });
}