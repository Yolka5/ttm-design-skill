/* Moves kit. Wires the parts in moves.css. No dependencies.
   Everything starts itself on DOMContentLoaded; call Moves.play(el) to run the moves
   inside an element by hand (stories do this when a screen becomes active).
   Every move checks reduced motion and jumps to its final state. */

(function () {
  'use strict';

  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg';

  // ---------- small helpers ----------

  function rng(seed) {
    // mulberry32: the same seed always draws the same edge or mark
    let a = typeof seed === 'number' ? seed : hash(String(seed));
    return function () {
      a |= 0; a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }
  function hash(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h; }
  function svg(tag, attrs) { const el = document.createElementNS(NS, tag); for (const k in attrs) el.setAttribute(k, attrs[k]); return el; }
  const ease = {
    out: (t) => 1 - Math.pow(1 - t, 3),
    expo: (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t)),
    inOut: (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    // B-Egg's loader: fast, a hesitation in the middle, fast again
    stutter: (t) => {
      const k = [[0, 0], [0.24, 0.44], [0.4, 0.54], [0.52, 0.58], [0.72, 0.83], [1, 1]];
      for (let i = 1; i < k.length; i++) {
        if (t <= k[i][0]) { const [x0, y0] = k[i - 1], [x1, y1] = k[i]; const u = (t - x0) / (x1 - x0); return y0 + (y1 - y0) * (u * u * (3 - 2 * u)); }
      }
      return 1;
    },
  };
  function tween(dur, fn, easing, done) {
    if (reduce || dur <= 0) { fn(1); done && done(); return; }
    const t0 = performance.now();
    function step(now) {
      const t = Math.min(1, (now - t0) / dur);
      fn(easing(t), t);
      if (t < 1) requestAnimationFrame(step); else done && done();
    }
    requestAnimationFrame(step);
  }

  // ---------- in view: run each element's move once ----------

  const handlers = [];
  function on(selector, run) { handlers.push({ selector, run }); }

  const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { io.unobserve(e.target); fire(e.target); } });
  }, { threshold: 0.25, rootMargin: '0px 0px -5% 0px' }) : null;

  function fire(el) {
    if (el.__moved) return; el.__moved = true;
    handlers.forEach((h) => { if (el.matches(h.selector)) h.run(el); });
  }
  function watch(root) {
    const all = handlers.map((h) => h.selector).join(',');
    root.querySelectorAll(all).forEach((el) => {
      if (el.closest('.m-story')) return; // stories run their own
      if (io && !reduce) io.observe(el); else fire(el);
    });
  }
  function play(root) {
    const all = handlers.map((h) => h.selector).join(',');
    if (root.matches && root.matches(all)) fire(root);
    root.querySelectorAll(all).forEach(fire);
  }

  // ---------- reveal, stagger, pop, write, drop ----------

  on('[data-reveal],[data-pop],[data-write]', (el) => el.classList.add('is-in'));
  function prepWrite(el) { if (el.querySelector('.m-write')) return; const s = document.createElement('span'); s.className = 'm-write'; while (el.firstChild) s.appendChild(el.firstChild); el.appendChild(s); }
  on('[data-stagger]', (el) => {
    const gap = parseFloat(el.dataset.stagger) || 90;
    [...el.children].forEach((c, i) => { c.style.transitionDelay = (i * gap) / 1000 + 's'; });
    el.classList.add('is-in');
  });
  on('[data-drop]', (el) => {
    el.classList.add('is-in');
    if (el.hasAttribute('data-sparkle')) setTimeout(() => sparkle(el), ((parseFloat(getComputedStyle(el).getPropertyValue('--m-delay')) || 0) + 0.6) * 1000);
  });

  // ---------- shaped section edges ----------

  const edges = {
    // soft liquid wave, a few uneven bumps (yolk, sauce, milk)
    wave(r, w, h) {
      const n = 3 + Math.floor(r() * 3);
      let d = `M0 ${h} L0 ${h * (0.45 + r() * 0.3)}`;
      for (let i = 1; i <= n; i++) {
        const x = (w * i) / n, cx1 = x - (w / n) * (0.66 + r() * 0.1), cx2 = x - (w / n) * (0.33 - r() * 0.1);
        d += ` C${cx1} ${h * (0.05 + r() * 0.3)} ${cx2} ${h * (0.55 + r() * 0.4)} ${x} ${h * (0.3 + r() * 0.4)}`;
      }
      return d + ` L${w} ${h} Z`;
    },
    // drips hanging down from the section above into this one (paint, sauce, honey).
    // Drawn inside the top of this section, in the colour of the section above, at real
    // pixel size so the drips keep their shape at every width. Real sauce does not drip in a
    // row: the band sags in slow lumps, most drips are short sags, a few run long with a thin
    // neck and a heavy round bead at the end, and now and then a drop has fallen loose.
    drip(r, w, h, room) {
      const max = Math.min(h, room || h), y0 = h * 0.16;
      const sag = (x) => y0 + Math.sin(x / 170 + r.p1) * h * 0.035 + Math.sin(x / 61 + r.p2) * h * 0.015;
      r.p1 = r() * 6; r.p2 = r() * 6;
      const pts = []; let x = 10 + r() * 60;
      while (x < w - 30) {
        const long = r() < 0.42, dw = long ? 13 + r() * 17 : 34 + r() * 46;
        const dl = long ? Math.max(y0 + dw * 2.2, max * (0.42 + r() * 0.58) - 4) : y0 + 8 + r() * 18;
        pts.push({ x, dw, dl, long, loose: long && r() < 0.28 });
        x += dw + (r() < 0.3 ? 14 + r() * 40 : 70 + r() * 170); // drips gather in loose clusters
      }
      let d = `M0 0 L0 ${sag(0).toFixed(1)}`, beads = '';
      const f = (n) => n.toFixed(1);
      pts.forEach(({ x, dw, dl, long, loose }) => {
        const by = sag(x), sh = long ? dw * 0.9 : dw * 0.3; // shoulder: where the drip leaves the band
        d += ` L${f(x - sh)} ${f(sag(x - sh))}`;
        if (!long) { // a soft sag
          d += ` C${f(x + dw * 0.1)} ${f(by)} ${f(x + dw * 0.05)} ${f(dl)} ${f(x + dw / 2)} ${f(dl)} C${f(x + dw * 0.95)} ${f(dl)} ${f(x + dw * 0.9)} ${f(by)} ${f(x + dw + sh)} ${f(sag(x + dw + sh))}`;
          return;
        }
        const neck = dw * (0.55 + r() * 0.15), nx = x + (dw - neck) / 2, bead = dw * 0.5, cy = dl - bead;
        d += ` C${f(x)} ${f(by)} ${f(nx)} ${f(by + dw * 0.35)} ${f(nx)} ${f(by + dw * 1.1)}`; // left shoulder into the neck
        d += ` C${f(nx)} ${f(cy - bead * 1.6)} ${f(x + dw * 0.5 - bead)} ${f(cy - bead * 1.1)} ${f(x + dw * 0.5 - bead)} ${f(cy)}`; // neck swells into the bead
        d += ` A${f(bead)} ${f(bead * 1.04)} 0 0 0 ${f(x + dw * 0.5 + bead)} ${f(cy)}`; // round bead
        d += ` C${f(x + dw * 0.5 + bead)} ${f(cy - bead * 1.1)} ${f(nx + neck)} ${f(cy - bead * 1.6)} ${f(nx + neck)} ${f(by + dw * 1.1)}`;
        d += ` C${f(nx + neck)} ${f(by + dw * 0.35)} ${f(x + dw)} ${f(by)} ${f(x + dw + sh)} ${f(sag(x + dw + sh))}`;
        if (loose && dl + dw * 1.6 < max) { // a drop that has fallen loose
          const rr = bead * (0.45 + r() * 0.2), dy = dl + rr + 6 + r() * 14, dx = x + dw / 2;
          beads += ` M${f(dx - rr)} ${f(dy)} C${f(dx - rr)} ${f(dy - rr * 1.2)} ${f(dx)} ${f(dy - rr * 2)} ${f(dx)} ${f(dy - rr * 2)} C${f(dx)} ${f(dy - rr * 2)} ${f(dx + rr)} ${f(dy - rr * 1.2)} ${f(dx + rr)} ${f(dy)} A${f(rr)} ${f(rr)} 0 0 1 ${f(dx - rr)} ${f(dy)} Z`;
        }
      });
      return d + ` L${w} ${f(sag(w))} L${w} 0 Z` + beads;
    },
    // a long single swoop (a pour of oil, coffee, cream)
    pour(r, w, h) {
      const a = 0.15 + r() * 0.2, b = 0.7 + r() * 0.2;
      return `M0 ${h} L0 ${h * b} C${w * 0.3} ${h * (b + 0.15)} ${w * 0.55} ${h * a} ${w} ${h * (a + 0.1)} L${w} ${h} Z`;
    },
    // torn paper: a slow wander with fine, uneven fibres along it
    torn(r, w, h) {
      let d = `M0 ${h} L0 ${h * 0.6}`, x = 0, base = h * 0.6;
      while (x < w) {
        x += 3 + r() * 11;
        base = Math.max(h * 0.4, Math.min(h * 0.8, base + (r() - 0.5) * h * 0.07));
        d += ` L${Math.min(x, w).toFixed(1)} ${(base + (r() - 0.5) * h * 0.09).toFixed(1)}`;
      }
      return d + ` L${w} ${h} Z`;
    },
    // dry brush: a ragged band edge with a few thin bristle streaks
    brush(r, w, h) {
      let d = `M0 ${h} L0 ${h * 0.5}`, x = 0;
      while (x < w) { x += 3 + r() * 14; const y = h * (0.35 + r() * 0.3 + Math.sin(x / w * Math.PI * 2) * 0.08); d += ` L${Math.min(x, w)} ${y}`; }
      d += ` L${w} ${h} Z`;
      // bristle streaks: thin tapered slivers just above the band, fading out to a point
      for (let i = 0; i < 9; i++) { const sx = r() * w, sw = 40 + r() * 160, sy = h * (0.3 + r() * 0.12), th = 1.5 + r() * 2.5; d += ` M${sx.toFixed(1)} ${(sy + th).toFixed(1)} Q${(sx + sw * 0.5).toFixed(1)} ${(sy - th * 0.4).toFixed(1)} ${(sx + sw).toFixed(1)} ${(sy + th * 0.2).toFixed(1)} Q${(sx + sw * 0.5).toFixed(1)} ${(sy + th * 0.9).toFixed(1)} ${sx.toFixed(1)} ${(sy + th * 1.6).toFixed(1)} Z`; }
      return d;
    },
    // a boat's wake: a wave with a thin foam line above it
    wake(r, w, h) { return edges.wave(r, w, h); },
    // tyre tread: a row of chunky slanted blocks, like the print a truck tyre leaves in mud
    tread(r, w, h) {
      const base = h * 0.62, top = h * 0.18, bw = Math.max(34, Math.min(58, w / 26)), gap = bw * 0.36, lean = bw * 0.42;
      let d = `M0 ${h} L0 ${base}`, x = -lean + r() * gap;
      const f = (n) => n.toFixed(1);
      while (x < w + lean) {
        const t = top + (r() - 0.5) * h * 0.05; // worn rubber: blocks are not all the same height
        d += ` L${f(x)} ${f(base)} L${f(x + lean)} ${f(t)} L${f(x + lean + bw)} ${f(t)} L${f(x + bw)} ${f(base)}`;
        x += bw + gap;
      }
      return d + ` L${w} ${f(base)} L${w} ${h} Z`;
    },
    // a straight horizon with a slight curve of the earth
    horizon(r, w, h) { return `M0 ${h} L0 ${h * 0.7} Q${w / 2} ${h * 0.15} ${w} ${h * 0.7} L${w} ${h} Z`; },
  };

  function drawEdge(section, i) {
    const kind = section.dataset.edge in edges ? section.dataset.edge : 'wave';
    const s = svg('svg', { class: 'm-edge', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    const prev = section.previousElementSibling;
    const fill = section.dataset.edgeColor || (kind === 'drip' && prev ? getComputedStyle(prev).backgroundColor : getComputedStyle(section).backgroundColor);
    if (kind === 'drip') { s.style.bottom = 'auto'; s.style.top = '-1px'; s.style.height = 'var(--edge-h, clamp(70px, 9vw, 130px))'; }
    if (section.dataset.edgeFlip !== undefined) s.classList.add('m-edge--bottom');
    section.prepend(s);
    let lastW = 0;
    function draw() {
      // draw at the real pixel size, so shapes are never stretched on wide screens
      const w = Math.round(section.clientWidth) || 1440, h = Math.round(s.getBoundingClientRect().height) || 110;
      if (Math.abs(w - lastW) < 24) return; lastW = w;
      let room = h;
      if (kind === 'drip') { // drips never run into the section's text
        const top = section.getBoundingClientRect().top;
        [...section.children].forEach((c) => { if (c !== s && c.offsetHeight && !/absolute|fixed/.test(getComputedStyle(c).position)) room = Math.min(room, c.getBoundingClientRect().top - top - 14); });
        room = Math.max(room, h * 0.4);
      }
      s.setAttribute('viewBox', `0 0 ${w} ${h}`);
      s.textContent = '';
      const r = rng(section.dataset.edgeSeed || kind + i);
      s.appendChild(svg('path', { d: edges[kind](r, w, h, room), fill, 'fill-rule': kind === 'drip' ? 'nonzero' : 'evenodd' }));
      if (kind === 'wake') s.appendChild(svg('path', { d: edges.wave(rng((section.dataset.edgeSeed || i) + 'f'), w, h).replace(/ L[\d.]+ [\d.]+ Z$/, ''), fill: 'none', stroke: section.dataset.edgeFoam || 'rgba(255,255,255,.7)', 'stroke-width': 2, transform: 'translate(0 -10)' }));
    }
    draw();
    if (window.ResizeObserver) new ResizeObserver(draw).observe(section);
  }

  // ---------- hand marks on words ----------

  function markPath(kind, w, h, r, fs, H) {
    const j = () => (r() - 0.5) * 3; // the hand is never steady
    if (kind === 'circle') {
      // A loop drawn round the words, the way a pen does it: it starts at the top a little
      // left of centre, goes round once, and overshoots past the start, a touch higher.
      // Sized from the font, not the line box, so tall line-heights do not stretch it.
      fs = fs || H; const cx = w / 2, cy = H / 2 + fs * 0.05;
      const rx = w / 2 + fs * 0.38 + 5, ry = fs * 0.7 + 3, tilt = (r() - 0.5) * 0.06;
      const start = -Math.PI / 2 - 0.5 - r() * 0.3, turn = Math.PI * 2 + 0.35 + r() * 0.25;
      let d = '';
      for (let a = 0; a <= turn; a += 0.08) {
        const t = start + a, grow = 1 + (a / turn) * 0.07, wob = 1 + Math.sin(a * 1.7 + 1) * 0.025;
        let x = Math.cos(t) * rx * wob * grow, y = Math.sin(t) * ry * wob * grow - (a / turn) * fs * 0.08;
        const xr = x * Math.cos(tilt) - y * Math.sin(tilt), yr = x * Math.sin(tilt) + y * Math.cos(tilt);
        d += (d ? ' L' : 'M') + (cx + xr).toFixed(1) + ' ' + (cy + yr).toFixed(1);
      }
      return d;
    }
    if (kind === 'wavy') {
      let d = `M-2 ${h + 4}`; const n = Math.max(4, Math.round(w / 14));
      for (let i = 1; i <= n; i++) { const x = (w * i) / n; d += ` Q${x - w / n / 2} ${h + 4 + (i % 2 ? -4 : 4)} ${x} ${h + 4}`; }
      return d;
    }
    if (kind === 'arrow') {
      const sx = -38, sy = h + 26;
      return `M${sx} ${sy} C${sx + 10} ${h + 4} ${-20} ${h / 2 + 4} ${-6} ${h / 2} M${-16} ${h / 2 - 7} L${-5} ${h / 2} L${-15} ${h / 2 + 7}`;
    }
    if (kind === 'scribble') {
      return `M-3 ${h * 0.72 + j()} C${w * 0.3} ${h * 0.6 + j()} ${w * 0.7} ${h * 0.8 + j()} ${w + 4} ${h * 0.66 + j()} M${w * 0.06} ${h * 0.86 + j()} C${w * 0.4} ${h * 0.74 + j()} ${w * 0.7} ${h * 0.92 + j()} ${w - 2} ${h * 0.8 + j()}`;
    }
    // underline: slightly rising, overshooting at the end
    return `M-4 ${h + 3 + j()} C${w * 0.3} ${h + 5 + j()} ${w * 0.65} ${h + 1 + j()} ${w + 6} ${h - 1 + j()}`;
  }

  function buildMark(el, i) {
    const kind = el.dataset.mark || 'underline', pad = 60;
    const s = svg('svg', { 'aria-hidden': 'true' });
    if (el.dataset.pen) s.style.setProperty('--pen', el.dataset.pen);
    const path = svg('path', {}); s.appendChild(path); el.appendChild(s);
    function fit() {
      const w = el.offsetWidth, H = el.offsetHeight, fs = parseFloat(getComputedStyle(el).fontSize);
      if (!w || (w === el.__mw && H === el.__mh)) return; el.__mw = w; el.__mh = H;
      s.setAttribute('width', w + pad * 2); s.setAttribute('height', H + pad * 2);
      s.setAttribute('viewBox', `${-pad} ${-pad} ${w + pad * 2} ${H + pad * 2}`);
      s.style.left = -pad + 'px'; s.style.top = -pad + 'px';
      path.setAttribute('d', markPath(kind, w, H * 0.82, rng(el.textContent + i), fs, H));
      if (el.hasAttribute('data-scrub-draw')) { dispatchEvent(new Event('resize')); return; } // the scene redraws it
      if (path.style.strokeDasharray) { // already prepared: refit the dash to the new length
        const len = path.getTotalLength(); path.style.strokeDasharray = len + ' ' + len;
        if (!el.__moved && !reduce) path.style.strokeDashoffset = len;
      }
    }
    fit();
    // web fonts change the width of the words after first paint, so measure again
    if (document.fonts) document.fonts.ready.then(fit);
    if (window.ResizeObserver) new ResizeObserver(fit).observe(el);
    if (!el.hasAttribute('data-scrub-draw')) el.setAttribute('data-draw', el.dataset.drawDelay || '200');
  }

  // ---------- drawings that draw themselves ----------

  function prepDraw(el) {
    const parts = el.querySelectorAll('path, line, polyline, circle, ellipse, rect');
    parts.forEach((p) => {
      if (p.closest('.m-breathe,.m-flicker')) return;
      let len = 0; try { len = p.getTotalLength(); } catch (e) { return; }
      if (!len) return;
      p.style.strokeDasharray = len + ' ' + len;
      p.style.strokeDashoffset = reduce ? 0 : len;
    });
  }
  on('[data-draw]', (el) => {
    const delay = parseFloat(el.getAttribute('data-draw')) || 0;
    const per = parseFloat(el.dataset.drawDur) || (el.classList.contains('m-mark') ? 800 : 550);
    const gap = parseFloat(el.dataset.drawGap) || 80;
    const parts = [...el.querySelectorAll('path, line, polyline, circle, ellipse, rect')].filter((p) => p.style.strokeDasharray);
    parts.forEach((p, i) => {
      p.style.transition = `stroke-dashoffset ${per}ms cubic-bezier(.45,0,.2,1) ${delay + i * gap}ms`;
      requestAnimationFrame(() => (p.style.strokeDashoffset = 0));
    });
  });

  // ---------- rolling numbers, sweep, colour that follows ----------

  on('[data-count]', (el) => {
    const to = parseFloat(el.dataset.count);
    const from = parseFloat(el.dataset.countFrom || 0);
    const dec = parseInt(el.dataset.decimals || 0, 10);
    const dur = parseFloat(el.dataset.duration || 1400);
    const fmt = new Intl.NumberFormat(el.dataset.locale || undefined, { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const follow = el.dataset.follow ? document.querySelector(el.dataset.follow) || el.closest(el.dataset.follow) : null;
    const pre = el.dataset.prefix || '', post = el.dataset.suffix || '';
    let last = from;
    // reserve the final width so the line does not jump while counting (measured, not guessed)
    if (!el.style.minWidth) { el.textContent = pre + fmt.format(to) + post; if (getComputedStyle(el).display === 'inline') el.style.display = 'inline-block'; el.style.minWidth = Math.ceil(el.getBoundingClientRect().width) + 'px'; el.style.textAlign = el.style.textAlign || 'left'; }
    tween(dur, (k) => {
      const v = from + (to - from) * k;
      el.textContent = pre + fmt.format(v) + post;
      const speed = Math.abs(v - last) / Math.max(1, Math.abs(to - from)) * 60;
      el.style.setProperty('--m-blur', Math.min(3, speed * 12).toFixed(2) + 'px');
      last = v;
      if (follow) follow.style.setProperty('--p', k.toFixed(3));
    }, ease.expo, () => {
      el.style.setProperty('--m-blur', '0px');
      if (el.classList.contains('m-sweep')) el.classList.add('is-swept');
      if (el.hasAttribute('data-sparkle')) sparkle(el);
    });
  });

  // ---------- word swap ----------

  function initCycle(el) {
    const words = el.dataset.cycle.split('|');
    const pens = (el.dataset.cycleColors || '').split('|');
    el.classList.add('m-cycle');
    el.textContent = '';
    const spans = words.map((w, i) => { const s = document.createElement('span'); s.textContent = w; if (pens[i]) s.style.color = pens[i]; if (i) s.setAttribute('aria-hidden', 'true'); el.appendChild(s); return s; });
    let i = 0, paused = false;
    const size = () => { el.style.width = spans[i].offsetWidth + 'px'; };
    requestAnimationFrame(size);
    if (reduce || words.length < 2) return;
    el.addEventListener('mouseenter', () => (paused = true));
    el.addEventListener('mouseleave', () => (paused = false));
    setInterval(() => {
      if (paused || document.hidden) return;
      const old = spans[i]; i = (i + 1) % spans.length; const nw = spans[i];
      old.classList.add('is-out'); old.setAttribute('aria-hidden', 'true');
      nw.classList.remove('is-out'); nw.removeAttribute('aria-hidden');
      size();
      setTimeout(() => old.classList.remove('is-out'), 500);
    }, parseFloat(el.dataset.cycleEvery) || 2400);
  }

  // ---------- glow fields and texture inside cards ----------

  const glowSets = {
    ember: ['#E8412C', '#F5862E', '#F7C35B'], ocean: ['#1C5FD4', '#3BA3F0', '#9AD8FF'], violet: ['#5B3FD0', '#9B7BF2', '#D9C8FF'],
    coral: ['#F0604F', '#F6A091', '#FFD9CF'], mint: ['#2FA86A', '#8ED88F', '#E3F6B8'], dawn: ['#F59E7B', '#F6D365', '#BFE3C3'],
    teal: ['#0E4F55', '#1F8A80', '#7FD1C3'], gold: ['#B87A00', '#E9A90C', '#FFD66B'], night: ['#1B1F4A', '#3C3A8F', '#7A6CF0'],
  };
  function initGlow(el, idx) {
    const set = (el.dataset.glow || 'ocean').split(',').map((s) => s.trim());
    const colours = set.length === 1 && glowSets[set[0]] ? glowSets[set[0]] : set;
    const shape = el.dataset.shape || 'blobs';
    const r = rng(el.dataset.seed || 'g' + idx);
    const n = parseInt(el.dataset.blobs || (shape === 'cells' ? 7 : shape === 'mist' ? 3 : 4), 10);
    el.classList.add('m-glow');
    if (el.dataset.base) { el.style.background = el.dataset.base; el.style.setProperty('--glow-base', el.dataset.base); }
    for (let i = 0; i < n; i++) {
      const b = document.createElement('i');
      b.className = 'm-glow__blob';
      const c = colours[i % colours.length];
      let size = 45 + r() * 55, blur = 30 + r() * 40;
      if (shape === 'cells') {
        // a donut: lighter rim, darker dip in the middle, like a red blood cell seen from above
        size = 14 + r() * 26; blur = r() < 0.35 ? 1 + r() * 3 : 8 + r() * 22;
        b.style.background = `radial-gradient(circle at 50% 50%, color-mix(in oklab, ${c} 82%, #000) 0 18%, ${c} 40%, color-mix(in oklab, ${c} 88%, #fff) 52%, transparent 68%)`;
        b.style.opacity = (0.55 + r() * 0.4).toFixed(2);
      } else if (shape === 'discs') {
        size = 20 + r() * 30; blur = 4 + r() * 18;
        b.style.background = `radial-gradient(circle, ${c} 0 45%, transparent 70%)`;
      } else if (shape === 'mist') {
        size = 70 + r() * 60; blur = 50 + r() * 40;
        b.style.background = `radial-gradient(ellipse 60% 35% at 50% 50%, ${c}, transparent 70%)`;
      } else {
        b.style.background = `radial-gradient(circle, ${c} 0 30%, transparent 70%)`;
      }
      b.style.width = b.style.height = size + '%';
      b.style.aspectRatio = '1';
      b.style.height = 'auto';
      b.style.left = r() * 100 - size / 2 + '%';
      b.style.top = r() * 100 - size / 2 + '%';
      b.style.setProperty('--b', blur.toFixed(0) + 'px');
      b.style.setProperty('--d', (20 + r() * 20).toFixed(0) + 's');
      b.style.setProperty('--dl', (-r() * 30).toFixed(1) + 's');
      b.style.setProperty('--dx', ((r() - 0.5) * 24).toFixed(0) + '%');
      b.style.setProperty('--dy', ((r() - 0.5) * 20).toFixed(0) + '%');
      el.appendChild(b);
    }
  }

  // ---------- underglow: colours read from a picture ----------

  // Returns the two strongest colours of an image as [r,g,b] arrays, or null when the
  // picture comes from another site without CORS (the browser will not let us read it).
  function pictureColours(img) {
    const n = 32, c = document.createElement('canvas'); c.width = c.height = n;
    const x = c.getContext('2d', { willReadFrequently: true });
    let d; try { x.drawImage(img, 0, 0, n, n); d = x.getImageData(0, 0, n, n).data; } catch (e) { return null; }
    const bins = Array.from({ length: 12 }, () => ({ w: 0, r: 0, g: 0, b: 0 }));
    for (let i = 0; i < d.length; i += 4) {
      const r = d[i] / 255, g = d[i + 1] / 255, b = d[i + 2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), s = mx ? (mx - mn) / mx : 0;
      if (mx < 0.12) continue; // near black says nothing about the colour
      let h = 0; if (mx !== mn) h = mx === r ? ((g - b) / (mx - mn)) % 6 : mx === g ? (b - r) / (mx - mn) + 2 : (r - g) / (mx - mn) + 4;
      const k = bins[((Math.round(h * 2) % 12) + 12) % 12], w = 0.05 + s * s * mx; // vivid, bright pixels count most
      k.w += w; k.r += d[i] * w; k.g += d[i + 1] * w; k.b += d[i + 2] * w;
    }
    const top = bins.filter((k) => k.w).sort((a, b) => b.w - a.w);
    if (!top.length) return null;
    const rgb = (k) => [k.r / k.w, k.g / k.w, k.b / k.w];
    const first = rgb(top[0]); const second = top[1] && top[1].w > top[0].w * 0.12 ? rgb(top[1]) : first;
    return [first, second];
  }
  // Lift a colour so it glows: more saturation, never muddy, never white.
  function glowColour([r, g, b], alpha) {
    const mx = Math.max(r, g, b), mn = Math.min(r, g, b), mid = (mx + mn) / 2, boost = 1.35;
    const f = (v) => Math.max(0, Math.min(255, mid + (v - mid) * boost)) * (mx < 110 ? 110 / Math.max(mx, 1) : 1);
    return 'rgba(' + [f(r), f(g), f(b)].map((v) => Math.round(Math.min(v, 245))).join(',') + ',' + alpha + ')';
  }
  function initUnderglow(el) {
    const img = el.matches('img') ? el : el.querySelector(el.dataset.underglow || 'img');
    if (!img) return;
    const targets = [el, ...(el.dataset.underglowOn ? document.querySelectorAll(el.dataset.underglowOn) : [])];
    targets.slice(1).forEach((t) => t.setAttribute('data-underglow-tinted', ''));
    const a = parseFloat(el.dataset.underglowAlpha || '0.75');
    function read() {
      const cols = pictureColours(img); if (!cols) return;
      const c1 = glowColour(cols[0], a), c2 = glowColour(cols[1], a * 0.85), solid = glowColour(cols[0], 1);
      targets.forEach((t) => { t.style.setProperty('--ug-1', c1); t.style.setProperty('--ug-2', c2); t.style.setProperty('--ug-solid', solid); });
      el.dispatchEvent(new CustomEvent('underglow', { detail: { colours: cols, glow: [c1, c2], solid } }));
    }
    img.addEventListener('load', read); // runs again whenever the src changes (next track)
    if (img.complete && img.naturalWidth) read();
  }

  // ---------- touch light ----------

  function initTouchLight(el) {
    let tx = 50, ty = 50, x = 50, y = 50, raf = 0;
    function loop() { x += (tx - x) * 0.15; y += (ty - y) * 0.15; el.style.setProperty('--mx', x + '%'); el.style.setProperty('--my', y + '%'); if (Math.abs(tx - x) + Math.abs(ty - y) > 0.1) raf = requestAnimationFrame(loop); else raf = 0; }
    el.addEventListener('pointermove', (e) => {
      const b = el.getBoundingClientRect(); tx = ((e.clientX - b.left) / b.width) * 100; ty = ((e.clientY - b.top) / b.height) * 100;
      el.style.setProperty('--tl-on', 1); if (!raf && !reduce) raf = requestAnimationFrame(loop);
      if (reduce) { el.style.setProperty('--mx', tx + '%'); el.style.setProperty('--my', ty + '%'); }
    });
    el.addEventListener('pointerleave', () => el.style.setProperty('--tl-on', 0));
  }

  // ---------- tab bar with a sliding pill ----------

  function initTabbar(bar) {
    const pill = document.createElement('span'); pill.className = 'm-tabbar__pill'; bar.prepend(pill);
    const tabs = [...bar.querySelectorAll('button')];
    bar.setAttribute('role', 'tablist');
    function select(t, focus) {
      tabs.forEach((b) => { b.setAttribute('role', 'tab'); b.setAttribute('aria-selected', b === t ? 'true' : 'false'); b.tabIndex = b === t ? 0 : -1; });
      pill.style.width = t.offsetWidth + 'px';
      pill.style.transform = `translateX(${t.offsetLeft}px)`;
      if (focus) t.focus();
      bar.dispatchEvent(new CustomEvent('tabchange', { detail: { index: tabs.indexOf(t), tab: t }, bubbles: true }));
    }
    tabs.forEach((t) => t.addEventListener('click', () => select(t)));
    bar.addEventListener('keydown', (e) => {
      const i = tabs.findIndex((t) => t.getAttribute('aria-selected') === 'true');
      if (e.key === 'ArrowRight') select(tabs[(i + 1) % tabs.length], true);
      if (e.key === 'ArrowLeft') select(tabs[(i - 1 + tabs.length) % tabs.length], true);
    });
    const start = tabs.find((t) => t.getAttribute('aria-selected') === 'true') || tabs[0];
    requestAnimationFrame(() => { pill.style.transition = 'none'; select(start); requestAnimationFrame(() => (pill.style.transition = '')); });
    addEventListener('resize', () => { const t = tabs.find((b) => b.getAttribute('aria-selected') === 'true'); if (t) { pill.style.width = t.offsetWidth + 'px'; pill.style.transform = `translateX(${t.offsetLeft}px)`; } });
  }

  // ---------- sheet that rises from its trigger ----------

  // The backdrop and the scene that falls back are found next to the sheet, so a sheet inside a
  // phone frame stays inside it (give the frame's screen `transform: translateZ(0)` so fixed parts sit in it).
  function sceneFor(sheet) { return sheet.parentElement.querySelector(':scope > .m-scene') || document.querySelector('.m-scene'); }
  function backdropFor(sheet) {
    let b = sheet.parentElement.querySelector(':scope > .m-backdrop');
    if (!b) { b = document.createElement('div'); b.className = 'm-backdrop'; b.style.display = 'none'; sheet.parentElement.appendChild(b); }
    return b;
  }
  function openSheet(sheet, from) {
    const backdrop = backdropFor(sheet);
    const scene = sceneFor(sheet);
    sheet.hidden = false; sheet.setAttribute('role', sheet.getAttribute('role') || 'dialog'); sheet.setAttribute('aria-modal', 'true');
    if (from) { const b = from.getBoundingClientRect(); sheet.style.transformOrigin = `${b.left + b.width / 2 - sheet.getBoundingClientRect().left}px 100%`; }
    backdrop.style.display = 'block';
    requestAnimationFrame(() => { backdrop.classList.add('is-open'); sheet.classList.add('is-open'); scene && scene.classList.add('is-behind'); });
    sheet.__from = from;
    const close = () => closeSheet(sheet, from);
    backdrop.onclick = close;
    sheet.__esc = (e) => { if (e.key === 'Escape') close(); };
    document.addEventListener('keydown', sheet.__esc);
    const f = sheet.querySelector('button, [href], input, textarea, select'); f && setTimeout(() => f.focus(), 50);
  }
  function closeSheet(sheet, from) {
    const backdrop = backdropFor(sheet);
    from = from || sheet.__from;
    sheet.classList.remove('is-open'); backdrop.classList.remove('is-open');
    const scene = sceneFor(sheet); scene && scene.classList.remove('is-behind');
    document.removeEventListener('keydown', sheet.__esc);
    setTimeout(() => { sheet.hidden = true; backdrop.style.display = 'none'; }, 430);
    from && from.focus();
    sheet.dispatchEvent(new CustomEvent('sheetclose', { bubbles: true }));
  }

  // ---------- morph: one element turns into another (input into bubble) ----------

  function morph(fromEl, toEl, dur) {
    dur = dur || 420;
    const a = fromEl.getBoundingClientRect(), b = toEl.getBoundingClientRect();
    if (reduce) return;
    toEl.animate([
      { transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})`, opacity: 0.6, borderRadius: getComputedStyle(fromEl).borderRadius },
      { transform: 'none', opacity: 1 },
    ], { duration: dur, easing: 'cubic-bezier(.32,.72,0,1)' });
  }

  // ---------- sparkles ----------

  function sparkle(el, n) {
    if (reduce) return;
    n = n || parseInt(el.dataset.sparkle, 10) || 4;
    const host = el.offsetParent || el.parentElement;
    const b = el.getBoundingClientRect(), hb = host.getBoundingClientRect();
    const r = rng(Math.random() * 1e9);
    for (let i = 0; i < n; i++) {
      const s = svg('svg', { class: 'm-spark', viewBox: '0 0 20 20', 'aria-hidden': 'true' });
      s.appendChild(svg('path', { d: 'M10 0 C11 7 13 9 20 10 C13 11 11 13 10 20 C9 13 7 11 0 10 C7 9 9 7 10 0Z' }));
      const ang = (i / n) * Math.PI * 2 + r() * 0.6, rad = 0.55 + r() * 0.25;
      s.style.left = b.left - hb.left + b.width / 2 + Math.cos(ang) * b.width * rad + 'px';
      s.style.top = b.top - hb.top + b.height / 2 + Math.sin(ang) * b.height * rad + 'px';
      s.style.setProperty('--s', 10 + r() * 12 + 'px');
      s.style.setProperty('--m-delay', i * 0.07 + 's');
      if (el.dataset.sparkColor) s.style.setProperty('--spark', el.dataset.sparkColor);
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.appendChild(s);
      setTimeout(() => s.remove(), 1400);
    }
  }

  // ---------- loader ----------

  function initLoader(loader) {
    const num = loader.querySelector('.m-loader__num'), bar = loader.querySelector('.m-loader__bar');
    const seen = sessionStorage.getItem('m-loaded');
    sessionStorage.setItem('m-loaded', '1');
    const from = seen ? 85 : 0, dur = reduce ? 0 : seen ? 1000 : 1500;
    tween(dur, (k) => {
      const v = Math.round(from + (100 - from) * k);
      if (num) num.textContent = v;
      if (bar) bar.style.width = v + '%';
    }, ease.stutter, () => document.documentElement.classList.add('is-loaded'));
  }

  // ---------- stories ----------

  function initStories(box) {
    const stories = [...box.querySelectorAll(':scope > .m-story')];
    const bars = document.createElement('div'); bars.className = 'm-stories__bars';
    stories.forEach(() => { const b = document.createElement('div'); b.className = 'm-stories__bar'; b.appendChild(document.createElement('i')); bars.appendChild(b); });
    box.appendChild(bars);
    const prev = document.createElement('button'), next = document.createElement('button');
    prev.className = 'm-stories__nav m-stories__nav--prev'; prev.setAttribute('aria-label', 'Previous');
    next.className = 'm-stories__nav m-stories__nav--next'; next.setAttribute('aria-label', 'Next');
    box.append(prev, next);
    const auto = parseFloat(box.dataset.auto || 0);
    let i = -1, timer = 0, t0 = 0, held = false, elapsed = 0;
    function go(n) {
      if (n < 0 || n >= stories.length) return;
      if (i >= 0) { stories[i].classList.remove('is-active'); }
      i = n;
      stories.forEach((s, k) => { s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); bars.children[k].classList.toggle('is-done', k < i); bars.children[k].firstChild.style.width = k < i ? '100%' : '0'; });
      const s = stories[i]; s.classList.add('is-active');
      if (s.dataset.barColor) box.style.setProperty('--bar-fill', s.dataset.barColor);
      // replay the moves inside each time the screen is shown
      s.querySelectorAll('*').forEach((el) => { el.__moved = false; el.classList.remove('is-in', 'is-swept'); });
      requestAnimationFrame(() => requestAnimationFrame(() => play(s)));
      elapsed = 0; t0 = performance.now();
      box.dispatchEvent(new CustomEvent('storychange', { detail: { index: i, story: s }, bubbles: true }));
    }
    function tick(now) {
      if (!held) elapsed += now - t0; t0 = now;
      const k = auto ? Math.min(1, elapsed / auto) : 0;
      bars.children[i].firstChild.style.width = (auto ? k * 100 : 100) + '%';
      if (auto && k >= 1 && i < stories.length - 1) go(i + 1);
      timer = requestAnimationFrame(tick);
    }
    prev.addEventListener('click', () => go(i - 1));
    next.addEventListener('click', () => go(i + 1));
    box.addEventListener('pointerdown', () => (held = true));
    addEventListener('pointerup', () => (held = false));
    box.tabIndex = 0;
    box.addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); go(i + 1); } if (e.key === 'ArrowLeft') go(i - 1); });
    go(0); timer = requestAnimationFrame(tick);
    box.__go = go;
  }

  // ---------- scroll tilt ----------

  function initTilt(els) {
    if (reduce || !els.length) return;
    let ticking = false;
    function update() {
      const vh = innerHeight;
      els.forEach((el) => {
        const b = el.getBoundingClientRect(); const k = (b.top + b.height / 2 - vh / 2) / vh;
        const deg = el.dataset.tiltScroll === '' ? 8 : parseFloat(el.dataset.tiltScroll) || 0;
        el.style.setProperty('--tilt-now', (k * deg).toFixed(2) + 'deg');
        el.style.setProperty('--lift-now', (k * -40).toFixed(1) + 'px');
      });
      ticking = false;
    }
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    update();
  }

  // ---------- typed placeholder ----------

  function initTyped(input) {
    const lines = input.dataset.typePlaceholder.split('|');
    if (reduce) { input.placeholder = lines[0]; return; }
    let li = 0, ci = 0, dir = 1, stopped = false;
    input.addEventListener('focus', () => { stopped = true; input.placeholder = lines[li]; });
    (function step() {
      if (stopped) return;
      const s = lines[li];
      ci += dir; input.placeholder = s.slice(0, ci);
      input.dispatchEvent(new CustomEvent('typing', { detail: { progress: ci / s.length, line: li } }));
      let wait = 45 + Math.random() * 40;
      if (ci >= s.length) { dir = -1; wait = 1800; }
      else if (ci <= 0) { dir = 1; li = (li + 1) % lines.length; wait = 400; }
      else if (dir < 0) wait = 18;
      setTimeout(step, wait);
    })();
  }

  // ---------- dot charts ----------

  function dotChart(el) {
    el.querySelectorAll(':scope > svg.m-dots').forEach((s) => s.remove()); // so a chart can be redrawn
    const type = el.dataset.dots || 'bars';
    const vals = (el.dataset.values || '').split(',').map(Number).filter((v) => !isNaN(v));
    const col = el.dataset.color || 'currentColor', dim = el.dataset.dim || 'rgba(127,127,127,.25)';
    const s = svg('svg', { class: 'm-dots', role: 'img', 'aria-label': el.dataset.label || '' });
    if (type === 'bars') {
      const max = Math.max(...vals, 1), rows = parseInt(el.dataset.rows || 8, 10), gap = 9;
      s.setAttribute('viewBox', `0 0 ${vals.length * gap} ${rows * gap}`);
      vals.forEach((v, i) => { const n = Math.round((v / max) * rows); for (let k = 0; k < rows; k++) s.appendChild(svg('circle', { cx: i * gap + gap / 2, cy: (rows - k - 0.5) * gap, r: 2.4, style: 'fill:' + (k < n ? col : dim) })); });
    } else if (type === 'spiral') {
      // total dots on a spiral, the first `value` of them coloured from the inside out
      const total = parseInt(el.dataset.total || 120, 10), value = vals[0] || 0, size = 200;
      s.setAttribute('viewBox', `0 0 ${size} ${size}`);
      const cols = (el.dataset.ramp || '#2FA86A,#E9A90C,#F5862E').split(',');
      for (let i = 0; i < total; i++) {
        const t = i / total, a = t * Math.PI * 2 * 4.2, rr = 18 + t * 78;
        const on = i >= total - value; const k = on ? (i - (total - value)) / Math.max(1, value - 1) : 0;
        const c = on ? cols[Math.min(cols.length - 1, Math.floor(k * cols.length))] : dim;
        s.appendChild(svg('circle', { cx: size / 2 + Math.cos(a - Math.PI / 2) * rr, cy: size / 2 + Math.sin(a - Math.PI / 2) * rr, r: on ? 2.6 : 1.6, style: 'fill:' + c }));
      }
    } else if (type === 'arc') {
      const steps = parseInt(el.dataset.total || 40, 10), value = vals[0] || 0, rows = 3, w = 220, h = 120;
      s.setAttribute('viewBox', `0 0 ${w} ${h}`);
      const cols = (el.dataset.ramp || '#F5862E,#E9A90C,#2FA86A').split(',');
      for (let rI = 0; rI < rows; rI++) for (let i = 0; i < steps; i++) {
        const t = i / (steps - 1), a = Math.PI + t * Math.PI, rr = 96 - rI * 9;
        const on = i < value; const c = on ? cols[Math.min(cols.length - 1, Math.floor(t * cols.length))] : dim;
        s.appendChild(svg('circle', { cx: w / 2 + Math.cos(a) * rr, cy: h - 8 + Math.sin(a) * rr, r: 2, style: 'fill:' + c }));
      }
    }
    el.appendChild(s);
  }

  // ---------- scroll scenes: a pinned stage the scroll plays through ----------
  // <section data-scene="300">  (300 = how many screen heights of scroll it takes)
  //   <div class="m-pin"> ... parts with data-at="0.1,0.4" ... </div>
  // </section>
  // The section gets --p (0 to 1 through the scene). Every [data-at="a,b"] part gets --t,
  // 0 before a and 1 after b, eased between, plus .is-on once it passes half way. CSS turns
  // --t into movement, so the scroll drives the scene and stopping the wheel stops it.
  // [data-scrub-draw] parts draw their lines with --t. [data-scrub] anywhere on the page
  // gets --s, 0 as it enters the bottom of the screen and 1 as it leaves the top.

  function initScenes() {
    const scenes = [...document.querySelectorAll('[data-scene]')];
    const scrubs = [...document.querySelectorAll('[data-scrub],[data-scrub-words]')];
    // [data-scrub-words]: the words light up one by one as the paragraph moves up the screen
    scrubs.filter((el) => el.hasAttribute('data-scrub-words')).forEach((el) => {
      const walk = (n) => [...n.childNodes].forEach((c) => {
        if (c.nodeType === 3) {
          const f = document.createDocumentFragment();
          c.textContent.split(/(\s+)/).forEach((w) => { if (!w) return; if (/^\s+$/.test(w)) f.appendChild(document.createTextNode(w)); else { const s = document.createElement('span'); s.className = 'm-word'; s.textContent = w; f.appendChild(s); } });
          c.replaceWith(f);
        } else if (c.nodeType === 1) walk(c);
      });
      walk(el); el.__words = [...el.querySelectorAll('.m-word')];
    });
    if (!scenes.length && !scrubs.length) return;
    const smoothstep = (t) => t * t * (3 - 2 * t);
    scenes.forEach((s) => {
      s.style.setProperty('--scene-h', (parseFloat(s.dataset.scene) || 200) + 'vh');
      s.__parts = [...s.querySelectorAll('[data-at]')].map((el) => {
        const [a, b] = el.dataset.at.split(',').map(Number);
        const paths = el.hasAttribute('data-scrub-draw') ? [...el.querySelectorAll('path, line, polyline, circle, ellipse, rect')] : null;
        return { el, a, b: b > a ? b : a + 0.001, lin: el.dataset.ease === 'linear', paths };
      });
    });
    let queued = false;
    function update() {
      queued = false;
      const vh = innerHeight;
      scenes.forEach((s) => {
        const r = s.getBoundingClientRect(), run = r.height - vh;
        if (r.bottom < -vh || r.top > vh * 2) return; // far away: skip the work
        const p = run > 0 ? Math.min(1, Math.max(0, -r.top / run)) : (r.top < 0 ? 1 : 0);
        if (s.__p !== undefined && Math.abs(p - s.__p) < 0.0004) return;
        s.__p = p; s.style.setProperty('--p', p.toFixed(4));
        s.__parts.forEach((q) => {
          let t = Math.min(1, Math.max(0, (p - q.a) / (q.b - q.a)));
          if (reduce) t = t > 0.5 ? 1 : 0; else if (!q.lin) t = smoothstep(t);
          q.el.style.setProperty('--t', t.toFixed(4));
          q.el.classList.toggle('is-on', t > 0.5);
          if (q.paths) q.paths.forEach((path) => {
            let len = 0; try { len = path.getTotalLength(); } catch (e) { return; }
            path.style.strokeDasharray = len + ' ' + len; path.style.strokeDashoffset = (len * (1 - t)).toFixed(1);
          });
        });
        s.dispatchEvent(new CustomEvent('scene', { detail: { p } }));
      });
      scrubs.forEach((el) => {
        const r = el.getBoundingClientRect();
        if (r.bottom < -50 || r.top > vh + 50) return;
        const sv = Math.min(1, Math.max(0, (vh - r.top) / (vh + r.height)));
        el.style.setProperty('--s', sv.toFixed(4));
        if (el.__words) { // lit from when the top passes 85% of the screen until it reaches 35%
          const k = reduce ? 1 : Math.min(1, Math.max(0, (vh * 0.85 - r.top) / (vh * 0.5))), n = Math.round(el.__words.length * k);
          el.__words.forEach((w, i) => w.classList.toggle('is-lit', i < n));
        }
      });
    }
    const ask = () => { if (!queued) { queued = true; requestAnimationFrame(update); } };
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', () => { scenes.forEach((s) => (s.__p = undefined)); ask(); });
    update();
  }

  // ---------- smooth wheel: the page glides instead of stepping ----------
  // <html data-smooth-wheel="10">. Mouse wheels move in steps of about 100px, which makes a
  // showcase feel like a list. This eases each step; rate 10 settles in about half a second.
  // Touch, keys and the scrollbar stay native. Off for reduced motion and on Use pages.

  function initSmoothWheel() {
    const html = document.documentElement;
    if (!html.hasAttribute('data-smooth-wheel') || reduce || matchMedia('(pointer: coarse)').matches) return;
    const rate = Math.min(16, Math.max(7, Number(html.dataset.smoothWheel) || 10));
    let current = scrollY, target = current, running = false, last = 0;
    const canScroll = (n, dy) => { for (; n && n !== document.body && n.nodeType === 1; n = n.parentNode) { const st = getComputedStyle(n); if (/(auto|scroll)/.test(st.overflowY) && n.scrollHeight > n.clientHeight && (dy > 0 ? n.scrollHeight - n.clientHeight - n.scrollTop : n.scrollTop) > 0) return true; } return false; };
    function step(now) {
      if (!running) return;
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      current += (target - current) * (1 - Math.exp(-rate * dt));
      if (Math.abs(target - current) < 0.5) { current = target; running = false; }
      scrollTo({ top: current, left: 0, behavior: 'instant' });
      if (running) requestAnimationFrame(step);
    }
    addEventListener('wheel', (e) => {
      if (e.ctrlKey || e.defaultPrevented || canScroll(e.target, e.deltaY)) return;
      if (!running) current = target = scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 18 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      target = Math.max(0, Math.min(html.scrollHeight - innerHeight, target + d));
      e.preventDefault();
      if (!running) { running = true; last = performance.now(); requestAnimationFrame(step); }
    }, { passive: false });
    const stop = () => { running = false; };
    addEventListener('keydown', stop); addEventListener('pointerdown', stop);
  }

  // ---------- start ----------

  function init() {
    document.querySelectorAll('[data-edge]').forEach(drawEdge);
    document.querySelectorAll('[data-write]').forEach(prepWrite);
    document.querySelectorAll('.m-mark').forEach(buildMark);
    document.querySelectorAll('[data-draw]').forEach(prepDraw);
    document.querySelectorAll('[data-cycle]').forEach(initCycle);
    document.querySelectorAll('[data-glow]').forEach(initGlow);
    document.querySelectorAll('.m-touchlight').forEach(initTouchLight);
    document.querySelectorAll('[data-underglow]').forEach(initUnderglow);
    document.querySelectorAll('.m-press').forEach((b) => b.addEventListener('pointermove', (e) => { const r = b.getBoundingClientRect(); b.style.setProperty('--mx', e.clientX - r.left + 'px'); b.style.setProperty('--my', e.clientY - r.top + 'px'); }));
    document.querySelectorAll('.m-tabbar').forEach(initTabbar);
    document.querySelectorAll('[data-dots]').forEach(dotChart);
    document.querySelectorAll('[data-type-placeholder]').forEach(initTyped);
    document.querySelectorAll('.m-tag[data-tilt]').forEach((t, i) => { const r = rng(t.textContent + i); t.style.setProperty('--tilt', t.dataset.tilt === 'auto' ? ((r() - 0.5) * 28).toFixed(1) + 'deg' : t.dataset.tilt + 'deg'); });
    document.querySelectorAll('[data-sheet-open]').forEach((b) => b.addEventListener('click', () => openSheet(document.getElementById(b.dataset.sheetOpen), b)));
    document.querySelectorAll('[data-sheet-close]').forEach((b) => b.addEventListener('click', () => closeSheet(b.closest('.m-sheet'))));
    document.querySelectorAll('.m-sweep').forEach((el) => el.style.setProperty('--sweep-ink', getComputedStyle(el).getPropertyValue('--sweep-color').trim() || getComputedStyle(el.parentElement).color));
    initTilt([...document.querySelectorAll('[data-tilt-scroll]')]);
    const loader = document.querySelector('.m-loader'); if (loader) initLoader(loader);
    watch(document);
    document.querySelectorAll('.m-stories').forEach(initStories);
    initScenes();
    initSmoothWheel();
  }

  window.Moves = { play, sparkle, morph, openSheet, closeSheet, tween, ease, rng, dots: dotChart, glow: initGlow, underglow: initUnderglow, colours: pictureColours };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
