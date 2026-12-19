/* goo-progress.js, part of ttm-design (MIT).
   A progress button that buds a stop button off its side through an SVG goo filter.
   Nothing is a fixed number of pixels. The height comes from CSS (--goo-h), the width
   from the widest label the button will ever show, and the blur, gap, padding and stop
   button from the height. Change the words, the font or the size and it still holds.

   Use:
     <div id="sync" style="--goo-h:60px; --goo-ink:#2a0012; --goo-fill:#ff3d7f"></div>
     <script src="goo-progress.js"></script>
     const b = gooProgress(document.getElementById('sync'), {
       idle: 'Sync to my phone',
       running: p => `Syncing ${Math.round(p * 38)} of 38`,
       widest: 'Syncing 38 of 38',   // the longest text running() can return
       done: 'Synced',
       duration: 4200,               // or leave out and call b.set(p) yourself
       onStop: p => {}, onDone: () => {}
     });
*/
(function () {
  'use strict';
  var uid = 0, styled = false;
  var ICON_GO = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M6 11l6 6 6-6M5 20h14"/></svg>';
  var ICON_DONE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';
  var ICON_X = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var CSS =
    '.gp{position:relative;display:block;height:var(--goo-h,56px);font-size:calc(var(--goo-h,56px)*.3);' +
    '--gp-ink:var(--goo-ink,#141414);--gp-fill:var(--goo-fill,#ff3d7f);--gp-on:var(--goo-on,#fff)}' +
    '.gp-defs{position:absolute;width:0;height:0;overflow:hidden}' +
    '.gp-goo{position:absolute;inset:0;pointer-events:none}' +
    '.gp-pill,.gp-bud,.gp-fill{position:absolute;top:0;height:100%;border-radius:999px}' +
    '.gp-pill,.gp-bud{background:var(--gp-ink)}.gp-fill{left:0;width:0;background:var(--gp-fill)}' +
    '.gp-btn{all:unset;box-sizing:border-box;position:absolute;top:0;height:100%;border-radius:999px;cursor:pointer;' +
    'color:var(--gp-on);display:flex;align-items:center;justify-content:center;-webkit-tap-highlight-color:transparent}' +
    '.gp-btn:focus-visible{outline:3px solid var(--gp-fill);outline-offset:3px}' +
    '.gp-go{gap:.55em;padding:0 var(--gp-pad,20px);transition:transform .12s ease-out}.gp-go:active{transform:scale(.98)}' +
    '.gp-ico{flex:none;display:grid;width:1.15em;height:1.15em}.gp-ico:empty{display:none}.gp-ico svg,.gp-x svg{width:100%;height:100%}' +
    '.gp-label{font-weight:650;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0;font-variant-numeric:tabular-nums}' +
    '.gp-measure{position:absolute;left:0;top:0;width:max-content;visibility:hidden;pointer-events:none;overflow:visible}' +
    '.gp-x{width:36%;height:36%;transition:transform .25s ease-out}.gp-stop:hover .gp-x{transform:rotate(90deg)}' +
    '.gp-status{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)}' +
    '@media (prefers-reduced-motion:reduce){.gp-x,.gp-go{transition:none}}';

  function gooProgress(root, o) {
    o = o || {};
    if (!styled) { var st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st); styled = true; }
    var id = 'gp-goo-' + (++uid);
    var idle = o.idle || 'Start', done = o.done || 'Done';
    var running = o.running || function (p) { return Math.round(p * 100) + '%'; };
    var widest = o.widest || running(1);
    var iconGo = o.icon === undefined ? ICON_GO : o.icon, iconDone = o.doneIcon === undefined ? ICON_DONE : o.doneIcon;
    var align = o.align || 'center', resetAfter = o.resetAfter || 1600;

    root.classList.add('gp');
    root.innerHTML =
      '<svg class="gp-defs" aria-hidden="true" focusable="false"><filter id="' + id + '" x="-50%" y="-50%" width="200%" height="200%" color-interpolation-filters="sRGB">' +
      '<feGaussianBlur in="SourceGraphic" stdDeviation="6" result="b"/>' +
      '<feColorMatrix in="b" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 22 -9"/></filter></svg>' +
      '<div class="gp-goo" style="filter:url(#' + id + ')"><div class="gp-pill"><div class="gp-fill"></div></div><div class="gp-bud"></div></div>' +
      '<button class="gp-btn gp-go" type="button"><span class="gp-ico"></span><span class="gp-label"></span></button>' +
      '<button class="gp-btn gp-stop" type="button" tabindex="-1" aria-label="' + (o.stopLabel || 'Stop') + '"><span class="gp-x">' + ICON_X + '</span></button>' +
      '<span class="gp-label gp-measure" aria-hidden="true"></span><span class="gp-status" role="status"></span>';

    var q = function (s) { return root.querySelector(s); };
    var blur = q('feGaussianBlur'), pill = q('.gp-pill'), fill = q('.gp-fill'), bud = q('.gp-bud');
    var go = q('.gp-go'), stop = q('.gp-stop'), ico = q('.gp-ico'), label = q('.gp-label'), meas = q('.gp-measure'), status = q('.gp-status');
    var reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    var state = 'idle', p = 0, t0 = 0, raf = 0, last = 0, timer = 0, measured = false;
    var h = 56, gap = 9, wIdle = 200, wDone = 140;
    var bud$ = { x: 0, v: 0, target: 0, k: 210, c: 19.5 };  // 0 = stop button hidden in the pill, 1 = out beside it
    var wid$ = { x: 0, v: 0, target: 0, k: 300, c: 34 };    // pill width, so a new label never jumps

    ico.innerHTML = iconGo; label.textContent = idle;

    function textW(s) { meas.textContent = s; return meas.getBoundingClientRect().width; }
    function measure() {
      var H = root.clientHeight;
      if (!H) return;                                     // hidden: the ResizeObserver calls again once it shows
      h = H; gap = Math.round(h * 0.16);
      var pad = h * 0.42;
      root.style.setProperty('--gp-pad', pad + 'px');
      blur.setAttribute('stdDeviation', (h * 0.11).toFixed(2)); // the neck keeps its shape at any size
      var cs = getComputedStyle(go);
      var icoW = ico.innerHTML ? ico.getBoundingClientRect().width + (parseFloat(cs.columnGap) || 0) : 0;
      var base = 2 * pad + icoW + 2;                      // 2px so rounding never cuts the last letter
      var maxW = Math.max(h, root.clientWidth - gap - h); // room must stay for the stop button
      // too long for the room: shrink the words to 78% first, only then end them in "..."
      label.style.fontSize = meas.style.fontSize = '';
      var tIdle = Math.max(textW(idle), textW(widest)), tDone = textW(done);
      var f = Math.max(0.78, Math.min(1, (maxW - base) / Math.max(tIdle, tDone, 1)));
      if (f < 1) { label.style.fontSize = meas.style.fontSize = f + 'em'; tIdle *= f; tDone *= f; }
      wIdle = Math.min(maxW, base + tIdle);
      wDone = Math.min(maxW, base + tDone);
      wid$.target = state === 'done' ? wDone : wIdle;
      if (!measured || reduced) { wid$.x = wid$.target; wid$.v = 0; measured = true; }
      layout(); kick();
    }
    function layout() {
      var b = Math.max(0, bud$.x), bc = Math.min(b, 1), w = wid$.x;
      var groupW = w + (gap + h) * bc;
      var left = align === 'start' ? 0 : align === 'end' ? root.clientWidth - groupW : (root.clientWidth - groupW) / 2;
      pill.style.left = go.style.left = left + 'px';
      pill.style.width = go.style.width = w + 'px';
      bud.style.width = stop.style.width = h + 'px';
      bud.style.left = stop.style.left = (left + w - h + (gap + h) * b) + 'px';
      bud.style.transform = 'scale(' + (0.65 + 0.35 * bc) + ')';
      stop.style.opacity = Math.min(1, b * 1.4);
      stop.style.pointerEvents = b > 0.6 ? 'auto' : 'none';
    }
    function step(s, dt) { var a = -s.k * (s.x - s.target) - s.c * s.v; s.v += a * dt; s.x += s.v * dt; }
    function still(s) { return Math.abs(s.v) < 0.01 && Math.abs(s.x - s.target) < 0.01; }
    function tick(now) {
      var dt = Math.min(1 / 30, last ? (now - last) / 1000 : 1 / 60); last = now;
      step(bud$, dt); step(wid$, dt);
      if (state === 'run' && o.duration) set(Math.min(1, (now - t0) / o.duration));
      layout();
      if (state === 'run' || !still(bud$) || !still(wid$)) raf = requestAnimationFrame(tick);
      else { raf = 0; last = 0; bud$.x = bud$.target; wid$.x = wid$.target; layout(); }
    }
    function kick() { if (!raf) raf = requestAnimationFrame(tick); }
    function snap() { if (reduced) { bud$.x = bud$.target; wid$.x = wid$.target; bud$.v = wid$.v = 0; layout(); } }

    function set(v) {
      if (state !== 'run') return;
      p = Math.max(0, Math.min(1, v));
      fill.style.width = (p * 100) + '%';               // linear: it stands for time
      label.textContent = running(p);
      if (p >= 1) finish();
    }
    function start() {
      if (state !== 'idle') return;
      clearTimeout(timer);
      state = 'run'; t0 = performance.now(); p = 0;
      fill.style.transition = 'none'; fill.style.opacity = 1; fill.style.width = '0%';
      label.textContent = running(0); status.textContent = running(0);
      bud$.target = 1; bud$.k = 210; bud$.c = 19.5; wid$.target = wIdle;
      stop.tabIndex = 0; snap(); kick();
      if (o.onStart) o.onStart();
    }
    function cancel() {
      if (state !== 'run') return;
      state = 'idle'; bud$.target = 0; bud$.k = 210; bud$.c = 21; stop.tabIndex = -1;
      fill.style.transition = 'width .25s ease-out'; fill.style.width = '0%';
      label.textContent = idle; status.textContent = 'Stopped';
      if (document.activeElement === stop) go.focus();
      snap(); kick();
      if (o.onStop) o.onStop(p);
    }
    function finish() {
      if (state !== 'run') return;
      state = 'done'; bud$.target = 0; bud$.k = 380; bud$.c = 32; wid$.target = wDone; stop.tabIndex = -1;
      if (document.activeElement === stop) go.focus();
      label.textContent = done; status.textContent = done; ico.innerHTML = iconDone;
      fill.style.transition = 'opacity .33s ease-out'; fill.style.opacity = 0;
      snap(); kick();
      if (o.onDone) o.onDone();
      timer = setTimeout(function () {
        state = 'idle'; fill.style.transition = 'none'; fill.style.width = '0%';
        label.textContent = idle; ico.innerHTML = iconGo; wid$.target = wIdle; snap(); kick();
      }, resetAfter);
    }

    go.addEventListener('click', start);
    stop.addEventListener('click', cancel);
    root.addEventListener('keydown', function (e) { if (e.key === 'Escape') cancel(); });
    if (window.ResizeObserver) new ResizeObserver(measure).observe(root); else addEventListener('resize', measure);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(measure);
    measure();

    return {
      start: start, cancel: cancel, set: set, finish: finish,
      // change any text later (say a new count); the widths are measured again
      setText: function (t) {
        if (t.idle) idle = t.idle; if (t.done) done = t.done; if (t.widest) widest = t.widest;
        if (t.running) running = t.running;
        if (state === 'idle') label.textContent = idle; measure();
      },
      get state() { return state; }
    };
  }
  window.gooProgress = gooProgress;
})();
