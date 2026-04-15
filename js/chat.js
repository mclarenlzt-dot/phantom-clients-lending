/* ============================================================
   chat.js — Discord Support Panel
   ============================================================ */

(function () {
  const btn   = document.getElementById('chat-btn');
  const win   = document.getElementById('chat-window');
  const close = document.getElementById('chat-close');

  if (!btn || !win) return;

  /* ── Toggle open/close ─────────────────────────────────── */
  btn.addEventListener('click', () => {
    win.classList.toggle('open');
  });

  if (close) {
    close.addEventListener('click', () => win.classList.remove('open'));
  }

  /* ── Close on outside click ────────────────────────────── */
  document.addEventListener('click', (e) => {
    if (!win.contains(e.target) && !btn.contains(e.target)) {
      win.classList.remove('open');
    }
  });

})();
