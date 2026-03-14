/* ═══════════════════════════════════════════════════════════════
   DEBARGHA CHATTERJEE — POKÉMON FIRE RED PORTFOLIO  |  script.js
   Features:
     1. GBA-style loading screen with fire particle canvas
     2. Animated fire + ember particle hero canvas
     3. Dark / Light (Day / Night) mode toggle
     4. Navbar scroll behaviour
     5. Mobile hamburger
     6. Smooth scroll
     7. Fade-up intersection observer (staggered)
     8. Typewriter tag cycler
     9. HP-bar skill animations on scroll
    10. Interactive experience tab switcher
    11. Project card 3D tilt
    12. Active nav link highlight
    13. Pokémon battle-enter card animation
   ═══════════════════════════════════════════════════════════════ */

/* ─────────────────────────────────────────
   1.  LOADER — GBA Boot with fire rain
───────────────────────────────────────── */
(function initLoader() {
  const loader   = document.getElementById('loader');
  const fill     = document.getElementById('loaderFill');
  const pctEl    = document.getElementById('loaderPct');
  const hintEl   = document.getElementById('loaderHint');
  const canvas   = document.getElementById('loaderCanvas');
  if (!loader) return;

  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  /* Fire embers on loader background */
  const embers = Array.from({ length: 60 }, () => ({
    x: Math.random() * canvas.width,
    y: canvas.height + Math.random() * 200,
    r: 1 + Math.random() * 3,
    speed: 0.5 + Math.random() * 1.5,
    drift: (Math.random() - 0.5) * 0.8,
    alpha: 0.4 + Math.random() * 0.6,
    hue: 10 + Math.random() * 40,
  }));

  let loaderRaf;
  function drawEmbers() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    embers.forEach(e => {
      e.y  -= e.speed;
      e.x  += e.drift;
      e.alpha -= 0.003;
      if (e.y < -10 || e.alpha <= 0) {
        e.x     = Math.random() * canvas.width;
        e.y     = canvas.height + 10;
        e.alpha = 0.4 + Math.random() * 0.6;
        e.hue   = 10 + Math.random() * 40;
      }
      ctx.save();
      ctx.globalAlpha = e.alpha;
      ctx.fillStyle = `hsl(${e.hue}, 100%, 55%)`;
      ctx.shadowBlur  = 8;
      ctx.shadowColor = `hsl(${e.hue}, 100%, 50%)`;
      ctx.fillRect(Math.round(e.x), Math.round(e.y), e.r, e.r);
      ctx.restore();
    });
    loaderRaf = requestAnimationFrame(drawEmbers);
  }
  drawEmbers();

  /* Progress steps */
  const steps = [
    { p: 12,  t: 'READING SAVE FILE...' },
    { p: 28,  t: 'LOADING TRAINER...' },
    { p: 50,  t: 'FETCHING POKÉDEX...' },
    { p: 70,  t: 'MAPPING ROUTES...' },
    { p: 88,  t: 'CHARGING UP...' },
    { p: 100, t: 'READY!' },
  ];
  let si = 0;
  function step() {
    if (si >= steps.length) return;
    const s = steps[si++];
    fill.style.width = s.p + '%';
    pctEl.textContent = s.p + '%';
    if (hintEl) hintEl.textContent = s.t;
    if (si < steps.length) setTimeout(step, 320 + Math.random() * 180);
  }
  step();

  document.body.style.overflow = 'hidden';
  setTimeout(() => {
    cancelAnimationFrame(loaderRaf);
    loader.classList.add('hidden');
    document.body.style.overflow = '';
  }, steps.length * 380 + 700);
})();


