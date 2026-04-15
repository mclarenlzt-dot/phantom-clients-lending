/* ============================================================
   chat.js — Fake Live Support chat widget
   ============================================================ */

(function () {
  const btn    = document.getElementById('chat-btn');
  const win    = document.getElementById('chat-window');
  const msgs   = document.getElementById('chat-messages');
  const input  = document.getElementById('chat-input');
  const send   = document.getElementById('chat-send');
  const close  = document.getElementById('chat-close');

  if (!btn || !win) return;

  /* ── Auto-replies ──────────────────────────────────────── */
  const autoReplies = [
    "Thanks for reaching out! Our team will get back to you shortly. 🚀",
    "Great question! Check our **Guide** section for detailed instructions.",
    "Our clients are updated daily to stay undetected. Stay safe! 🛡️",
    "For Taunahi v4 support, please join our Discord server.",
    "All clients are 100% free. No hidden fees, no subscriptions.",
    "If you experience any issues, try restarting your client. It helps 90% of the time!",
  ];

  let replyIdx = 0;

  /* ── Toggle open/close ─────────────────────────────────── */
  btn.addEventListener('click', () => {
    win.classList.toggle('open');
  });

  if (close) {
    close.addEventListener('click', () => win.classList.remove('open'));
  }

  /* ── Add message to chat ───────────────────────────────── */
  function addMsg(text, who) {
    const div = document.createElement('div');
    div.className = 'chat-msg ' + who;
    div.textContent = text;
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
  }

  /* ── Typing indicator ──────────────────────────────────── */
  function showTyping() {
    const div = document.createElement('div');
    div.className = 'chat-msg bot';
    div.id = 'typing-indicator';
    div.textContent = '● ● ●';
    div.style.opacity = '0.5';
    div.style.fontSize = '0.65rem';
    div.style.letterSpacing = '3px';
    msgs.appendChild(div);
    msgs.scrollTop = msgs.scrollHeight;
    return div;
  }

  /* ── Send message ──────────────────────────────────────── */
  function sendMessage() {
    const text = input.value.trim();
    if (!text) return;

    addMsg(text, 'user');
    input.value = '';

    const typing = showTyping();

    setTimeout(() => {
      typing.remove();
      const reply = autoReplies[replyIdx % autoReplies.length];
      replyIdx++;
      addMsg(reply, 'bot');
    }, 1200 + Math.random() * 800);
  }

  send.addEventListener('click', sendMessage);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

})();
