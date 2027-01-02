// Lesson: Dataset and DataLoader (PyTorch lesson 15)
registerLesson('2027-01-02-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A Dataset answers two questions', text: '__len__: how many samples? __getitem__(i): give me sample i as (input, label).'},
    {title: 'Load lazily', text: 'getitem can read one file or row at a time, so the whole dataset never has to fit in memory.'},
    {title: 'DataLoader batches and shuffles', text: 'It calls getitem for several indexes, stacks the results into batch tensors, and reshuffles every epoch.'},
    {title: 'Workers load in parallel', text: 'num_workers starts background processes that prepare the next batches while the GPU trains on this one.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill, tc, sz = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, sz, 'middle', 800);
    let o = '';
    if (step === 0 || step === 1) {
      for (let i = 0; i < 6; i++) { const hi = Math.min(5, Math.floor(t * 6)) === i; o += box(40, 30 + i * 42, 150, 34, 'session ' + i, hi ? C.y : C.pan, hi ? C.yi : C.ink, 14); }
      o += box(250, 90, 150, 110, '', C.slate, C.bg) + lab(325, 135, 'Dataset', C.bg, 16, 'middle', 800) + lab(325, 160, step === 0 ? '__len__ = 6' : 'reads one row', C.bg, 14, 'middle', 700);
      const k = Math.min(5, Math.floor(t * 6));
      o += `<line x1="190" y1="${47 + k * 42}" x2="250" y2="145" stroke="${C.ink}" stroke-width="2"/>`;
      o += box(440, 120, 130, 50, '(x, label)', C.y, C.yi);
      o += lab(300, 310, step === 0 ? 'ds[' + k + '] → one sample' : 'only the sample you ask for is loaded', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const order = [3, 0, 5, 1, 4, 2];
      const p = cl(t * 1.3);
      order.forEach((idx, j) => { const b = Math.floor(j / 2); const x0 = 40 + idx * 90, y0 = 60; const x1 = 100 + b * 170 + (j % 2) * 50, y1 = 200; o += box(x0 + (x1 - x0) * p, y0 + (y1 - y0) * p, 44, 44, String(idx), [C.y, C.pan, C.slate][b], b === 2 ? C.bg : C.ink); });
      if (p > 0.9) [0, 1, 2].forEach(b => o += lab(147 + b * 170, 270, 'batch ' + (b + 1), C.ink, 14, 'middle', 800));
      o += lab(300, 315, 'shuffle=True, batch_size=2', C.ink, 15, 'middle', 800);
      return o;
    }
    o += box(420, 110, 150, 90, '', C.slate, C.bg) + lab(495, 150, 'GPU', C.bg, 18, 'middle', 800) + lab(495, 175, 'training', C.bg, 14, 'middle', 700);
    for (let w = 0; w < 3; w++) { const y = 50 + w * 80; const p = ((t * 1.5) + w * 0.33) % 1; o += box(40, y, 130, 50, 'worker ' + (w + 1), C.pan, C.ink) + `<line x1="170" y1="${y + 25}" x2="420" y2="155" stroke="${C.ink}" stroke-width="1.5"/>` + `<rect x="${170 + 240 * p - 12}" y="${y + 25 + (130 - y) * p - 10}" width="24" height="20" rx="4" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`; }
    o += lab(300, 315, 'num_workers=3: batches ready before the GPU asks', C.ink, 15, 'middle', 800);
    return o;
  }
});
