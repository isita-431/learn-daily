// Lesson: attention, queries keys values (ML concept, Dec 24)
registerLesson('2026-12-24-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Each token looks at the others', text: 'To understand "it" in "the cat sat because it was tired", the model needs to look back at "cat".'},
    {title: 'Every token makes a query, a key and a value', text: 'Three small linear layers turn each token into Q (what am I looking for?), K (what do I contain?) and V (what do I pass on?).'},
    {title: 'Scores: query · key', text: 'The query of "it" is compared with every key using a dot product. A higher score means a better match.'},
    {title: 'Softmax turns scores into weights', text: 'Divide by √d, then softmax: the weights are positive and add up to 1. Here "cat" gets 0.7.'},
    {title: 'Output: a weighted mix of values', text: 'The new vector for "it" is 0.7 × V(cat) + smaller shares of the others. Now "it" carries meaning from "cat".'},
    {title: 'Why the KV cache works', text: 'Keys and values of earlier tokens never change, so they are stored and reused. Only the new token\'s query is fresh each step.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const toks = ['the', 'cat', 'sat', 'because', 'it'];
    const TX = k => 70 + k * 115;
    const w = [0.05, 0.7, 0.08, 0.07, 0.1];
    const sc = [0.4, 3.1, 0.7, 0.6, 1.0];
    const tok = (k, fill) => `<rect x="${TX(k) - 48}" y="40" width="96" height="40" rx="20" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(TX(k), 66, toks[k], fill === C.y ? C.yi : C.ink, 15, 'middle', 800);
    let o = '';
    toks.forEach((_, k) => o += tok(k, k === 4 ? C.y : (step >= 3 && k === 1 ? C.pan : C.bg)));
    if (step === 0) {
      const p = cl(t * 1.5);
      o += `<path d="M${TX(4)} 85 Q${(TX(4) + TX(1)) / 2} ${85 + 90 * p} ${TX(4) - (TX(4) - TX(1)) * p} 85" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(300, 260, 'which earlier word does "it" refer to?', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 1) {
      toks.forEach((_, k) => ['Q', 'K', 'V'].forEach((m, j) => { const a = cl(t * 3 - k * 0.3); o += `<g opacity="${a.toFixed(2)}"><rect x="${TX(k) - 45 + j * 31}" y="110" width="28" height="28" rx="5" fill="${m === 'Q' && k === 4 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(TX(k) - 31 + j * 31, 130, m, C.ink, 14, 'middle', 800) + '</g>'; }));
      o += lab(300, 220, 'Q: what am I looking for?', C.ink, 16, 'middle', 800) + lab(300, 248, 'K: what do I contain?   V: what do I pass on?', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 2 || step === 3) {
      toks.forEach((_, k) => {
        const val = step === 2 ? sc[k] : w[k];
        const h = (step === 2 ? val * 45 : val * 180) * cl(t * 2);
        const hi = k === 1;
        o += `<rect x="${TX(k) - 22}" y="${270 - h}" width="44" height="${h.toFixed(1)}" rx="4" fill="${hi ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>`;
        if (t > 0.5) o += lab(TX(k), 262 - h, step === 2 ? val.toFixed(1) : val.toFixed(2), C.ink, 14, 'middle', 800);
      });
      o += `<line x1="20" y1="270" x2="580" y2="270" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 310, step === 2 ? 'score = q(it) · k(each token)' : 'weights = softmax(scores / √d)   sum = 1', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 4) {
      toks.forEach((_, k) => {
        const p = cl(t * 1.6);
        const x = TX(k) + (300 - TX(k)) * p, y = 130 + 90 * p;
        const r = 6 + w[k] * 30;
        o += `<rect x="${TX(k) - 20}" y="110" width="40" height="28" rx="5" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(TX(k), 130, 'V', C.ink, 14, 'middle', 800);
        o += `<circle cx="${x}" cy="${y}" r="${r}" fill="${k === 1 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5" opacity="${(1 - p * 0.4).toFixed(2)}"/>`;
      });
      if (t > 0.65) o += `<rect x="230" y="245" width="140" height="44" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 273, 'new "it"', C.yi, 16, 'middle', 800);
      o += lab(300, 320, '0.7 × V(cat) + small bits of the rest', C.ink, 15, 'middle', 800);
      return o;
    }
    // step 5: KV cache
    toks.forEach((_, k) => { if (k < 4) o += `<rect x="${TX(k) - 40}" y="110" width="80" height="30" rx="6" fill="${C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(TX(k), 130, 'K, V', C.bg, 14, 'middle', 800); });
    o += `<rect x="${TX(4) - 40}" y="110" width="80" height="30" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 2).toFixed(2)}"/>` + lab(TX(4), 130, 'Q, K, V', C.yi, 14, 'middle', 800);
    o += `<rect x="15" y="100" width="${TX(3) + 50 - 15}" height="50" rx="10" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + lab(TX(1) + 55, 175, 'KV cache: stored, reused every step', C.ink, 15, 'middle', 800);
    o += lab(300, 260, 'new token: compute its Q, K, V only', C.ink, 17, 'middle', 800);
    return o;
  }
});
