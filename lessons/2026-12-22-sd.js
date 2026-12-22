// Lesson: back-of-the-envelope estimates (System Design lesson 4)
registerLesson('2026-12-22-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Start from users', text: 'Your keystroke stress app has 1 million daily active users.'},
    {title: 'Turn actions into requests', text: 'Each user sends 50 typing windows a day: 50 million requests a day.'},
    {title: 'Per day to per second', text: 'A day has 86,400 seconds; round it to 100,000. 50 million ÷ 100,000 ≈ 500 requests per second.'},
    {title: 'Plan for the peak', text: 'Traffic isn\'t flat. Assume the busiest hour is about 2× the average: about 1,000 requests per second.'},
    {title: 'Storage adds up', text: 'Each window is 2 KB. 50 million × 2 KB = 100 GB a day, about 36 TB a year.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const card = (x, y, top, big, on) => `<rect x="${x}" y="${y}" width="104" height="96" rx="10" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 52, y + 28, top, on ? C.yi : C.slate, 13, 'middle', 800) + lab(x + 52, y + 66, big, on ? C.yi : C.ink, 20, 'middle', 800);
    const cards = [['users/day', '1M'], ['requests/day', '50M'], ['average', '500/s'], ['peak', '1,000/s'], ['storage/day', '100 GB']];
    let o = '';
    cards.forEach(([a, b], k) => {
      if (k > step) return;
      const op = k === step ? cl(t * 2.5) : 1;
      o += `<g opacity="${op.toFixed(2)}">` + card(10 + k * 118, 40, a, b, k === step) + '</g>';
      if (k > 0) o += `<path d="M${k * 118 + 2} 88 l6 0" stroke="${C.ink}" stroke-width="3"/>`;
    });
    const math = ['', '1M × 50 windows', '50M ÷ ~100,000 s', '500 × 2', '50M × 2 KB'][step];
    if (math) o += lab(300, 195, math, C.ink, 20, 'middle', 800);
    const note = ['1 million daily active users', 'actions per user × users', '1 day ≈ 10⁵ seconds', 'peak ≈ 2–3× average', '≈ 36 TB per year'][step];
    o += lab(300, 240, note, C.soft, 16, 'middle', 700);
    if (step === 2) { const w = 400 * cl(t * 1.4); o += `<rect x="100" y="270" width="400" height="16" rx="8" fill="${C.rule}"/><rect x="100" y="270" width="${w}" height="16" rx="8" fill="${C.slate}"/>`; }
    if (step === 3) { const pts = []; for (let i = 0; i <= 24; i++) { const v = 0.5 + 0.45 * Math.sin((i - 8) / 24 * Math.PI * 2); pts.push(`${100 + i * 16.7},${320 - v * 50}`); } o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3" opacity="${cl(t * 2).toFixed(2)}"/>` + lab(520, 300, 'daily curve', C.slate, 13, 'start', 700); }
    return o;
  }
});
