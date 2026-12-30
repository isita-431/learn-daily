// Lesson: residual connections and layer norm (ML concept, Dec 30)
registerLesson('2026-12-30-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Deep stacks are hard to train', text: 'Pass a signal through dozens of layers and the gradient can shrink to nothing or blow up on its way back.'},
    {title: 'Residual connection: add, don\'t replace', text: 'Each block computes a small change f(x) and adds it to its input: out = x + f(x). The input always has a direct path through.'},
    {title: 'The residual stream', text: 'In a transformer, every attention and feed-forward block reads from and writes back into one running vector, the residual stream.'},
    {title: 'LayerNorm keeps numbers in range', text: 'Before each block, rescale the vector to mean 0 and spread 1. Without it, values grow layer after layer.'},
    {title: 'Pre-norm: the modern recipe', text: 'out = x + f(norm(x)). Most LLMs use this, often with RMSNorm, a cheaper LayerNorm that skips the mean.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      for (let i = 0; i < 8; i++) o += `<rect x="${30 + i * 68}" y="110" width="56" height="70" rx="8" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(58 + i * 68, 151, 'L' + (i + 1), C.ink, 15, 'middle', 800);
      const p = cl(t * 1.2); const x = 560 - 520 * p; const r = 14 * Math.pow(0.7, p * 8);
      o += `<circle cx="${x}" cy="230" r="${Math.max(2, r)}" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 280, 'gradient flowing back shrinks at every layer', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += `<rect x="40" y="130" width="90" height="56" rx="8" fill="${C.slate}"/>` + lab(85, 164, 'x', C.bg, 18, 'middle', 800);
      o += `<rect x="230" y="190" width="140" height="60" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 226, 'block f(x)', C.ink, 16, 'middle', 800);
      o += `<circle cx="450" cy="158" r="22" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(450, 165, '+', C.yi, 22, 'middle', 800);
      o += `<line x1="130" y1="158" x2="428" y2="158" stroke="${C.ink}" stroke-width="3"/>`;
      o += `<polyline points="170,158 170,220 230,220" fill="none" stroke="${C.ink}" stroke-width="2.5"/><polyline points="370,220 450,220 450,180" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
      o += `<line x1="472" y1="158" x2="560" y2="158" stroke="${C.ink}" stroke-width="3"/>` + lab(520, 140, 'x + f(x)', C.ink, 15, 'middle', 800);
      const p = cl(t * 1.3); o += `<circle cx="${130 + 298 * p}" cy="158" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 110, 'shortcut: the input skips straight through', C.ink, 15, 'middle', 800) + lab(300, 300, 'gradients flow back along the shortcut too', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 2) {
      o += `<line x1="40" y1="170" x2="560" y2="170" stroke="${C.ink}" stroke-width="8"/>` + lab(300, 300, 'every block reads from and adds to the stream', C.ink, 15, 'middle', 800);
      const blocks = ['attention', 'feed-forward', 'attention', 'feed-forward'];
      blocks.forEach((b, i) => { const x = 70 + i * 125; const up = i % 2 === 0; const y = up ? 70 : 210; const on = t * 4 > i; o += `<rect x="${x}" y="${y}" width="110" height="50" rx="8" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 55, y + 31, b, on ? C.yi : C.ink, 14, 'middle', 800) + `<line x1="${x + 25}" y1="170" x2="${x + 25}" y2="${up ? 120 : 210}" stroke="${C.ink}" stroke-width="2"/><line x1="${x + 85}" y1="${up ? 120 : 210}" x2="${x + 85}" y2="170" stroke="${C.ink}" stroke-width="2"/>`; });
      o += lab(40, 160, 'in', C.soft, 14, 'start', 700) + lab(560, 160, 'out', C.soft, 14, 'end', 700);
      return o;
    }
    if (step === 3) {
      const before = [1.5, 1.5, 3.0], after = [-0.707, -0.707, 1.414];
      const p = cl(t * 1.3);
      o += `<line x1="60" y1="190" x2="540" y2="190" stroke="${C.rule}" stroke-width="2"/>` + lab(560, 195, '0', C.soft, 14, 'middle', 700);
      before.forEach((v, i) => { const val = v + (after[i] - v) * p; const h = val * 40; o += `<rect x="${150 + i * 110}" y="${h > 0 ? 190 - h : 190}" width="70" height="${Math.abs(h)}" fill="${p > 0.9 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(185 + i * 110, h > 0 ? 180 - h : 210 - h, val.toFixed(2), C.ink, 14, 'middle', 800); });
      o += lab(300, 310, p < 1 ? 'normalising…' : 'mean 0, spread 1', C.ink, 16, 'middle', 800);
      return o;
    }
    o += `<line x1="40" y1="170" x2="560" y2="170" stroke="${C.ink}" stroke-width="6"/>`;
    o += `<rect x="150" y="60" width="100" height="44" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(200, 88, 'RMSNorm', C.yi, 15, 'middle', 800);
    o += `<rect x="300" y="60" width="130" height="44" rx="8" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(365, 88, 'block f', C.ink, 15, 'middle', 800);
    o += `<polyline points="110,170 110,82 150,82" fill="none" stroke="${C.ink}" stroke-width="2.5"/><line x1="250" y1="82" x2="300" y2="82" stroke="${C.ink}" stroke-width="2.5"/><polyline points="430,82 480,82 480,170" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
    o += `<circle cx="480" cy="170" r="16" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(480, 176, '+', C.yi, 18, 'middle', 800);
    const p = cl(t * 1.3); o += `<circle cx="${40 + 520 * p}" cy="170" r="8" fill="${C.ink}"/>`;
    o += lab(300, 240, 'out = x + f(norm(x))', C.ink, 18, 'middle', 800) + lab(300, 275, 'pre-norm: normalise the copy, keep the stream raw', C.soft, 15, 'middle', 700);
    return o;
  }
});
