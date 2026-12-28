// Lesson: embeddings (ML concept, Dec 28)
registerLesson('2026-12-28-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Each token ID picks a row', text: 'The embedding table has one row of numbers per token in the vocabulary. Token 42 just means: take row 42.'},
    {title: 'Rows are points in space', text: 'Each row is a vector, a point in a space with hundreds or thousands of dimensions. Here we draw just two.'},
    {title: 'Training moves similar words together', text: 'Words used in similar ways get nudged toward each other, so calm and relaxed end up close.'},
    {title: 'Closeness = cosine similarity', text: 'Measure the angle between two vectors. A small angle means similar meaning, a wide angle means unrelated.'},
    {title: 'Search by meaning', text: 'Embed a question and many documents, then return the nearest ones. This is how semantic search and RAG find text.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      const rows = [['40', '0.1  -0.7  0.3 …'], ['41', '0.5   0.2 -0.1 …'], ['42', '0.9   0.1  0.4 …'], ['43', '-0.3  0.8  0.0 …']];
      rows.forEach(([id, v], i) => { const hl = i === 2 && t > 0.4; o += `<rect x="250" y="${50 + i * 50}" width="300" height="42" rx="6" fill="${hl ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(275, 77 + i * 50, id, hl ? C.yi : C.soft, 14, 'middle', 800) + `<text x="305" y="${77 + i * 50}" font-family="monospace" font-size="15" fill="${hl ? C.yi : C.ink}">${v}</text>`; });
      o += `<rect x="40" y="140" width="120" height="50" rx="8" fill="${C.slate}"/>` + lab(100, 171, 'token 42', C.bg, 16, 'middle', 800);
      const p = cl(t * 2.5); o += `<line x1="160" y1="165" x2="${160 + 90 * p}" y2="${165 - 34 * p}" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(300, 290, 'lookup: ID → row of numbers', C.ink, 16, 'middle', 800);
      return o;
    }
    // 2D space
    o += `<line x1="60" y1="290" x2="560" y2="290" stroke="${C.rule}" stroke-width="2"/><line x1="60" y1="290" x2="60" y2="30" stroke="${C.rule}" stroke-width="2"/>`;
    const start = {calm: [150, 90], relaxed: [480, 240], stressed: [300, 60], tense: [140, 250], keyboard: [420, 120]};
    const end = {calm: [420, 250], relaxed: [500, 195], stressed: [130, 70], tense: [170, 95], keyboard: [320, 120]};
    const m = step === 1 ? 0 : step === 2 ? cl(t * 1.3) : 1;
    const P = {}; for (const k in start) P[k] = [start[k][0] + (end[k][0] - start[k][0]) * m, start[k][1] + (end[k][1] - start[k][1]) * m];
    if (step === 3) {
      const ox = 60, oy = 290;
      [['calm', C.ink], ['relaxed', C.ink], ['stressed', C.slate]].forEach(([k, c]) => o += `<line x1="${ox}" y1="${oy}" x2="${P[k][0]}" y2="${P[k][1]}" stroke="${c}" stroke-width="3"/>`);
      o += lab(560, 160, 'calm vs relaxed: 0.99', C.ink, 15, 'end', 800) + lab(560, 330, 'calm vs stressed: 0.22', C.soft, 15, 'end', 800);
    }
    if (step === 4) { const r = 40 + 50 * cl(t * 1.5); o += `<circle cx="460" cy="220" r="${r}" fill="${C.y}" opacity=".35" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 4"/>` + `<rect x="420" y="35" width="150" height="34" rx="8" fill="${C.slate}"/>` + lab(495, 58, 'query: “chill”', C.bg, 15, 'middle', 800) + lab(300, 330, 'nearest points = best matches', C.ink, 15, 'middle', 800); }
    for (const k in P) { const hot = (step >= 3 && (k === 'calm' || k === 'relaxed')); o += `<circle cx="${P[k][0]}" cy="${P[k][1]}" r="8" fill="${hot ? C.y : C.ink}" stroke="${C.ink}" stroke-width="2"/>` + lab(P[k][0], P[k][1] - 14, k, C.ink, 14, 'middle', 800); }
    if (step === 1) o += lab(300, 330, 'each word is a point (2 of many dimensions)', C.ink, 15, 'middle', 800);
    if (step === 2) o += lab(300, 330, 'similar words drift together', C.ink, 15, 'middle', 800);
    return o;
  }
});
