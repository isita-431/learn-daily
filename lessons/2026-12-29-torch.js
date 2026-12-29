// Lesson: Linear, activations, Sequential (PyTorch lesson 11)
registerLesson('2026-12-29-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Linear: weighted sums', text: 'nn.Linear(4, 8) turns 4 inputs into 8 outputs, each a weighted sum plus a bias.'},
    {title: 'Two Linears in a row are still one line', text: 'Stacking linear layers without anything between them collapses into a single linear layer. We need a bend.'},
    {title: 'ReLU adds the bend', text: 'ReLU keeps positive values and turns negatives into 0. Between Linear layers it lets the network learn curves.'},
    {title: 'nn.Sequential chains layers', text: 'Sequential runs layers in order: Linear(4, 8) → ReLU → Linear(8, 3). Data flows through like a pipe.'},
    {title: 'Count the weights', text: '4×8 + 8 = 40 in the first layer, 8×3 + 3 = 27 in the second: 67 trainable numbers.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const col = (x, n, top, hot) => { const ys = []; for (let i = 0; i < n; i++) { const y = top + i * (200 / Math.max(1, n - 1)); ys.push(y); o += `<circle cx="${x}" cy="${y}" r="10" fill="${hot ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>`; } return ys; };
    if (step === 0 || step === 3 || step === 4) {
      const xs = [90, 300, 510];
      const a = col(xs[0], 4, 60, false), b = col(xs[1], 8, 50, step === 3), c = col(xs[2], 3, 60, false);
      const p = step === 0 ? cl(t * 1.5) : 1;
      a.forEach(y1 => b.forEach(y2 => o += `<line x1="${xs[0] + 10}" y1="${y1}" x2="${xs[0] + 10 + (xs[1] - xs[0] - 20) * p}" y2="${y1 + (y2 - y1) * p}" stroke="${C.slate}" stroke-width="1" opacity=".6"/>`));
      if (step !== 0) b.forEach(y1 => c.forEach(y2 => o += `<line x1="${xs[1] + 10}" y1="${y1}" x2="${xs[2] - 10}" y2="${y2}" stroke="${C.slate}" stroke-width="1" opacity=".6"/>`));
      if (step === 3) o += `<rect x="275" y="20" width="50" height="22" rx="5" fill="${C.ink}"/>` + lab(300, 37, 'ReLU', C.bg, 14, 'middle', 800);
      o += lab(90, 310, '4 in', C.ink, 15, 'middle', 800) + lab(300, 310, step === 0 ? '8 out' : '8 hidden', C.ink, 15, 'middle', 800) + (step !== 0 ? lab(510, 310, '3 out', C.ink, 15, 'middle', 800) : '');
      if (step === 4) { const n = Math.round(67 * cl(t * 1.3)); o += `<rect x="150" y="120" width="300" height="70" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 150, '40 + 27 = ' + n, C.yi, 20, 'middle', 800) + lab(300, 175, 'trainable numbers', C.yi, 14, 'middle', 700); }
      return o;
    }
    // plots
    o += `<line x1="60" y1="170" x2="540" y2="170" stroke="${C.rule}" stroke-width="2"/><line x1="300" y1="40" x2="300" y2="290" stroke="${C.rule}" stroke-width="2"/>`;
    if (step === 1) {
      const k = cl(t * 1.3);
      o += `<line x1="60" y1="${170 + 120 * 0.5}" x2="540" y2="${170 - 120 * 0.5}" stroke="${C.slate}" stroke-width="3"/>`;
      o += `<line x1="60" y1="${170 + 120 * (0.5 + 0.4 * k)}" x2="540" y2="${170 - 120 * (0.5 + 0.4 * k)}" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(300, 315, 'Linear → Linear = still a straight line', C.ink, 16, 'middle', 800);
      return o;
    }
    const n = Math.round(cl(t * 1.2) * 480); const pts = [];
    for (let x = 0; x <= n; x += 6) { const v = (x - 240) / 240; pts.push(`${60 + x},${170 - 120 * Math.max(0, v)}`); }
    o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
    o += lab(160, 155, 'negative → 0', C.ink, 15, 'middle', 800) + lab(470, 110, 'positive kept', C.ink, 15, 'middle', 800) + lab(300, 315, 'ReLU(x) = max(0, x)', C.ink, 17, 'middle', 800);
    return o;
  }
});
