// Lesson: linear attention and hybrid models (ML concept, Jan 1)
registerLesson('2027-01-01-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Full attention grows with length', text: 'Each new token compares itself with every earlier token. Cost and KV cache grow with the context: n² work overall.'},
    {title: 'Linear attention keeps a running summary', text: 'Instead of storing every key and value, fold each one into a fixed-size state as it arrives.'},
    {title: 'Constant cost per token', text: 'Each new token reads the same small state, whether it is token 10 or token 1,000,000.'},
    {title: 'The catch: a summary forgets details', text: 'A fixed state can blur exact facts from long ago. Full attention can still look up any single token.'},
    {title: 'Hybrids mix both', text: 'Most layers use linear attention or state-space blocks; a few full-attention layers keep precise recall.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const n = 10;
    const tokRow = (k, hi) => { let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${40 + i * 52}" y="230" width="42" height="36" rx="6" fill="${i === k ? C.y : i < k ? C.pan : C.bg}" stroke="${i <= k ? C.ink : C.rule}" stroke-width="1.5"/>`; return s; };
    if (step === 0) {
      const k = 1 + Math.floor(cl(t) * (n - 2));
      o += tokRow(k);
      for (let i = 0; i < k; i++) o += `<path d="M${61 + k * 52},230 Q${(61 + k * 52 + 61 + i * 52) / 2},${230 - 30 - (k - i) * 14} ${61 + i * 52},230" fill="none" stroke="${C.slate}" stroke-width="1.5"/>`;
      o += lab(300, 300, 'token ' + (k + 1) + ' looks at ' + k + ' earlier tokens', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1 || step === 2) {
      const k = Math.floor(cl(t) * (n - 1));
      o += tokRow(k);
      o += `<rect x="230" y="50" width="140" height="80" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2.5"/>` + lab(300, 85, 'state', C.yi, 17, 'middle', 800) + lab(300, 110, 'fixed size', C.yi, 14, 'middle', 700);
      o += `<line x1="${61 + k * 52}" y1="230" x2="300" y2="130" stroke="${C.ink}" stroke-width="2.5"/>`;
      o += lab(300, 300, step === 1 ? 'fold each token into the state' : 'same cost for every new token', C.ink, 16, 'middle', 800);
      if (step === 2) o += lab(40, 175, 'cost per token: constant', C.ink, 15, 'start', 800);
      return o;
    }
    if (step === 3) {
      const fade = cl(t * 1.2);
      for (let i = 0; i < n; i++) { const op = i < 5 ? 1 - 0.75 * fade * (5 - i) / 5 : 1; o += `<rect x="${40 + i * 52}" y="120" width="42" height="36" rx="6" fill="${i === 1 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5" opacity="${op.toFixed(2)}"/>`; }
      o += lab(82, 105, 'a name from long ago', C.ink, 14, 'start', 800);
      o += lab(300, 230, 'old details blur inside the summary', C.ink, 16, 'middle', 800) + lab(300, 262, 'exact recall needs full attention', C.soft, 15, 'middle', 700);
      return o;
    }
    const layers = ['linear', 'linear', 'linear', 'full', 'linear', 'linear', 'linear', 'full'];
    layers.forEach((l, i) => { const op = cl(t * 3 - i * 0.2); o += `<g opacity="${op.toFixed(2)}"><rect x="150" y="${20 + i * 34}" width="300" height="28" rx="6" fill="${l === 'full' ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(300, 39 + i * 34, l === 'full' ? 'full attention' : 'linear / state-space', l === 'full' ? C.yi : C.ink, 14, 'middle', 800) + '</g>'; });
    o += lab(300, 318, 'hybrid: mostly cheap layers, a few precise ones', C.ink, 15, 'middle', 800);
    return o;
  }
});
