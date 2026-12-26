// Lesson: computational graphs, detach, no_grad (PyTorch lesson 8)
registerLesson('2026-12-26-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Every result remembers where it came from', text: 'y = w * 3 gets a grad_fn (MulBackward0). Chained results form a graph back to the leaf tensors you created.'},
    {title: 'The graph is freed after backward()', text: 'PyTorch builds a fresh graph every forward pass and frees it after backward. That\'s why it\'s called a dynamic graph.'},
    {title: '.detach() cuts a tensor off', text: 'z = y.detach() shares the same numbers but has no history. Gradients won\'t flow back through z.'},
    {title: 'torch.no_grad() records nothing', text: 'Inside the block no graph is built, which saves memory and time. Use it for evaluation and weight updates.'},
    {title: 'model.eval() is a different switch', text: 'eval() changes layers like dropout and batch norm to inference behaviour. For testing, use both eval() and no_grad().'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const node = (x, y, s, sub, fill = C.pan, op = 1) => `<g opacity="${op.toFixed(2)}"><rect x="${x - 60}" y="${y - 28}" width="120" height="56" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y - 2, s, fill === C.y ? C.yi : (fill === C.slate ? C.bg : C.ink), 16, 'middle', 800) + (sub ? lab(x, y + 18, sub, fill === C.y ? C.yi : (fill === C.slate ? C.bg : C.soft), 13, 'middle', 700) : '') + '</g>';
    let o = '';
    if (step <= 2) {
      const gone = step === 1 && t > 0.6;
      o += node(90, 140, 'w', 'leaf', C.y);
      o += node(300, 140, 'y = w*3', 'MulBackward0', gone ? C.bg : C.pan, step === 0 ? cl(t * 3) : 1);
      o += node(510, 140, 'loss', 'PowBackward0', gone ? C.bg : C.slate, step === 0 ? cl(t * 3 - 1) : 1);
      o += `<line x1="240" y1="140" x2="150" y2="140" stroke="${gone ? C.rule : C.ink}" stroke-width="3"/><line x1="450" y1="140" x2="360" y2="140" stroke="${gone ? C.rule : C.ink}" stroke-width="3"/>`;
      if (step === 0) o += lab(300, 260, 'results point back to their inputs', C.ink, 17, 'middle', 800);
      if (step === 1) o += lab(300, 260, gone ? 'graph freed after backward()' : 'loss.backward() uses the graph…', C.ink, 17, 'middle', 800);
      if (step === 2) {
        o += node(300, 250, 'z = y.detach()', 'no grad_fn', C.y, cl(t * 2));
        o += `<line x1="300" y1="168" x2="300" y2="222" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
        if (t > 0.5) o += lab(350, 200, 'cut', C.ink, 15, 'middle', 800);
        o += lab(300, 320, 'same numbers, no history', C.ink, 16, 'middle', 800);
      }
      return o;
    }
    if (step === 3) {
      o += `<rect x="60" y="50" width="480" height="170" rx="14" fill="${C.pan}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="8 6"/>` + lab(80, 76, 'with torch.no_grad():', C.ink, 16, 'start', 800);
      o += node(180, 145, 'w', 'leaf', C.y) + node(420, 145, 'p = w*3', 'no grad_fn', C.bg, cl(t * 2));
      o += `<line x1="240" y1="145" x2="360" y2="145" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 270, 'nothing recorded: less memory, faster', C.ink, 17, 'middle', 800);
      return o;
    }
    const on = t > 0.5;
    o += lab(150, 60, on ? 'model.eval()' : 'model.train()', C.ink, 18, 'middle', 800);
    for (let i = 0; i < 6; i++) { const drop = !on && (i === 1 || i === 4); o += `<circle cx="${70 + i * 32}" cy="130" r="12" fill="${drop ? C.bg : C.slate}" stroke="${C.ink}" stroke-width="2" ${drop ? 'stroke-dasharray="3 3"' : ''}/>`; }
    o += lab(150, 180, on ? 'dropout off: all units used' : 'dropout drops random units', C.soft, 14, 'middle', 700);
    o += `<rect x="330" y="60" width="230" height="130" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(445, 100, 'for testing:', C.yi, 15, 'middle', 800) + lab(445, 130, 'model.eval()', C.yi, 15, 'middle', 800) + lab(445, 158, '+ torch.no_grad()', C.yi, 15, 'middle', 800);
    o += lab(300, 270, 'eval() changes layer behaviour; no_grad() stops recording', C.ink, 15, 'middle', 800);
    return o;
  }
});
