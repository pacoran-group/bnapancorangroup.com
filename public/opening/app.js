// Twibbon editor — everything runs in the browser; the photo never leaves the device.

const W = 1125, H = 2000;
// Transparent photo window inside the frame (measured from frame.webp alpha channel)
const HOLE = { x: 257, y: 801, w: 611, h: 916 };
const MAX_SRC = 2400; // downscale very large photos for smooth editing on phones

const $ = (id) => document.getElementById(id);
const canvas = $('canvas');
const ctx = canvas.getContext('2d');
const stage = $('stage');
const fileInput = $('file');
const zoomEl = $('zoom');
const rotEl = $('rotate');

const frame = new Image();
frame.src = '/opening/assets/frame.webp';
frame.decode().then(draw).catch(() => toast('Gagal memuat bingkai'));

let photo = null;           // canvas holding the user's (possibly downscaled) photo
let baseScale = 1;          // scale that makes the photo cover the window
const st = { x: 0, y: 0, zoom: 1, rot: 0 };

// ---------- drawing ----------
function draw() {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, W, H);
  if (photo) {
    ctx.save();
    ctx.translate(st.x, st.y);
    ctx.rotate(st.rot * Math.PI / 180);
    const s = baseScale * st.zoom;
    ctx.scale(s, s);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(photo, -photo.width / 2, -photo.height / 2);
    ctx.restore();
  }
  drawName();
  if (frame.complete && frame.naturalWidth) ctx.drawImage(frame, 0, 0, W, H);
}

// Name badge: drawn under the frame, so the mascots stay in front of it.
const nameEl = $('name');
const NAME_Y = 1415, NAME_MAX_W = 500;
function drawName() {
  const name = nameEl.value.trim();
  if (!name) return;
  const font = (px) => `800 ${px}px system-ui, -apple-system, "Segoe UI", Roboto, Arial, sans-serif`;
  let px = 54;
  ctx.font = font(px);
  while (ctx.measureText(name).width > NAME_MAX_W - 70 && px > 26) ctx.font = font(--px);
  const tw = Math.min(ctx.measureText(name).width, NAME_MAX_W - 70);
  const w = tw + 70, h = px + 38, x = HOLE.x + HOLE.w / 2 - w / 2, y = NAME_Y - h / 2;
  ctx.save();
  ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 18; ctx.shadowOffsetY = 6;
  const g = ctx.createLinearGradient(0, y, 0, y + h);
  g.addColorStop(0, '#2a3f86'); g.addColorStop(1, '#12204a');
  ctx.fillStyle = g;
  ctx.beginPath(); ctx.roundRect(x, y, w, h, h / 2); ctx.fill();
  ctx.shadowColor = 'transparent';
  ctx.lineWidth = 5; ctx.strokeStyle = '#f4c542'; ctx.stroke();
  ctx.fillStyle = '#ffffff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText(name, x + w / 2, y + h / 2 + 2, NAME_MAX_W - 70);
  ctx.restore();
}
nameEl.addEventListener('input', () => requestDraw());

let rafPending = false;
function requestDraw() {
  if (rafPending) return;
  rafPending = true;
  requestAnimationFrame(() => { rafPending = false; draw(); });
}

// ---------- loading a photo ----------
function pick() { fileInput.value = ''; fileInput.click(); }
$('btnPick').addEventListener('click', pick);
$('btnChange').addEventListener('click', pick);
$('pickOverlay').addEventListener('click', pick);
fileInput.addEventListener('change', () => fileInput.files[0] && loadFile(fileInput.files[0]));

// drag & drop on desktop
['dragover', 'drop'].forEach((t) => stage.addEventListener(t, (e) => {
  e.preventDefault();
  if (t === 'drop' && e.dataTransfer.files[0]) loadFile(e.dataTransfer.files[0]);
}));

async function loadFile(file) {
  if (!file.type.startsWith('image/')) { toast('File harus berupa gambar'); return; }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    await img.decode(); // browsers apply EXIF orientation automatically
    const k = Math.min(1, MAX_SRC / Math.max(img.naturalWidth, img.naturalHeight));
    const c = document.createElement('canvas');
    c.width = Math.round(img.naturalWidth * k);
    c.height = Math.round(img.naturalHeight * k);
    c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
    photo = c;
    reset();
    $('pickOverlay').hidden = true;
    $('btnPick').hidden = true;
    $('controls').hidden = false;
    stage.classList.add('editing');
    // on phones, bring the photo and the first controls into view together
    if (innerWidth < 820) stage.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch {
    toast('Foto tidak bisa dibuka. Coba format JPG/PNG.');
  } finally {
    URL.revokeObjectURL(url);
  }
}

function reset() {
  if (!photo) return;
  baseScale = Math.max(HOLE.w / photo.width, HOLE.h / photo.height);
  st.x = HOLE.x + HOLE.w / 2;
  st.y = HOLE.y + HOLE.h / 2;
  st.zoom = 1; st.rot = 0;
  syncSliders(); requestDraw();
}
$('btnReset').addEventListener('click', reset);

function syncSliders() { zoomEl.value = st.zoom; rotEl.value = st.rot; }
zoomEl.addEventListener('input', () => { st.zoom = +zoomEl.value; requestDraw(); });
rotEl.addEventListener('input', () => { st.rot = +rotEl.value; requestDraw(); });

