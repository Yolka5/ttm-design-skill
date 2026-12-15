/* Deck: a presentation as one world and a camera. Read references/show/deck.md first.

   Every slide is a 1600 x 900 stage placed somewhere in one big world. Going to the next
   slide moves the camera there: a pan, a rise, a zoom into a detail or out to the context.

   Placing slides (on .d-slide):
     data-at="x y [scale] [turn]"   x, y in slide widths and heights from the world's origin
     data-rel="#other"              makes data-at relative to that slide (its size, its turn)
     data-in="#el"                  the slide lives inside an element (a frame, a screen, a
                                    spot on a map), so the camera zooms into it
     [data-holds="#slide"]          put on an element of this slide: that other slide sits
                                    inside it like a photo, and this slide is placed around
                                    it, so the camera zooms out to reveal it
     data-appear                    only shown near its own turn (for slides inside things)
     data-group="name"              slides that are shown together with data-appear
     data-dur="1400"  data-arc=".3" time of the move into this slide, and how far the camera
                                    lifts on the way (auto for long pans)

   On things inside slides:
     data-key="name"                the same thing on two slides: it flies from one place to
                                    the other while the camera moves, and its picture or
                                    words cross-fade if they changed
     data-enter="rise|fade|pop|drop|settle|fly|spin|write"  plays after the camera settles
     data-delay="300"               ms after arrival
     data-step="1"                  waits for a click before it enters (builds)
     data-count="384000"            counts up on arrival (data-duration, data-decimals)
     --r, --s                       turn and scale anything that is measured (keyed things,
                                    holders, hosts) with these, never with transform

   Keys: right, down, space, page down, enter and a click go on; left, up, page up and
   backspace go back; home and end; F for full screen; O to see the whole world.
   Presenter clickers send page down and page up. The slide number is kept in the address.

   Events on .d-deck, for things drawn in step with the camera (a route on a map, a gauge):
     deck:move    detail {from, to, t}  every frame of a move, t eased 0 to 1; a jump sends t 1
     deck:camera  detail {cx, cy, s, r} every time the camera is set, s in world px per stage px
     deck:arrive  detail {index, slide} when the camera has settled */
