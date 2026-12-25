// Lesson: autograd (PyTorch lesson 7)
registerLesson('2026-12-25-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'requires_grad starts recording', text: 'x = torch.tensor(3.0, requires_grad=True). Every operation on x is now recorded in a graph.'},
    {title: 'The forward pass builds the graph', text: 'y = x² + 2x. PyTorch remembers each step: x → square, x → times 2, then add.'},
    {title: 'backward() walks it in reverse', text: 'y.backward() applies the chain rule from y back to x: dy/dx = 2x + 2 = 8 when x = 3.'},
    {title: 'Gradients land in .grad', text: 'x.grad is now tensor(8.). Gradients add up across backward calls, so reset them with .grad.zero_() each step.'},
    {title: 'Update without recording', text: 'Inside torch.no_grad(), do w -= lr * w.grad. That is one step of gradient descent.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const node = (x, y, s, fill = C.pan, op = 1) => `<g opacity="${op.toFixed(2)}"><rect x="${x - 50}" y="${y - 24}" width="100" height="48" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 6, s, fill === C.y ? C.yi : (fill === C.slate ? C.bg : C.ink), 16, 'middle', 800) + '</g>';
    const N = {x: [80, 160], sq: [250, 90], m2: [250, 230], add: [400, 160], y: [530, 160]};
    let o = '';
    if (step === 4) {
      // loss curve descent
      o += `<path d="M60 60 Q300 330 540 60" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      const pts = [0.1, 0.25, 0.37, 0.45, 0.49];
      const k = Math.min(4, Math.floor(t * 5));
      pts.slice(0, k + 1).forEach((u, i) => { const x = 60 + 480 * u, y = 60 + 4 * 135 * u * (1 - u) * 2 ; o += `<circle cx="${x}" cy="${60 + (1 - Math.pow(1 - 2 * u, 2)) * 135}" r="${i === k ? 9 : 5}" fill="${i === k ? C.y : C.slate}" stroke="${C.ink}" stroke-width="2"/>`; });
      o += lab(300, 260, 'with torch.no_grad():  w -= lr * w.grad', C.ink, 16, 'middle', 800) + lab(300, 290, 'then w.grad.zero_() and repeat', C.soft, 15, 'middle', 700) + lab(300, 40, 'loss', C.slate, 14, 'middle', 800);
      return o;
    }
    const a = step === 0 ? 1 : 1;
    o += node(...N.x, 'x = 3', C.y);
    if (step === 0) { o += lab(320, 170, 'requires_grad=True', C.ink, 18, 'middle', 800) + lab(320, 200, 'recording starts', C.soft, 15, 'middle', 700); return o; }
    const p = step === 1 ? cl(t * 1.5) : 1;
    o += `<g opacity="${p.toFixed(2)}">` + `<line x1="130" y1="150" x2="200" y2="100" stroke="${C.ink}" stroke-width="2"/><line x1="130" y1="170" x2="200" y2="222" stroke="${C.ink}" stroke-width="2"/><line x1="300" y1="95" x2="350" y2="150" stroke="${C.ink}" stroke-width="2"/><line x1="300" y1="225" x2="350" y2="170" stroke="${C.ink}" stroke-width="2"/><line x1="450" y1="160" x2="480" y2="160" stroke="${C.ink}" stroke-width="2"/>` + node(...N.sq, 'x² = 9') + node(...N.m2, '2x = 6') + node(...N.add, 'add') + node(...N.y, 'y = 15', C.slate) + '</g>';
    if (step === 2) {
      const q = cl(t * 1.4);
      const bx = 530 - 450 * q;
      o += `<circle cx="${bx}" cy="${160 + Math.sin(q * Math.PI) * 60}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(250, 40, 'd(x²)/dx = 2x = 6', C.ink, 14, 'middle', 800) + lab(250, 290, 'd(2x)/dx = 2', C.ink, 14, 'middle', 800);
      o += lab(300, 325, 'chain rule backwards: 6 + 2 = 8', C.ink, 16, 'middle', 800);
    }
    if (step === 3) {
      o += `<rect x="20" y="240" width="140" height="44" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 2).toFixed(2)}"/>` + lab(90, 268, 'x.grad = 8', C.yi, 16, 'middle', 800);
      o += lab(400, 300, 'grads accumulate: zero them each step', C.ink, 15, 'middle', 800);
    }
    if (step === 1) o += lab(300, 325, 'forward pass records every step', C.ink, 16, 'middle', 800);
    return o;
  }
});
