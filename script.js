/* ══════════════════════════════════════════
   MU.dev Portfolio — script.js
   Muhammad Bilal Saqib · Robotics & AI Engineer
══════════════════════════════════════════ */

// ─── Dark / Light Theme Toggle ───
// Checkbox checked = light mode, unchecked = dark mode
function toggleTheme() {
  const html     = document.documentElement;
  const checkbox = document.getElementById('themeCheckbox');

  // checkbox ki state se theme decide karo
  const next = checkbox.checked ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('mu-theme', next);
}

// ── Page load par saved theme restore karo ──
// Agar pehle light mode tha toh checkbox bhi check karo
(function() {
  const saved   = localStorage.getItem('mu-theme');
  const checkbox = document.getElementById('themeCheckbox');
  if (saved) {
    document.documentElement.setAttribute('data-theme', saved);
    // light mode tha toh checkbox check karo
    if (checkbox && saved === 'light') checkbox.checked = true;
  }
})();

// ─── Cursor Glow ───
document.addEventListener('mousemove', e => {
  const g = document.getElementById('cursorGlow');
  if (g) {
    g.style.left = e.clientX + 'px';
    g.style.top  = e.clientY + 'px';
  }
});

// ─── Mobile menu toggle ───
function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

// ─── Nav active link (click) ───
function setActive(el) {
  document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
  el.classList.add('active');
  document.getElementById('navLinks').classList.remove('open');
}

// ─── Scroll-based nav highlight ───
window.addEventListener('scroll', () => {
  const sections = ['home', 'projects', 'gallery', 'contact'];
  const scrollY  = window.scrollY + 120;
  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el && scrollY >= el.offsetTop && scrollY < el.offsetTop + el.offsetHeight) {
      document.querySelectorAll('.nav-links a').forEach(a => a.classList.remove('active'));
      const link = document.querySelector(`.nav-links a[href="#${id}"]`);
      if (link) link.classList.add('active');
    }
  });
});

// ─── Project Filter ───
function filterProj(cat, btn) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.project-card').forEach(c => {
    if (cat === 'all' || c.dataset.cat === cat) {
      c.style.display    = 'flex';
      c.style.animation  = 'fadeUp 0.4s ease forwards';
    } else {
      c.style.display = 'none';
    }
  });
}

// ─── Gallery Filter ───
function filterGallery(cat, btn) {
  document.querySelectorAll('.gallery-tab').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  document.querySelectorAll('.gallery-item').forEach((item, i) => {
    const match = cat === 'all' || item.dataset.gcat === cat;
    if (match) {
      item.style.display = '';
      item.style.animationDelay = `${i * 0.05}s`;
      item.style.animation = 'fadeUp 0.4s ease forwards';
    } else {
      item.style.display = 'none';
    }
  });
}

// ─── Lightbox — for desktop pg-card (reads img src + data-label) ───
function openLightbox(el) {
  const img   = el.querySelector('img');
  const label = el.dataset.label || '';
  document.getElementById('lightboxImg').src = img.src;
  document.getElementById('lightboxLabel').textContent = label;
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

// ─── Lightbox — for mobile marquee cards (src + label passed directly) ───
function openLightboxSrc(src, label) {
  document.getElementById('lightboxImg').src = src;
  document.getElementById('lightboxLabel').textContent = label || '';
  document.getElementById('lightbox').classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('active');
  document.body.style.overflow = '';
}

// ─── Contact Form ───
function submitForm() {
  const name  = document.getElementById('fName').value.trim();
  const email = document.getElementById('fEmail').value.trim();
  const msg   = document.getElementById('fMsg').value.trim();
  if (!name || !email || !msg) {
    alert('Please fill in Name, Email, and Message!');
    return;
  }
  const toast = document.getElementById('toast');
  toast.classList.add('show');
  setTimeout(() => toast.classList.remove('show'), 4000);
  ['fName','fEmail','fSubject','fMsg'].forEach(id => {
    document.getElementById(id).value = '';
  });
}

// ─── Scroll Reveal ───
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('visible');
  });
}, { threshold: 0.1 });

document.querySelectorAll('.scroll-reveal').forEach(el => revealObserver.observe(el));

// Stagger project cards
document.querySelectorAll('.project-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 0.08}s`;
  card.classList.add('scroll-reveal');
  revealObserver.observe(card);
});

// Stagger gallery items
document.querySelectorAll('.gallery-item').forEach((item, i) => {
  item.style.animationDelay = `${i * 0.06}s`;
  item.classList.add('scroll-reveal');
  revealObserver.observe(item);
});

