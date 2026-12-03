/* Decision dialog behaviour. No dependencies. Pair with decision.css.

   .decide[data-mood="warn"]   the card; data-mood is its resting state
   [data-mood] on a control    the mood shown while it is hovered or focused
   .decide__badge              gets the icon for the current mood
   .code[data-period][data-offset]  a code row whose ring counts down; click selects

   window.ttmDecide.setRest(card, mood) changes the resting mood after a step. */
(function () {
  const ICONS = {
    warn: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 2.5v4M6 9.3v.1"/></svg>',
    risk: '<svg viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="3.6"/><path d="M3.5 8.5l5-5"/></svg>',
    good: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.8 6.2l2.1 2.1 4.3-4.6"/></svg>',
    rest: '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M6 3.2v3l2 1.3"/></svg>',
  };
  const C = 2 * Math.PI * 9;

  function initCard(card) {
    let rest = card.dataset.mood || 'warn';
    const badge = card.querySelector('.decide__badge');
    const set = (m) => { card.dataset.mood = m; if (badge) badge.innerHTML = ICONS[m] || ''; };
    set(rest);
    card._setRest = (m) => { rest = m; set(m); };

    card.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-mood]'); if (b && b !== card) set(b.dataset.mood); });
    card.addEventListener('pointerout', (e) => { const b = e.target.closest('[data-mood]'); if (b && b !== card && !b.contains(e.relatedTarget)) set(rest); });
    card.addEventListener('focusin', (e) => { const b = e.target.closest('[data-mood]'); set(b && b !== card ? b.dataset.mood : rest); });
    card.addEventListener('focusout', (e) => { if (!card.contains(e.relatedTarget)) set(rest); });

    const rows = [...card.querySelectorAll('.code')];
    rows.forEach((row) => {
      const left = row.querySelector('.ring__left');
      if (left) left.style.strokeDasharray = C;
      row.addEventListener('click', () => rows.forEach((r) => r.setAttribute('aria-pressed', String(r === row))));
    });
    if (!rows.some((r) => r.dataset.period)) return;
    const last = rows.map(() => -1);
    const fresh = () => { const n = String(Math.floor(Math.random() * 1e6)).padStart(6, '0'); return n.slice(0, 3) + ' ' + n.slice(3); };
    const tick = () => {
      const now = Date.now() / 1000;
      rows.forEach((row, i) => {
        const period = +row.dataset.period || 30, at = now + (+row.dataset.offset || 0);
        const left = row.querySelector('.ring__left');
        if (left) left.style.strokeDashoffset = (C * (at % period) / period).toFixed(2);
        const cycle = Math.floor(at / period);
        if (last[i] !== -1 && cycle !== last[i] && row.dataset.live !== 'false') {
          const num = row.querySelector('.code__num');
          num.classList.add('is-new');
          num.textContent = fresh();
          requestAnimationFrame(() => requestAnimationFrame(() => num.classList.remove('is-new')));
        }
        last[i] = cycle;
      });
    };
    tick();
    setInterval(tick, 250);
  }

  function init() { document.querySelectorAll('.decide').forEach(initCard); }
  window.ttmDecide = { init, setRest: (card, mood) => card._setRest && card._setRest(mood) };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
