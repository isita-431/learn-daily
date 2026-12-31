// Lesson: AWS pricing models (AWS lesson 13)
registerLesson('2026-12-31-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'On-demand: pay by the second', text: 'No commitment, full price. Best for short, unpredictable or brand-new workloads.'},
    {title: 'Savings Plans and Reserved Instances', text: 'Commit to 1 or 3 years of steady usage and pay much less, up to about 72% off.'},
    {title: 'Spot Instances', text: 'Use spare EC2 capacity for up to 90% off. AWS can take it back with a two-minute warning.'},
    {title: 'Mix them', text: 'Cover the steady base with Savings Plans, add on-demand for peaks, and run batch jobs on Spot.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step < 3) {
      const rows = [['on-demand', 1.0], ['Savings Plan (3 yr)', 0.28], ['Spot', 0.1]];
      rows.forEach(([n, v], i) => { const on = i === step; const w = 380 * v * (on ? cl(t * 1.4) : 1); o += `<g opacity="${on || i < step ? 1 : 0.25}">` + lab(40, 75 + i * 80, n, C.ink, 15, 'start', 800) + `<rect x="40" y="${85 + i * 80}" width="${Math.max(2, w)}" height="34" fill="${on ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(50 + Math.max(2, w), 108 + i * 80, (v === 1 ? '100%' : 'from ' + Math.round(v * 100) + '%'), C.ink, 14, 'start', 800) + '</g>'; });
      if (step === 2 && t > 0.6) o += `<rect x="360" y="250" width="210" height="44" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(465, 277, '2-minute warning!', C.ink, 15, 'middle', 800);
      o += lab(40, 30, 'price vs on-demand (best case)', C.soft, 14, 'start', 700);
      return o;
    }
    o += `<line x1="50" y1="270" x2="560" y2="270" stroke="${C.ink}" stroke-width="2"/>`;
    const n = Math.round(cl(t * 1.2) * 500); const pts = [];
    for (let x = 0; x <= n; x += 5) pts.push(`${50 + x},${270 - (120 + 60 * Math.max(0, Math.sin(x / 50)))}`);
    o += `<rect x="50" y="170" width="${n}" height="100" fill="${C.slate}" opacity=".85"/>` + `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    o += (n > 420 ? lab(300, 230, 'steady base: Savings Plan', C.bg, 15, 'middle', 800) : '') + lab(300, 60, 'peaks above the base: on-demand', C.ink, 15, 'middle', 800) + lab(300, 310, 'batch jobs that can restart: Spot', C.soft, 15, 'middle', 700);
    return o;
  }
});
