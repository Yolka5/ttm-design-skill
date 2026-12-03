/* Show page nav: turns solid once the opening has passed, and runs the phone
   menu sheet. No dependencies. Pair with show.css.

   Markup: header.s-nav[data-s-nav] with a button[data-s-menu] and a
   div.s-nav__sheet[data-s-sheet] holding the links and a button[data-s-close].
   The opening screen gets [data-s-opening]. */
(function () {
  function init() {
    const nav = document.querySelector('[data-s-nav]');
    if (!nav) return;

    /* Solid once the opening has scrolled mostly out of view. */
    const opening = document.querySelector('[data-s-opening]');
    if (opening && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([e]) => {
        nav.dataset.solid = e.intersectionRatio < 0.12 ? '1' : '0';
      }, { threshold: [0, 0.12, 0.5] });
      io.observe(opening);
    } else {
      nav.dataset.solid = '1';
    }

    const menu = nav.querySelector('[data-s-menu]');
    const sheet = document.querySelector('[data-s-sheet]');
    if (!menu || !sheet) return;
    const close = sheet.querySelector('[data-s-close]');
    sheet.setAttribute('role', 'dialog');
    sheet.setAttribute('aria-modal', 'true');
    menu.setAttribute('aria-expanded', 'false');

    const setOpen = (open) => {
      sheet.dataset.open = open ? '1' : '0';
      menu.setAttribute('aria-expanded', String(open));
      document.documentElement.style.overflow = open ? 'hidden' : '';
      if (open) (sheet.querySelector('a, button') || sheet).focus();
      else menu.focus();
    };

    menu.addEventListener('click', () => setOpen(true));
    if (close) close.addEventListener('click', () => setOpen(false));
    sheet.addEventListener('click', (e) => { if (e.target.closest('a')) setOpen(false); });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && sheet.dataset.open === '1') setOpen(false);
    });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

/* Pill switcher, compare sheet and card carousel. */
(function () {
  const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ===== Pill switcher: a sliding thumb, arrow keys, and panels that swap ===== */
  function initSwitch(sw) {
    const tabs = [...sw.querySelectorAll('[role="tab"]')];
    if (!tabs.length) return;
    const thumb = document.createElement('span');
    thumb.className = 's-switch__thumb';
    thumb.setAttribute('aria-hidden', 'true');
    sw.prepend(thumb);
    sw.dataset.ready = '';
    const place = (instant) => {
      const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true') || tabs[0];
      sw.toggleAttribute('data-instant', !!instant || reduced());
      sw.style.setProperty('--x', t.offsetLeft + 'px');
      sw.style.setProperty('--w', t.offsetWidth + 'px');
    };
    const select = (t, focus) => {
      const from = tabs.findIndex((x) => x.getAttribute('aria-selected') === 'true');
      const to = tabs.indexOf(t);
      if (from === to) return;
      tabs.forEach((x) => {
        const on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        const panel = x.getAttribute('aria-controls') && document.getElementById(x.getAttribute('aria-controls'));
        if (panel) panel.hidden = !on;
        if (panel && on && !reduced()) {
          panel.style.setProperty('--from', (to > from ? 40 : -40) + 'px');
          panel.classList.add('is-entering');
          requestAnimationFrame(() => requestAnimationFrame(() => panel.classList.remove('is-entering')));
        }
      });
      place(false);
      if (focus) t.focus();
      sw.dispatchEvent(new CustomEvent('switch', { detail: { tab: t, index: to }, bubbles: true }));
    };
    tabs.forEach((t) => {
      t.tabIndex = t.getAttribute('aria-selected') === 'true' ? 0 : -1;
      t.addEventListener('click', () => select(t));
    });
    sw.addEventListener('keydown', (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: tabs.length - 1 }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      select(tabs[(next + tabs.length) % tabs.length], true);
    });
    place(true);
    addEventListener('resize', () => place(true));
    document.fonts && document.fonts.ready.then(() => place(true));
  }

  /* ===== Compare sheet: a <dialog> opened by any [data-open-sheet] ===== */
  function initSheets() {
    document.querySelectorAll('[data-open-sheet]').forEach((b) => b.addEventListener('click', (e) => {
      const d = document.getElementById(b.dataset.openSheet);
      if (!d || !d.showModal) return;
      e.preventDefault();
      d.showModal();
      document.documentElement.style.overflow = 'hidden';
    }));
    document.querySelectorAll('dialog.s-sheet').forEach((d) => {
      d.addEventListener('close', () => { document.documentElement.style.overflow = ''; });
      d.querySelectorAll('[data-close-sheet]').forEach((b) => b.addEventListener('click', () => d.close()));
      d.addEventListener('click', (e) => { if (e.target === d) d.close(); });
    });
  }

  /* ===== Card carousel: one pill, two arrows, a card at a time ===== */
  function initCarousel(c) {
    const track = c.querySelector('.s-carousel__track');
    const [prev, next] = c.querySelectorAll('.s-arrows button');
    if (!track || !prev || !next) return;
    const step = () => { const card = track.querySelector('.s-card'); return card ? card.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : 300; };
    const sync = () => {
      prev.toggleAttribute('data-end', track.scrollLeft < 4);
      next.toggleAttribute('data-end', track.scrollLeft + track.clientWidth > track.scrollWidth - 4);
    };
    prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: reduced() ? 'auto' : 'smooth' }));
    next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: reduced() ? 'auto' : 'smooth' }));
    track.addEventListener('scroll', () => requestAnimationFrame(sync), { passive: true });
    addEventListener('resize', sync);
    sync();
  }

  function init() {
    document.querySelectorAll('[data-switch]').forEach(initSwitch);
    initSheets();
    document.querySelectorAll('.s-carousel').forEach(initCarousel);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
