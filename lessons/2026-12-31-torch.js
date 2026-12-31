// Lesson: torch.optim SGD, momentum and AdamW (PyTorch lesson 13)
registerLesson('2026-12-31-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Hand the weights to an optimizer', text: 'torch.optim.AdamW(model.parameters(), lr=1e-3) takes every parameter and knows how to update it.'},
    {title: 'Three calls per step', text: 'opt.zero_grad() clears old gradients, loss.backward() fills new ones, opt.step() updates every weight.'},
    {title: 'Optimizer state', text: 'SGD with momentum keeps one buffer per weight; AdamW keeps two. That state lives in memory next to the weights.'},
    {title: 'Weight decay', text: 'AdamW shrinks every weight a little each step (weight_decay), which helps against overfitting.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill, tc) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, 15, 'middle', 800);
    let o = '';
    if (step === 0) {
      ['fc1.weight', 'fc1.bias', 'fc2.weight', 'fc2.bias'].forEach((n, i) => { const p = cl(t * 2 - i * 0.25); o += box(40 + 200 * p, 50 + i * 55, 130, 42, n, C.pan, C.ink); });
      o += box(380, 100, 180, 110, '', C.y, C.yi) + lab(470, 145, 'AdamW', C.yi, 18, 'middle', 800) + lab(470, 172, 'lr = 0.001', C.yi, 14, 'middle', 700);
      o += lab(300, 300, 'optimizer = which weights + how to update them', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const k = Math.min(2, Math.floor(t * 3));
      ['opt.zero_grad()', 'loss.backward()', 'opt.step()'].forEach((s, i) => o += box(30 + i * 190, 110, 170, 60, s, i === k ? C.y : C.pan, i === k ? C.yi : C.ink) + (i < 2 ? `<line x1="${200 + i * 190}" y1="140" x2="${220 + i * 190}" y2="140" stroke="${C.ink}" stroke-width="2.5"/>` : ''));
      o += lab(300, 220, ['grads → 0', 'grads filled', 'weights updated'][k], C.ink, 17, 'middle', 800);
      o += lab(300, 300, 'repeat for every batch', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 2) {
      const rows = [['SGD', 1, 0], ['SGD + momentum', 1, 1], ['AdamW', 1, 2]];
      rows.forEach(([n, w, s], i) => { const y = 60 + i * 75; o += lab(40, y + 30, n, C.ink, 15, 'start', 800); o += `<rect x="220" y="${y}" width="100" height="44" fill="${C.slate}"/>` + lab(270, y + 28, 'weights', C.bg, 14, 'middle', 800); for (let j = 0; j < s; j++) o += `<rect x="${330 + j * 110}" y="${y}" width="${100 * cl(t * 2)}" height="44" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + (t > 0.5 ? lab(380 + j * 110, y + 28, j ? 'avg grad²' : 'avg grad', C.yi, 14, 'middle', 800) : ''); });
      o += lab(300, 310, 'AdamW: 2 extra numbers per weight', C.ink, 15, 'middle', 800);
      return o;
    }
    const s = 1 - 0.3 * cl(t);
    for (let i = 0; i < 6; i++) { const v = [0.9, -0.7, 0.5, -0.3, 0.8, -0.5][i] * s; const h = Math.abs(v) * 110; o += `<rect x="${70 + i * 80}" y="${v > 0 ? 170 - h : 170}" width="50" height="${h}" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`; }
    o += `<line x1="50" y1="170" x2="550" y2="170" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 310, 'each step: weights shrink slightly toward 0', C.ink, 15, 'middle', 800);
    return o;
  }
});
