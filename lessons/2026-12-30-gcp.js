// Lesson: Pricing, billing and committed use discounts (GCP lesson 12)
registerLesson('2026-12-30-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Pay as you go', text: 'Most Google Cloud services bill per second or per use. A billing account pays for one or more projects.'},
    {title: 'Discounts for steady use', text: 'Committed use discounts trade a 1- or 3-year commitment for a lower price. Sustained use discounts apply automatically on some VMs.'},
    {title: 'Spot VMs for interruptible work', text: 'Spot VMs use spare capacity at a big discount, but Google can stop them at any time. Good for batch jobs and training with checkpoints.'},
    {title: 'Budgets and alerts', text: 'Set a budget and get alerts at 50%, 90% and 100% of it. Budgets warn you; they don\'t stop spending on their own.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      o += `<rect x="220" y="40" width="160" height="60" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 76, 'billing account', C.yi, 15, 'middle', 800);
      ['stress-dev', 'stress-prod', 'research'].forEach((p, i) => { const x = 50 + i * 180; o += `<line x1="300" y1="100" x2="${x + 70}" y2="170" stroke="${C.ink}" stroke-width="2"/><rect x="${x}" y="170" width="140" height="56" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 70, 204, p, C.ink, 15, 'middle', 800); });
      const s = Math.floor(cl(t) * 3600); o += lab(300, 280, 'VM running: ' + s + ' s billed', C.ink, 16, 'middle', 800) + lab(300, 310, 'billed per second, after the first minute', C.soft, 14, 'middle', 700);
      return o;
    }
    if (step === 1) {
      const bars = [['on-demand', 1.0, C.slate], ['1-year commitment', 0.63, C.pan], ['3-year commitment', 0.45, C.y]];
      bars.forEach(([n, v, c], i) => { const w = 400 * v * cl(t * 1.5); o += lab(40, 82 + i * 70, n, C.ink, 15, 'start', 800) + `<rect x="40" y="${92 + i * 70}" width="${w}" height="30" fill="${c}" stroke="${C.ink}" stroke-width="1.5"/>`; });
      o += lab(300, 315, 'commit to steady usage, pay less (example rates)', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      for (let i = 0; i < 6; i++) { const stopped = i === 2 && t > 0.5; o += `<rect x="${40 + i * 90}" y="100" width="76" height="70" rx="8" fill="${stopped ? C.bg : C.y}" stroke="${stopped ? C.rule : C.ink}" stroke-width="2" ${stopped ? 'stroke-dasharray="5 4"' : ''}/>` + lab(78 + i * 90, 141, stopped ? 'stopped' : 'Spot', stopped ? C.soft : C.yi, 14, 'middle', 800); }
      o += lab(300, 220, 'big discount on spare capacity', C.ink, 16, 'middle', 800) + lab(300, 255, 'but any VM can be reclaimed: save checkpoints', C.soft, 15, 'middle', 700);
      return o;
    }
    const spent = 110 * cl(t * 1.1);
    o += `<rect x="60" y="120" width="480" height="50" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><rect x="60" y="120" width="${Math.min(480, 4.8 * spent)}" height="50" rx="8" fill="${spent > 100 ? C.slate : C.y}"/>`;
    [50, 90, 100].forEach(p => { const x = 60 + 4.8 * p; const hit = spent >= p; o += `<line x1="${x}" y1="105" x2="${x}" y2="185" stroke="${C.ink}" stroke-width="2"/>` + lab(x, 98, p + '%', C.ink, 14, 'middle', 800) + (hit ? lab(x, 210, 'alert', C.ink, 14, 'middle', 800) : ''); });
    o += lab(300, 80, 'budget: $100 a month', C.ink, 16, 'middle', 800) + lab(300, 260, 'spent: $' + Math.round(spent), C.ink, 18, 'middle', 800) + lab(300, 300, 'alerts warn you; they don\'t stop resources', C.soft, 15, 'middle', 700);
    return o;
  }
});
