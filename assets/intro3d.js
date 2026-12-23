import * as THREE from '../vendor/three.module.min.js';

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
  renderer.toneMappingExposure = 1.02;
  if ('outputColorSpace' in renderer) renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 120);
  camera.position.set(0, 3.2, 8.2);

  /* ---------------- lights: clean studio ---------------- */
  scene.add(new THREE.HemisphereLight(0xfff4e2, 0x120d09, 0.55));

  const key = new THREE.DirectionalLight(0xfff2dc, 2.9);
  key.position.set(5.5, 9, 6.5);
  key.castShadow = true;
  key.shadow.mapSize.set(1024, 1024);
  key.shadow.camera.near = 1;
  key.shadow.camera.far = 34;
  key.shadow.camera.left = -6;
  key.shadow.camera.right = 6;
  key.shadow.camera.top = 6;
  key.shadow.camera.bottom = -6;
  key.shadow.bias = -0.0009;
  key.shadow.radius = 3;
  scene.add(key);

  const fill = new THREE.PointLight(0xffe3bd, 26, 26, 2);
  fill.position.set(-6, 3.4, 4.2);
  scene.add(fill);

  const rim = new THREE.PointLight(0xffb072, 34, 26, 2);
  rim.position.set(-3.6, 4.4, -6.4);
  scene.add(rim);

  const rim2 = new THREE.PointLight(0x9dc0ff, 18, 26, 2);
  rim2.position.set(5.2, 2.4, -5.6);
  scene.add(rim2);

  /* ---------------- procedural textures ---------------- */
  function tex(size, draw) {
    const c = document.createElement('canvas');
    c.width = c.height = size;
    draw(c.getContext('2d'), size);
    const t = new THREE.CanvasTexture(c);
    t.colorSpace = THREE.SRGBColorSpace;
    t.anisotropy = 4;
    return t;
  }

  function speckle(ctx, size, count, colors, rMin, rMax, alpha) {
    for (let i = 0; i < count; i++) {
      const x = Math.random() * size;
      const y = Math.random() * size;
      const r = rMin + Math.random() * (rMax - rMin);
      ctx.globalAlpha = alpha * (0.4 + Math.random() * 0.6);
      ctx.fillStyle = colors[(Math.random() * colors.length) | 0];
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
  }

  const bunMap = tex(512, (ctx, s) => {
    const g = ctx.createRadialGradient(s * 0.5, s * 0.42, s * 0.05, s * 0.5, s * 0.5, s * 0.62);
    g.addColorStop(0, '#e6b06a');
    g.addColorStop(0.55, '#cd8c43');
    g.addColorStop(1, '#a4632a');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 900, ['#b1743a', '#e9bd7d', '#96551f'], 1, 5, 0.18);
  });

  const bunBump = tex(512, (ctx, s) => {
    ctx.fillStyle = '#808080';
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 1400, ['#b0b0b0', '#5c5c5c'], 1, 6, 0.5);
  });

  const meatMap = tex(512, (ctx, s) => {
    ctx.fillStyle = '#6b3f24';
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 1600, ['#3d2213', '#8a5028', '#a2622f', '#4a2818'], 1.5, 7, 0.5);
  });

  const meatBump = tex(512, (ctx, s) => {
    ctx.fillStyle = '#7a7a7a';
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 2200, ['#ffffff', '#303030', '#a0a0a0'], 1, 6, 0.6);
  });

  const cheeseMap = tex(256, (ctx, s) => {
    const g = ctx.createLinearGradient(0, 0, s, s);
    g.addColorStop(0, '#ffc247');
    g.addColorStop(0.5, '#f0a52b');
    g.addColorStop(1, '#e08c1c');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, s, s);
    speckle(ctx, s, 240, ['#ffd884', '#d9891a'], 1, 4, 0.25);
  });

  /* ---------------- materials ---------------- */
  const matPlate = new THREE.MeshStandardMaterial({ color: 0x24242b, roughness: 0.42, metalness: 0.35 });
  const matBun = new THREE.MeshStandardMaterial({ map: bunMap, bumpMap: bunBump, bumpScale: 0.035, roughness: 0.62, metalness: 0.02 });
  const matBunTop = new THREE.MeshStandardMaterial({ map: bunMap, bumpMap: bunBump, bumpScale: 0.04, roughness: 0.5, metalness: 0.02, color: 0xf0c48c });
  const matMeat = new THREE.MeshStandardMaterial({ map: meatMap, bumpMap: meatBump, bumpScale: 0.09, roughness: 0.92, metalness: 0.0 });
  const matCheese = new THREE.MeshStandardMaterial({ map: cheeseMap, roughness: 0.42, metalness: 0.0, side: THREE.DoubleSide });
  const matSauce = new THREE.MeshPhysicalMaterial({ color: 0xc9701f, roughness: 0.48, metalness: 0.0, clearcoat: 0.45, clearcoatRoughness: 0.45 });
  const matLettuce = new THREE.MeshStandardMaterial({ color: 0x4f9c2a, roughness: 0.78, metalness: 0.0, side: THREE.DoubleSide, flatShading: false });
  const matSesame = new THREE.MeshStandardMaterial({ color: 0xf6e6c4, roughness: 0.55 });

  /* ---------------- geometry ---------------- */
  const root = new THREE.Group();
  scene.add(root);

  // plate
  const plate = new THREE.Mesh(new THREE.CylinderGeometry(2.15, 1.98, 0.15, 84, 1), matPlate);
  plate.position.y = 0.08;
  plate.castShadow = true;
  plate.receiveShadow = true;
  root.add(plate);

  // plate inner rim
  const plateRim = new THREE.Mesh(new THREE.TorusGeometry(1.68, 0.04, 8, 90), new THREE.MeshStandardMaterial({ color: 0x3a3a44, roughness: 0.35, metalness: 0.5 }));
  plateRim.rotation.x = Math.PI / 2;
  plateRim.position.y = 0.155;
  root.add(plateRim);

  // bottom bun
  const bunBottomGeo = new THREE.SphereGeometry(1.6, 72, 34, 0, Math.PI * 2, 0, Math.PI / 2);
  bunBottomGeo.scale(1.02, 0.32, 1.02);
  const bunBottom = new THREE.Mesh(bunBottomGeo, matBun);
  bunBottom.position.y = 0.16;
  bunBottom.castShadow = true;
  bunBottom.receiveShadow = true;
  root.add(bunBottom);

  // sauce
  const sauceGeo = new THREE.CylinderGeometry(1.6, 1.58, 0.12, 96, 1);
  {
    const pos = sauceGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.035 * Math.sin(a * 7) + 0.02 * Math.sin(a * 13 + 1.2);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
      if (y > 0) pos.setY(i, y + 0.012 * Math.sin(a * 9));
    }
    sauceGeo.computeVertexNormals();
  }
  const sauce = new THREE.Mesh(sauceGeo, matSauce);
  sauce.position.y = 0.16 + 0.512 + 0.16 + 0.46 + 0.06;
  sauce.castShadow = true;
  sauce.receiveShadow = true;
  root.add(sauce);


  // meat patty
  const meatGeo = new THREE.CylinderGeometry(1.56, 1.6, 0.46, 84, 4);
  {
    const pos = meatGeo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const k = 1 + 0.028 * Math.sin(a * 11) + 0.018 * Math.sin(a * 19 + 2.1);
      pos.setX(i, x * k);
      pos.setZ(i, z * k);
      pos.setY(i, y + 0.022 * Math.sin(a * 8 + y * 4));
    }
    meatGeo.computeVertexNormals();
  }
  const meat = new THREE.Mesh(meatGeo, matMeat);
  meat.position.y = 0.16 + 0.512 + 0.16 + 0.23;
  meat.castShadow = true;
  meat.receiveShadow = true;
  root.add(meat);

  // lettuce (three ruffled rings)
  const lettuce = new THREE.Group();
  for (let li = 0; li < 3; li++) {
    const g = new THREE.TorusGeometry(1.22 + li * 0.07, 0.24, 10, 120);
    const pos = g.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i), z = pos.getZ(i);
      const a = Math.atan2(z, x);
      const ruffle = 1 + 0.2 * Math.sin(a * 9 + li * 2.1) + 0.12 * Math.sin(a * 17 + li * 1.3);
      pos.setX(i, x * ruffle);
      pos.setZ(i, z * ruffle);
      pos.setY(i, y * 0.55 + 0.07 * Math.sin(a * 12 + li));
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, matLettuce);
    m.rotation.x = Math.PI / 2;
    m.rotation.z = li * 2.1;
    m.position.y = li * 0.055;
    m.castShadow = true;
    m.receiveShadow = true;
    lettuce.add(m);
  }
  lettuce.position.y = 0.16 + 0.512 + 0.16;
  root.add(lettuce);

  // cheese slices (square, drooping corners)
  const cheese = new THREE.Group();
  for (let ci = 0; ci < 2; ci++) {
    const g = new THREE.PlaneGeometry(3.0, 3.0, 22, 22);
    const pos = g.attributes.position;
    const half = 3.0 / 2;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i);
      const d = Math.min(1, Math.hypot(x, y) / half);
      pos.setZ(i, -0.22 * Math.pow(d, 4) + 0.045 * Math.sin(x * 5) * Math.sin(y * 5));
    }
    g.computeVertexNormals();
    const m = new THREE.Mesh(g, matCheese);
    m.rotation.x = -Math.PI / 2;
    m.rotation.z = Math.PI / 4 + ci * 0.18;
    m.position.y = ci * 0.055;
    m.castShadow = true;
    m.receiveShadow = true;
    cheese.add(m);
  }
  cheese.position.y = 0.16 + 0.512 + 0.16 + 0.46 + 0.12 + 0.1;
  root.add(cheese);

  // top bun
  const bunTopGeo = new THREE.SphereGeometry(1.5, 80, 44, 0, Math.PI * 2, 0, Math.PI / 2.02);
  bunTopGeo.scale(1, 0.8, 1);
  const bunTop = new THREE.Mesh(bunTopGeo, matBunTop);
  bunTop.position.y = 0.16 + 0.512 + 0.16 + 0.46 + 0.12 + 0.2;
  bunTop.castShadow = true;
  bunTop.receiveShadow = true;
  root.add(bunTop);

  // sesame seeds on the top bun
  const seedGeo = new THREE.SphereGeometry(0.038, 8, 6);
  const seeds = new THREE.Group();
  for (let i = 0; i < 90; i++) {
    const u = Math.random();
    const v = Math.random();
    const theta = Math.acos(1 - 0.92 * u); // keep on the dome
    const phi = v * Math.PI * 2;
    const r = 1.51;
    const s = new THREE.Mesh(seedGeo, matSesame);
    s.position.set(r * Math.sin(theta) * Math.cos(phi), r * Math.cos(theta) * 0.8, r * Math.sin(theta) * Math.sin(phi));
    s.scale.set(1.35, 0.55, 0.95);
    s.lookAt(0, 0, 0);
    seeds.add(s);
  }
  seeds.position.y = bunTop.position.y;
  seeds.traverse((o) => { if (o.isMesh) o.castShadow = true; });
  root.add(seeds);

  /* ---------------- drop timeline ---------------- */
  const groups = [
    { obj: plate, at: 0.4, baseY: plate.position.y, drop: 2.2, dir: 'top' },
    { obj: plateRim, at: 0.4, baseY: plateRim.position.y, drop: 2.2, dir: 'top' },
    { obj: bunBottom, at: 2.0, baseY: bunBottom.position.y, drop: 3.0, dir: 'top' },
    { obj: lettuce, at: 4.2, baseY: lettuce.position.y, drop: 4.6, dir: 'left' },
    { obj: meat, at: 6.3, baseY: meat.position.y, drop: 4.6, dir: 'right' },
    { obj: sauce, at: 8.4, baseY: sauce.position.y, drop: 3.0, dir: 'top' },
    { obj: cheese, at: 10.1, baseY: cheese.position.y, drop: 3.0, dir: 'top' },
    { obj: bunTop, at: 11.6, baseY: bunTop.position.y, drop: 3.0, dir: 'top' },
    { obj: seeds, at: 11.6, baseY: seeds.position.y, drop: 3.0, dir: 'top' },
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
        oy = Math.sin(Math.min(1, p * 1.6) * Math.PI * 0.5) * 0.45 * (1 - e) + 0.25 * (1 - e);
      }
      if (p > 0.72) {
        const q = (p - 0.72) / 0.28;
        if (g.dir === 'top') oy += Math.sin(q * Math.PI * 2.4) * 0.07 * (1 - q);
        else ox += Math.sin(q * Math.PI * 2.4) * 0.09 * (1 - q) * (g.dir === 'left' ? 1 : -1);
      }
      g.obj.position.x = ox;
      g.obj.position.z = 0;
      g.obj.position.y = g.baseY + oy;
      const sq = p > 0.8 ? 1 + Math.sin(((p - 0.8) / 0.2) * Math.PI) * 0.03 : 1;
      g.obj.scale.set(1, sq, 1);
    }

    // camera: slow orbit around the burger while it is built
    const ang = -0.55 + t * 0.62;
    const rad = 7.6 - Math.min(t, 12) * 0.04;
    const camY = 3.15 + Math.sin(t * 0.42) * 0.42;
    camera.position.set(Math.sin(ang) * rad, camY, Math.cos(ang) * rad);
    camera.lookAt(0, 1.35, 0);

    root.rotation.y = Math.sin(t * 0.25) * 0.04;

    if (!nameShown && t > 12.9) {
      nameShown = true;
      if (nameWrap) nameWrap.classList.add('is-on');
    }

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
