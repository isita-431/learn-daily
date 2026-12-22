// Lesson: prefix caching (ML concept, Dec 22)
registerLesson('2026-12-22-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Most prompts start the same way', text: 'Many requests share a long system prompt or the same document, and only the last few tokens differ.'},
    {title: 'Request 1: compute everything', text: 'Prefill runs the whole prompt through the model and builds the KV cache, block by block.'},
    {title: 'Keep the blocks after the request', text: 'Instead of throwing the KV cache away, the server stores each block under a hash of its tokens and everything before them.'},
    {title: 'Request 2: reuse the matching prefix', text: 'The first blocks match, so their keys and values are loaded instead of recomputed. Only the new tokens need prefill.'},
    {title: 'One different token breaks the chain', text: 'Matching only works from the start. Change one early token and every block after it is a miss.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const blk = (x, y, w, fill, txt, tf = C.ink, op = 1) => `<g opacity="${op.toFixed(2)}"><rect x="${x}" y="${y}" width="${w}" height="40" rx="7" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + 26, txt, tf, 14, 'middle', 800) + '</g>';
    const BW = 92, X0 = 40;
    const sys = ['system', 'prompt', 'rules', 'examples'];
    let o = '';
    const row = (y, tail, fills, tails) => { let s = ''; sys.forEach((w, k) => s += blk(X0 + k * (BW + 6), y, BW, fills[k], w, fills[k] === C.slate ? C.bg : (fills[k] === C.y ? C.yi : C.ink))); s += blk(X0 + 4 * (BW + 6), y, 120, tails, tail, tails === C.y ? C.yi : C.ink); return s; };
    if (step === 0) {
      ['question A', 'question B', 'question C'].forEach((q, i) => o += row(50 + i * 70, q, sys.map(() => C.pan), C.y));
      o += lab(300, 290, 'same start, different ending', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const n = Math.floor(cl(t * 1.2) * 5.99);
      o += lab(40, 40, 'request 1', C.ink, 15, 'start', 800);
      o += row(55, 'question A', sys.map((_, k) => k < n ? C.slate : C.pan), n >= 5 ? C.slate : C.pan);
      o += lab(300, 160, 'prefill: ' + Math.min(n, 5) + ' of 5 blocks computed', C.ink, 16, 'middle', 800);
      o += lab(300, 290, 'all tokens run through the model', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 2) {
      o += lab(40, 40, 'request 1 done', C.ink, 15, 'start', 800);
      o += row(55, 'question A', sys.map(() => C.slate), C.slate);
      o += `<rect x="40" y="170" width="520" height="80" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(56, 192, 'prefix cache (GPU memory)', C.slate, 13, 'start', 800);
      sys.forEach((w, k) => { const p = cl(t * 2.5 - k * 0.3); o += blk(56 + k * 100, 202 - 0 * p, 90, C.y, '#' + (k + 1) + ' ' + w, C.yi, p); });
      o += lab(300, 300, 'each block is stored under a chained hash', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 3) {
      o += lab(40, 40, 'request 2', C.ink, 15, 'start', 800);
      const n = cl(t * 1.5);
      o += row(55, 'question B', sys.map(() => n > 0.3 ? C.y : C.pan), n > 0.8 ? C.slate : C.pan);
      o += lab(225, 125, n > 0.3 ? 'loaded from cache' : '', C.ink, 14, 'middle', 800);
      o += lab(490, 125, n > 0.8 ? 'computed' : '', C.ink, 14, 'middle', 800);
      o += `<rect x="40" y="170" width="520" height="80" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(56, 192, 'prefix cache', C.slate, 13, 'start', 800);
      sys.forEach((w, k) => o += blk(56 + k * 100, 202, 90, C.y, '#' + (k + 1) + ' ' + w, C.yi));
      o += lab(300, 300, '4 of 5 blocks reused: much faster first token', C.ink, 16, 'middle', 800);
      return o;
    }
    // step 4
    o += lab(40, 40, 'request 3: one word changed in block 2', C.ink, 15, 'start', 800);
    const fills = [C.y, t > 0.3 ? C.slate : C.pan, t > 0.5 ? C.slate : C.pan, t > 0.7 ? C.slate : C.pan];
    sys.forEach((w, k) => o += blk(X0 + k * (BW + 6), 55, BW, fills[k], k === 1 ? 'PROMPT' : w, fills[k] === C.slate ? C.bg : (fills[k] === C.y ? C.yi : C.ink)));
    o += blk(X0 + 4 * (BW + 6), 55, 120, t > 0.9 ? C.slate : C.pan, 'question C', t > 0.9 ? C.bg : C.ink);
    o += lab(88, 125, 'hit', C.ink, 14, 'middle', 800) + lab(330, 125, 'miss, miss, miss…', C.ink, 14, 'middle', 800);
    o += lab(300, 230, 'put the fixed parts first,', C.ink, 17, 'middle', 800) + lab(300, 256, 'the changing parts last', C.ink, 17, 'middle', 800);
    return o;
  }
});
