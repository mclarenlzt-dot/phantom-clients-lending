/* ============================================================
   reviews.js — Reviews carousel with localStorage
   ============================================================ */

(function () {
  const STORAGE_KEY = 'phantom_reviews';

  /* ── Default reviews ──────────────────────────────────── */
  const DEFAULT_REVIEWS = [
    {
      name: 'xNightGhost',
      rating: 5,
      text: "Best free client I've ever used. Taunahi farms millions per hour!",
      date: '2026-03-14'
    },
    {
      name: 'HypixelPro2024',
      rating: 5,
      text: "Undetected for 6 months straight. Phantom is an absolute beast. Highly recommend.",
      date: '2026-02-28'
    },
    {
      name: 'CrackMaster_',
      rating: 4,
      text: "Crystal client needs some tweaks but overall solid performance on Hypixel.",
      date: '2026-01-15'
    },
    {
      name: 'MinecraftLegend',
      rating: 5,
      text: "Support team is super responsive. Got help within minutes. Absolutely 10/10!",
      date: '2025-12-30'
    },
    {
      name: 'SkyblockKing99',
      rating: 5,
      text: "Wurst+3 is insane for utility. Everything works perfectly out of the box.",
      date: '2025-12-02'
    },
  ];

  /* ── Load user reviews from localStorage ─────────────── */
  function getUserReviews() {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  }

  function saveUserReview(rev) {
    const all = getUserReviews();
    all.push(rev);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  }

  /* ── Carousel state ───────────────────────────────────── */
  let currentSlide = 0;
  let totalSlides  = 0;
  let autoTimer    = null;

  /* ── Render carousel slides ───────────────────────────── */
  function renderReviews() {
    const track = document.getElementById('reviews-track');
    const dotsEl = document.getElementById('carousel-dots');
    if (!track) return;

    const userRevs = getUserReviews();
    const allRevs  = [...DEFAULT_REVIEWS, ...userRevs];
    totalSlides    = allRevs.length;

    track.innerHTML = '';
    if (dotsEl) dotsEl.innerHTML = '';

    allRevs.forEach((rev, i) => {
      const rating = Math.max(0, Math.min(5, parseInt(rev.rating, 10) || 0));
      const stars  = '★'.repeat(rating) + '☆'.repeat(5 - rating);

      // Slide
      const slide = document.createElement('div');
      slide.className = 'review-slide';

      const card = document.createElement('div');
      card.className = 'review-card';

      // Quote text
      const quote = document.createElement('p');
      quote.className = 'review-quote';
      quote.textContent = rev.text;

      // Author row
      const author = document.createElement('div');
      author.className = 'review-author';

      const avatar = document.createElement('div');
      avatar.className = 'review-avatar';
      avatar.textContent = String(rev.name).charAt(0).toUpperCase();

      const meta = document.createElement('div');
      meta.className = 'review-meta';

      const nameEl = document.createElement('div');
      nameEl.className = 'review-name';
      nameEl.textContent = rev.name;

      const starsEl = document.createElement('div');
      starsEl.className = 'stars';
      starsEl.textContent = stars;

      const dateEl = document.createElement('div');
      dateEl.className = 'review-date';
      dateEl.textContent = rev.date || '';

      meta.appendChild(nameEl);
      meta.appendChild(starsEl);
      meta.appendChild(dateEl);

      author.appendChild(avatar);
      author.appendChild(meta);

      card.appendChild(quote);
      card.appendChild(author);
      slide.appendChild(card);
      track.appendChild(slide);

      // Dot
      if (dotsEl) {
        const dot = document.createElement('button');
        dot.className = 'carousel-dot' + (i === 0 ? ' active' : '');
        dot.setAttribute('aria-label', 'Go to review ' + (i + 1));
        dot.addEventListener('click', () => goToSlide(i));
        dotsEl.appendChild(dot);
      }
    });

    goToSlide(0, false);
    startAuto();
  }

  /* ── Navigate carousel ────────────────────────────────── */
  function goToSlide(idx, animate) {
    if (idx === undefined) return;
    currentSlide = ((idx % totalSlides) + totalSlides) % totalSlides;

    const track = document.getElementById('reviews-track');
    if (track) {
      if (animate === false) {
        track.style.transition = 'none';
      } else {
        track.style.transition = 'transform 0.5s cubic-bezier(0.25, 0.46, 0.45, 0.94)';
      }
      track.style.transform = `translateX(-${currentSlide * 100}%)`;
    }

    // Update dots
    document.querySelectorAll('.carousel-dot').forEach((dot, i) => {
      dot.classList.toggle('active', i === currentSlide);
    });
  }

  /* ── Auto-advance ─────────────────────────────────────── */
  function startAuto() {
    if (autoTimer) clearInterval(autoTimer);
    autoTimer = setInterval(() => goToSlide(currentSlide + 1), 5000);
  }

  function resetAuto() {
    startAuto();
  }

  /* ── Arrow buttons ────────────────────────────────────── */
  function initArrows() {
    const prev = document.getElementById('prev-review');
    const next = document.getElementById('next-review');

    if (prev) {
      prev.addEventListener('click', () => {
        goToSlide(currentSlide - 1);
        resetAuto();
      });
    }
    if (next) {
      next.addEventListener('click', () => {
        goToSlide(currentSlide + 1);
        resetAuto();
      });
    }
  }

  /* ── Review form toggle ───────────────────────────────── */
  function initFormToggle() {
    const btn   = document.getElementById('review-toggle-btn');
    const panel = document.getElementById('review-form-panel');
    if (!btn || !panel) return;

    btn.addEventListener('click', () => {
      const isOpen = panel.classList.contains('open');
      panel.classList.toggle('open');
      btn.textContent = isOpen ? '✍ Write a Review' : '✕ Close Form';
      if (!isOpen) {
        setTimeout(() => panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' }), 100);
      }
    });
  }

  /* ── Star selector ───────────────────────────────────── */
  function initStarSelector() {
    const stars = [...document.querySelectorAll('.star-select span')];
    let selected = 5;

    function highlight(n) {
      stars.forEach((s, i) => s.classList.toggle('active', i < n));
    }

    highlight(selected);

    stars.forEach((s, i) => {
      s.addEventListener('mouseover', () => highlight(i + 1));
      s.addEventListener('mouseout',  () => highlight(selected));
      s.addEventListener('click',     () => { selected = i + 1; highlight(selected); });
    });

    return () => selected;
  }

  /* ── Form submission ─────────────────────────────────── */
  function initForm() {
    const form    = document.getElementById('review-form');
    const nameEl  = document.getElementById('review-name');
    const textEl  = document.getElementById('review-text');
    const notice  = document.getElementById('review-notice');
    if (!form) return;

    const getRating = initStarSelector();

    form.addEventListener('submit', (e) => {
      e.preventDefault();

      const name   = nameEl.value.trim();
      const text   = textEl.value.trim();
      const rating = getRating();

      if (!name || !text) {
        showNotice('Please fill in all fields.', 'error');
        return;
      }
      if (name.length > 40 || text.length > 400) {
        showNotice('Input too long. Name ≤40 chars, review ≤400 chars.', 'error');
        return;
      }

      const today = new Date().toISOString().slice(0, 10);
      saveUserReview({ name, rating, text, date: today });
      renderReviews();
      form.reset();
      showNotice('Your review has been added! 🎉', 'success');
    });

    function showNotice(msg, type) {
      if (!notice) return;
      notice.textContent = msg;
      notice.style.color  = type === 'success' ? '#ff9aad' : '#f87171';
      notice.style.display = 'block';
      setTimeout(() => { notice.style.display = 'none'; }, 3500);
    }
  }

  /* ── Init ───────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    initArrows();
    initFormToggle();
    initForm();
  });

})();
