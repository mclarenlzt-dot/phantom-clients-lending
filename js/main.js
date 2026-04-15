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

  // Get Started buttons scroll to clients
  $$('.btn-get-started').forEach(btn => {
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
   6. HERO BADGE ANIMATIONS
   ============================================================ */
function initHeroBadgeAnimations() {
  // CRACK + FREE split typewriter
  const badgeCrack = document.getElementById('badge-crack');
  const badgeFree  = document.getElementById('badge-free');
  if (badgeCrack && badgeFree) {
    setTimeout(() => {
      badgeCrack.style.transition = 'opacity 0.4s ease';
      badgeCrack.style.opacity = '1';
    }, 800);
    setTimeout(() => {
      badgeFree.style.transition = 'opacity 0.4s ease';
      badgeFree.style.opacity = '1';
    }, 1500);
  }

  // Server cycling: HYPIXEL ↔ DONUT SMP
  const serverName = document.getElementById('server-name');
  if (serverName) {
    const servers = ['HYPIXEL', 'DONUT SMP'];
    let idx = 0;
    setInterval(() => {
      serverName.style.transition = 'opacity 0.3s ease';
      serverName.style.opacity = '0';
      setTimeout(() => {
        idx = (idx + 1) % servers.length;
        serverName.textContent = servers[idx];
        serverName.style.opacity = '1';
      }, 320);
    }, 2800);
  }
}

/* ============================================================
   7. HERO SUBTITLE ROTATION
   ============================================================ */
function initSubtitleRotation() {
  const el = document.getElementById('hero-sub-text');
  if (!el) return;

  const phrases = [
    'The Best Free &amp; Undetected Minecraft Clients for Hypixel.',
    'Stop overpaying for bad scripts — get the best scripts on the market, for a great price.',
    'Surpass friends who\'ve been playing for years, in just a few weeks.'
  ];

  let idx = 0;
  setInterval(() => {
    el.style.opacity = '0';
    setTimeout(() => {
      idx = (idx + 1) % phrases.length;
      el.innerHTML = phrases[idx];
      el.style.opacity = '1';
    }, 420);
  }, 3600);
}

/* ============================================================
   8. STATS COUNTER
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

  // Only animate the first set of stats (not the duplicates for marquee loop)
  const firstHalf = items.slice(0, Math.ceil(items.length / 2));

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      obs.unobserve(entry.target);
      animateCounter(entry.target);
    });
  }, { threshold: 0.3 });

  firstHalf.forEach(el => obs.observe(el));
}

/* ============================================================
   9. GSAP SCROLL ANIMATIONS
   ============================================================ */
function initAnimations() {
  if (typeof gsap === 'undefined') return;

  gsap.registerPlugin(ScrollTrigger);

  // Hero elements
  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
  tl.from('.hero-badges',    { y: 30, opacity: 0, duration: 0.6 })
    .from('.hero-title',     { y: 50, opacity: 0, duration: 0.8 }, '-=0.2')
    .from('.hero-sub',       { y: 30, opacity: 0, duration: 0.6 }, '-=0.4')
    .from('.hero-cta-btns',  { y: 20, opacity: 0, duration: 0.5 }, '-=0.3');

  // Stats strip
  gsap.from('.stat-marquee-item', {
    scrollTrigger: { trigger: '.stats-strip', start: 'top 80%' },
    y: 40, opacity: 0, stagger: 0.08, duration: 0.6, ease: 'power3.out'
  });

  // Clients section header
  gsap.from('#clients .section-label, #clients .section-title, #clients .section-sub', {
    scrollTrigger: { trigger: '#clients', start: 'top 80%' },
    y: 30, opacity: 0, stagger: 0.12, duration: 0.7, ease: 'power3.out'
  });

  // Client card
  gsap.from('.client-card', {
    scrollTrigger: { trigger: '#clients-grid', start: 'top 85%' },
    y: 50, opacity: 0, duration: 0.8, ease: 'power3.out'
  });

  // Guide steps
  gsap.from('.step-card', {
    scrollTrigger: { trigger: '#guide', start: 'top 80%' },
    y: 40, opacity: 0, stagger: 0.18, duration: 0.7, ease: 'power3.out'
  });

  // Reviews
  gsap.from('.reviews-carousel', {
    scrollTrigger: { trigger: '#reviews', start: 'top 80%' },
    y: 40, opacity: 0, duration: 0.7, ease: 'power3.out'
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
  initHeroBadgeAnimations();
  initSubtitleRotation();
  initStatsCounter();
  initModal();
  initEasterEgg();
  initPreloader();   // triggers initAnimations() after load
});
