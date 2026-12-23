// Lesson: quantization (ML concept, Dec 23)
registerLesson('2026-12-23-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Weights are decimal numbers', text: 'A trained model stores billions of weights, usually as 16-bit floats. Each one takes 2 bytes.'},
    {title: 'Find the scale', text: 'Take the biggest absolute weight, here 1.27, and map it to 127, the biggest 8-bit integer. scale = 1.27 / 127 = 0.01.'},
    {title: 'Snap every weight to the grid', text: 'Divide by the scale and round: 0.5 → 50, −1.27 → −127, 0.03 → 3. Now each weight fits in 1 byte.'},
    {title: 'Fewer bits, coarser grid', text: '4-bit has only 16 levels, so the rounding error grows. Keeping a separate scale for each small group of weights keeps it small.'},
    {title: 'Memory shrinks with the bits', text: 'A 7B model needs about 14 GB in 16-bit, 7 GB in 8-bit and 3.5 GB in 4-bit. That is why Ollama models fit on laptops.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const X = v => 300 + v * 200; // -1.4..1.4 → 20..580
    const W = [0.5, -1.27, 0.03, 1.0];
    let o = '';
    if (step <= 3) {
      o += `<line x1="30" y1="150" x2="570" y2="150" stroke="${C.ink}" stroke-width="2"/>`;
      [-1, 0, 1].forEach(v => o += `<line x1="${X(v)}" y1="142" x2="${X(v)}" y2="158" stroke="${C.ink}" stroke-width="2"/>` + lab(X(v), 180, v, C.soft, 14));
    }
    if (step === 3) {
      for (let k = -8; k <= 7; k++) { const v = k * 1.27 / 8; o += `<line x1="${X(v)}" y1="120" x2="${X(v)}" y2="150" stroke="${C.slate}" stroke-width="2" opacity="${cl(t * 3).toFixed(2)}"/>`; }
      W.forEach((w, i) => { const q = Math.round(w / (1.27 / 8)) * 1.27 / 8; const p = cl(t * 2 - 0.5); const x = X(w + (q - w) * p); o += `<circle cx="${x}" cy="120" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; if (p > 0.9 && Math.abs(q - w) > 0.02) o += lab(x, 100, 'err ' + Math.abs(q - w).toFixed(2), C.ink, 14, 'middle', 800); });
      o += lab(300, 240, '4-bit: 16 levels', C.ink, 17, 'middle', 800) + lab(300, 268, 'one scale per group of 32–128 weights', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step <= 2) {
      W.forEach((w, i) => {
        const a = step === 0 ? cl(t * 4 - i * 0.6) : 1;
        o += `<g opacity="${a.toFixed(2)}"><circle cx="${X(w)}" cy="120" r="9" fill="${step === 2 && t > 0.5 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="2"/>`;
        o += lab(X(w), 98, step === 2 && t > 0.5 ? Math.round(w / 0.01) : w, C.ink, 15, 'middle', 800) + '</g>';
      });
    }
    if (step === 0) o += lab(300, 250, 'float16: 2 bytes per weight', C.ink, 17, 'middle', 800);
    if (step === 1) {
      const p = cl(t * 1.5);
      o += `<rect x="${X(-1.27) - 30}" y="200" width="60" height="30" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(X(-1.27), 221, '−127', C.yi, 15, 'middle', 800);
      o += `<rect x="${X(1.27) - 30}" y="200" width="60" height="30" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${p.toFixed(2)}"/>` + lab(X(1.27), 221, '127', C.yi, 15, 'middle', 800);
      o += lab(300, 280, 'scale = max |w| / 127 = 0.01', C.ink, 18, 'middle', 800);
    }
    if (step === 2) o += lab(300, 250, 'q = round(w / scale)', C.ink, 18, 'middle', 800) + lab(300, 280, 'int8: 1 byte per weight', C.soft, 16, 'middle', 700);
    if (step === 4) {
      const rows = [['16-bit', 14], ['8-bit', 7], ['4-bit', 3.5]];
      rows.forEach(([n, gb], i) => {
        const y = 50 + i * 70, w = 30 * gb * (i === 0 ? 1 : cl(t * 2 - i * 0.4) * 0.5 + 0.5);
        o += lab(110, y + 30, n, C.ink, 16, 'end', 800) + `<rect x="125" y="${y + 8}" width="${(30 * gb).toFixed(0)}" height="34" rx="6" fill="${i === 2 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(135 + 30 * gb, y + 31, gb + ' GB', C.ink, 15, 'start', 800);
      });
      o += lab(300, 300, '7B parameters × bits ÷ 8 = bytes', C.ink, 17, 'middle', 800);
    }
    return o;
  }
});
