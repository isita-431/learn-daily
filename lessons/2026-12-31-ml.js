// Lesson: sampling - temperature, top-k, top-p (ML concept, Dec 31)
registerLesson('2026-12-31-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'The model gives probabilities', text: 'For the next token, the model outputs a probability for every token in its vocabulary. Then we have to pick one.'},
    {title: 'Greedy: always take the top one', text: 'Picking the most likely token every time is predictable, but text can get repetitive and dull.'},
    {title: 'Temperature reshapes the odds', text: 'Divide the logits by T before softmax. Low T sharpens toward the top token; high T flattens and adds variety.'},
    {title: 'Top-k and top-p cut the long tail', text: 'Top-k keeps only the k most likely tokens. Top-p keeps the smallest set whose probabilities add up to p, like 0.9.'},
    {title: 'Then roll the dice', text: 'Renormalize what is left and sample. The same prompt can give different answers each time.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const words = ['calm', 'tired', 'busy', 'fine', 'happy', 'blue'];
    const logits = [2.0, 1.4, 1.0, 0.6, 0.2, -0.4];
    const sm = T => { const e = logits.map(x => Math.exp(x / T)); const s = e.reduce((a, b) => a + b, 0); return e.map(v => v / s); };
    const bars = (p, keep, hi) => { let s = ''; p.forEach((v, i) => { const h = v * 300; const on = keep ? keep[i] : true; s += `<rect x="${50 + i * 85}" y="${250 - h}" width="60" height="${h}" fill="${i === hi ? C.y : on ? C.slate : C.rule}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(80 + i * 85, 272, words[i], on ? C.ink : C.soft, 14, 'middle', 800) + lab(80 + i * 85, 242 - h, v.toFixed(2), C.ink, 14, 'middle', 700); }); return s; };
    let o = `<line x1="40" y1="250" x2="560" y2="250" stroke="${C.ink}" stroke-width="2"/>`;
    o += lab(300, 30, '“Today I feel …”', C.ink, 16, 'middle', 800);
    if (step === 0) { const p = sm(1).map(v => v * cl(t * 1.4)); o += bars(p); o += lab(300, 315, 'one probability per possible next token', C.ink, 15, 'middle', 800); return o; }
    if (step === 1) { o += bars(sm(1), null, 0) + lab(300, 315, 'greedy picks “calm” every time', C.ink, 15, 'middle', 800); return o; }
    if (step === 2) { const T = t < 0.5 ? 1 - 0.6 * cl(t * 2) : 0.4 + 1.6 * cl(t * 2 - 1); o += bars(sm(T)) + lab(300, 315, 'temperature T = ' + T.toFixed(1) + (T < 0.8 ? ': sharper' : T > 1.2 ? ': flatter' : ''), C.ink, 15, 'middle', 800); return o; }
    if (step === 3) { const p = sm(1); const k = t < 0.5 ? 3 : null; let keep; if (k) keep = p.map((v, i) => i < 3); else { let c = 0; keep = p.map(v => { const k2 = c < 0.9; c += v; return k2; }); } o += bars(p, keep) + lab(300, 315, k ? 'top-k = 3: keep the 3 most likely' : 'top-p = 0.9: keep until 90% is covered', C.ink, 15, 'middle', 800); return o; }
    const p = sm(1).slice(0, 3); const s = p.reduce((a, b) => a + b, 0); const q = p.map(v => v / s).concat([0, 0, 0]);
    const pick = t < 0.5 ? 0 : 1;
    o += bars(q, q.map(v => v > 0), pick) + lab(300, 315, 'sampled: “' + words[pick] + '” (try again → maybe different)', C.ink, 15, 'middle', 800);
    return o;
  }
});
