// Lesson: speculative decoding
registerLesson('2026-12-20-ml', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'Normal decoding: one token per big step', text: 'The big model makes one full pass for every token. Four tokens take four slow passes.'},
    {title: 'A small draft model guesses ahead', text: 'The draft model is tiny and fast. It quickly guesses the next four tokens.'},
    {title: 'The big model checks all four at once', text: 'One pass of the big model scores every guess together. It agrees with the first three, not the fourth.'},
    {title: 'Keep the good ones, fix the first miss', text: 'The three accepted tokens stay. The big model writes its own token where the draft was wrong.'},
    {title: 'Four tokens for one big pass', text: 'Same text the big model would have written alone, in a fraction of the time. More accepted guesses means more speed.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const tok = (x, y, s, fill, op = 1, dashed = false) => `<g opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="84" height="36" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="2" ${dashed ? 'stroke-dasharray="5 4"' : ''}/>${lab(x + 42, y + 24, s, fill === C.y || fill === C.bg || fill === C.pan ? C.ink : C.bg, 16, 'middle', 800)}</g>`;
    const ctx = ['The', 'cat'], g = ['sat', 'on', 'a', 'mat'], fixed = 'the';
    let o = '';
    o += tok(20, 30, ctx[0], C.slate) + tok(112, 30, ctx[1], C.slate);
    const big = (hot) => `<rect x="380" y="200" width="200" height="90" rx="12" fill="${hot ? C.ink : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(480, 252, 'Big model', hot ? C.bg : C.ink, 20, 'middle', 800);
    const small = (hot) => `<rect x="20" y="220" width="120" height="70" rx="12" fill="${hot ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(80, 262, 'Draft', C.ink, 18, 'middle', 800);
    if (step === 0) {
      o += big(true);
      const n = Math.min(4, Math.floor(t * 4.6));
      for (let k = 0; k < n; k++) o += tok(204 + k * 92, 30, g[k], C.slate);
      o += lab(300, 140, 'passes of the big model: ' + n, C.ink, 18, 'middle', 800);
      o += lab(300, 166, 'each pass is slow', C.soft, 15);
      return o;
    }
    o += big(step === 2) + small(step === 1);
    const xs = k => 204 + k * 92;
    if (step === 1) {
      for (let k = 0; k < 4; k++) o += tok(xs(k), 30, g[k], C.pan, cl(t * 5 - k), true);
      o += lab(300, 140, 'draft guesses 4 tokens fast', C.ink, 18, 'middle', 800);
    }
    if (step === 2) {
      for (let k = 0; k < 4; k++) {
        o += tok(xs(k), 30, g[k], C.pan, 1, true);
        const show = cl(t * 2 - 0.4);
        if (show > 0) o += lab(xs(k) + 42, 100, k < 3 ? '✓' : '✗', C.ink, 26, 'middle', 800).replace('opacity', '') ;
      }
      o += `<path d="M480 200 V${120}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 4"/>`;
      o += lab(300, 160, 'one pass checks all four', C.ink, 18, 'middle', 800);
    }
    if (step === 3) {
      for (let k = 0; k < 3; k++) o += tok(xs(k), 30, g[k], C.slate);
      o += tok(xs(3), 30 - 40 * (1 - t), g[3], C.pan, 1 - t, true);
      o += tok(xs(3), 30, fixed, C.y, cl(t * 1.5));
      o += lab(300, 140, '3 accepted + 1 from the big model', C.ink, 18, 'middle', 800);
    }
    if (step === 4) {
      for (let k = 0; k < 3; k++) o += tok(xs(k), 30, g[k], C.slate);
      o += tok(xs(3), 30, fixed, C.y);
      const bar = (y, name, w, n) => lab(140, y + 20, name, C.ink, 15, 'end', 800) + `<rect x="150" y="${y}" width="${(300 * w * t).toFixed(1)}" height="28" rx="5" fill="${n === 1 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>`;
      o = o.replace(big(false), '').replace(small(false), '');
      o += bar(110, 'normal', 1, 4) + lab(560, 130, '4 passes', C.ink, 14, 'end', 800);
      o += bar(160, 'speculative', 0.3, 1) + lab(560, 180, '1 pass + tiny drafts', C.ink, 14, 'end', 800);
    }
    return o;
  }
});
