/* Chalk family: the day scene and the tile field. See references/families/chalk.md.

   <section class="k-day" data-day>
     <article class="k-task" data-time="8:00" data-tools="Till,Email" style="--stage: var(--k-clay)">
       <div class="k-copy"><h3 class="k-h2">…</h3><p class="k-lead">…</p></div>
       <div class="k-stage"><div class="k-ask"><p data-ask>…</p><span class="k-send">…</span></div><div class="k-result">…</div></div>
     </article>
     …
   </section>

   The markup is already complete. On a wide, tall screen with motion allowed, the script pins it
   and the scroll plays each task: type, send, answer, then the next stage slides over. */
(() => {
  const wide = matchMedia('(min-width: 821px) and (min-height: 560px) and (prefers-reduced-motion: no-preference)');
  const clamp = (v) => Math.min(1, Math.max(0, v));
  const span = (p, a, b) => { const t = clamp((p - a) / (b - a)); return t * t * (3 - 2 * t); };

  function initDay(day) {
    const tasks = [...day.querySelectorAll('.k-task')];
    if (!tasks.length) return;
    const asks = tasks.map((t) => t.querySelector('[data-ask]'));
    const full = asks.map((a) => (a ? a.textContent.trim() : ''));
    const tools = [...new Set(tasks.flatMap((t) => (t.dataset.tools || '').split(',').filter(Boolean)))];

    const pin = document.createElement('div'); pin.className = 'k-pin';
    const rail = document.createElement('ol'); rail.className = 'k-rail'; rail.setAttribute('aria-label', 'Jump to a time');
    const dock = document.createElement('ul'); dock.className = 'k-dock'; dock.setAttribute('aria-label', 'Tools in use');
    tasks.forEach((t, i) => {
      const li = document.createElement('li'), b = document.createElement('button');
      b.type = 'button'; b.textContent = t.dataset.time || String(i + 1);
      b.addEventListener('click', () => scrollTo({ top: day.offsetTop + ((i + 0.8) / tasks.length) * (day.offsetHeight - innerHeight), behavior: 'smooth' }));
      li.appendChild(b); rail.appendChild(li);
    });
    tools.forEach((n) => { const li = document.createElement('li'); li.textContent = n; dock.appendChild(li); });
    const peeks = tasks.slice(1).map((t) => { const d = document.createElement('div'); d.className = 'k-peek'; d.setAttribute('aria-hidden', 'true'); d.style.setProperty('--stage', t.style.getPropertyValue('--stage')); return d; });

    let on = false, queued = false;
    function build() {
      on = true; day.classList.add('is-scene'); day.style.setProperty('--n', tasks.length);
      day.appendChild(pin); pin.append(...peeks, ...tasks, rail, dock);
      update();
    }
    function tearDown() {
      on = false; day.classList.remove('is-scene'); day.append(...tasks); pin.remove(); peeks.forEach((p) => p.remove());
      tasks.forEach((t, i) => { t.removeAttribute('inert'); if (asks[i]) asks[i].textContent = full[i]; });
    }
    function update() {
      queued = false;
      if (!on) return;
      const run = day.offsetHeight - innerHeight;
      const p = clamp(-day.getBoundingClientRect().top / run) * tasks.length; // 0 … number of tasks
      const now = Math.min(tasks.length - 1, Math.floor(p));
      tasks.forEach((t, i) => {
        const q = p - i; // 0 … 1 while this task is the current one
        const slide = i ? span(q, -0.22, 0.04) : 1;
        t.style.setProperty('--in', slide.toFixed(4));
        const leaving = i === tasks.length - 1 ? 0 : span(q, 0.8, 0.9);
        t.style.setProperty('--vis', ((i ? span(q, -0.08, 0.08) : 1) * (1 - leaving)).toFixed(4));
        t.style.setProperty('--sent', span(q, 0.42, 0.56).toFixed(4));
        t.style.setProperty('--got', span(q, 0.5, 0.66).toFixed(4));
        if (asks[i]) asks[i].textContent = full[i].slice(0, Math.round(full[i].length * clamp((q - 0.04) / 0.38)));
        t.classList.toggle('is-now', i === now);
        t.toggleAttribute('inert', i !== now);
      });
      const width = tasks[0].querySelector('.k-stage').getBoundingClientRect();
      const host = pin.getBoundingClientRect();
      peeks.forEach((d, i) => {
        const depth = i + 1 - now; // 1 is the very next one
        d.style.opacity = depth > 0 && depth < 4 ? 1 : 0;
        d.style.left = width.left - host.left + depth * 14 + 'px';
        d.style.width = width.width - depth * 28 + 'px';
        d.style.marginTop = -(depth - 1) * 10 + 'px';
        d.style.zIndex = 0;
      });
      [...rail.querySelectorAll('button')].forEach((b, i) => (i === now ? b.setAttribute('aria-current', 'step') : b.removeAttribute('aria-current')));
      const used = p - now > 0.42 ? (tasks[now].dataset.tools || '').split(',') : [];
      [...dock.children].forEach((li) => li.classList.toggle('is-used', used.includes(li.textContent)));
    }
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    wide.addEventListener('change', () => (wide.matches ? build() : tearDown()));
    if (wide.matches) build();
  }

  // the opening's tiles spread as you scroll away, and rest when they are off screen
  function initField(hero) {
    const ask = () => requestAnimationFrame(() => {
      const r = hero.getBoundingClientRect();
      hero.classList.toggle('is-away', r.bottom < 0);
      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) hero.style.setProperty('--spread', clamp(-r.top / r.height).toFixed(4));
    });
    addEventListener('scroll', ask, { passive: true }); ask();
  }

  const init = () => { document.querySelectorAll('[data-day]').forEach(initDay); document.querySelectorAll('.k-hero').forEach(initField); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
