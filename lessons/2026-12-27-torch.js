// Lesson: gradient descent by hand on a line fit (PyTorch lesson 9)
registerLesson('2026-12-27-torch', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Four points on a line', text: 'The data follows y = 2x + 1. We start with w = 0 and b = 0, a flat line, and want PyTorch to find w and b.'},
    {title: 'Measure the error', text: 'pred = w·x + b. The loss is the mean of the squared gaps between pred and y. A flat line has a big loss.'},
    {title: 'backward() gives the slope of the loss', text: 'w.grad and b.grad say which way to nudge each number to make the loss smaller.'},
    {title: 'Step, zero, repeat', text: 'w -= lr · w.grad, the same for b, reset the grads, and do it again. The line swings into place.'},
    {title: 'Converged: w ≈ 2, b ≈ 1', text: 'After enough steps the loss is near zero. This loop is what optimizers like SGD and Adam automate.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const X = v => 60 + v * 70, Y = v => 290 - v * 26;
    let o = `<line x1="40" y1="290" x2="380" y2="290" stroke="${C.ink}" stroke-width="2"/><line x1="60" y1="300" x2="60" y2="30" stroke="${C.ink}" stroke-width="2"/>`;
    const pts = [[1, 3], [2, 5], [3, 7], [4, 9]];
    pts.forEach(([x, y]) => o += `<circle cx="${X(x)}" cy="${Y(y)}" r="7" fill="${C.ink}"/>`);
    // trajectory of (w,b) from gradient descent with lr 0.05
    const traj = []; { let w = 0, b = 0; for (let i = 0; i <= 400; i++) { traj.push([w, b]); let gw = 0, gb = 0; pts.forEach(([x, y]) => { const e = w * x + b - y; gw += 2 * e * x / 4; gb += 2 * e / 4; }); w -= 0.05 * gw; b -= 0.05 * gb; } }
    let k = 0;
    if (step === 3) k = Math.floor(cl(t) * 60);
    if (step === 4) k = 400;
    const [w, b] = traj[k];
    o += `<line x1="${X(0)}" y1="${Y(b)}" x2="${X(4.6)}" y2="${Y(w * 4.6 + b)}" stroke="${C.y}" stroke-width="4"/>`;
    if (step === 1 || step === 2) pts.forEach(([x, y]) => o += `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(x)}" y2="${Y(w * x + b)}" stroke="${C.slate}" stroke-width="2" stroke-dasharray="4 3" opacity="${step === 1 ? cl(t * 2).toFixed(2) : 1}"/>`);
    let loss = 0; pts.forEach(([x, y]) => loss += (w * x + b - y) ** 2 / 4);
    o += `<rect x="400" y="40" width="180" height="150" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>`;
    o += lab(490, 74, 'w = ' + w.toFixed(2), C.ink, 17, 'middle', 800) + lab(490, 104, 'b = ' + b.toFixed(2), C.ink, 17, 'middle', 800) + lab(490, 140, 'loss = ' + loss.toFixed(2), step === 1 ? C.ink : C.soft, 16, 'middle', 800);
    if (step === 0) o += lab(490, 175, 'start: flat line', C.soft, 14, 'middle', 700);
    if (step === 2) o += `<rect x="400" y="210" width="180" height="70" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 2).toFixed(2)}"/>` + lab(490, 238, 'w.grad = −35', C.yi, 15, 'middle', 800) + lab(490, 262, 'b.grad = −12', C.yi, 15, 'middle', 800);
    if (step === 3) o += lab(490, 240, 'step ' + k, C.ink, 17, 'middle', 800) + lab(490, 266, 'lr = 0.05', C.soft, 14, 'middle', 700);
    if (step === 4) o += lab(490, 240, 'y ≈ 2x + 1', C.ink, 18, 'middle', 800);
    return o;
  }
});
