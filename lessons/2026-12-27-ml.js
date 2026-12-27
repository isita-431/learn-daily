// Lesson: optimizers SGD, momentum, Adam (ML concept, Dec 27)
registerLesson('2026-12-27-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Training is walking downhill', text: 'The loss is a landscape over the weights. The gradient points uphill, so each step moves the other way.'},
    {title: 'SGD: step = learning rate × gradient', text: 'Plain stochastic gradient descent. In a long narrow valley it zig-zags across the walls and moves slowly along the floor.'},
    {title: 'Momentum smooths the path', text: 'Keep a running average of past gradients. The side-to-side parts cancel out and the downhill part builds up speed.'},
    {title: 'Adam scales each weight separately', text: 'Adam also tracks how big each weight\'s gradients usually are, and divides by that, so steep and flat directions get similar step sizes.'},
    {title: 'The learning rate still matters most', text: 'Too small: painfully slow. Too big: the loss jumps around or explodes. Schedules warm up, then slowly lower it.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    // elliptical contour valley centred at (470,150)
    const cx = 470, cy = 150;
    if (step <= 3) {
      for (let k = 1; k <= 5; k++) o += `<ellipse cx="${cx}" cy="${cy}" rx="${k * 85}" ry="${k * 22}" fill="none" stroke="${C.rule}" stroke-width="2"/>`;
      o += `<circle cx="${cx}" cy="${cy}" r="6" fill="${C.ink}"/>` + lab(cx, cy + 26, 'minimum', C.ink, 14, 'middle', 800);
    }
    const path = (pts, n, col) => { const p = pts.slice(0, n); let s = `<polyline points="${p.map(q => q.join(',')).join(' ')}" fill="none" stroke="${col}" stroke-width="3"/>`; const last = p[p.length - 1]; s += `<circle cx="${last[0]}" cy="${last[1]}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; return s; };
    const sgd = [], mom = [], adam = [];
    { let x = -400, y = 90; for (let i = 0; i < 14; i++) { sgd.push([cx + x, cy + y]); x *= 0.88; y *= -0.78; } }
    { let x = -400, y = 90, vx = 0, vy = 0; for (let i = 0; i < 14; i++) { mom.push([cx + x, cy + y]); vx = 0.6 * vx - 0.12 * x; vy = 0.6 * vy - 0.5 * y; x += vx; y += vy; } }
    { let x = -400, y = 90; for (let i = 0; i < 14; i++) { adam.push([cx + x, cy + y]); x -= Math.sign(x) * Math.min(Math.abs(x), 40); y -= Math.sign(y) * Math.min(Math.abs(y), 12); } }
    const n = 2 + Math.floor(cl(t * 1.2) * 12);
    if (step === 0) {
      o += `<circle cx="${cx - 400}" cy="${cy + 90}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += `<line x1="${cx - 400}" y1="${cy + 90}" x2="${cx - 400 + 60 * cl(t * 2)}" y2="${cy + 90 - 40 * cl(t * 2)}" stroke="${C.ink}" stroke-width="3"/>` + lab(160, 300, 'arrow: downhill direction (−gradient)', C.ink, 16, 'start', 800);
      return o;
    }
    if (step === 1) { o += path(sgd, n, C.slate); o += lab(300, 320, 'SGD: zig-zags across the valley', C.ink, 16, 'middle', 800); }
    if (step === 2) { o += `<g opacity=".3">${path(sgd, 14, C.slate)}</g>` + path(mom, n, C.ink); o += lab(300, 320, 'momentum: side-to-side cancels out', C.ink, 16, 'middle', 800); }
    if (step === 3) { o += `<g opacity=".3">${path(sgd, 14, C.slate)}</g>` + path(adam, n, C.ink); o += lab(300, 320, 'Adam: even step sizes in every direction', C.ink, 16, 'middle', 800); }
    if (step === 4) {
      const rows = [['too small', i => 260 - i * 6], ['about right', i => 260 - 180 * (1 - Math.exp(-i / 4))], ['too big', i => 230 - 30 * Math.sin(i * 1.7) * (1 + i * 0.25) - 0]];
      rows.forEach(([name, f], k) => {
        const x0 = 30 + k * 190; const pts = [];
        for (let i = 0; i < 20; i++) pts.push(`${x0 + i * 8},${Math.max(40, Math.min(280, k === 2 ? 200 - (i * i * 0.4) * (i % 2 ? 1 : -0.3) : f(i)))}`);
        const m = Math.max(2, Math.floor(cl(t * 1.3) * 20));
        o += `<rect x="${x0 - 10}" y="30" width="180" height="260" rx="10" fill="${k === 1 ? C.pan : C.bg}" stroke="${C.ink}" stroke-width="1.5"/>`;
        o += `<polyline points="${pts.slice(0, m).join(' ')}" fill="none" stroke="${k === 1 ? C.ink : C.slate}" stroke-width="3"/>` + lab(x0 + 80, 312, name, C.ink, 15, 'middle', 800);
      });
      o += lab(300, 22, 'loss over training steps', C.soft, 14, 'middle', 700);
    }
    return o;
  }
});
