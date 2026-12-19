// Lesson: Big-O (DSA day 1)
registerLesson('2026-12-19-dsa', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'O(1): the same work at any size', text: 'Looking up list[5] takes one step whether the list has 10 items or 10 million.'},
    {title: 'O(log n): halve it each time', text: 'Binary search cuts the search space in half every step. A million items take only about 20 steps.'},
    {title: 'O(n): touch every item once', text: 'Summing a list looks at each item once. Double the items, double the work.'},
    {title: 'O(n²): compare every pair', text: 'Two nested loops. Double the items and the work goes up four times.'},
    {title: 'Watch them grow together', text: 'At small sizes they look similar. As n grows, O(n²) leaves the others far behind.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const N = 16, cw = 30, x0 = 60, y0 = 120;
    const row = (hi, done) => { let s = ''; for (let k = 0; k < N; k++) s += `<rect x="${x0 + k * cw}" y="${y0}" width="${cw - 4}" height="40" rx="4" fill="${k === hi ? C.y : done(k) ? C.slate : C.bg}" stroke="${C.ink}" stroke-width="1.5"/>`; return s; };
    if (step === 0) { o += row(5, () => false); o += lab(300, 220, 'list[5] → 1 step', C.ink, 18, 'middle', 800); }
    if (step === 1) {
      const s = Math.min(4, Math.floor(t * 5)); let lo = 0, hi = N, target = 11;
      for (let i = 0; i < s; i++) { const mid = (lo + hi) >> 1; if (target < mid) hi = mid; else lo = mid; }
      for (let k = 0; k < N; k++) { const live = k >= lo && k < hi; o += `<rect x="${x0 + k * cw}" y="${y0}" width="${cw - 4}" height="40" rx="4" fill="${k === target && s >= 4 ? C.y : live ? C.bg : C.rule}" stroke="${C.ink}" stroke-width="1.5" opacity="${live ? 1 : 0.5}"/>`; }
      o += lab(300, 220, 'step ' + s + ': ' + (hi - lo) + ' items left', C.ink, 18, 'middle', 800);
    }
    if (step === 2) { const k = Math.floor(t * (N + 0.99)); o += row(Math.min(k, N - 1), j => j < k); o += lab(300, 220, Math.min(k + 1, N) + ' of ' + N + ' steps', C.ink, 18, 'middle', 800); }
    if (step === 3) {
      const n = 8, c = 26, gx = 196, gy = 40, steps = Math.floor(t * n * n);
      for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const idx = i * n + j; o += `<rect x="${gx + j * c}" y="${gy + i * c}" width="${c - 3}" height="${c - 3}" rx="3" fill="${idx < steps ? (idx === steps - 1 ? C.y : C.slate) : C.bg}" stroke="${C.ink}" stroke-width="1"/>`; }
      o += lab(300, 290, Math.min(steps, n * n) + ' of ' + n * n + ' pair checks for n = ' + n, C.ink, 18, 'middle', 800);
    }
    if (step === 4) {
      const n = 2 + Math.round(t * 30);
      const series = [['O(1)', 1], ['O(log n)', Math.log2(n)], ['O(n)', n], ['O(n²)', n * n]];
      const max = 32 * 32;
      series.forEach(([name, v], k) => {
        const y = 60 + k * 62, w = Math.max(4, 420 * Math.sqrt(v / max));
        o += lab(100, y + 26, name, C.ink, 16, 'end', 800) + `<rect x="112" y="${y}" width="${w.toFixed(1)}" height="40" rx="5" fill="${k === 3 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(118 + w, y + 26, Math.round(v).toLocaleString('en-US'), C.ink, 14, 'start', 700);
      });
      o += lab(300, 325, 'n = ' + n + '   (bars use a square-root scale so all fit)', C.soft, 14);
    }
    return o;
  }
});