(() => {
  const W0 = 1600, H0 = 900;
  const deck = document.querySelector('.d-deck');
  if (!deck) return;
  const world = deck.querySelector('.d-world');
  const slides = [...world.querySelectorAll(':scope > .d-slide')];
  const layers = [...world.querySelectorAll(':scope > .d-layer')];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const fly = document.createElement('div');
  fly.className = 'd-fly';
  world.appendChild(fly);
  const live = document.createElement('div');
  live.className = 'd-live';
  live.setAttribute('aria-live', 'polite');
  deck.appendChild(live);

  // ---------- small maths ----------
  const num = (v, d) => { const n = parseFloat(v); return Number.isFinite(n) ? n : d; };
  const cssNum = (el, name, d) => num(getComputedStyle(el).getPropertyValue(name), d);
  const turn = (x, y, deg) => {
    const a = deg * Math.PI / 180, c = Math.cos(a), s = Math.sin(a);
    return [x * c - y * s, x * s + y * c];
  };
  const lerp = (a, b, t) => a + (b - a) * t;
  const clamp01 = x => Math.max(0, Math.min(1, x));
  const smooth = (a, b, t) => { const x = clamp01((t - a) / (b - a)); return x * x * (3 - 2 * x); };
  const shortTurn = d => ((d % 360) + 540) % 360 - 180;

  function bezier(x1, y1, x2, y2) {
    const cx = 3 * x1, bx = 3 * (x2 - x1) - cx, ax = 1 - cx - bx;
    const cy = 3 * y1, by = 3 * (y2 - y1) - cy, ay = 1 - cy - by;
    const fx = t => ((ax * t + bx) * t + cx) * t;
    const fy = t => ((ay * t + by) * t + cy) * t;
    const dx = t => (3 * ax * t + 2 * bx) * t + cx;
    return x => {
      let t = x;
      for (let i = 0; i < 8; i++) {
        const e = fx(t) - x, d = dx(t);
        if (Math.abs(e) < 1e-5 || Math.abs(d) < 1e-6) break;
        t -= e / d;
      }
      return fy(clamp01(t));
    };
  }
  const easeSpec = (deck.dataset.ease || '.7 0 .2 1').split(/[\s,]+/).map(Number);
  const ease = bezier(...easeSpec);

  // ---------- measuring ----------
  // A thing's place inside its slide, in stage px, from layout (transforms do not move it).
  function local(el, slide) {
    let x = 0, y = 0, n = el;
    while (n && n !== slide) { x += n.offsetLeft; y += n.offsetTop; n = n.offsetParent; }
    const s = cssNum(el, '--s', 1);
    return {
      cx: x + el.offsetWidth / 2, cy: y + el.offsetHeight / 2,
      w: el.offsetWidth * s, h: el.offsetHeight * s,
      bw: el.offsetWidth, bh: el.offsetHeight,
      r: cssNum(el, '--r', 0),
    };
  }
  // The same thing in world px, given its slide's place {cx, cy, s, r}.
  function inWorld(g, l) {
    const [dx, dy] = turn((l.cx - W0 / 2) * g.s, (l.cy - H0 / 2) * g.s, g.r);
    return { cx: g.cx + dx, cy: g.cy + dy, w: l.w * g.s, h: l.h * g.s, r: g.r + l.r };
  }
  const slideOf = el => el.closest('.d-slide');
  const pick = sel => {
    const el = sel && document.querySelector(sel);
    if (!el) console.warn('deck: nothing matches', sel);
    return el;
  };

  // ---------- placing the slides ----------
  function place(slide, busy = new Set()) {
    if (slide._g) return slide._g;
    if (busy.has(slide)) throw new Error('deck: slides placed in a circle at #' + slide.id);
    busy.add(slide);
    const d = slide.dataset;
    const holder = slide.querySelector('[data-holds]');
    let g;
    if (d.in && pick(d.in)) {
      const host = pick(d.in), hs = slideOf(host);
      const hg = inWorld(place(hs, busy), local(host, hs));
      const k = Math.min(hg.w / W0, hg.h / H0);
      g = { cx: hg.cx, cy: hg.cy, s: k, r: hg.r };
      slide._host = hs;
    } else if (holder && !d.at && pick(holder.dataset.holds)) {
      const inner = pick(holder.dataset.holds), ig = place(inner, busy);
      const l = local(holder, slide);
      const k = Math.min(l.w / W0, l.h / H0);
      const s = ig.s / k, r = ig.r - l.r;
      const [dx, dy] = turn((l.cx - W0 / 2) * s, (l.cy - H0 / 2) * s, r);
      g = { cx: ig.cx - dx, cy: ig.cy - dy, s, r };
    } else {
      const a = (d.at || '0 0').trim().split(/[\s,]+/).map(Number);
      const sc = num(a[2], 1), tr = num(a[3], 0);
      if (d.rel && pick(d.rel)) {
        const b = place(pick(d.rel), busy);
        const [dx, dy] = turn(num(a[0], 0) * W0 * b.s, num(a[1], 0) * H0 * b.s, b.r);
        g = { cx: b.cx + dx, cy: b.cy + dy, s: b.s * sc, r: b.r + tr };
      } else {
        g = { cx: num(a[0], 0) * W0 + W0 / 2 * sc, cy: num(a[1], 0) * H0 + H0 / 2 * sc, s: sc, r: tr };
      }
    }
    if (holder) slide._holds = pick(holder.dataset.holds);
    busy.delete(slide);
    return (slide._g = g);
  }

  function layout() {
    slides.forEach(s => { s._g = null; s._holds = null; s._host = null; });
    slides.forEach(s => place(s));
    slides.forEach((s, i) => { s._z = (i + 1) * 10; });
    // a slide inside something sits above the slide that holds it
    slides.forEach(s => {
      if (s._host) s._z = Math.max(s._z, s._host._z + 5);
      if (s._holds) s._holds._z = Math.max(s._holds._z, s._z + 5);
    });
    slides.forEach(s => {
      const g = s._g;
      s.style.transform = `translate(${g.cx - W0 / 2}px, ${g.cy - H0 / 2}px) rotate(${g.r}deg) scale(${g.s})`;
      s.style.zIndex = s._z;
    });
    layers.forEach(L => {
      L._depth = L.dataset.depth == null ? null : num(L.dataset.depth, 1);
      L._rx = L.offsetLeft + L.offsetWidth / 2;
      L._ry = L.offsetTop + L.offsetHeight / 2;
    });
  }

  // ---------- the camera ----------
  let W = 0, H = 0, fit = 1, cam = null;
  function measure() {
    W = deck.clientWidth; H = deck.clientHeight;
    fit = Math.min(W / W0, H / H0);
  }
  const camOf = s => ({ ...s._g });
  function setCam(c) {
    cam = c;
    deck.dispatchEvent(new CustomEvent('deck:camera', { detail: c }));
    world.style.transform = `translate(${W / 2}px, ${H / 2}px) scale(${fit / c.s}) rotate(${-c.r}deg) translate(${-c.cx}px, ${-c.cy}px)`;
    for (const L of layers) {
      if (L._depth == null) continue;
      const k = 1 - L._depth;
      L.style.translate = `${(c.cx - L._rx) * k}px ${(c.cy - L._ry) * k}px`;
    }
  }
  // Zooms keep the thing being zoomed into still on screen: the centre moves in step with
  // the view's size, not with time. Long pans lift the camera a little on the way.
  function camAt(a, b, t, arc) {
    const s = a.s * Math.pow(b.s / a.s, t);
    const w = Math.abs(Math.log(b.s / a.s)) > 0.25 ? (s - a.s) / (b.s - a.s) : t;
    return {
      cx: lerp(a.cx, b.cx, w), cy: lerp(a.cy, b.cy, w),
      s: s * (1 + arc * Math.sin(Math.PI * t)),
      r: a.r + shortTurn(b.r - a.r) * t,
    };
  }
  const toScreen = (g, c) => {
    const k = fit / c.s, [dx, dy] = turn(g.cx - c.cx, g.cy - c.cy, -c.r);
    return { x: W / 2 + dx * k, y: H / 2 + dy * k, w: g.w * k, h: g.h * k, r: g.r - c.r };
  };
  const toWorld = (p, c) => {
    const k = fit / c.s, [dx, dy] = turn((p.x - W / 2) / k, (p.y - H / 2) / k, c.r);
    return { cx: c.cx + dx, cy: c.cy + dy, w: p.w / k, h: p.h / k, r: p.r + c.r };
  };

  // ---------- which slides show ----------
  const groupOf = s => s.dataset.group ? slides.filter(o => o !== s && o.dataset.group === s.dataset.group) : [];
  function visibility(from, to, t) {
    const op = new Map();
    const add = (s, o) => { if (s && !(op.get(s) >= o)) op.set(s, o); };
    const ends = to ? [[from, to, false], [to, from, true]] : [[from, null, false]];
    for (const [s, other, arriving] of ends) {
      if (!s) continue;
      // deep: this end is the small one inside the other, so we are zooming between levels
      const deep = !!other && other._g.s > 1.5 * s._g.s;
      let o = 1;
      // a slide inside a detail (data-in) fades in as the camera gets close, not before
      if (deep && s._host && other._holds !== s) o = arriving ? smooth(.62, .95, t) : 1 - smooth(.05, .38, t);
      add(s, o);
      if (!deep) groupOf(s).forEach(g => add(g, o));
    }
    [...op.keys()].forEach(s => { if (s._holds) add(s._holds, op.get(s)); });
    for (const s of slides) {
      if (s.dataset.appear == null) continue;
      const o = op.get(s) || 0;
      s.style.opacity = o >= 1 ? '' : o;
      s.style.visibility = o > 0 ? '' : 'hidden';
    }
  }

  // ---------- carry-over ----------
  function strip(el, l) {
    const c = el.cloneNode(true);
    c.removeAttribute('id');
    c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    c.removeAttribute('data-enter');
    Object.assign(c.style, {
      width: l.bw + 'px', height: l.bh + 'px', rotate: '0deg', scale: '1', translate: 'none',
      animation: 'none', opacity: '1', visibility: 'visible',
    });
    return c;
  }
  function carry(A, B, ca, cb) {
    const out = [];
    B.querySelectorAll('[data-key]').forEach(eb => {
      const ea = A.querySelector(`[data-key="${CSS.escape(eb.dataset.key)}"]`);
      if (!ea) return;
      const la = local(ea, A), lb = local(eb, B);
      const pa = toScreen(inWorld(A._g, la), ca), pb = toScreen(inWorld(B._g, lb), cb);
      pb.r = pa.r + shortTurn(pb.r - pa.r);
      const box = document.createElement('div');
      box.className = 'd-flyer';
      const xa = strip(ea, la), xb = strip(eb, lb);
      xb.style.opacity = '0';
      box.append(xa, xb);
      fly.appendChild(box);
      ea.style.visibility = 'hidden';
      eb.style.visibility = 'hidden';
      out.push({ ea, eb, la, lb, pa, pb, box, xa, xb, same: ea.innerHTML === eb.innerHTML });
    });
    return out;
  }
  function drawCarry(f, t, c) {
    const p = {
      x: lerp(f.pa.x, f.pb.x, t), y: lerp(f.pa.y, f.pb.y, t),
      w: lerp(f.pa.w, f.pb.w, t), h: lerp(f.pa.h, f.pb.h, t), r: lerp(f.pa.r, f.pb.r, t),
    };
    const g = toWorld(p, c);
    Object.assign(f.box.style, {
      left: g.cx - g.w / 2 + 'px', top: g.cy - g.h / 2 + 'px',
      width: g.w + 'px', height: g.h + 'px', rotate: g.r + 'deg',
    });
    f.xa.style.transform = `scale(${g.w / f.la.bw}, ${g.h / f.la.bh})`;
    f.xb.style.transform = `scale(${g.w / f.lb.bw}, ${g.h / f.lb.bh})`;
    if (f.same) { f.xb.style.opacity = t >= 1 ? 1 : 0; }
    else { f.xb.style.opacity = smooth(.15, .7, t); f.xa.style.opacity = 1 - smooth(.6, 1, t); }
  }

  // ---------- moving ----------
  let idx = -1, motion = null, overview = false;
  const stepsOf = s => Math.max(0, ...[...s.querySelectorAll('[data-step]')].map(e => num(e.dataset.step, 1)));
  const built = s => s._built || 0;
  function build(s, n) {
    s._built = n;
    s.querySelectorAll('[data-step]').forEach(e => e.classList.toggle('is-built', num(e.dataset.step, 1) <= n));
  }

  function moveCamera(from, to, dur, arc, carried, done) {
    const t0 = performance.now();
    let raf = 0, over = false;
    const finish = () => {
      if (over) return;
      over = true;
      cancelAnimationFrame(raf);
      frame(t0 + dur + 1);
    };
    const frame = now => {
      const p = dur > 0 ? clamp01((now - t0) / dur) : 1;
      const t = ease(p);
      const c = camAt(from, to, t, arc);
      setCam(c);
      carried.forEach(f => drawCarry(f, t, c));
      if (motion) motion.tick && motion.tick(t);
      if (p < 1) { raf = requestAnimationFrame(frame); return; }
      over = true;
      motion = null;
      done();
    };
    motion = { finish };
    raf = requestAnimationFrame(frame);
  }

  function go(to, opts = {}) {
    if (motion) motion.finish();
    if (to < 0 || to >= slides.length) return;
    overview = false;
    const A = slides[idx], B = slides[to];
    if (!A || opts.cut) {
      idx = to;
      emitMove(to, to, 1);
      setCam(camOf(B));
      visibility(B);
      arrive(B, opts);
      return;
    }
    if (A === B) return;
    const back = to < idx, from = idx;
    idx = to;
    if (back) build(B, stepsOf(B));
    const ca = cam || camOf(A), cb = camOf(B);
    const span = Math.hypot(cb.cx - ca.cx, cb.cy - ca.cy) / (W0 * Math.max(ca.s, cb.s));
    const zoom = Math.abs(Math.log2(cb.s / ca.s));
    const arc = B.dataset.arc != null ? num(B.dataset.arc, 0) : Math.min(.45, Math.max(0, (span - 1.5) * .3));
    let dur = num(B.dataset.dur, Math.min(2600, 1100 + 230 * zoom + 260 * Math.min(span, 3)));
    if (reduce) dur = 0;
    const carried = reduce ? [] : carry(A, B, ca, cb);
    deck.classList.add('is-moving');
    // a big zoom out keeps no cached layer: the new ground around the view is drawn as it appears
    if (cb.s / ca.s < 2.5) world.style.willChange = 'transform';
    // turn data-appear slides on before the move so they can fade
    const tick = t => { visibility(A, B, t); emitMove(from, to, t); };
    visibility(A, B, 0);
    moveCamera(ca, cb, dur, arc, carried, () => {
      carried.forEach(f => { f.box.remove(); f.ea.style.visibility = ''; f.eb.style.visibility = ''; });
      world.style.willChange = '';
      deck.classList.remove('is-moving');
      visibility(B);
      arrive(B, opts);
    });
    if (motion) motion.tick = tick;
  }

  const emitMove = (from, to, t) => deck.dispatchEvent(new CustomEvent('deck:move', { detail: { from, to, t } }));

  function arrive(s, opts = {}) {
    slides.forEach(o => o.setAttribute('aria-hidden', o === s ? 'false' : 'true'));
    if (!s.classList.contains('is-in')) {
      s.querySelectorAll('[data-delay]').forEach(e => e.style.setProperty('--d-delay', num(e.dataset.delay, 0) + 'ms'));
      s.classList.add('is-in');
      s.querySelectorAll('[data-count]').forEach(count);
    }
    const label = s.getAttribute('aria-label') || (s.querySelector('h1, h2') || {}).textContent || '';
    live.textContent = `${idx + 1} of ${slides.length}. ${label.trim()}`;
    if (!opts.keepHash) history.replaceState(null, '', '#' + (s.id || idx + 1));
    deck.dispatchEvent(new CustomEvent('deck:arrive', { detail: { index: idx, slide: s } }));
  }

  function count(el) {
    const to = num(el.dataset.count, 0), dec = num(el.dataset.decimals, 0);
    const dur = reduce ? 0 : num(el.dataset.duration, 1400);
    const fmt = v => v.toLocaleString('en', { minimumFractionDigits: dec, maximumFractionDigits: dec });
    const delay = num(el.dataset.delay, 0);
    const t0 = performance.now() + delay;
    const tick = now => {
      const p = dur ? clamp01((now - t0) / dur) : 1;
      el.textContent = fmt(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(tick);
    };
    el.textContent = fmt(0);
    requestAnimationFrame(tick);
  }

  function next() {
    if (overview) return showAll();
    const s = slides[idx];
    if (motion) { motion.finish(); return; }
    if (built(s) < stepsOf(s)) { build(s, built(s) + 1); return; }
    go(idx + 1);
  }
  function prev() {
    if (overview) return showAll();
    const s = slides[idx];
    if (motion) { motion.finish(); return; }
    if (built(s) > 0 && !reduce) { build(s, built(s) - 1); return; }
    go(idx - 1);
  }

  function showAll() {
    if (motion) motion.finish();
    if (overview) { overview = false; const s = slides[idx]; moveCamera(cam, camOf(s), reduce ? 0 : 1400, 0, [], () => visibility(s)); return; }
    overview = true;
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    slides.filter(s => s.dataset.appear == null).forEach(s => {
      const g = s._g;
      [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach(([a, b]) => {
        const [dx, dy] = turn(a * W0 / 2 * g.s, b * H0 / 2 * g.s, g.r);
        x0 = Math.min(x0, g.cx + dx); x1 = Math.max(x1, g.cx + dx);
        y0 = Math.min(y0, g.cy + dy); y1 = Math.max(y1, g.cy + dy);
      });
    });
    const target = { cx: (x0 + x1) / 2, cy: (y0 + y1) / 2, s: Math.max((x1 - x0) / W0, (y1 - y0) / H0) * 1.06, r: 0 };
    moveCamera(cam, target, reduce ? 0 : 1600, 0, [], () => {});
  }

  // ---------- input ----------
  const NEXT = new Set(['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter', 'n']);
  const PREV = new Set(['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'p']);
  addEventListener('keydown', e => {
    if (e.target.closest && e.target.closest('input, textarea, select, [contenteditable]')) return;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    let used = true;
    if (NEXT.has(e.key)) next();
    else if (PREV.has(e.key)) prev();
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(slides.length - 1);
    else if (e.key === 'f' || e.key === 'F') fullscreen();
    else if (e.key === 'o' || e.key === 'O') showAll();
    else used = false;
    if (used) { e.preventDefault(); hideHint(); }
  });

  // full screen can be refused (a sandboxed frame, an embed): then the deck simply stays put
  function fullscreen() {
    try {
      const p = document.fullscreenElement ? document.exitFullscreen() : deck.requestFullscreen && deck.requestFullscreen();
      if (p && p.catch) p.catch(() => {});
    } catch (err) { /* refused */ }
  }

  let down = null, swiped = false;
  deck.addEventListener('pointerdown', e => { down = { x: e.clientX, y: e.clientY }; swiped = false; });
  deck.addEventListener('pointerup', e => {
    if (!down) return;
    const dx = e.clientX - down.x, dy = e.clientY - down.y;
    down = null;
    if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) { swiped = true; dx < 0 ? next() : prev(); hideHint(); }
  });
  deck.addEventListener('click', e => {
    if (swiped) { swiped = false; return; }
    if (e.target.closest('a, button, input, select, textarea, [data-no-advance]')) return;
    next();
    hideHint();
  });

  let idle = 0;
  addEventListener('mousemove', () => {
    deck.classList.remove('is-idle');
    clearTimeout(idle);
    idle = setTimeout(() => deck.classList.add('is-idle'), 2200);
  });

  let hint = null;
  if (deck.dataset.hint !== 'off') {
    hint = document.createElement('div');
    hint.className = 'd-hint';
    hint.textContent = deck.dataset.hint || 'Click or press → to go on';
    deck.appendChild(hint);
  }
  function hideHint() { if (hint) { hint.classList.add('is-gone'); setTimeout(() => hint && hint.remove(), 700); hint = null; } }

  const fromHash = () => {
    const h = decodeURIComponent(location.hash.slice(1));
    if (!h) return 0;
    const byId = slides.findIndex(s => s.id === h);
    if (byId >= 0) return byId;
    const n = parseInt(h, 10);
    return Number.isFinite(n) ? Math.max(0, Math.min(slides.length - 1, n - 1)) : 0;
  };
  addEventListener('hashchange', () => { const n = fromHash(); if (n !== idx) go(n); });

  addEventListener('resize', () => { measure(); if (cam) setCam(cam); });

  function start() {
    measure();
    layout();
    const n = fromHash();
    slides.forEach((s, i) => { if (i < n) { build(s, stepsOf(s)); s.classList.add('is-in'); } });
    idx = n;
    emitMove(n, n, 1);
    setCam(camOf(slides[n]));
    visibility(slides[n]);
    // wait for the fonts (at most 1.5s) so the first entrance plays in the real type
    const fonts = document.fonts ? Promise.race([document.fonts.ready, new Promise(r => setTimeout(r, 1500))]) : Promise.resolve();
    fonts.then(() => {
      if (!motion && !overview) { layout(); setCam(camOf(slides[idx])); }
      if (!slides[idx].classList.contains('is-in')) arrive(slides[idx], { keepHash: true });
    });
  }
  start();

  window.Deck = { go: n => go(typeof n === 'string' ? slides.findIndex(s => s.id === n) : n), next, prev, overview: showAll, get index() { return idx; }, slides };
})();