// Stagger expertise cards
document.querySelectorAll('.expertise-card').forEach((card, i) => {
  card.style.animationDelay = `${i * 0.1}s`;
  card.classList.add('scroll-reveal');
  revealObserver.observe(card);
});
// ─── Lightbox — Escape key close ───
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeLightbox();
});

// ─── Marquee — clone track for seamless infinite scroll ───
(function initMarquee() {
  const track = document.getElementById('pgTrack');
  if (!track) return;
  const clone = track.cloneNode(true);
  clone.removeAttribute('id');
  track.parentElement.appendChild(clone);
})();

// Gallery fan nav removed — static fan display only
// ─── Radial Orbital Timeline ───
(function initOrbital() {
  const wrapper = document.getElementById('orbitalWrapper');
  if (!wrapper) return;

  const nodes = Array.from(wrapper.querySelectorAll('.orb-node'));
  const total = nodes.length;
  const RADIUS = 252; // px from center (desktop)
  let angle = 0;
  let autoTimer = null;
  let activeId = null;

  // ── Build "Connected" buttons ──
  const nodeLabels = ['Robotics & IoT','Python & AI/ML','WordPress & Web','Frontend & UI'];
  nodes.forEach((node, i) => {
    const btnWrap = node.querySelector('.orb-connected-btns');
    if (!btnWrap) return;
    const links = btnWrap.dataset.links ? btnWrap.dataset.links.split(',') : [];
    links.forEach(idx => {
      const btn = document.createElement('button');
      btn.className = 'orb-conn-btn';
      btn.textContent = nodeLabels[parseInt(idx)] + ' →';
      btn.addEventListener('click', e => {
        e.stopPropagation();
        activateNode(parseInt(idx));
      });
      btnWrap.appendChild(btn);
    });
  });

  // ── Position nodes evenly around the orbit ──
  function positionNodes(currentAngle) {
    const r = window.innerWidth < 600 ? 165 : RADIUS;
    nodes.forEach((node, i) => {
      const a = ((i / total) * 360 + currentAngle) % 360;
      const rad = (a * Math.PI) / 180;
      const x = r * Math.cos(rad);
      const y = r * Math.sin(rad);
      const depth = (1 + Math.sin(rad)) / 2;
      const opacity = activeId !== null ? (node.dataset.id == activeId || node.classList.contains('related') ? 1 : 0.35) : Math.max(0.4, 0.4 + 0.6 * depth);
      const zIdx = Math.round(50 + 40 * depth);

      node.style.transform = `translate(${x}px, ${y}px)`;
      node.style.opacity = opacity;
      node.style.zIndex = node.classList.contains('active') ? 200 : zIdx;
    });
  }

  // ── Auto-rotate ──
  function startRotate() {
    stopRotate();
    autoTimer = setInterval(() => {
      angle = (angle + 0.4) % 360;
      positionNodes(angle);
    }, 50);
  }
  function stopRotate() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = null;
  }

  // ── Activate node ──
  function activateNode(id) {
    // Deactivate previous
    nodes.forEach(n => {
      n.classList.remove('active', 'related');
    });

    if (activeId === id) {
      // toggle off
      activeId = null;
      positionNodes(angle);
      startRotate();
      return;
    }

    activeId = id;
    stopRotate();

    const activeNode = nodes.find(n => parseInt(n.dataset.id) === id);
    if (!activeNode) return;
    activeNode.classList.add('active');

    // Mark related
    const relatedIds = (activeNode.dataset.related || '').split(',').map(Number);
    nodes.forEach(n => {
      if (relatedIds.includes(parseInt(n.dataset.id))) {
        n.classList.add('related');
      }
    });

    // Rotate so active node sits at top (270°)
    const idx = nodes.indexOf(activeNode);
    const targetAngle = 270 - (idx / total) * 360;
    angle = ((targetAngle % 360) + 360) % 360;
    positionNodes(angle);
  }

  // ── Click listeners ──
  nodes.forEach((node, i) => {
    node.addEventListener('click', e => {
      e.stopPropagation();
      activateNode(parseInt(node.dataset.id));
    });
  });

  // Click background → deactivate
  wrapper.addEventListener('click', () => {
    activeId = null;
    nodes.forEach(n => n.classList.remove('active', 'related'));
    positionNodes(angle);
    startRotate();
  });

  // ── Init ──
  positionNodes(angle);
  startRotate();
})();