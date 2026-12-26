/* Viewer for 3D engineering pages. Needs three.js r128 and its OrbitControls loaded first
   (both as plain scripts, so THREE and THREE.OrbitControls exist). See references/use/sim3d.md.

     const sim = TTMSim({ view, name: 'arm-tube', camera: { from: [x, y, z], to: [x, y, z], fov: 30 },
                          play, step, onReset });
     sim.scene.add(mesh);            add parts
     sim.draw();                     redraw after any change (it only draws when something changed)
     sim.tag('Shaft', '--c-shaft', () => new THREE.Vector3(...));   a label that follows a point
     sim.onTheme(() => ...);         recolour parts when light and dark switch

   Helpers: TTMSim.css, .ramp, .paint, .legend, .pick, .fill, .line */
(function () {
  const css = (name) => getComputedStyle(document.documentElement).getPropertyValue(name).trim();

  /* The stress scale: share of the limit, 0 to 1, dark blue to yellow. At or over the
     limit it leaves the scale for one flat colour nothing else uses. */
  const STOPS = [[0.17, 0.24, 0.42], [0.13, 0.47, 0.62], [0.28, 0.70, 0.55], [0.85, 0.84, 0.30]];
  const OVER = [0.86, 0.13, 0.36];
  const ramp = (t) => {
    const x = Math.max(0, Math.min(1, t)) * (STOPS.length - 1);
    const i = Math.min(STOPS.length - 2, Math.floor(x)), f = x - i;
    return STOPS[i].map((v, k) => v + (STOPS[i + 1][k] - v) * f);
  };
  const rgb = (c) => `rgb(${c.map((v) => Math.round(v * 255)).join(',')})`;

  function TTMSim(o) {
    const view = o.view, canvas = view.querySelector('canvas');
    let R;
    try {
      R = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch (e) {
      const p = document.createElement('p');
      p.className = 'hint';
      p.textContent = 'This browser cannot show the 3D view. The numbers still work.';
      view.appendChild(p);
      return null;
    }
    R.setPixelRatio(Math.min(devicePixelRatio, 2));
    R.localClippingEnabled = true;
    const scene = new THREE.Scene();
    const cam = new THREE.PerspectiveCamera(o.camera.fov || 30, 1, o.camera.near || 1, o.camera.far || 10000);
    /* Soft sky light plus one light that rides on the camera, so no side ever goes black. */
    scene.add(new THREE.HemisphereLight(0xffffff, 0x606060, 0.8));
    const key = new THREE.DirectionalLight(0xffffff, 0.6);
    key.position.set(40, 80, 120);
    cam.add(key);
    scene.add(cam);
    const ctl = new THREE.OrbitControls(cam, canvas);

    let dirty = true;
    const draw = () => { dirty = true; };
    const home = () => {
      /* A narrow view needs more distance to keep the whole part in frame. */
      const from = new THREE.Vector3(...o.camera.from), to = new THREE.Vector3(...o.camera.to);
      cam.position.copy(to).add(from.sub(to).multiplyScalar(Math.max(1, 1.2 / cam.aspect)));
      ctl.target.copy(to);
      ctl.update();
      draw();
    };
    ctl.addEventListener('change', draw);

    const tags = [];
    const tag = (text, colour, at) => {
      const el = document.createElement('span');
      el.className = 'tag';
      el.textContent = text;
      el.style.color = `var(${colour})`;
      view.appendChild(el);
      const t = { el, at };
      tags.push(t);
      draw();
      return t;
    };
    const placeTags = () => tags.forEach(({ el, at }) => {
      const p = at() && at().project(cam);
      el.hidden = !p || p.z > 1 || Math.abs(p.x) > 1 || Math.abs(p.y) > 1;
      if (!el.hidden) {
        el.style.left = ((p.x + 1) / 2) * view.clientWidth + 'px';
        el.style.top = ((1 - p.y) / 2) * view.clientHeight + 'px';
      }
    });

    let sized = false;
    new ResizeObserver(() => {
      const w = view.clientWidth, h = view.clientHeight;
      if (!w || !h) return;
      R.setSize(w, h, false);
      cam.aspect = w / h;
      cam.updateProjectionMatrix();
      if (!sized) { sized = true; home(); }
      R.render(scene, cam);
      draw();
    }).observe(view);

    (function loop() {
      requestAnimationFrame(loop);
      if (!dirty || !sized) return;
      dirty = false;
      R.render(scene, cam);
      placeTags();
    })();

    const themed = [];
    const theme = () => requestAnimationFrame(() => { themed.forEach((f) => f()); draw(); });
    matchMedia('(prefers-color-scheme: dark)').addEventListener('change', theme);
    new MutationObserver(theme).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    /* Save PNG and Full screen, top left of the view. */
    const bar = document.createElement('div');
    bar.className = 'vbar';
    bar.innerHTML = '<button type="button" class="vbtn">Save PNG</button><button type="button" class="vbtn">Full screen</button>';
    view.appendChild(bar);
    const [pngBtn, fsBtn] = bar.children;
    fsBtn.hidden = !view.requestFullscreen;
    const full = () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (view.requestFullscreen) view.requestFullscreen().catch(() => {});
    };
    /* Inside a Claude artifact a page cannot start a download by itself: it needs the
       "downloads" capability, so there the button shows only once that is available. */
    let saver = null;
    if (window.claude && window.claude.use) {
      pngBtn.hidden = true;
      window.claude.use('downloads').then((d) => { saver = d; pngBtn.hidden = !d; }).catch(() => {});
    }
    pngBtn.addEventListener('click', () => {
      const filename = (o.name || 'view') + '.png';
      R.render(scene, cam); /* draw and read in the same tick, or the picture is empty */
      canvas.toBlob((data) => {
        if (!data) return;
        if (saver) { saver.save({ filename, data }).catch(() => {}); return; }
        const a = document.createElement('a');
        a.download = filename;
        a.href = URL.createObjectURL(data);
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
      }, 'image/png');
    });
    fsBtn.addEventListener('click', full);
    document.addEventListener('fullscreenchange', () => { fsBtn.textContent = document.fullscreenElement ? 'Exit full screen' : 'Full screen'; });

    const reset = () => { home(); if (o.onReset) o.onReset(); };
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.target.closest && e.target.closest('input, textarea, select, button, a, [contenteditable]')) return;
      const k = e.key.toLowerCase();
      if (k === ' ' && o.play) { e.preventDefault(); o.play(); }
      else if ((k === 'arrowright' || k === 'arrowleft') && o.step) { e.preventDefault(); o.step((k === 'arrowright' ? 1 : -1) * (e.shiftKey ? 10 : 1)); }
      else if (k === 'r') reset();
      else if (k === 'f') full();
    });

    return { R, scene, cam, ctl, draw, reset, tag, onTheme: (f) => themed.push(f) };
  }

  /* Colour every vertex by its share of the limit: values and limit in the same unit. */
  TTMSim.paint = (geometry, values, limit) => {
    const col = geometry.attributes.color.array;
    for (let i = 0; i < values.length; i++) {
      const c = values[i] >= limit ? OVER : ramp(values[i] / limit);
      col[3 * i] = c[0]; col[3 * i + 1] = c[1]; col[3 * i + 2] = c[2];
    }
    geometry.attributes.color.needsUpdate = true;
  };

  /* The scale on the view, with the over-limit colour as its own block at the end. */
  TTMSim.legend = (el, low, middle, high) => {
    const stops = STOPS.map((c, i) => `${rgb(c)} ${(i / (STOPS.length - 1)) * 92}%`).join(', ');
    el.innerHTML = '<div class="legend__ramp"></div><div class="legend__ends"><span></span><span></span><span></span></div>';
    el.firstChild.style.background = `linear-gradient(90deg, ${stops}, ${rgb(OVER)} 92%)`;
    [low, middle, high].forEach((t, i) => { el.lastChild.children[i].textContent = t; });
  };

  /* A segmented picker: role="radiogroup" holding .pick buttons with data-v. Arrow keys move the choice. */
  TTMSim.pick = (el, onChange) => {
    const all = [...el.querySelectorAll('.pick')];
    const set = (b, tell) => {
      all.forEach((x) => { const on = x === b; x.setAttribute('aria-checked', on); x.tabIndex = on ? 0 : -1; });
      if (tell) onChange(b.dataset.v);
    };
    set(all.find((b) => b.getAttribute('aria-checked') === 'true') || all[0]);
    el.addEventListener('click', (e) => { const b = e.target.closest('.pick'); if (b) set(b, true); });
    el.addEventListener('keydown', (e) => {
      const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
      if (!d) return;
      e.preventDefault();
      const b = all[(all.indexOf(document.activeElement) + d + all.length) % all.length];
      b.focus();
      set(b, true);
    });
  };

  /* Keep a slider's filled part on its value. */
  TTMSim.fill = (input) => input.style.setProperty('--p', ((input.value - input.min) / (input.max - input.min)) * 100 + '%');

  /* One curve with a limit line and a dot at the current value.
     { points: [[x, y]], x: [ticks], y: [ticks], title, colour, limit: { y, label }, at: [x, y], xUnit } */
  TTMSim.line = (svg, c) => {
    const w = svg.clientWidth || 300, h = svg.clientHeight || 170, l = 40, r = 10, t = 22, b = 24;
    const x1 = c.x[c.x.length - 1], y1 = c.y[c.y.length - 1];
    const X = (v) => l + (v / x1) * (w - l - r), Y = (v) => h - b - (Math.min(v, y1) / y1) * (h - t - b);
    const n = (v) => v.toLocaleString('en-US');
    svg.innerHTML =
      c.y.map((v) => `<line x1="${l}" x2="${w - r}" y1="${Y(v)}" y2="${Y(v)}" stroke="var(--line)"/><text x="${l - 6}" y="${Y(v) + 4}" text-anchor="end">${n(v)}</text>`).join('') +
      c.x.map((v, i) => `<text x="${X(v)}" y="${h - 6}" text-anchor="${i === c.x.length - 1 ? 'end' : 'middle'}">${n(v)}${i === c.x.length - 1 ? ' ' + (c.xUnit || '') : ''}</text>`).join('') +
      `<text x="${w - r}" y="12" text-anchor="end">${c.title}</text>` +
      (c.limit ? `<line x1="${l}" x2="${w - r}" y1="${Y(c.limit.y)}" y2="${Y(c.limit.y)}" style="stroke:var(--danger-text)" stroke-dasharray="4 4"/><text x="${l + 6}" y="${Y(c.limit.y) - 5}" style="fill:var(--danger-text)">${c.limit.label}</text>` : '') +
      `<path d="${c.points.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('')}" fill="none" stroke="var(${c.colour})" stroke-width="2"/>` +
      `<circle cx="${X(c.at[0])}" cy="${Y(c.at[1])}" r="5" fill="var(${c.colour})"/>`;
  };

  TTMSim.css = css;
  TTMSim.ramp = ramp;
  window.TTMSim = TTMSim;
})();
