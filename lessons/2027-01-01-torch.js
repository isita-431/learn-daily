// Lesson: the full training loop (PyTorch lesson 14)
registerLesson('2027-01-01-torch', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Data in batches', text: 'A DataLoader shuffles the dataset and hands out small batches, like 4 samples at a time.'},
    {title: 'Train on each batch', text: 'model.train(), then for each batch: forward, loss, zero_grad, backward, step.'},
    {title: 'Check on validation data', text: 'model.eval() and torch.no_grad(): measure the loss on data the model never trained on.'},
    {title: 'Repeat for several epochs', text: 'One epoch = one pass over the training data. Watch both losses: if validation rises while training falls, the model is overfitting.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      for (let i = 0; i < 10; i++) { const b = Math.floor(i / 4); const p = cl(t * 1.5); const x = (40 + i * 30) * (1 - p) + (280 + b * 90 + (i % 4) * 18) * p; o += `<rect x="${x}" y="130" width="16" height="50" fill="${[C.slate, C.y, C.pan][b]}" stroke="${C.ink}" stroke-width="1"/>`; }
      o += lab(120, 220, '10 samples', C.ink, 15, 'middle', 800) + lab(430, 220, '3 batches (4, 4, 2)', C.ink, 15, 'middle', 800);
      o += lab(300, 290, 'DataLoader(dataset, batch_size=4, shuffle=True)', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const stepsL = ['forward', 'loss', 'zero_grad', 'backward', 'step'];
      const k = Math.floor(cl(t) * 4.99);
      const cx = 300, cy = 150, r = 100;
      stepsL.forEach((s, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; const x = cx + r * Math.cos(a), y = cy + r * Math.sin(a); o += `<rect x="${x - 55}" y="${y - 20}" width="110" height="40" rx="10" fill="${i === k ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 6, s, i === k ? C.yi : C.ink, 15, 'middle', 800); });
      o += lab(300, 156, 'each batch', C.soft, 15, 'middle', 700) + lab(300, 310, 'model.train()', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      o += `<rect x="60" y="80" width="200" height="120" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(160, 130, 'validation data', C.ink, 15, 'middle', 800) + lab(160, 155, 'never trained on', C.soft, 14, 'middle', 700);
      o += `<rect x="340" y="80" width="200" height="120" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(440, 125, 'model.eval()', C.yi, 15, 'middle', 800) + lab(440, 152, 'torch.no_grad()', C.yi, 15, 'middle', 800) + lab(440, 178, 'no updates', C.yi, 14, 'middle', 700);
      const p = cl(t * 1.3); o += `<line x1="260" y1="140" x2="340" y2="140" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${260 + 80 * p}" cy="140" r="8" fill="${C.ink}"/>`;
      o += lab(300, 260, 'val loss = ' + (0.9 - 0.3 * p).toFixed(2), C.ink, 18, 'middle', 800);
      return o;
    }
    o += `<line x1="60" y1="270" x2="560" y2="270" stroke="${C.ink}" stroke-width="2"/><line x1="60" y1="270" x2="60" y2="40" stroke="${C.ink}" stroke-width="2"/>`;
    const n = Math.round(cl(t * 1.1) * 480); const tr = [], va = [];
    for (let x = 0; x <= n; x += 8) { const e = x / 480; tr.push(`${60 + x},${270 - 200 * Math.exp(-3 * e) - 15}`); va.push(`${60 + x},${270 - 200 * Math.exp(-3 * e) - 30 - 140 * Math.max(0, e - 0.5) ** 2 * 4 * 0 - 120 * Math.max(0, e - 0.55)}`); }
    o += `<polyline points="${tr.join(' ')}" fill="none" stroke="${C.slate}" stroke-width="3"/><polyline points="${va.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="7 4"/>`;
    o += lab(555, 250, 'train', C.slate, 14, 'end', 800) + lab(555, 120, 'validation', C.ink, 14, 'end', 800) + lab(310, 300, 'epochs →', C.soft, 14, 'middle', 700);
    if (t > 0.7) o += `<rect x="300" y="40" width="200" height="34" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(400, 63, 'overfitting starts', C.yi, 14, 'middle', 800);
    return o;
  }
});