// ---------- gestures: drag, pinch-zoom, two-finger rotate, wheel ----------
const pointers = new Map();
let gesture = null;

const toCanvas = (e) => {
  const r = canvas.getBoundingClientRect();
  return { x: (e.clientX - r.left) * (W / r.width), y: (e.clientY - r.top) * (H / r.height) };
};
const clampZoom = (z) => Math.min(4, Math.max(0.3, z));

function startGesture() {
  const pts = [...pointers.values()];
  if (pts.length === 1) {
    gesture = { type: 'pan', p: pts[0], x: st.x, y: st.y };
  } else if (pts.length >= 2) {
    const [a, b] = pts;
    gesture = {
      type: 'pinch',
      dist: Math.hypot(b.x - a.x, b.y - a.y),
      ang: Math.atan2(b.y - a.y, b.x - a.x),
      mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 },
      x: st.x, y: st.y, zoom: st.zoom, rot: st.rot,
    };
  }
}

canvas.addEventListener('pointerdown', (e) => {
  if (!photo) return;
  canvas.setPointerCapture(e.pointerId);
  pointers.set(e.pointerId, toCanvas(e));
  stage.classList.add('dragging');
  startGesture();
});
canvas.addEventListener('pointermove', (e) => {
  if (!pointers.has(e.pointerId) || !gesture) return;
  pointers.set(e.pointerId, toCanvas(e));
  const pts = [...pointers.values()];
  if (gesture.type === 'pan' && pts.length === 1) {
    st.x = gesture.x + (pts[0].x - gesture.p.x);
    st.y = gesture.y + (pts[0].y - gesture.p.y);
  } else if (gesture.type === 'pinch' && pts.length >= 2) {
    const [a, b] = pts;
    const dist = Math.hypot(b.x - a.x, b.y - a.y);
    const ang = Math.atan2(b.y - a.y, b.x - a.x);
    const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    st.zoom = clampZoom(gesture.zoom * dist / gesture.dist);
    let rot = gesture.rot + (ang - gesture.ang) * 180 / Math.PI;
    rot = ((rot + 540) % 360) - 180;
    st.rot = rot;
    st.x = gesture.x + (mid.x - gesture.mid.x);
    st.y = gesture.y + (mid.y - gesture.mid.y);
    syncSliders();
  }
  requestDraw();
});
const endPointer = (e) => {
  pointers.delete(e.pointerId);
  if (pointers.size === 0) { gesture = null; stage.classList.remove('dragging'); }
  else startGesture();
};
canvas.addEventListener('pointerup', endPointer);
canvas.addEventListener('pointercancel', endPointer);

canvas.addEventListener('wheel', (e) => {
  if (!photo) return;
  e.preventDefault();
  st.zoom = clampZoom(st.zoom * Math.exp(-e.deltaY * 0.0015));
  syncSliders(); requestDraw();
}, { passive: false });

// ---------- export ----------
const FILE_NAME = 'twibbon-grand-opening-bna.jpg';

function exportBlob() {
  draw();
  return new Promise((res) => canvas.toBlob(res, 'image/jpeg', 0.92));
}

$('btnDownload').addEventListener('click', async () => {
  const blob = await exportBlob();
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = FILE_NAME;
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
  toast('Twibbon tersimpan! 🎉');
  window.confettiBurst?.();
});

// native share sheet on phones (WhatsApp, Instagram, etc.)
const shareBtn = $('btnShare');
try {
  const probe = new File([new Blob()], FILE_NAME, { type: 'image/jpeg' });
  if (navigator.canShare?.({ files: [probe] })) shareBtn.hidden = false;
} catch { /* unsupported */ }
shareBtn.addEventListener('click', async () => {
  const blob = await exportBlob();
  const file = new File([blob], FILE_NAME, { type: 'image/jpeg' });
  try {
    await navigator.share({ files: [file], text: $('captionText').value });
    window.confettiBurst?.();
  } catch (err) {
    if (err.name !== 'AbortError') toast('Gagal membagikan, coba unduh saja');
  }
});

// ---------- caption ----------
$('btnCopy').addEventListener('click', async () => {
  const ta = $('captionText');
  try { await navigator.clipboard.writeText(ta.value); }
  catch { ta.select(); document.execCommand('copy'); }
  toast('Caption disalin');
});

// ---------- countdown ----------
// Opening day: 20 Dec 2026, 13:00 WIB (umum) (UTC+7) — change the time here if needed.
const OPENING = new Date('2026-12-20T13:00:00+07:00').getTime();
const pad = (n) => String(n).padStart(2, '0');
let cdTimer;
function tickCountdown() {
  const left = OPENING - Date.now();
  if (left <= 0) {
    $('countdown').hidden = true;
    $('countdownDone').hidden = false;
    clearInterval(cdTimer);
    return;
  }
  const s = Math.floor(left / 1000);
  $('cdD').textContent = Math.floor(s / 86400);
  $('cdH').textContent = pad(Math.floor(s / 3600) % 24);
  $('cdM').textContent = pad(Math.floor(s / 60) % 60);
  $('cdS').textContent = pad(s % 60);
}
tickCountdown();
cdTimer = setInterval(tickCountdown, 1000);

// ---------- toast ----------
let toastTimer;
function toast(msg) {
  const t = $('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove('show'), 2200);
}

draw();
