/* ============================================================
   main.js — GSAP animations, preloader, cursor, particles,
             terminal typing, smooth scroll, stats counter,
             scroll-progress, parallax, easter egg
   ============================================================ */

/* ── Helpers ──────────────────────────────────────────────── */
const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => [...document.querySelectorAll(sel)];

/* ============================================================
   1. PRELOADER
   ============================================================ */
function fadeOutElement(el, cb) {
  if (typeof gsap !== 'undefined') {
    gsap.to(el, {
      opacity: 0, duration: 0.6, ease: 'power2.inOut',
      onComplete: cb
    });
  } else {
    // CSS fallback when GSAP CDN is unavailable
    el.style.transition = 'opacity 0.5s ease';
    el.style.opacity = '0';
    setTimeout(cb, 520);
  }
}

function initPreloader() {
  const bar = $('.preloader-bar');
  const overlay = $('#preloader');
  if (!overlay) return;

  let pct = 0;
  const tick = setInterval(() => {
    pct += Math.random() * 18;
    if (pct >= 100) { pct = 100; clearInterval(tick); }
    if (bar) bar.style.width = pct + '%';
    if (pct === 100) {
      setTimeout(() => {
        fadeOutElement(overlay, () => {
          overlay.style.display = 'none';
          initAnimations();
        });
      }, 300);
    }
  }, 60);
}

/* ============================================================
   2. CUSTOM CURSOR
   ============================================================ */
function initCursor() {
  const dot  = $('#cursor-dot');
  const glow = $('#cursor-glow');
  if (!dot || !glow || window.matchMedia('(pointer:coarse)').matches) return;

  let mx = -100, my = -100, gx = -100, gy = -100;

  document.addEventListener('mousemove', (e) => {
    mx = e.clientX; my = e.clientY;
  });

  (function animCursor() {
    requestAnimationFrame(animCursor);
    gx += (mx - gx) * 0.12;
    gy += (my - gy) * 0.12;
    dot.style.left  = mx + 'px';
    dot.style.top   = my + 'px';
    glow.style.left = gx + 'px';
    glow.style.top  = gy + 'px';
  })();

  // grow on interactive elements
  document.addEventListener('mouseover', (e) => {
    if (e.target.closest('a,button,.client-card,.nav-link,.btn-accent,.btn-outline')) {
      glow.style.width  = '60px';
      glow.style.height = '60px';
    }
  });
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('a,button,.client-card,.nav-link,.btn-accent,.btn-outline')) {
      glow.style.width  = '40px';
      glow.style.height = '40px';
    }
  });
}

/* ============================================================
   3. SCROLL PROGRESS BAR
   ============================================================ */
function initScrollProgress() {
  const bar = $('#scroll-progress');
  if (!bar) return;
  window.addEventListener('scroll', () => {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }, { passive: true });
}

/* ============================================================
   4. NAVBAR — scroll class + active link
   ============================================================ */
function initNavbar() {
  const nav = $('#navbar');
  const links = $$('.nav-link[data-section]');
  const sections = links.map(l => $('#' + l.dataset.section)).filter(Boolean);

  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) nav.classList.add('scrolled');
    else nav.classList.remove('scrolled');

    // Highlight active section
    let current = sections[0]?.id || '';
    sections.forEach(sec => {
      if (window.scrollY >= sec.offsetTop - 120) current = sec.id;
    });
    links.forEach(l => {
      l.classList.toggle('active', l.dataset.section === current);
    });
  }, { passive: true });

  // Smooth-scroll on nav click
  links.forEach(l => {
    l.addEventListener('click', () => {
      const target = $('#' + l.dataset.section);
      if (target) target.scrollIntoView({ behavior: 'smooth' });
      // close mobile menu
      const mm = $('#mobile-menu');
      if (mm) mm.classList.remove('open');
    });
  });

  // Mobile hamburger
  const ham = $('#hamburger');
  const mm  = $('#mobile-menu');
  if (ham && mm) {
    ham.addEventListener('click', () => mm.classList.toggle('open'));
  }

  // Download / Get Started buttons scroll to clients
  $$('.btn-download, .btn-get-started').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = $('#clients');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });

  $$('.btn-view-clients').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = $('#clients');
      if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
  });
}

/* ============================================================
   5. PARTICLE CANVAS (hero background)
   ============================================================ */
