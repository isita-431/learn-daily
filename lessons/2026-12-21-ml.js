// Lesson: mixture of experts (ML concept, Dec 21)
registerLesson('2026-12-21-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A dense layer uses every weight', text: 'In a normal (dense) model, every token goes through the whole feed-forward block. All the weights do work for every token.'},
    {title: 'An MoE layer has many experts', text: 'The one big block is replaced by several smaller feed-forward blocks called experts, plus a tiny router.'},
    {title: 'The router scores the experts', text: 'For each token the router gives every expert a score and keeps the top 2.'},
    {title: 'Only the chosen experts run', text: 'The two winners process the token. Their outputs are mixed using the router weights, here 0.6 and 0.4.'},
    {title: 'Each token picks its own experts', text: 'Different tokens go to different experts, so every expert learns its own speciality.'},
    {title: 'Total vs active parameters', text: 'NVIDIA Cascade-3 has 30B parameters in total but uses only 3B per token. It computes like a small model, but all 30B still have to fit in memory.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, fill, txt, tf = C.ink, sz = 14) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + (txt ? lab(x + w / 2, y + h / 2 + 5, txt, tf, sz, 'middle', 800) : '');
    const tok = (x, y, s = 'cat', f = C.y) => `<rect x="${x - 26}" y="${y - 15}" width="52" height="30" rx="15" fill="${f}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 5, s, C.yi, 14, 'middle', 800);
    let o = '';
    if (step === 0) {
      o += box(200, 90, 200, 140, C.slate, 'feed-forward', C.bg, 17);
      const p = cl(t * 1.3);
      o += tok(60 + 480 * p, 60);
      if (p > 0.3 && p < 0.75) o += `<rect x="200" y="90" width="200" height="140" rx="8" fill="${C.y}" opacity=".35"/>`;
      o += lab(300, 290, 'every weight works for every token', C.ink, 17, 'middle', 800);
      return o;
    }
    const EX = k => 150 + k * 52, EY = 200;
    const scores = [0.1, 2.0, -1.0, 1.5, 0.3, 0.0, 0.7, -0.5];
    const top = [1, 3];
    o += box(40, 75, 80, 50, C.pan, 'router', C.ink, 15);
    for (let k = 0; k < 8; k++) {
      let fill = C.bg;
      if (step >= 3 && step <= 3 && top.includes(k)) fill = C.y;
      o += box(EX(k), EY, 44, 60, fill, 'E' + (k + 1), C.ink, 14);
    }
    if (step === 1) {
      o += tok(80, 40);
      o += lab(320, 300, '8 experts, each a small feed-forward block', C.ink, 16, 'middle', 800);
    }
    if (step === 2) {
      o += tok(80, 40);
      for (let k = 0; k < 8; k++) {
        const h = Math.max(4, (scores[k] + 1.2) * 28) * cl(t * 2.2);
        const win = top.includes(k) && t > 0.55;
        o += `<rect x="${EX(k) + 8}" y="${EY - 10 - h}" width="28" height="${h}" rx="3" fill="${win ? C.y : C.rule}" stroke="${C.ink}" stroke-width="${win ? 2 : 1}"/>`;
      }
      o += lab(320, 300, t > 0.55 ? 'keep the top 2: E2 and E4' : 'one score per expert', C.ink, 16, 'middle', 800);
    }
    if (step === 3) {
      const p = cl(t * 1.6);
      top.forEach((k, i) => {
        o += `<path d="M120 100 Q${EX(k) + 22} 110 ${EX(k) + 22} ${EY}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
        o += lab(EX(k) + 22, EY + 85, i === 0 ? '× 0.6' : '× 0.4', C.ink, 15, 'middle', 800);
      });
      o += tok(80, 40);
      if (t > 0.6) o += box(470, 120, 110, 44, C.y, 'mixed output', C.yi, 14);
      o += lab(320, 318, '6 of 8 experts stay idle for this token', C.ink, 16, 'middle', 800);
    }
    if (step === 4) {
      const toks = [['the', [0, 4]], ['cat', [1, 3]], ['GPU', [5, 6]], ['sat', [0, 7]]];
      const n = Math.min(4, 1 + Math.floor(t * 4.5));
      toks.slice(0, n).forEach(([w, ex], i) => {
        o += tok(60 + i * 0, 40, w, i === n - 1 ? C.y : C.pan);
        ex.forEach(k => o += `<line x1="120" y1="100" x2="${EX(k) + 22}" y2="${EY}" stroke="${i === n - 1 ? C.ink : C.rule}" stroke-width="${i === n - 1 ? 3 : 2}"/>`);
      });
      o += lab(320, 300, 'each token gets its own top 2', C.ink, 16, 'middle', 800);
    }
    if (step === 5) {
      o = '';
      const p = cl(t * 1.5);
      o += lab(40, 80, 'stored in memory: 30B parameters', C.ink, 17, 'start', 800);
      o += `<rect x="40" y="95" width="520" height="40" rx="6" fill="${C.slate}"/>`;
      o += lab(40, 190, 'computed per token: 3B active', C.ink, 17, 'start', 800);
      o += `<rect x="40" y="205" width="${52 * p}" height="40" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 300, 'speed of a 3B model, memory of a 30B model', C.ink, 17, 'middle', 800);
    }
    return o;
  }
});