/* ─────────────────────────────────────────
   2.  HERO CANVAS — Fire embers + pixel grid
───────────────────────────────────────── */
(function initHeroCanvas() {
  const canvas = document.getElementById('heroCanvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  let W, H;

  /* Embers */
  let embers = [];
  function makeEmber() {
    return {
      x:     Math.random() * W,
      y:     H + 10,
      r:     1 + Math.random() * 2.5,
      speed: 0.6 + Math.random() * 1.8,
      drift: (Math.random() - 0.5) * 0.6,
      alpha: 0.3 + Math.random() * 0.7,
      hue:   5 + Math.random() * 45,
      life:  1,
    };
  }

  function resize() {
    W = canvas.width  = canvas.offsetWidth;
    H = canvas.height = canvas.offsetHeight;
    embers = Array.from({ length: 80 }, () => {
      const e = makeEmber();
      e.y = Math.random() * H; // spread on init
      return e;
    });
  }

  let t = 0;
  function draw() {
    ctx.clearRect(0, 0, W, H);
    t += 0.012;

    /* Pixel grid */
    const theme = document.documentElement.getAttribute('data-theme');
    const gc = theme === 'light' ? '180,90,0' : '255,107,0';
    ctx.strokeStyle = `rgba(${gc}, 0.06)`;
    ctx.lineWidth = 1;
    const gs = 32;
    for (let x = 0; x < W; x += gs) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, H); ctx.stroke();
    }
    for (let y = 0; y < H; y += gs) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
    }

    /* Ember particles */
    if (Math.random() < 0.4) embers.push(makeEmber());
    embers = embers.filter(e => e.alpha > 0.02 && e.y > -20);

    embers.forEach(e => {
      e.y     -= e.speed;
      e.x     += e.drift + Math.sin(t + e.y * 0.02) * 0.3;
      e.alpha -= 0.004;
      e.hue   += 0.2;

      ctx.save();
      ctx.globalAlpha = e.alpha;
      ctx.fillStyle   = `hsl(${e.hue}, 100%, 60%)`;
      ctx.shadowBlur  = 10;
      ctx.shadowColor = `hsl(${e.hue}, 100%, 50%)`;
      /* Pixel-square embers */
      const s = Math.round(e.r);
      ctx.fillRect(Math.round(e.x), Math.round(e.y), s, s);
      ctx.restore();
    });

    requestAnimationFrame(draw);
  }

  resize();
  draw();
  window.addEventListener('resize', resize);
})();


/* ─────────────────────────────────────────
   3.  THEME TOGGLE — Day / Night
───────────────────────────────────────── */
(function initTheme() {
  const html = document.documentElement;
  const btn  = document.getElementById('themeToggle');
  const icon = btn?.querySelector('.toggle-icon');
  const saved = localStorage.getItem('dc-theme') || 'firered';
  html.setAttribute('data-theme', saved);
  setIcon(saved);

  btn?.addEventListener('click', () => {
    const next = html.getAttribute('data-theme') === 'firered' ? 'light' : 'firered';
    html.setAttribute('data-theme', next);
    localStorage.setItem('dc-theme', next);
    setIcon(next);
  });
  function setIcon(t) {
    if (!icon) return;
    icon.textContent = t === 'firered' ? '☀' : '🌙';
  }
})();


/* ─────────────────────────────────────────
   4.  NAVBAR SCROLL
───────────────────────────────────────── */
(function initNavbar() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  window.addEventListener('scroll', () => nav.classList.toggle('scrolled', window.scrollY > 20), { passive: true });
})();


/* ─────────────────────────────────────────
   5.  MOBILE HAMBURGER
───────────────────────────────────────── */
(function initMobile() {
  const btn  = document.getElementById('hamburger');
  const menu = document.getElementById('mobileMenu');
  if (!btn || !menu) return;
  let open = false;

  btn.addEventListener('click', () => {
    open = !open;
    menu.classList.toggle('open', open);
    const s = btn.querySelectorAll('span');
    s[0].style.transform = open ? 'translateY(6px) rotate(45deg)'  : '';
    s[1].style.opacity   = open ? '0' : '';
    s[2].style.transform = open ? 'translateY(-6px) rotate(-45deg)': '';
  });
  document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', () => {
    open = false; menu.classList.remove('open');
    btn.querySelectorAll('span').forEach(s => { s.style.transform = ''; s.style.opacity = ''; });
  }));
})();


/* ─────────────────────────────────────────
   6.  SMOOTH SCROLL
───────────────────────────────────────── */
(function () {
  document.querySelectorAll('a[href^="#"]').forEach(a => a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (!t) return;
    e.preventDefault();
    window.scrollTo({ top: t.getBoundingClientRect().top + window.scrollY - 68, behavior: 'smooth' });
  }));
})();


/* ─────────────────────────────────────────
   7.  FADE-UP OBSERVER
───────────────────────────────────────── */
(function initFade() {
  const els = document.querySelectorAll('.fade-up');
  if (!els.length) return;
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const sibs = Array.from(entry.target.parentElement.querySelectorAll('.fade-up'));
      setTimeout(() => entry.target.classList.add('visible'), sibs.indexOf(entry.target) * 100);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -30px 0px' });
  els.forEach(el => io.observe(el));
})();


/* ─────────────────────────────────────────
   8.  TYPEWRITER TAG CYCLER
───────────────────────────────────────── */
(function initTypewriter() {
  const el = document.getElementById('tagCycle');
  if (!el) return;
  const words = ['DATA ANALYST', 'ML ENGINEER', 'NLP TRAINER', 'DASHBOARD PRO', 'PYTHON MASTER'];
  let wi = 0, ci = 0, del = false, paused = false;

  function tick() {
    if (paused) return;
    const w = words[wi];
    if (!del) {
      el.textContent = w.slice(0, ++ci);
      if (ci === w.length) { paused = true; setTimeout(() => { paused = false; del = true; tick(); }, 2000); return; }
    } else {
      el.textContent = w.slice(0, --ci);
      if (ci === 0) { del = false; wi = (wi + 1) % words.length; }
    }
    setTimeout(tick, del ? 50 : 80);
  }
  el.textContent = words[0]; ci = words[0].length; paused = true;
  setTimeout(() => { paused = false; del = true; tick(); }, 2200);
})();


