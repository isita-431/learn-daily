// Lesson: moving work to the GPU (PyTorch lesson 6)
registerLesson('2026-12-24-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'CPU and GPU have separate memory', text: 'A tensor lives on one device. The GPU can only compute on tensors in its own memory.'},
    {title: '.to(device) copies across', text: 'x.to("cuda") copies the data over the PCIe link to the GPU. The copy takes time, so do it once, not every step.'},
    {title: 'Both inputs must be on the same device', text: 'Mixing a CPU tensor and a GPU tensor raises an error: "Expected all tensors to be on the same device".'},
    {title: 'GPU calls return before the work is done', text: 'PyTorch queues GPU work and moves on. A timer stopped right away measures almost nothing.'},
    {title: 'Synchronize, then stop the timer', text: 'torch.cuda.synchronize() waits for the queued work. Warm up first, then time several runs.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const dev = (x, name, sub, fill) => `<rect x="${x}" y="40" width="200" height="170" rx="14" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 100, 68, name, fill === C.slate ? C.bg : C.ink, 17, 'middle', 800) + lab(x + 100, 90, sub, fill === C.slate ? C.bg : C.soft, 13, 'middle', 700);
    const ten = (x, y, s, fill = C.y) => `<rect x="${x}" y="${y}" width="70" height="44" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 35, y + 28, s, fill === C.y ? C.yi : C.ink, 16, 'middle', 800);
    let o = '';
    if (step <= 2) {
      o += dev(30, 'CPU', 'system RAM', C.pan) + dev(370, 'GPU', 'its own VRAM', C.slate);
      o += `<line x1="230" y1="125" x2="370" y2="125" stroke="${C.ink}" stroke-width="4"/>` + lab(300, 115, 'PCIe', C.ink, 14, 'middle', 800);
    }
    if (step === 0) { o += ten(95, 120, 'x'); o += lab(300, 280, 'x.device → cpu', C.ink, 17, 'middle', 800); }
    if (step === 1) { const p = cl(t * 1.5); o += ten(95, 120, 'x', C.bg) + ten(95 + 340 * p, 120, 'x'); o += lab(300, 280, 'x = x.to("cuda")', C.ink, 17, 'middle', 800); }
    if (step === 2) {
      o += ten(95, 120, 'w') + ten(435, 120, 'x');
      if (t > 0.35) o += `<rect x="90" y="235" width="420" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 266, 'x @ w → RuntimeError: same device', C.yi, 16, 'middle', 800);
      o += lab(300, 315, 'fix: w = w.to(device)', C.ink, 16, 'middle', 800);
    }
    if (step >= 3) {
      o += lab(40, 60, 'Python', C.ink, 15, 'start', 800) + lab(40, 150, 'GPU', C.ink, 15, 'start', 800);
      o += `<line x1="110" y1="55" x2="580" y2="55" stroke="${C.rule}" stroke-width="2"/><line x1="110" y1="145" x2="580" y2="145" stroke="${C.rule}" stroke-width="2"/>`;
      const p = cl(t * 1.3);
      o += `<rect x="120" y="40" width="40" height="30" rx="5" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(140, 60, 'x@x', C.ink, 12, 'middle', 800);
      o += `<rect x="140" y="130" width="${(380 * p).toFixed(0)}" height="30" rx="5" fill="${C.slate}"/>` + (p > 0.4 ? lab(330, 150, 'matrix multiply running', C.bg, 13, 'middle', 800) : '');
      if (step === 3) {
        o += `<rect x="170" y="40" width="70" height="30" rx="5" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(205, 60, 'stop timer', C.yi, 12, 'middle', 800);
        o += lab(300, 230, 'measured: 0.05 ms', C.ink, 18, 'middle', 800) + lab(300, 258, 'real work: much longer', C.soft, 15, 'middle', 700);
      } else {
        o += `<rect x="170" y="40" width="${(350 * p).toFixed(0)}" height="30" rx="5" fill="${C.rule}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(180, 60, 'synchronize()', C.ink, 12, 'start', 800);
        if (p > 0.95) o += `<rect x="525" y="40" width="55" height="30" rx="5" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(552, 60, 'stop', C.yi, 12, 'middle', 800);
        o += lab(300, 230, 'now the time is real', C.ink, 18, 'middle', 800) + lab(300, 258, 'warm up once, then average several runs', C.soft, 15, 'middle', 700);
      }
    }
    return o;
  }
});
