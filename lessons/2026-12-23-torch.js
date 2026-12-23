// Lesson: math ops, reductions, dim (PyTorch lesson 5)
registerLesson('2026-12-23-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Element-wise math', text: 'x * 2, x + y, torch.exp(x): each value is processed on its own, and the shape stays the same.'},
    {title: 'A reduction squashes a dimension', text: 'x.sum() adds everything into one number. With dim, it only collapses that one dimension.'},
    {title: 'dim=0 collapses the rows', text: 'x.sum(dim=0) adds down each column: one result per feature. Shape [3, 3] becomes [3].'},
    {title: 'dim=1 collapses the columns', text: 'x.mean(dim=1) averages across each row: one result per window.'},
    {title: 'keepdim keeps the shape for broadcasting', text: 'x.mean(dim=1, keepdim=True) has shape [3, 1], so x - that works row by row.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const S = 50;
    const X = [[90, 60, 0], [120, 30, 30], [60, 30, 0]];
    const cell = (x, y, v, fill, op = 1) => `<g opacity="${op.toFixed(2)}"><rect x="${x}" y="${y}" width="${S - 6}" height="${S - 6}" rx="5" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + (S - 6) / 2, y + 28, v, fill === C.y ? C.yi : C.ink, 15, 'middle', 800) + '</g>';
    const grid = (x0, y0, vals, fillFn) => { let s = ''; vals.forEach((r, i) => r.forEach((v, j) => s += cell(x0 + j * S, y0 + i * S, v, fillFn ? fillFn(i, j) : C.bg))); return s; };
    let o = '';
    o += lab(105, 36, 'x  [3, 3]', C.ink, 15, 'middle', 800);
    if (step === 0) {
      o += grid(30, 50, X);
      o += lab(250, 130, '× 2  →', C.ink, 20, 'middle', 800);
      o += grid(330, 50, X.map(r => r.map(v => t > 0.4 ? v * 2 : '')), () => C.pan);
      o += lab(300, 270, 'same shape, every value on its own', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += grid(30, 50, X, () => C.pan);
      const p = cl(t * 1.5);
      o += `<rect x="330" y="${105}" width="110" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${p.toFixed(2)}"/>` + lab(385, 137, p > 0.5 ? '420' : '', C.yi, 20, 'middle', 800);
      o += lab(250, 135, 'sum()', C.ink, 18, 'middle', 800);
      o += lab(300, 270, 'everything → one number', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const hl = Math.floor(cl(t * 1.2) * 2.99);
      o += grid(30, 50, X, (i, j) => j === hl ? C.y : C.bg);
      [270, 120, 30].forEach((v, j) => o += cell(30 + j * S, 230, j <= hl ? v : '', C.y));
      o += `<path d="M${52 + hl * S} 200 l0 24 m-7 -9 l7 9 l7 -9" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(420, 120, 'x.sum(dim=0)', C.ink, 18, 'middle', 800) + lab(420, 148, 'one total per column', C.soft, 15, 'middle', 700) + lab(420, 258, 'shape [3]', C.ink, 16, 'middle', 800);
      return o;
    }
    const means = [50, 60, 30];
    const hl = Math.floor(cl(t * 1.2) * 2.99);
    o += grid(30, 50, X, (i) => i === hl ? C.y : C.bg);
    means.forEach((v, i) => o += cell(220, 50 + i * S, i <= hl ? v : '', C.y));
    o += `<path d="M185 ${72 + hl * S} l28 0 m-9 -7 l9 7 l-9 7" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    if (step === 3) o += lab(430, 110, 'x.mean(dim=1)', C.ink, 18, 'middle', 800) + lab(430, 138, 'one mean per row', C.soft, 15, 'middle', 700) + lab(430, 180, 'shape [3]', C.ink, 16, 'middle', 800);
    else o += lab(430, 110, 'keepdim=True', C.ink, 18, 'middle', 800) + lab(430, 138, 'shape [3, 1]', C.ink, 16, 'middle', 800) + lab(430, 180, 'x − m broadcasts', C.soft, 15, 'middle', 700) + lab(300, 280, 'each window centered on its own mean', C.ink, 17, 'middle', 800);
    return o;
  }
});
