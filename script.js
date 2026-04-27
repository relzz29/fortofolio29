/* ============================
   FARELL GIEKADY — PORTFOLIO JS
   ============================ */

// ---- RAIN ANIMATION ----
(function initRain() {
  const canvas = document.getElementById('rain');
  const ctx = canvas.getContext('2d');
  let drops = [];
  let W, H;

  function resize() {
    W = canvas.width = window.innerWidth;
    H = canvas.height = window.innerHeight;
    createDrops();
  }

  function createDrops() {
    drops = [];
    const count = Math.floor(W / 6);
    for (let i = 0; i < count; i++) {
      drops.push({
        x: Math.random() * W,
        y: Math.random() * H,
        len: Math.random() * 20 + 10,
        speed: Math.random() * 3 + 1.5,
        opacity: Math.random() * 0.3 + 0.05,
        width: Math.random() * 0.8 + 0.3
      });
    }
  }

  function drawRain() {
    ctx.clearRect(0, 0, W, H);
    drops.forEach(d => {
      ctx.beginPath();
      ctx.moveTo(d.x, d.y);
      ctx.lineTo(d.x - d.len * 0.15, d.y + d.len);
      ctx.strokeStyle = `rgba(100, 180, 255, ${d.opacity})`;
      ctx.lineWidth = d.width;
      ctx.stroke();

      d.y += d.speed;
      d.x -= d.speed * 0.15;

      if (d.y > H) {
        d.y = -d.len;
        d.x = Math.random() * W;
      }
    });
    requestAnimationFrame(drawRain);
  }

  window.addEventListener('resize', resize);
  resize();
  drawRain();
})();


// ---- CUSTOM CURSOR ----
(function initCursor() {
  const cursor = document.getElementById('cursorGlow');
  let mx = 0, my = 0, cx = 0, cy = 0;

  document.addEventListener('mousemove', e => {
    mx = e.clientX;
    my = e.clientY;
  });

  function animate() {
    cx += (mx - cx) * 0.12;
    cy += (my - cy) * 0.12;
    cursor.style.left = cx + 'px';
    cursor.style.top = cy + 'px';
    requestAnimationFrame(animate);
  }
  animate();

  document.querySelectorAll('a, button, .hobi-chip, .skill-card, .proj-card, .cert-card, input, textarea').forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.width = '40px';
      cursor.style.height = '40px';
      cursor.style.background = 'rgba(77,184,255,0.1)';
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.width = '20px';
      cursor.style.height = '20px';
      cursor.style.background = 'transparent';
    });
  });
})();


// ---- NAVBAR ----
(function initNavbar() {
  const navbar = document.getElementById('navbar');
  const toggle = document.getElementById('navToggle');
  const links = document.querySelector('.nav-links');

  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
  });

  document.querySelectorAll('.nav-links a').forEach(a => {
    a.addEventListener('click', () => links.classList.remove('open'));
  });
})();


// ---- TYPED TEXT ----
(function initTyped() {
  const el = document.getElementById('typedText');
  const words = ['Web Developer', 'Frontend Engineer', 'UI Craftsman', 'Code Architect'];
  let wi = 0, ci = 0, deleting = false;

  function type() {
    const word = words[wi];
    if (!deleting) {
      el.textContent = word.slice(0, ++ci);
      if (ci === word.length) {
        deleting = true;
        setTimeout(type, 1800);
        return;
      }
      setTimeout(type, 90);
    } else {
      el.textContent = word.slice(0, --ci);
      if (ci === 0) {
        deleting = false;
        wi = (wi + 1) % words.length;
        setTimeout(type, 400);
        return;
      }
      setTimeout(type, 50);
    }
  }
  setTimeout(type, 1200);
})();


// ---- SKILL BARS ON SCROLL ----
(function initSkillBars() {
  const fills = document.querySelectorAll('.skill-fill');
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('animated'), 200);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.3 });
  fills.forEach(f => observer.observe(f));
})();


// ---- TIMELINE SCROLL ANIMATION ----
(function initTimeline() {
  const items = document.querySelectorAll('.tl-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((e, i) => {
      if (e.isIntersecting) {
        setTimeout(() => e.target.classList.add('visible'), i * 150);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: 0.2 });
  items.forEach(item => observer.observe(item));
})();


// ---- SECTION FADE-IN ----
(function initFadeIn() {
  const sections = document.querySelectorAll('.section');
  const style = document.createElement('style');
  style.textContent = `
    .section { opacity:0; transform: translateY(30px); transition: opacity 0.7s ease, transform 0.7s ease; }
    .section.visible { opacity:1; transform: translateY(0); }
  `;
  document.head.appendChild(style);

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) e.target.classList.add('visible');
    });
  }, { threshold: 0.08 });
  sections.forEach(s => observer.observe(s));
})();


// ---- ACTIVE NAV LINK ----
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 200) current = sec.id;
    });
    links.forEach(a => {
      a.style.color = a.getAttribute('href') === '#' + current
        ? 'var(--blue)' : '';
    });
  });
})();


// ---- CERTIFICATE IMAGE UPLOAD ----
function loadCertImg(input, idx) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const card = document.querySelectorAll('.cert-card')[idx];
    const placeholder = card.querySelector('.cert-placeholder');
    const img = card.querySelector('.cert-img');
    img.src = e.target.result;
    img.style.display = 'block';
    placeholder.style.display = 'none';
  };
  reader.readAsDataURL(file);
}


// ---- CONTACT FORM ----
function submitForm(e) {
  e.preventDefault();
  const btn = e.target.querySelector('button');
  const success = document.getElementById('formSuccess');
  btn.textContent = 'Mengirim...';
  btn.disabled = true;
  setTimeout(() => {
    e.target.reset();
    btn.textContent = 'Kirim Pesan ↗';
    btn.disabled = false;
    success.style.display = 'block';
    setTimeout(() => success.style.display = 'none', 4000);
  }, 1500);
}


// ---- PARTICLE CLICK EFFECT ----
document.addEventListener('click', function(e) {
  const particles = 8;
  for (let i = 0; i < particles; i++) {
    const dot = document.createElement('div');
    const angle = (360 / particles) * i;
    const dist = 30 + Math.random() * 20;
    dot.style.cssText = `
      position:fixed; left:${e.clientX}px; top:${e.clientY}px;
      width:4px; height:4px; border-radius:50%;
      background:rgba(77,184,255,0.8);
      pointer-events:none; z-index:9998;
      transition: transform 0.6s ease, opacity 0.6s ease;
      transform: translate(-50%,-50%);
    `;
    document.body.appendChild(dot);
    requestAnimationFrame(() => {
      dot.style.transform = `translate(calc(-50% + ${Math.cos(angle * Math.PI/180) * dist}px), calc(-50% + ${Math.sin(angle * Math.PI/180) * dist}px))`;
      dot.style.opacity = '0';
    });
    setTimeout(() => dot.remove(), 700);
  }
});


// ---- LIGHTNING FLICKER ----
(function initLightning() {
  function flicker() {
    const duration = Math.random() * 80 + 40;
    document.body.style.boxShadow = 'inset 0 0 200px rgba(77,184,255,0.04)';
    setTimeout(() => {
      document.body.style.boxShadow = 'none';
    }, duration);
    setTimeout(flicker, Math.random() * 15000 + 8000);
  }
  setTimeout(flicker, 5000);
})();