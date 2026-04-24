// ── RAIN ──
const canvas = document.getElementById('rain-canvas');
const ctx = canvas.getContext('2d');
let drops = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  drops = Array.from({ length: 140 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    len: Math.random() * 18 + 8,
    speed: Math.random() * 4 + 2,
    opacity: Math.random() * 0.4 + 0.1,
    width: Math.random() * 1 + 0.3,
  }));
}

function drawRain() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drops.forEach(d => {
    ctx.beginPath();
    ctx.moveTo(d.x, d.y);
    ctx.lineTo(d.x - 1, d.y + d.len);
    ctx.strokeStyle = `rgba(100,180,255,${d.opacity})`;
    ctx.lineWidth = d.width;
    ctx.stroke();
    d.y += d.speed;
    if (d.y > canvas.height) {
      d.y = -20;
      d.x = Math.random() * canvas.width;
    }
  });
  requestAnimationFrame(drawRain);
}

window.addEventListener('resize', resize);
resize();
drawRain();

// ── SCROLL ANIMATIONS ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Animate skill bars
      entry.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.dataset.pct + '%';
      });
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));
document.querySelectorAll('#skills-grid').forEach(el => observer.observe(el));

// ── AVATAR UPLOAD ──
function uploadAvatar(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const display = document.getElementById('avatar-display');
    display.innerHTML = '';
    display.style.background = 'none';
    const img = document.createElement('img');
    img.src = e.target.result;
    img.className = 'avatar-img';
    display.appendChild(img);
  };
  reader.readAsDataURL(file);
}

// ── CERTIFICATE UPLOAD ──
function handleCertUpload(input) {
  Array.from(input.files).forEach(file => {
    const reader = new FileReader();
    reader.onload = e => addCertCard(e.target.result, file.name);
    reader.readAsDataURL(file);
  });
}

function addCertCard(src, name) {
  const gallery = document.getElementById('cert-gallery');
  const item = document.createElement('div');
  item.className = 'cert-item';
  item.innerHTML = `
    <img src="${src}" alt="${name}">
    <div class="cert-overlay">${name.replace(/\.[^.]+$/, '')}</div>
    <button class="cert-remove" onclick="this.parentElement.remove();event.stopPropagation()">✕</button>
  `;
  item.addEventListener('click', () => openLightbox(src));
  gallery.appendChild(item);
}

function openLightbox(src) {
  document.getElementById('lightbox-img').src = src;
  document.getElementById('lightbox').classList.add('active');
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
}

// ── ADD EXPERIENCE ──
function addExperience() {
  const tl = document.getElementById('timeline');
  const item = document.createElement('div');
  item.className = 'timeline-item visible';
  item.innerHTML = `
    <div class="timeline-dot"></div>
    <div class="tl-period" contenteditable="true">TAHUN — TAHUN</div>
    <div class="tl-title" contenteditable="true">Jabatan / Posisi</div>
    <div class="tl-place" contenteditable="true">Nama Perusahaan · Kota</div>
    <div class="tl-desc" contenteditable="true">Deskripsi pengalaman kerja Anda di sini.</div>
  `;
  tl.appendChild(item);
  item.querySelector('[contenteditable]').focus();
}

// ── ADD ACHIEVEMENT ──
let achCount = 5;
function addAchievement() {
  const grid = document.getElementById('ach-grid');
  const card = document.createElement('div');
  card.className = 'achievement-card';
  const num = String(achCount++).padStart(2, '0');
  card.innerHTML = `
    <div class="ach-rank" contenteditable="true">${num}</div>
    <div class="ach-title" contenteditable="true">Nama Prestasi</div>
    <div class="ach-event" contenteditable="true">Event / Penyelenggara</div>
    <div class="ach-year" contenteditable="true">2024</div>
  `;
  grid.appendChild(card);
  card.querySelector('[contenteditable]').focus();
}

// ── DRAG & DROP ──
const dropArea = document.getElementById('cert-drop');
dropArea.addEventListener('dragover', e => {
  e.preventDefault();
  dropArea.style.borderColor = 'var(--blue-glow)';
});
dropArea.addEventListener('dragleave', () => {
  dropArea.style.borderColor = 'var(--blue-dim)';
});
dropArea.addEventListener('drop', e => {
  e.preventDefault();
  dropArea.style.borderColor = 'var(--blue-dim)';
  Array.from(e.dataTransfer.files).forEach(file => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = ev => addCertCard(ev.target.result, file.name);
    reader.readAsDataURL(file);
  });
});