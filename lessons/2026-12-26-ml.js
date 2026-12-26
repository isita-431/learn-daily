// Lesson: tokenization / BPE (ML concept, Dec 26)
registerLesson('2026-12-26-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Models read numbers, not letters', text: 'Text is split into tokens, and each token has an ID in a fixed vocabulary. The model only ever sees the IDs.'},
    {title: 'Start from single characters', text: 'BPE (byte-pair encoding) starts with every character as its own token: l o w, l o w e r, l o w e s t.'},
    {title: 'Merge the most common pair', text: 'Count neighbouring pairs. "l o" appears 3 times, so it becomes one new token "lo".'},
    {title: 'Repeat until the vocabulary is full', text: 'Next "lo w" becomes "low". After tens of thousands of merges, common words are one token and rare words split into pieces.'},
    {title: 'Tokens decide cost and context', text: 'English is about 1.3 tokens per word. Prices, speed and context limits are all counted in tokens, not words.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const tok = (x, y, s, fill, w = 36) => `<rect x="${x}" y="${y}" width="${w}" height="38" rx="7" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + 25, s, fill === C.y ? C.yi : (fill === C.slate ? C.bg : C.ink), 16, 'middle', 800);
    const row = (y, parts, hl) => { let x = 60, s = ''; parts.forEach(p => { const w = 20 + p.length * 14; s += tok(x, y, p, hl && hl.includes(p) ? C.y : C.bg, w); x += w + 8; }); return s; };
    let o = '';
    if (step === 0) {
      const p = cl(t * 1.5);
      o += lab(300, 50, '"the cat sat"', C.ink, 20, 'middle', 800);
      [['the', 1820], [' cat', 9246], [' sat', 7731]].forEach(([w, id], k) => {
        o += tok(120 + k * 130, 90, w.trim(), C.pan, 100);
        o += `<g opacity="${p.toFixed(2)}">` + tok(120 + k * 130, 170, id, C.y, 100) + '</g>';
        o += `<line x1="${170 + k * 130}" y1="128" x2="${170 + k * 130}" y2="170" stroke="${C.ink}" stroke-width="2"/>`;
      });
      o += lab(300, 280, 'text → tokens → IDs', C.ink, 17, 'middle', 800);
      return o;
    }
    const words = [['l', 'o', 'w'], ['l', 'o', 'w', 'e', 'r'], ['l', 'o', 'w', 'e', 's', 't']];
    const merge = (ws, a, b) => ws.map(w => { const out = []; for (let i = 0; i < w.length; i++) { if (i < w.length - 1 && w[i] === a && w[i + 1] === b) { out.push(a + b); i++; } else out.push(w[i]); } return out; });
    if (step === 1) { words.forEach((w, k) => o += row(40 + k * 60, w)); o += lab(300, 260, 'every character is a token', C.ink, 17, 'middle', 800); return o; }
    if (step === 2) {
      const done = t > 0.55;
      const ws = done ? merge(words, 'l', 'o') : words;
      ws.forEach((w, k) => o += row(40 + k * 60, w, done ? ['lo'] : ['l', 'o']));
      o += `<rect x="400" y="40" width="170" height="160" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(485, 64, 'pair counts', C.ink, 15, 'middle', 800);
      [['l o', 3], ['o w', 3], ['w e', 2], ['e r', 1]].forEach(([p, n], i) => o += lab(485, 92 + i * 26, p + ' : ' + n, i === 0 ? C.ink : C.soft, 15, 'middle', i === 0 ? 800 : 700));
      o += lab(300, 260, done ? 'new token: "lo"' : 'most common pair: l o', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 3) {
      let ws = merge(words, 'l', 'o');
      const done = t > 0.5;
      if (done) ws = merge(ws, 'lo', 'w');
      ws.forEach((w, k) => o += row(40 + k * 60, w, done ? ['low'] : ['lo', 'w']));
      o += lab(300, 240, done ? 'new token: "low"' : 'next pair: lo w', C.ink, 17, 'middle', 800) + lab(300, 270, '~50,000–200,000 merges for a real vocabulary', C.soft, 15, 'middle', 700);
      return o;
    }
    const n = Math.round(13 * cl(t * 1.3));
    o += lab(300, 60, '"Typing rhythm can reveal stress levels."', C.ink, 18, 'middle', 800);
    const pieces = ['Typing', ' rhythm', ' can', ' reveal', ' stress', ' levels', '.'];
    let x = 50;
    pieces.forEach((p, k) => { const w = 16 + p.trim().length * 11; o += `<g opacity="${k < n ? 1 : 0.2}">` + tok(x, 100, p.trim(), k % 2 ? C.pan : C.y, w) + '</g>'; x += w + 6; });
    o += lab(300, 200, '6 words → 7 tokens', C.ink, 18, 'middle', 800) + lab(300, 230, 'about 1.3 tokens per English word', C.soft, 15, 'middle', 700);
    o += lab(300, 290, 'price, speed and context are counted in tokens', C.ink, 16, 'middle', 800);
    return o;
  }
});