/* ─────────────────────────────────────────
   9.  HP BAR SKILL ANIMATIONS
───────────────────────────────────────── */
(function initHPBars() {
  const rows = document.querySelectorAll('.hp-row');
  if (!rows.length) return;
  let fired = false;

  const io = new IntersectionObserver(entries => {
    if (fired) return;
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      fired = true;
      rows.forEach((row, i) => {
        const pct  = row.getAttribute('data-pct') || '0';
        const fill = row.querySelector('.hp-fill');
        if (!fill) return;
        setTimeout(() => {
          fill.style.width = pct + '%';
          /* Color change: green > yellow > red based on pct */
          const p = parseInt(pct);
          if (p < 20)      fill.style.background = 'linear-gradient(90deg, #B71C1C, #F44336)';
          else if (p < 50) fill.style.background = 'linear-gradient(90deg, #E65100, #FFD700)';
        }, i * 160);
      });
      io.disconnect();
    });
  }, { threshold: 0.3 });

  const sec = document.getElementById('skills');
  if (sec) io.observe(sec);
})();


/* ─────────────────────────────────────────
   10.  EXPERIENCE TABS
───────────────────────────────────────── */
(function initTabs() {
  const tabs   = document.querySelectorAll('.tl-tab');
  const panels = document.querySelectorAll('.tl-panel');
  if (!tabs.length) return;

  tabs.forEach(tab => tab.addEventListener('click', () => {
    const idx = tab.getAttribute('data-tab');
    tabs.forEach(t   => t.classList.remove('active'));
    panels.forEach(p => p.classList.remove('active'));
    tab.classList.add('active');
    document.querySelector(`.tl-panel[data-panel="${idx}"]`)?.classList.add('active');
  }));
})();


/* ─────────────────────────────────────────
   11.  PROJECT CARD 3D TILT
───────────────────────────────────────── */
(function initTilt() {
  document.querySelectorAll('.proj-card').forEach(card => {
    const MAX = 7;
    card.addEventListener('mousemove', e => {
      const r  = card.getBoundingClientRect();
      const dx = (e.clientX - r.left  - r.width  / 2) / (r.width  / 2);
      const dy = (e.clientY - r.top   - r.height / 2) / (r.height / 2);
      card.style.transform  = `translateY(-6px) scale(1.02) rotateX(${-dy * MAX}deg) rotateY(${dx * MAX}deg)`;
      card.style.transition = 'transform .05s linear';
      card.style.boxShadow  = `${-dx * 8}px ${-dy * 8}px 30px rgba(255,107,0,0.35)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform  = '';
      card.style.transition = 'transform .3s ease, box-shadow .3s ease';
      card.style.boxShadow  = '';
    });
  });
})();


/* ─────────────────────────────────────────
   12.  ACTIVE NAV HIGHLIGHT
───────────────────────────────────────── */
(function initActiveNav() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a');
  window.addEventListener('scroll', () => {
    let cur = '';
    sections.forEach(s => { if (s.getBoundingClientRect().top <= 90) cur = s.id; });
    links.forEach(l => {
      const match = l.getAttribute('href') === '#' + cur;
      l.style.color = match ? 'var(--fire2)' : '';
    });
  }, { passive: true });
})();


/* ─────────────────────────────────────────
   13.  BATTLE ENTER ANIMATION for project cards
───────────────────────────────────────── */
(function initBattleCards() {
  const cards = document.querySelectorAll('.proj-card');
  if (!cards.length) return;

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const card = entry.target;
      const idx  = Array.from(cards).indexOf(card);

      /* Simulate a "wild Pokémon appeared" slide-in */
      card.style.opacity   = '0';
      card.style.transform = idx % 2 === 0
        ? 'translateX(-40px) scale(0.92)'
        : 'translateX(40px)  scale(0.92)';
      card.style.transition = 'none';

      setTimeout(() => {
        card.style.transition = `opacity .4s ease ${idx * 80}ms, transform .4s ease ${idx * 80}ms`;
        card.style.opacity    = '1';
        card.style.transform  = '';
      }, 50);

      io.unobserve(card);
    });
  }, { threshold: 0.15 });

  cards.forEach(c => io.observe(c));
})();
