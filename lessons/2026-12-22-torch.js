// Lesson: reshape, view, permute, contiguous (PyTorch lesson 4)
registerLesson('2026-12-22-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Memory is one long line', text: 'A [2, 3] tensor is stored as 6 numbers in a row. The shape and strides say how to read them as a grid.'},
    {title: 'view reads the same line differently', text: 'x.view(3, 2) uses the same memory with a new shape. No numbers move.'},
    {title: 'permute swaps the axes', text: 'x.permute(1, 0) gives shape [3, 2] by changing the strides. Memory still doesn\'t move, but reading rows now jumps around.'},
    {title: 'That makes it non-contiguous', text: 'Rows of the permuted tensor are not side by side in memory, so .view() refuses to work on it.'},
    {title: 'contiguous() copies into order', text: '.contiguous() writes a fresh copy in the new order. reshape() does this for you when it has to.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const S = 46;
    const cell = (x, y, v, fill) => `<rect x="${x}" y="${y}" width="${S - 6}" height="${S - 6}" rx="5" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + (S - 6) / 2, y + 27, v, fill === C.y ? C.yi : C.ink, 16, 'middle', 800);
    const memRow = (y, vals, hl) => { let s = lab(40, y - 10, 'memory', C.slate, 13, 'start', 800); vals.forEach((v, k) => s += cell(40 + k * S, y, v, hl && hl.includes(k) ? C.y : C.pan)); return s; };
    const grid = (x, y, r, c, vals, hlv) => { let s = ''; for (let i = 0; i < r; i++) for (let j = 0; j < c; j++) { const v = vals[i * c + j]; s += cell(x + j * S, y + i * S, v, hlv && hlv.includes(v) ? C.y : C.bg); } return s; };
    let o = '';
    const mem = [0, 1, 2, 3, 4, 5];
    if (step === 0) {
      o += memRow(50, mem, [0, 1, 2].filter(k => t > 0.5));
      o += lab(130, 140, 'x  shape [2, 3]', C.ink, 15, 'middle', 800);
      o += grid(70, 155, 2, 3, mem, t > 0.5 ? [0, 1, 2] : []);
      o += lab(470, 200, 'stride (3, 1):', C.ink, 15, 'middle', 800) + lab(470, 222, 'next row = +3 steps', C.soft, 14, 'middle', 700);
      return o;
    }
    if (step === 1) {
      o += memRow(50, mem);
      o += lab(110, 140, 'x.view(3, 2)', C.ink, 15, 'middle', 800);
      o += `<g opacity="${cl(t * 2).toFixed(2)}">` + grid(70, 155, 3, 2, mem) + '</g>';
      o += lab(420, 210, 'same 6 numbers, new shape', C.ink, 16, 'middle', 800);
      return o;
    }
    const pv = [0, 3, 1, 4, 2, 5];
    if (step === 2) {
      o += memRow(50, mem, t > 0.5 ? [0, 3] : []);
      o += lab(120, 140, 'x.permute(1, 0)  [3, 2]', C.ink, 15, 'middle', 800);
      o += `<g opacity="${cl(t * 2).toFixed(2)}">` + grid(70, 155, 3, 2, pv, t > 0.5 ? [0, 3] : []) + '</g>';
      o += lab(420, 200, 'stride (1, 3):', C.ink, 15, 'middle', 800) + lab(420, 222, 'row 0 = memory 0 and 3', C.soft, 14, 'middle', 700);
      return o;
    }
    if (step === 3) {
      o += memRow(50, mem, [0, 3]);
      o += `<path d="M60 100 Q130 135 200 100" fill="none" stroke="${C.ink}" stroke-width="2.5"/>` + lab(130, 140, 'row 0 jumps over 1 and 2', C.ink, 14, 'middle', 800);
      if (t > 0.3) o += `<rect x="110" y="190" width="380" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 221, 'y.view(-1)  →  RuntimeError', C.yi, 16, 'middle', 800);
      o += lab(300, 290, 'y.is_contiguous() is False', C.ink, 17, 'middle', 800);
      return o;
    }
    o += memRow(50, mem);
    o += lab(40, 150, 'y.contiguous(): a new copy', C.slate, 13, 'start', 800);
    pv.forEach((v, k) => { const p = cl(t * 2 - k * 0.12); o += `<g opacity="${p.toFixed(2)}">` + cell(40 + k * S, 160, v, C.y) + '</g>'; });
    o += lab(300, 260, 'now rows sit side by side again', C.ink, 17, 'middle', 800);
    o += lab(300, 290, 'reshape() = view() if possible, else copy', C.ink, 15, 'middle', 700);
    return o;
  }
});
