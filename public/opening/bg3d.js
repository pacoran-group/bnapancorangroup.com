// Three.js background: falling metallic gold confetti + a burst on download.
// Self-hosted (assets/vendor), no CDN.
import * as THREE from '/opening/assets/vendor/three.module.js';

const canvas = document.getElementById('bg3d');
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

let renderer;
try {
  renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, powerPreference: 'low-power' });
} catch {
  canvas.remove(); // no WebGL: the page still works, just without the effect
}

if (renderer) {
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(50, 1, 0.1, 100);
  camera.position.z = 14;

  scene.add(new THREE.AmbientLight(0xffffff, 1.2));
  const key = new THREE.DirectionalLight(0xfff1c4, 3);
  key.position.set(4, 6, 8);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0x6f8cff, 1.5);
  rim.position.set(-6, -2, 4);
  scene.add(rim);

  const isSmall = innerWidth < 700;
  // Pengunjung dengan "kurangi animasi" tetap melihat konfeti, tapi lebih sedikit dan lebih pelan.
  const COUNT = reduceMotion ? (isSmall ? 60 : 110) : (isSmall ? 140 : 260);
  const SPEED = reduceMotion ? 0.4 : 1;   // kecepatan jatuh & putar
  const BURST = 160;
  const TOTAL = COUNT + BURST;

  const geo = new THREE.PlaneGeometry(0.22, 0.5);
  const mat = new THREE.MeshStandardMaterial({
    color: 0xf4c542, metalness: 0.85, roughness: 0.28, side: THREE.DoubleSide,
  });
  const mesh = new THREE.InstancedMesh(geo, mat, TOTAL);
  mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  scene.add(mesh);

  const palette = [0xf4c542, 0xffe28a, 0xd99a1c, 0xf4c542, 0xffffff, 0xd8262e];
  const color = new THREE.Color();
  const parts = [];
  let halfW = 8, halfH = 8;

  const rand = (a, b) => a + Math.random() * (b - a);
  function spawn(p, top) {
    p.pos.set(rand(-halfW, halfW), top ? halfH + rand(0, 4) : rand(-halfH, halfH), rand(-6, 3));
    p.vel.set(rand(-0.3, 0.3), rand(-1.6, -0.7), 0);
    p.rot.set(rand(0, 6.28), rand(0, 6.28), rand(0, 6.28));
    p.spin.set(rand(-3, 3), rand(-3, 3), rand(-2, 2));
    p.sway = rand(0, 6.28);
    p.scale = rand(0.6, 1.25);
    p.alive = true;
  }

  for (let i = 0; i < TOTAL; i++) {
    const p = { pos: new THREE.Vector3(), vel: new THREE.Vector3(), rot: new THREE.Euler(), spin: new THREE.Vector3(), sway: 0, scale: 1, alive: false, burst: i >= COUNT };
    if (!p.burst) spawn(p, false);
    parts.push(p);
    color.setHex(palette[i % palette.length]);
    mesh.setColorAt(i, color);
  }

  // public hook used by app.js after download/share
  window.confettiBurst = () => {
    for (let i = COUNT; i < TOTAL; i++) {
      const p = parts[i];
      p.pos.set(rand(-1, 1), -halfH * 0.2, rand(-1, 2));
      const a = rand(-Math.PI * 0.85, -Math.PI * 0.15);
      const sp = rand(6, 13);
      p.vel.set(Math.cos(a) * sp * 0.8, -Math.sin(a) * sp, rand(-2, 2));
      p.rot.set(rand(0, 6.28), rand(0, 6.28), rand(0, 6.28));
      p.spin.set(rand(-8, 8), rand(-8, 8), rand(-4, 4));
      p.sway = rand(0, 6.28); p.scale = rand(0.7, 1.3); p.alive = true;
    }
  };

  function resize() {
    const w = innerWidth, h = innerHeight;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    halfH = Math.tan(THREE.MathUtils.degToRad(camera.fov / 2)) * camera.position.z;
    halfW = halfH * camera.aspect;
  }
  addEventListener('resize', resize);
  resize();

  const m4 = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  const hidden = new THREE.Matrix4().makeScale(0, 0, 0);
  const timer = new THREE.Timer();
  let t = 0;

  function frame(now) {
    timer.update(now);
    const dt = Math.min(timer.getDelta(), 0.05) * SPEED;
    t += dt;
    for (let i = 0; i < TOTAL; i++) {
      const p = parts[i];
      if (!p.alive) { mesh.setMatrixAt(i, hidden); continue; }
      if (p.burst) { p.vel.y -= 9 * dt; p.vel.multiplyScalar(1 - 1.2 * dt); }
      p.pos.addScaledVector(p.vel, dt);
      p.pos.x += Math.sin(t * 1.3 + p.sway) * 0.25 * dt;
      p.rot.x += p.spin.x * dt; p.rot.y += p.spin.y * dt; p.rot.z += p.spin.z * dt;
      if (p.pos.y < -halfH - 1.5) {
        if (p.burst) p.alive = false; else spawn(p, true);
      }
      q.setFromEuler(p.rot);
      s.setScalar(p.scale);
      m4.compose(p.pos, q, s);
      mesh.setMatrixAt(i, m4);
    }
    mesh.instanceMatrix.needsUpdate = true;
    renderer.render(scene, camera);
  }

  // Mode kurangi animasi: tanpa ledakan konfeti saat unduh.
  if (reduceMotion) window.confettiBurst = undefined;
  renderer.setAnimationLoop(frame);
  // pause when tab hidden to save battery
  document.addEventListener('visibilitychange', () =>
    renderer.setAnimationLoop(document.hidden ? null : frame));
}
