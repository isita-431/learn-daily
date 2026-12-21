// Lesson: broadcasting rules (PyTorch lesson 3)
registerLesson('2026-12-21-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Two tensors of different shapes', text: 'x is [4, 3]: 4 windows with 3 features each. mean is [3]: one value per feature. Can we compute x - mean?'},
    {title: 'Line the shapes up from the right', text: 'Compare sizes from the last dimension backwards. A missing dimension counts as size 1.'},
    {title: 'Size 1 stretches to match', text: 'mean acts like [1, 3] and is repeated down all 4 rows. No copy is made in memory.'},
    {title: 'Then the math is element by element', text: 'Each row of x has the same means subtracted. The result is [4, 3].'},
    {title: 'Column plus row makes a grid', text: 'A [3, 1] column plus a [1, 4] row broadcasts both ways to [3, 4].'},
    {title: 'When sizes clash, it fails', text: '[4, 3] and [4] do not match: 3 vs 4, and neither is 1. PyTorch raises an error. Use mean[:, None] or reshape to fix it.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const S = 40;
    const grid = (x, y, r, c, fill, vals, op = 1) => { let s = `<g opacity="${op.toFixed(2)}">`; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { s += `<rect x="${x + j * S}" y="${y + i * S}" width="${S - 4}" height="${S - 4}" rx="4" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>`; if (vals) s += lab(x + j * S + 18, y + i * S + 24, vals[i][j], fill === C.y ? C.yi : C.ink, 13, 'middle', 800); } return s + '</g>'; };
    const X = [[100, 50, 2], [120, 70, 4], [80, 30, 6], [100, 50, 8]];
    const M = [[100, 50, 5]];
    const R = X.map(r => r.map((v, j) => v - M[0][j]));
    let o = '';
    if (step <= 3) {
      o += lab(110, 40, 'x  [4, 3]', C.ink, 16, 'middle', 800);
      o += grid(50, 55, 4, 3, C.bg, X);
    }
    if (step === 0) {
      o += lab(400, 40, 'mean  [3]', C.ink, 16, 'middle', 800);
      o += grid(340, 55, 1, 3, C.y, M);
      o += lab(300, 300, 'x − mean: shapes [4, 3] and [3]', C.ink, 17, 'middle', 800);
    }
    if (step === 1) {
      const a = cl(t * 2);
      o += lab(490, 110, 'x:', C.ink, 20, 'end', 800) + lab(500, 110, '4', C.ink, 20, 'start', 800) + lab(540, 110, '3', C.ink, 20, 'middle', 800);
      o += lab(490, 150, 'mean:', C.ink, 20, 'end', 800) + lab(500, 150, a > 0.5 ? '1' : '_', a > 0.5 ? C.slate : C.ink, 20, 'start', 800) + lab(540, 150, '3', C.ink, 20, 'middle', 800);
      o += `<rect x="523" y="85" width="34" height="78" rx="6" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 300, 'right to left: 3 = 3 ✓, missing → 1', C.ink, 17, 'middle', 800);
      o += lab(540, 190, 'match', C.slate, 13, 'middle', 800);
    }
    if (step === 2) {
      o += lab(400, 40, 'mean  stretched to [4, 3]', C.ink, 16, 'middle', 800);
      for (let i = 0; i < 4; i++) o += grid(340, 55 + i * S, 1, 3, C.y, M, i === 0 ? 1 : cl(t * 3 - i * 0.5) * 0.85);
      o += lab(300, 300, 'repeated virtually: no extra memory', C.ink, 17, 'middle', 800);
    }
    if (step === 3) {
      o += lab(400, 40, 'x − mean  [4, 3]', C.ink, 16, 'middle', 800);
      o += grid(340, 55, 4, 3, C.pan, R.map(r => r.map(v => t > 0.3 ? v : '')));
      o += lab(300, 300, 'each feature is now centered on 0', C.ink, 17, 'middle', 800);
    }
    if (step === 4) {
      const col = [[1], [2], [3]], row = [[10, 20, 30, 40]];
      o += lab(70, 40, '[3, 1]', C.ink, 15, 'middle', 800) + grid(50, 55, 3, 1, C.y, col);
      o += lab(130, 100, '+', C.ink, 24, 'middle', 800);
      o += lab(230, 40, '[1, 4]', C.ink, 15, 'middle', 800) + grid(155, 55, 1, 4, C.slate === '' ? C.bg : C.pan, row);
      o += lab(340, 100, '=', C.ink, 24, 'middle', 800);
      const out = col.map(c => row[0].map(r => r + c[0]));
      o += lab(445, 40, '[3, 4]', C.ink, 15, 'middle', 800) + grid(365, 55, 3, 4, C.bg, out, cl(t * 2));
      o += lab(300, 300, 'both stretch: every pair gets added', C.ink, 17, 'middle', 800);
    }
    if (step === 5) {
      o += lab(270, 90, 'x:', C.ink, 22, 'end', 800) + lab(300, 90, '4', C.ink, 22, 'middle', 800) + lab(340, 90, '3', C.ink, 22, 'middle', 800);
      o += lab(270, 135, 'v:', C.ink, 22, 'end', 800) + lab(340, 135, '4', C.ink, 22, 'middle', 800);
      o += `<rect x="322" y="62" width="36" height="84" rx="6" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
      if (t > 0.3) o += `<rect x="150" y="170" width="300" height="46" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 199, 'RuntimeError: size mismatch', C.yi, 16, 'middle', 800);
      o += lab(300, 290, '3 ≠ 4 and neither is 1', C.ink, 17, 'middle', 800);
    }
    return o;
  }
});
