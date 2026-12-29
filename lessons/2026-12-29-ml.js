// Lesson: positional encoding (ML concept, Dec 29)
registerLesson('2026-12-29-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Attention has no sense of order', text: 'Attention compares every token with every other. Shuffle the words and, on its own, it gets the same scores.'},
    {title: 'Add a position signal', text: 'Give each position its own vector and add it to the token embedding. Now "dog bites man" and "man bites dog" look different.'},
    {title: 'Sinusoidal encoding: waves of many speeds', text: 'The original Transformer used sine and cosine waves. Fast waves tell nearby positions apart, slow waves cover long distances.'},
    {title: 'RoPE: rotate by position', text: 'Most modern LLMs rotate each query and key by an angle that grows with position, so attention sees how far apart two tokens are.'},
    {title: 'Longer contexts', text: 'Stretching RoPE angles (like YaRN) lets a model trained on 8K tokens read 128K. Some models even learn position with no encoding at all (NoPE).'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const tok = (x, y, s, fill = C.pan, tc = C.ink) => `<rect x="${x}" y="${y}" width="100" height="44" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 50, y + 28, s, tc, 16, 'middle', 800);
    let o = '';
    if (step === 0) {
      const a = ['dog', 'bites', 'man'], b = ['man', 'bites', 'dog'];
      const p = cl(t * 1.5);
      a.forEach((w, i) => { const j = b.indexOf(w); const x = 120 + (i + (j - i) * p) * 130; o += tok(x, 90, w); });
      o += lab(300, 190, 'same words, same attention scores', C.ink, 17, 'middle', 800) + lab(300, 225, 'order is invisible without positions', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 1) {
      ['dog', 'bites', 'man'].forEach((w, i) => { const x = 70 + i * 170; o += tok(x, 50, w) + lab(x + 50, 125, '+', C.ink, 22, 'middle', 800) + `<g opacity="${cl(t * 2 - i * 0.3).toFixed(2)}">` + tok(x, 140, 'pos ' + i, C.y, C.yi) + '</g>' + `<rect x="${x}" y="230" width="100" height="44" rx="8" fill="${C.slate}"/>` + lab(x + 50, 258, 'input ' + i, C.bg, 15, 'middle', 800); });
      o += lab(300, 315, 'token embedding + position vector', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const speeds = [1, 0.35, 0.1]; const n = Math.round(cl(t) * 450);
      speeds.forEach((s, k) => { const y0 = 70 + k * 80; let pts = []; for (let x = 0; x <= n; x += 4) pts.push(`${40 + x},${y0 - 25 * Math.sin(x * s * 0.06)}`); o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${k === 0 ? C.ink : k === 1 ? C.slate : C.soft}" stroke-width="3"/>` + lab(565, y0 + 5, ['fast', 'mid', 'slow'][k], C.ink, 14, 'end', 800); });
      const px = 40 + 300 * cl(t); o += `<line x1="${px}" y1="35" x2="${px}" y2="270" stroke="${C.y}" stroke-width="4"/>` + lab(300, 315, 'a position = where every wave is at that spot', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const cx = 300, cy = 150, r = 100;
      o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.rule}" stroke-width="2"/>`;
      const ang = [0, 0.6, 1.2, 1.8].map(a => a * cl(t * 1.3));
      ang.forEach((a, i) => { const x = cx + r * Math.cos(-a), y = cy + r * Math.sin(-a); o += `<line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}" stroke="${i === 0 ? C.slate : C.ink}" stroke-width="3"/><circle cx="${x}" cy="${y}" r="8" fill="${i === 3 ? C.y : C.ink}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 34 * Math.cos(-a), y + 30 * Math.sin(-a) + 5, 'pos ' + i, C.ink, 14, 'middle', 800); });
      o += lab(300, 300, 'angle grows with position; gaps in angle = distance', C.ink, 15, 'middle', 800);
      return o;
    }
    const w = 120 + 380 * cl(t * 1.3);
    o += `<rect x="40" y="90" width="120" height="50" rx="8" fill="${C.slate}"/>` + lab(100, 121, 'trained: 8K', C.bg, 15, 'middle', 800);
    o += `<rect x="40" y="170" width="${w}" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(40 + w / 2, 201, 'stretched RoPE: ' + Math.round(8 + 120 * cl(t * 1.3)) + 'K', C.yi, 15, 'middle', 800);
    o += lab(300, 280, 'scale the angles to read longer contexts', C.ink, 16, 'middle', 800);
    return o;
  }
});
