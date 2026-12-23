import * as THREE from '../vendor/three.module.min.js';

/* عالفحم — دخلة 3D بصور أكل حقيقية (textures من صور المطعم) */
const canvas = document.getElementById('burger3d');
const nameWrap = document.querySelector('.intro__namewrap');

if (canvas) start();

function start() {
  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  } catch (e) {
    if (nameWrap) nameWrap.classList.add('is-on');
    return;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.0;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 120);

  /* ---------------- studio environment (soft boxes) ---------------- */
  (function buildEnv() {
    const c = document.createElement('canvas');
    c.width = 1024;
    c.height = 512;
    const g = c.getContext('2d');
    const bg = g.createLinearGradient(0, 0, 0, 512);
    bg.addColorStop(0, '#4a4038');
    bg.addColorStop(0.45, '#1d1814');
    bg.addColorStop(0.72, '#0d0b09');
    bg.addColorStop(1, '#060505');
    g.fillStyle = bg;
    g.fillRect(0, 0, 1024, 512);
    function soft(x, y, rx, ry, col, a) {
      const rg = g.createRadialGradient(x, y, 0, x, y, Math.max(rx, ry));
      rg.addColorStop(0, col);
      rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.globalAlpha = a;
      g.save();
      g.translate(x, y);
      g.scale(1, ry / Math.max(rx, ry));
      g.translate(-x, -y);
      g.fillStyle = rg;
      g.beginPath();
      g.arc(x, y, Math.max(rx, ry), 0, Math.PI * 2);
      g.fill();
      g.restore();
      g.globalAlpha = 1;
    }
    soft(250, 120, 190, 130, '#fff6e6', 0.95);
    soft(760, 150, 150, 110, '#ffe4c2', 0.7);
    soft(520, 70, 420, 90, '#fff1d8', 0.35);
    soft(60, 300, 130, 90, '#8fb4ff', 0.18);
    const t = new THREE.CanvasTexture(c);
    t.mapping = THREE.EquirectangularReflectionMapping;
    t.colorSpace = THREE.SRGBColorSpace;
    const pmrem = new THREE.PMREMGenerator(renderer);
    pmrem.compileEquirectangularShader();
    const env = pmrem.fromEquirectangular(t).texture;
    scene.environment = env;
    t.dispose();
    pmrem.dispose();
  })();

  /* ---------------- lights ---------------- */
  scene.add(new THREE.HemisphereLight(0xfff0dc, 0x0b0806, 0.3));

  const key = new THREE.DirectionalLight(0xfff6e6, 3.2);
  key.position.set(4.6, 8.2, 5.6);
  key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 32;
  key.shadow.camera.left = -5;
  key.shadow.camera.right = 5;
  key.shadow.camera.top = 5;
  key.shadow.camera.bottom = -5;
  key.shadow.bias = -0.0006;
  key.shadow.radius = 4;
  scene.add(key);

  const fill = new THREE.PointLight(0xffe0b8, 14, 30, 2);
  fill.position.set(-6.2, 3.6, 4.4);
  scene.add(fill);

  const rim = new THREE.PointLight(0xffb271, 22, 30, 2);
  rim.position.set(-3.4, 4.6, -6.2);
  scene.add(rim);

  const rim2 = new THREE.PointLight(0x9dc0ff, 10, 30, 2);
  rim2.position.set(5.4, 2.6, -5.4);
  scene.add(rim2);

  /* ---------------- photo textures (from the restaurant's real photos) ---------------- */
  const loader = new THREE.TextureLoader();
  function map(name, repX) {
    const t = loader.load('../img/tex/' + name + '.jpg');
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 8;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.repeat.set(repX || 1, 1);
    return t;
  }
  function bump(name, repX) {
    const t = loader.load('../img/tex/' + name + '_b.jpg');
    t.anisotropy = 4;
    t.wrapS = THREE.RepeatWrapping;
    t.wrapT = THREE.ClampToEdgeWrapping;
    t.repeat.set(repX || 1, 1);
    return t;
  }

  const matPlate = new THREE.MeshStandardMaterial({
    color: 0x16161a, roughness: 0.34, metalness: 0.62, envMapIntensity: 0.9
  });
  const matPlateRim = new THREE.MeshStandardMaterial({ color: 0x2a2a31, roughness: 0.28, metalness: 0.7, envMapIntensity: 1 });

  const matBunTop = new THREE.MeshStandardMaterial({
    map: map('bun', 2), bumpMap: bump('bun', 2), bumpScale: 0.045,
    roughness: 0.78, metalness: 0.0, envMapIntensity: 0.4, color: 0xf3e0c6
  });
  const matBunBottom = new THREE.MeshStandardMaterial({
    map: map('bunbottom', 2), bumpMap: bump('bunbottom', 2), bumpScale: 0.035,
    roughness: 0.82, metalness: 0.0, envMapIntensity: 0.35, color: 0xefdcc2
  });
  const matPatty = new THREE.MeshStandardMaterial({
    map: map('patty', 2), bumpMap: bump('patty', 2), bumpScale: 0.06,
    roughness: 0.96, metalness: 0.0, envMapIntensity: 0.3, color: 0xf2e8de
  });
  const matCheese = new THREE.MeshPhysicalMaterial({
    map: map('cheese', 2), bumpMap: bump('cheese', 2), bumpScale: 0.02,
    roughness: 0.42, metalness: 0.0, clearcoat: 0.4, clearcoatRoughness: 0.4,
    envMapIntensity: 0.85, side: THREE.DoubleSide, color: 0xfff3e2
  });
  const matLettuce = new THREE.MeshStandardMaterial({
    map: map('lettuce', 2), bumpMap: bump('lettuce', 2), bumpScale: 0.015,
    roughness: 0.68, metalness: 0.0, envMapIntensity: 0.6, side: THREE.DoubleSide
  });
  const matSauce = new THREE.MeshPhysicalMaterial({
    map: map('sauce', 2), bumpMap: bump('sauce', 2), bumpScale: 0.01,
    roughness: 0.34, metalness: 0.0, clearcoat: 0.7, clearcoatRoughness: 0.25,
    envMapIntensity: 1.0, color: 0xfff1e0
  });
  const matSesame = new THREE.MeshStandardMaterial({ color: 0xf3e2bf, roughness: 0.5, metalness: 0, envMapIntensity: 0.7 });

  /* ---------------- geometry ---------------- */
  const root = new THREE.Group();
  scene.add(root);

  function lathe(pts, seg) {
    const v = pts.map((p) => new THREE.Vector2(p[0], p[1]));
    const g = new THREE.LatheGeometry(v, seg || 96);
    g.computeVertexNormals();
    return g;
  }

  // plate
  const plate = new THREE.Mesh(lathe([
    [0, 0.30], [0.55, 0.298], [1.0, 0.292], [1.35, 0.278], [1.62, 0.256],
    [1.85, 0.244], [2.02, 0.258], [2.12, 0.288], [2.16, 0.318], [2.11, 0.332],
    [1.95, 0.306], [1.6, 0.278], [1.1, 0.30], [0.6, 0.312], [0, 0.314]
  ], 120), matPlate);
  plate.castShadow = true;
  plate.receiveShadow = true;
  root.add(plate);

  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(2.12, 0.022, 10, 120), matPlateRim);
  plateRim.rotation.x = Math.PI / 2;
  plateRim.position.y = 0.325;
  root.add(plateRim);

  // bottom bun
  const bunBottom = new THREE.Mesh(lathe([
    [1.36, 0.0], [1.43, 0.03], [1.46, 0.09], [1.44, 0.17], [1.34, 0.25],
    [1.16, 0.31], [0.9, 0.345], [0.55, 0.365], [0.25, 0.372], [0, 0.374]
  ], 96), matBunBottom);
  bunBottom.position.y = 0.3;
  bunBottom.castShadow = true;
  bunBottom.receiveShadow = true;
  root.add(bunBottom);

  // lettuce — ruffled rings with real lettuce texture
  const lettuce = new THREE.Group();
  for (let li = 0; li < 3; li++) {
    const g = new THREE.TorusGeometry(1.18 + li * 0.08, 0.27, 14, 128);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const ruffle = 1 + 0.11 * Math.sin(a * 9 + li * 2.1) + 0.06 * Math.sin(a * 17 + li * 1.3);
      pos.setX(i, x * ruffle);
      pos.setZ(i, z * ruffle);
      pos.setY(i, y * 0.85 + 0.05 * Math.sin(a * 12 + li));
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, matLettuce);
    m.rotation.x = Math.PI / 2;
    m.rotation.z = li * 2.1;
    m.position.y = li * 0.05;
    m.castShadow = true;
    m.receiveShadow = true;
    lettuce.add(m);
  }
  lettuce.position.y = 0.70;
  root.add(lettuce);

  // grilled patty
  const meatGeo = new THREE.CylinderGeometry(1.48, 1.54, 0.5, 96, 4);
  {
    const pos = meatGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.03 * Math.sin(a * 11) + 0.02 * Math.sin(a * 19 + 2.1);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
      pos.setY(i, y + 0.025 * Math.sin(a * 8 + y * 4));
    }
    meatGeo.computeVertexNormals();
  }
  const meat = new THREE.Mesh(meatGeo, matPatty);
  meat.position.y = 0.68 + 0.25;
  meat.castShadow = true;
  meat.receiveShadow = true;
  root.add(meat);

  // sauce
  const sauceGeo = new THREE.CylinderGeometry(1.42, 1.4, 0.09, 96, 1);
  {
    const pos = sauceGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.045 * Math.sin(a * 7) + 0.025 * Math.sin(a * 13 + 1.2);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
      if (y > 0) pos.setY(i, y + 0.014 * Math.sin(a * 9));
    }
    sauceGeo.computeVertexNormals();
  }
  const sauce = new THREE.Mesh(sauceGeo, matSauce);
  sauce.position.y = 0.68 + 0.5 + 0.06;
  sauce.castShadow = true;
  sauce.receiveShadow = true;
  root.add(sauce);

  // cheese slices — soft, drooping corners
  const cheese = new THREE.Group();
  for (let ci = 0; ci < 2; ci++) {
    const g = new THREE.PlaneGeometry(2.6, 2.6, 28, 28);
    const pos = g.attributes.position;
    const half = 2.6 / 2;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const d = Math.min(1, Math.hypot(x, y) / half);
      pos.setZ(i, -0.42 * Math.pow(d, 3.0) + 0.04 * Math.sin(x * 5) * Math.sin(y * 5));
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, matCheese);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = Math.PI / 4 + ci * 0.22;
    m.position.y = ci * 0.05;
    m.castShadow = true;
    m.receiveShadow = true;
    cheese.add(m);
  }
  cheese.position.y = 0.68 + 0.5 + 0.13;
  root.add(cheese);

  // top bun
  const bunTop = new THREE.Mesh(lathe([
    [1.4, 0.0], [1.48, 0.04], [1.49, 0.12], [1.44, 0.22], [1.32, 0.33],
    [1.1, 0.42], [0.82, 0.48], [0.5, 0.515], [0.24, 0.532], [0, 0.537]
  ], 96), matBunTop);
  bunTop.position.y = 0.68 + 0.5 + 0.19;
  bunTop.castShadow = true;
  bunTop.receiveShadow = true;
  root.add(bunTop);

  // sesame seeds
  const seedGeo = new THREE.SphereGeometry(0.036, 8, 6);
  const seeds = new THREE.Group();
  for (let i = 0; i < 130; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = Math.acos(1 - 0.85 * u);
    const phi = v * Math.PI * 2;
    const s = new THREE.Mesh(seedGeo, matSesame);
    s.position.set(1.47 * Math.sin(theta) * Math.cos(phi), 0.52 * Math.cos(theta), 1.47 * Math.sin(theta) * Math.sin(phi));
    const sc = 0.8 + Math.random() * 0.5;
    s.scale.set(1.35 * sc, 0.5 * sc, 0.95 * sc);
    s.lookAt(0, 0.52, 0);
    s.castShadow = true;
    seeds.add(s);
  }
  seeds.position.y = bunTop.position.y;
  root.add(seeds);

  /* ---------------- soft contact shadow on the plate ---------------- */
  (function contactShadow() {
    const c = document.createElement('canvas');
    c.width = c.height = 256;
    const g = c.getContext('2d');
    const rg = g.createRadialGradient(128, 128, 10, 128, 128, 126);
    rg.addColorStop(0, 'rgba(0,0,0,0.72)');
    rg.addColorStop(0.45, 'rgba(0,0,0,0.42)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = rg;
    g.fillRect(0, 0, 256, 256);
    const t = new THREE.CanvasTexture(c);
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(4.4, 4.4),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, opacity: 0.9 })
    );
    m.rotation.x = -Math.PI / 2;
    m.position.y = 0.305;
    root.add(m);
  })();

  /* ---------------- drop timeline (نفس الترتيب والاتجاهات) ---------------- */
  const groups = [
    { obj: plate, at: 0.35, baseY: 0, drop: 2.2, dir: 'top' },
    { obj: plateRim, at: 0.35, baseY: plateRim.position.y, drop: 2.2, dir: 'top' },
    { obj: bunBottom, at: 1.9, baseY: bunBottom.position.y, drop: 3.0, dir: 'top' },
    { obj: lettuce, at: 4.0, baseY: lettuce.position.y, drop: 4.4, dir: 'left' },
    { obj: meat, at: 6.1, baseY: meat.position.y, drop: 4.4, dir: 'right' },
    { obj: sauce, at: 8.2, baseY: sauce.position.y, drop: 3.0, dir: 'top' },
    { obj: cheese, at: 9.9, baseY: cheese.position.y, drop: 3.0, dir: 'top' },
    { obj: bunTop, at: 11.4, baseY: bunTop.position.y, drop: 3.0, dir: 'top' },
    { obj: seeds, at: 11.4, baseY: seeds.position.y, drop: 3.0, dir: 'top' }
  ];

  const DROP = 0.95;
  const clock = new THREE.Clock();
  let nameShown = false;

  function easeOutCubic(x) { return 1 - Math.pow(1 - x, 3); }

  function setSize() {
    const w = canvas.clientWidth || 420;
    const h = canvas.clientHeight || 420;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
  setSize();
  window.addEventListener('resize', setSize);

  function frame() {
    const t = clock.getElapsedTime();

    for (const g of groups) {
      const p = Math.min(1, Math.max(0, (t - g.at) / DROP));
      if (p <= 0) {
        g.obj.visible = false;
        g.obj.position.set(0, g.baseY + 0.8, 0);
        continue;
      }
      g.obj.visible = true;
      const e = easeOutCubic(p);
      let ox = 0;
      let oy = 0;
      if (g.dir === 'top') {
        oy = (1 - e) * g.drop;
      } else {
        const sign = g.dir === 'left' ? -1 : 1;
        ox = (1 - e) * g.drop * sign;
        oy = Math.sin(Math.min(1, p * 1.6) * Math.PI * 0.5) * 0.4 * (1 - e) + 0.22 * (1 - e);
      }
      if (p > 0.72) {
        const q = (p - 0.72) / 0.28;
        if (g.dir === 'top') oy += Math.sin(q * Math.PI * 2.4) * 0.06 * (1 - q);
        else ox += Math.sin(q * Math.PI * 2.4) * 0.08 * (1 - q) * (g.dir === 'left' ? 1 : -1);
      }
      g.obj.position.x = ox;
      g.obj.position.z = 0;
      g.obj.position.y = g.baseY + oy;
      const sq = p > 0.8 ? 1 + Math.sin(((p - 0.8) / 0.2) * Math.PI) * 0.025 : 1;
      g.obj.scale.set(1, sq, 1);
    }

    const ang = -0.55 + t * 0.42;
    const rad = 7.2 - Math.min(t, 12) * 0.035;
    const camY = 3.0 + Math.sin(t * 0.42) * 0.36;
    camera.position.set(Math.sin(ang) * rad, camY, Math.cos(ang) * rad);
    camera.lookAt(0, 1.0, 0);

    root.rotation.y = Math.sin(t * 0.25) * 0.03;

    if (!nameShown && t > 12.9) {
      nameShown = true;
      if (nameWrap) nameWrap.classList.add('is-on');
    }

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
