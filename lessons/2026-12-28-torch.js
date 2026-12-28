// Lesson: nn.Module and nn.Parameter (PyTorch lesson 10)
registerLesson('2026-12-28-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A Module is a box of weights plus a forward()', text: 'Subclass nn.Module, create layers in __init__, and say how data flows in forward().'},
    {title: 'nn.Parameter registers a weight', text: 'Wrap a tensor in nn.Parameter and the module tracks it, with requires_grad=True turned on.'},
    {title: 'Layers nest inside modules', text: 'nn.Linear(4, 3) is itself a Module with a 3×4 weight and 3 biases. Modules can hold modules.'},
    {title: 'parameters() finds them all', text: 'model.parameters() walks every nested part, which is what you hand to the optimizer.'},
    {title: 'Call the model, not forward()', text: 'model(x) runs forward(x) plus PyTorch hooks. Shapes: a batch of 2 rows of 4 features gives 2 rows of 3.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = `<rect x="140" y="30" width="320" height="230" rx="14" fill="${C.pan}" stroke="${C.ink}" stroke-width="2.5"/>` + lab(300, 58, 'StressNet (nn.Module)', C.ink, 16, 'middle', 800);
    const linOn = step >= 2 || step === 0, parOn = step >= 1 || step === 0;
    o += `<rect x="165" y="80" width="170" height="110" rx="10" fill="${step === 2 ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${linOn ? 1 : 0.3}"/>` + lab(250, 105, 'fc = nn.Linear(4, 3)', step === 2 ? C.yi : C.ink, 14, 'middle', 800);
    if (step >= 2) { for (let r = 0; r < 3; r++) for (let c = 0; c < 4; c++) o += `<rect x="${185 + c * 22}" y="${120 + r * 18}" width="18" height="14" fill="${C.slate}"/>`; for (let r = 0; r < 3; r++) o += `<rect x="${290 + 0}" y="${120 + r * 18}" width="18" height="14" fill="${C.ink}"/>`; o += lab(250, 182, '12 weights + 3 biases', step === 2 ? C.yi : C.soft, 13, 'middle', 700); }
    o += `<rect x="350" y="80" width="95" height="110" rx="10" fill="${step === 1 ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${parOn ? 1 : 0.3}"/>` + lab(397, 110, 'scale', step === 1 ? C.yi : C.ink, 15, 'middle', 800) + lab(397, 135, 'Parameter', step === 1 ? C.yi : C.soft, 13, 'middle', 700) + lab(397, 160, '3 values', step === 1 ? C.yi : C.soft, 13, 'middle', 700);
    o += `<rect x="165" y="205" width="280" height="40" rx="8" fill="${step === 0 ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(305, 231, 'forward(x): fc(x) * scale', step === 0 ? C.yi : C.ink, 14, 'middle', 800);
    if (step === 3) { const n = Math.round(18 * cl(t * 1.3)); o += lab(300, 295, 'model.parameters() → ' + n + ' numbers', C.ink, 17, 'middle', 800) + lab(300, 322, 'scale, fc.weight, fc.bias', C.soft, 14, 'middle', 700); }
    if (step === 4) { const p = cl(t * 1.4); o += `<rect x="${20 + 0}" y="120" width="${Math.max(0, 100 * (1 - p))}" height="40" rx="6" fill="${C.slate}"/>` + (p < 1 ? lab(70, 182, 'x: [2, 4]', C.ink, 14, 'middle', 800) : '') + `<rect x="${480}" y="120" width="${100 * p}" height="40" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + (p > 0.5 ? lab(530, 182, 'out: [2, 3]', C.ink, 14, 'middle', 800) : '') + lab(300, 300, 'out = model(x)', C.ink, 17, 'middle', 800); }
    if (step === 0) o += lab(300, 300, 'layers in __init__, data flow in forward()', C.ink, 15, 'middle', 800);
    if (step === 1) o += lab(300, 300, 'nn.Parameter → tracked and trainable', C.ink, 15, 'middle', 800);
    if (step === 2) o += lab(300, 300, 'modules inside modules', C.ink, 15, 'middle', 800);
    return o;
  }
});
