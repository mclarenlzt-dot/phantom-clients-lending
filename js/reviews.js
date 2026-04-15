/* ============================================================
   reviews.js — Reviews form with localStorage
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

  /* ── Render all reviews (DOM-only, no innerHTML) ─────── */
  function renderReviews() {
    const grid = document.getElementById('reviews-grid');
    if (!grid) return;

    const userRevs = getUserReviews();
    const allRevs  = [...DEFAULT_REVIEWS, ...userRevs];

    grid.innerHTML = '';

    allRevs.forEach(rev => {
      // Clamp rating to valid range
      const rating = Math.max(0, Math.min(5, parseInt(rev.rating, 10) || 0));
      const stars  = '★'.repeat(rating) + '☆'.repeat(5 - rating);

      const card = document.createElement('div');
      card.className = 'review-card';

      // Header row
      const header = document.createElement('div');
      header.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:12px;';

      const avatar = document.createElement('div');
      avatar.style.cssText =
        'width:38px;height:38px;border-radius:50%;background:rgba(107,28,46,0.3);' +
        'border:1px solid rgba(107,28,46,0.5);display:flex;align-items:center;' +
        'justify-content:center;font-weight:700;color:#fff;font-size:1rem;flex-shrink:0;';
      avatar.textContent = String(rev.name).charAt(0).toUpperCase();

      const meta = document.createElement('div');

      const nameEl = document.createElement('div');
      nameEl.style.cssText = 'font-weight:700;color:#fff;font-size:0.9rem;';
      nameEl.textContent = rev.name;

      const starsEl = document.createElement('div');
      starsEl.className = 'stars';
      starsEl.textContent = stars;

      meta.appendChild(nameEl);
      meta.appendChild(starsEl);
      header.appendChild(avatar);
      header.appendChild(meta);

      // Review text
      const p = document.createElement('p');
      p.style.cssText = 'color:#9CA3AF;font-size:0.825rem;line-height:1.6;';
      p.textContent = rev.text;

      // Date
      const date = document.createElement('div');
      date.style.cssText = 'margin-top:10px;font-size:0.7rem;color:#555;';
      date.textContent = rev.date || '';

      card.appendChild(header);
      card.appendChild(p);
      card.appendChild(date);
      grid.appendChild(card);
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
      notice.style.color  = type === 'success' ? '#4ade80' : '#f87171';
      notice.style.display = 'block';
      setTimeout(() => { notice.style.display = 'none'; }, 3500);
    }
  }

  /* ── Init ───────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    renderReviews();
    initForm();
  });

})();
