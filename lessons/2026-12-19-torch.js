// Lesson: tensors (PyTorch & CUDA day 1)
registerLesson('2026-12-19-torch', {
  view: '0 0 600 340', dur: 4000,
  steps: [
    {title: 'A single number is a 0-D tensor', text: 'torch.tensor(3.0) has shape [] — no dimensions, just one value.'},
    {title: 'A list is a 1-D tensor', text: 'torch.tensor([1., 2., 3., 4.]) has shape [4]: four numbers along one dimension.'},
    {title: 'A table is a 2-D tensor', text: 'Rows and columns. Shape [3, 4] means 3 rows of 4 numbers. A batch of keystroke windows looks like this.'},
    {title: 'A stack of tables is 3-D', text: 'Shape [2, 3, 4]: two tables of 3 by 4. Images, sequences and batches add more dimensions the same way.'},
    {title: 'dtype: how much memory each number takes', text: 'float32 uses 4 bytes per number, float16 and bfloat16 use 2. Same shape, half the memory.'},
    {title: 'device: where the tensor lives', text: 'x.to("cuda") copies the tensor from the CPU\u2019s memory into the GPU\u2019s memory, where math runs much faster.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const cell = (x, y, s, fill, op = 1, v = '') => `<g opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="${s}" height="${s}" rx="5" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>${v !== '' ? `<text x="${x + s / 2}" y="${y + s / 2 + 5}" text-anchor="middle" ${F} font-size="15" font-weight="700" fill="${fill === C.y ? C.yi : C.ink}">${v}</text>` : ''}</g>`;
    let o = '';
    const S = 44, G = 6;
    if (step === 0) {
      o += cell(278, 120, S, C.y, cl(t * 2), '3.0');
      o += lab(300, 210, 'shape: [ ]', C.ink, 20, 'middle', 800);
    }
    if (step === 1) {
      for (let k = 0; k < 4; k++) o += cell(190 + k * (S + G), 120, S, C.y, cl(t * 5 - k), k + 1);
      o += lab(300, 210, 'shape: [4]', C.ink, 20, 'middle', 800);
    }
    if (step === 2 || step === 3) {
      const layers = step === 3 ? 2 : 1;
      for (let L = layers - 1; L >= 0; L--) {
        const off = L * 26 * (step === 3 ? t : 0);
        for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) {
          const op = step === 2 ? cl(t * 4 - r) : 1;
          o += cell(190 + c * (S + G) + off, 70 + r * (S + G) - off, S, L ? C.slate : C.y, op * (L ? 0.85 : 1));
        }
      }
      o += lab(300, 270, step === 2 ? 'shape: [3, 4]   rows, columns' : 'shape: [2, 3, 4]', C.ink, 20, 'middle', 800);
    }
    if (step === 4) {
      const w32 = 4, w16 = 2, u = 34;
      o += lab(150, 70, 'float32', C.ink, 18, 'middle', 800);
      for (let k = 0; k < 4; k++) for (let b = 0; b < w32; b++) o += `<rect x="${40 + b * u * 0.8}" y="${90 + k * 40}" width="${u * 0.8 - 4}" height="30" rx="4" fill="${C.slate}" stroke="${C.ink}" stroke-width="1.5"/>`;
      o += lab(450, 70, 'bfloat16', C.ink, 18, 'middle', 800);
      for (let k = 0; k < 4; k++) for (let b = 0; b < w16; b++) o += `<rect x="${394 + b * u * 0.8}" y="${90 + k * 40}" width="${u * 0.8 - 4}" height="30" rx="4" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5" opacity="${cl(t * 2).toFixed(2)}"/>`;
      o += lab(150, 280, '4 numbers × 4 bytes = 16 bytes', C.soft, 15);
      o += lab(450, 280, '4 numbers × 2 bytes = 8 bytes', C.soft, 15);
    }
    if (step === 5) {
      o += `<rect x="30" y="60" width="200" height="200" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(130, 90, 'CPU memory', C.ink, 17, 'middle', 800);
      o += `<rect x="370" y="60" width="200" height="200" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(470, 90, 'GPU memory', C.ink, 17, 'middle', 800);
      const x = 80 + 340 * t;
      for (let r = 0; r < 2; r++) for (let c = 0; c < 3; c++) o += cell(x + c * 34, 130 + r * 34, 30, C.y);
      o += `<path d="M240 300 H360" stroke="${C.ink}" stroke-width="2"/><path d="M360 300 l-10 -6 v12z" fill="${C.ink}"/>` + lab(300, 290, 'x.to("cuda")', C.ink, 16, 'middle', 800);
    }
    return o;
  }
});
