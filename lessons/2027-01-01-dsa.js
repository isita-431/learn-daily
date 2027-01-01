// Lesson: Recursion (DSA lesson 14)
registerLesson('2027-01-01-dsa', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'A function that calls itself', text: 'Solve a problem by solving a smaller copy of it. fact(4) = 4 × fact(3).'},
    {title: 'Calls stack up', text: 'Each call waits on the call stack until the smaller one returns.'},
    {title: 'The base case stops it', text: 'fact(1) returns 1 without recursing. Without a base case the stack overflows.'},
    {title: 'Answers flow back up', text: 'Each waiting call multiplies and returns: 1, 2, 6, 24.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const frames = ['fact(4)', 'fact(3)', 'fact(2)', 'fact(1)'];
    const rets = [24, 6, 2, 1];
    let depth, back = 0;
    if (step === 0) depth = 1 + Math.min(1, Math.floor(t * 2));
    if (step === 1) depth = 2 + Math.min(1, Math.floor(t * 2));
    if (step === 2) depth = 4;
    if (step === 3) { depth = 4; back = Math.min(4, Math.floor(t * 5)); }
    o += `<polyline points="90,30 90,290 330,290 330,30" fill="none" stroke="${C.ink}" stroke-width="2.5"/>` + lab(210, 22, 'call stack', C.soft, 14, 'middle', 700);
    for (let i = 0; i < depth; i++) {
      const done = step === 3 && i >= 4 - back;
      if (step === 3 && i > 4 - back && back > 0 && i !== 4 - back) continue;
      const y = 236 - i * 58; const top = i === depth - 1;
      o += `<rect x="100" y="${y}" width="220" height="48" rx="8" fill="${done ? C.y : top && step === 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(210, y + 30, frames[i] + (done ? ' = ' + rets[i] : i < 3 ? ' → ' + (4 - i) + ' × fact(' + (3 - i) + ')' : ''), done || (top && step === 2) ? C.yi : C.ink, 15, 'middle', 800);
    }
    const msg = ['fact(n) = n × fact(n − 1)', 'each call waits for the next', 'base case: fact(1) = 1', back >= 4 ? 'fact(4) = 24' : 'returning: ' + rets.slice(4 - Math.max(1, back)).reverse().join(', ')][step];
    o += lab(460, 150, msg, C.ink, 16, 'middle', 800);
    if (step === 2) o += lab(460, 180, 'no base case → RecursionError', C.soft, 14, 'middle', 700);
    return o;
  }
});