function initParticles() {
  const canvas = $('#particle-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');

  let W, H, particles = [];

  function resize() {
    const hero = $('#hero');
    W = canvas.width  = hero ? hero.offsetWidth  : window.innerWidth;
    H = canvas.height = hero ? hero.offsetHeight : window.innerHeight;
  }

  resize();
  window.addEventListener('resize', () => { resize(); spawnAll(); }, { passive: true });

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 10;
      this.r = Math.random() * 1.5 + 0.5;
      this.speed = Math.random() * 0.4 + 0.15;
      this.opacity = Math.random() * 0.5 + 0.1;
      this.drift = (Math.random() - 0.5) * 0.3;
    }
    update() {
      this.y -= this.speed;
      this.x += this.drift;
      if (this.y < -10) this.reset(false);
    }
    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(139,37,64,${this.opacity})`;
      ctx.fill();
    }
  }

  function spawnAll() {
    particles = [];
    for (let i = 0; i < 80; i++) particles.push(new Particle());
  }

  spawnAll();

  (function loop() {
    requestAnimationFrame(loop);
    ctx.clearRect(0, 0, W, H);
    particles.forEach(p => { p.update(); p.draw(); });
  })();
}

/* ============================================================
   6. TERMINAL TYPING ANIMATION (hero section)
   ============================================================ */
function initTerminal() {
  const body = $('#terminal-body');
  if (!body) return;

  const lines = [
    { type: 'prompt', text: '$ ', cmd: 'phantom-cli connect --server hypixel.net' },
    { type: 'ok',     text: '✓ Connected to Hypixel (1.8.9 / 1.20.x)' },
    { type: 'prompt', text: '$ ', cmd: 'phantom-cli inject --client taunahi-v4' },
    { type: 'info',   text: '→ Loading Taunahi v4 modules...' },
    { type: 'ok',     text: '✓ AI pathfinding engine initialized' },
    { type: 'ok',     text: '✓ Byfron bypass loaded (v2.4.1)' },
    { type: 'prompt', text: '$ ', cmd: 'phantom-cli farm --mode auto --profit max' },
    { type: 'warn',   text: '⚠ Anti-cheat status: BYPASSED' },
    { type: 'ok',     text: '✓ Farming started — ETA: 3h 42m' },
    { type: 'info',   text: '→ Estimated profit: 8,400,000 coins/hr' },
  ];

  let lineIdx = 0, charIdx = 0;
  const cursor = document.createElement('span');
  cursor.className = 'cursor-blink';

  function appendLine() {
    if (lineIdx >= lines.length) {
      // Done — remove cursor
      if (cursor.parentNode) cursor.remove();
      return;
    }
    const line = lines[lineIdx];
    const div = document.createElement('div');

    if (line.type === 'prompt') {
      const sp = document.createElement('span');
      sp.className = 'prompt';
      sp.textContent = line.text;
      div.appendChild(sp);
      const cmdSpan = document.createElement('span');
      cmdSpan.className = 'cmd';
      div.appendChild(cmdSpan);
      div.appendChild(cursor);
      body.appendChild(div);

      let ci = 0;
      const typeTick = setInterval(() => {
        cmdSpan.textContent += line.cmd[ci++];
        if (ci >= line.cmd.length) {
          clearInterval(typeTick);
          lineIdx++;
          setTimeout(appendLine, 220);
        }
      }, 38);

    } else {
      div.className = line.type;
      div.textContent = line.text;
      body.appendChild(div);
      lineIdx++;
      setTimeout(appendLine, 250);
    }

    body.scrollTop = body.scrollHeight;
  }

  appendLine();
}

/* ============================================================
   7. STATS COUNTER
   ============================================================ */
function initStatsCounter() {
  const items = $$('.stat-number[data-target]');
  if (!items.length) return;

  function animateCounter(el) {
    const target  = parseFloat(el.dataset.target);
    const suffix  = el.dataset.suffix || '';
    const start   = Date.now();
    const duration = 2000;

    function fmt(val) {
      return (val >= 1000 ? Math.floor(val).toLocaleString() : val.toFixed(1)) + suffix;
    }

    if (typeof gsap !== 'undefined') {
      const obj = { val: 0 };
      gsap.to(obj, {
        val: target, duration: 2, ease: 'power2.out',
        onUpdate() { el.textContent = fmt(obj.val); }
      });
    } else {
      // requestAnimationFrame fallback
      (function tick() {
        const elapsed = Date.now() - start;
        const progress = Math.min(elapsed / duration, 1);
        // ease-out quad
        const eased = 1 - (1 - progress) * (1 - progress);
        el.textContent = fmt(target * eased);
        if (progress < 1) requestAnimationFrame(tick);
      })();
    }
  }

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      animateCounter(entry.target);
    });
  }, { threshold: 0.3 });

  items.forEach(el => obs.observe(el));
}

/* ============================================================
   8. GSAP SCROLL ANIMATIONS
   ============================================================ */
function initAnimations() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero elements
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero-badges',    { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-title',     { y: 50, opacity: 0, duration: 0.8 }, '-=0.2')
    .from('.hero-sub',       { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-cta-btns',  { y: 20, opacity: 0, duration: 0.5 }, '-=0.3')
    .from('.terminal',       { x: 60, opacity: 0, duration: 0.8 }, '-=0.6');

  // Stats strip
  gsap.from('.stat-item', {
    scrollTrigger: { trigger: '.stats-strip', start: 'top 80%' },
    y: 40, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out'
  });

  // Clients section header
  gsap.from('#clients .section-label, #clients .section-title, #clients .section-sub', {
    scrollTrigger: { trigger: '#clients', start: 'top 80%' },
    y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out'
  });

  // Client cards stagger
  gsap.from('.client-card', {
    scrollTrigger: { trigger: '#clients-grid', start: 'top 85%' },
    y: 50, opacity: 0, stagger: 0.15, duration: 0.7, ease: 'power3.out'
  });

  // Guide steps
  gsap.from('.step-card', {
    scrollTrigger: { trigger: '#guide', start: 'top 80%' },
    y: 40, opacity: 0, stagger: 0.18, duration: 0.7, ease: 'power3.out'
  });

  // Reviews
  gsap.from('.review-card', {
    scrollTrigger: { trigger: '#reviews', start: 'top 80%' },
    y: 40, opacity: 0, stagger: 0.12, duration: 0.65, ease: 'power3.out'
  });

  // Review form
  gsap.from('.review-form-wrap', {
    scrollTrigger: { trigger: '.review-form-wrap', start: 'top 85%' },
    y: 30, opacity: 0, duration: 0.6, ease: 'power3.out'
  });

  // Parallax on glow orbs
  gsap.to('.glow-orb-1', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: 120, x: -40, ease: 'none'
  });

  gsap.to('.glow-orb-2', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: 1
    },
    y: -80, ease: 'none'
  });
}

/* ============================================================
   9. CLIENT MODAL (Taunahi v4)
   ============================================================ */
function initModal() {
  const overlay = $('#modal-overlay');
  if (!overlay) return;

  $$('.client-card[data-modal]').forEach(card => {
    card.addEventListener('click', () => {
      overlay.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) closeModal();
  });

  const closeBtn = $('#modal-close');
  if (closeBtn) closeBtn.addEventListener('click', closeModal);

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
  });

  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
}

/* ============================================================
   10. KONAMI CODE — EASTER EGG
   ============================================================ */
function initEasterEgg() {
  const seq = ['ArrowUp','ArrowUp','ArrowDown','ArrowDown',
                'ArrowLeft','ArrowRight','ArrowLeft','ArrowRight',
                'b','a'];
  let idx = 0;
  const ee = $('#easter-egg');
  if (!ee) return;

  document.addEventListener('keydown', (e) => {
    if (e.key === seq[idx]) {
      idx++;
      if (idx === seq.length) {
        idx = 0;
        ee.classList.add('show');
        setTimeout(() => ee.classList.remove('show'), 4000);
      }
    } else {
      idx = e.key === seq[0] ? 1 : 0;
    }
  });

  ee.addEventListener('click', () => ee.classList.remove('show'));
}

/* ============================================================
   11. BOOT — wait for DOM + GSAP CDN
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  initCursor();
  initScrollProgress();
  initNavbar();
  initParticles();
  initTerminal();
  initStatsCounter();
  initModal();
  initEasterEgg();
  initPreloader();   // triggers initAnimations() after load
});
