// Lesson: indexing, slicing and masking (PyTorch & CUDA lesson 2)
registerLesson('2026-12-20-torch', {
  view: '0 0 600 340', dur: 4000,
  steps: [
    {title: 'x[1, 2]: one value', text: 'Row 1, column 2. Counting starts at 0.'},
    {title: 'x[0]: a whole row', text: 'One index picks a full row.'},
    {title: 'x[:, 1]: a whole column', text: 'The colon means every row; 1 picks the second column.'},
    {title: 'x[1:, 2:]: a block', text: 'Rows from 1 on, columns from 2 on. Slices are views of the same memory.'},
    {title: 'x > 6 makes a mask', text: 'A True/False grid with the same shape as x.'},
    {title: 'x[mask] keeps the True values', text: 'The matching values come out as a 1-D tensor: [7, 8, 9, 10, 11].'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const S = 56, G = 8, X0 = 40, Y0 = 50;
    const pick = (r, c) => {
      if (step === 0) return r === 1 && c === 2;
      if (step === 1) return r === 0;
      if (step === 2) return c === 1;
      if (step === 3) return r >= 1 && c >= 2;
      return r * 4 + c > 6;
    };
    let o = `<text x="${X0}" y="34" ${F} font-size="16" font-weight="800" fill="${C.ink}">x = torch.arange(12).reshape(3, 4)</text>`;
    for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
      const v = r * 4 + c, on = pick(r, c), a = cl(t * 2);
      const fill = step === 4 ? (on ? C.y : C.bg) : on ? C.y : C.bg;
      const txt = step === 4 && t > 0.5 ? (on ? 'True' : 'False') : v;
      o += `<rect x="${X0 + c * (S + G)}" y="${Y0 + r * (S + G)}" width="${S}" height="${S}" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="2" opacity="${on ? (0.4 + 0.6 * a).toFixed(2) : 1}"/>`;
      o += `<text x="${X0 + c * (S + G) + S / 2}" y="${Y0 + r * (S + G) + S / 2 + 6}" text-anchor="middle" ${F} font-size="${typeof txt === 'string' ? 14 : 18}" font-weight="800" fill="${on ? C.yi : C.ink}">${txt}</text>`;
    }
    const code = ['x[1, 2]', 'x[0]', 'x[:, 1]', 'x[1:, 2:]', 'mask = x > 6', 'x[mask]'][step];
    o += `<text x="330" y="90" ${F} font-size="26" font-weight="800" fill="${C.ink}">${code}</text>`;
    const res = ['tensor(6)', 'tensor([0, 1, 2, 3])', 'tensor([1, 5, 9])', '[[6, 7], [10, 11]]', 'shape [3, 4] of True/False', ''][step];
    if (res) o += `<text x="330" y="130" ${F} font-size="16" font-weight="700" fill="${C.soft}" opacity="${cl(t * 2 - 0.5).toFixed(2)}">→ ${res}</text>`;
    if (step === 5) {
      const vals = [7, 8, 9, 10, 11];
      vals.forEach((v, k) => {
        const r = Math.floor(v / 4), c = v % 4;
        const sx = X0 + c * (S + G), sy = Y0 + r * (S + G), tx = 40 + k * 64, ty = 270;
        const p = cl(t * 1.6 - k * 0.12);
        o += `<rect x="${sx + (tx - sx) * p}" y="${sy + (ty - sy) * p}" width="${S}" height="44" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/><text x="${sx + (tx - sx) * p + S / 2}" y="${sy + (ty - sy) * p + 28}" text-anchor="middle" ${F} font-size="18" font-weight="800" fill="${C.yi}">${v}</text>`;
      });
      o += `<text x="380" y="300" ${F} font-size="16" font-weight="800" fill="${C.ink}">1-D result, shape [5]</text>`;
    }
    return o;
  }
});
