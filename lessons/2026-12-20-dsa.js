// Lesson: arrays and dynamic arrays (DSA lesson 2)
registerLesson('2026-12-20-dsa', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'Items sit side by side in memory', text: 'Each slot has the same size, here 8 bytes, so addresses go 1000, 1008, 1016, and so on.'},
    {title: 'Index lookup is one jump', text: 'The address of item i is start + i × 8. Item 5 is at 1000 + 40 = 1040. That makes it O(1).'},
    {title: 'Appending fills the next free slot', text: 'With room left, adding to the end is one step.'},
    {title: 'Full? Move to a bigger array', text: 'Allocate double the space and copy everything. Slow, but rare, so appends are O(1) on average.'},
    {title: 'Inserting at the front shifts everything', text: 'Every item moves one slot right to make room. That is O(n).'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const W = 62, X0 = 30;
    const cell = (x, y, v, fill, sub) => `<rect x="${x}" y="${y}" width="${W - 6}" height="50" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + (v !== '' ? lab(x + (W - 6) / 2, y + 32, v, fill === C.y ? C.yi : C.ink, 18, 'middle', 800) : '') + (sub ? lab(x + (W - 6) / 2, y + 68, sub, C.soft, 13, 'middle', 700) : '');
    const vals = [4, 8, 15, 16, 23, 42];
    let o = '';
    if (step <= 1) {
      vals.forEach((v, k) => { o += cell(X0 + k * W, 90, v, step === 1 && k === 5 && t > 0.6 ? C.y : C.bg, String(1000 + k * 8)); o += lab(X0 + k * W + 28, 80, 'i=' + k, C.slate, 13); });
      if (step === 0) o += lab(300, 240, 'contiguous: no gaps between items', C.ink, 17, 'middle', 800);
      if (step === 1) {
        const x = X0 + 28 + 5 * W * cl(t * 1.6);
        o += `<path d="M${X0 + 28} 60 Q${(X0 + 28 + x) / 2} 20 ${x} 60" fill="none" stroke="${C.ink}" stroke-width="3"/><circle cx="${x}" cy="60" r="5" fill="${C.ink}"/>`;
        o += lab(300, 240, 'address = 1000 + 5 × 8 = 1040', C.ink, 18, 'middle', 800);
      }
      return o;
    }
    if (step === 2) {
      const n = 3 + Math.min(3, Math.floor(t * 4));
      for (let k = 0; k < 6; k++) o += cell(X0 + k * W, 110, k < n ? vals[k] : '', k < n ? (k === n - 1 && n > 3 ? C.y : C.bg) : C.pan);
      o += lab(300, 230, 'size ' + n + ' of capacity 6', C.ink, 18, 'middle', 800);
      return o;
    }
    if (step === 3) {
      for (let k = 0; k < 4; k++) o += cell(X0 + k * W, 50, vals[k], C.bg);
      o += lab(X0 + 4 * W + 10, 82, 'full (capacity 4)', C.ink, 15, 'start', 800);
      const a = cl(t * 2);
      for (let k = 0; k < 8; k++) o += `<g opacity="${a.toFixed(2)}">${cell(X0 + k * W, 200, '', C.pan)}</g>`;
      for (let k = 0; k < 4; k++) { const p = cl(t * 2.2 - 0.6 - k * 0.15); if (p > 0) o += cell(X0 + k * W, 50 + 150 * p, vals[k], C.slate === C.slate ? C.bg : C.bg); }
      if (t > 0.9) o += cell(X0 + 4 * W, 200, 23, C.y);
      o += lab(560, 300, 'new capacity 8, then append', C.ink, 15, 'end', 800);
      return o;
    }
    // step 4: insert at front
    const sh = cl(t * 1.5);
    for (let k = 0; k < 6; k++) o += `<rect x="${X0 + k * W}" y="140" width="${W - 6}" height="50" rx="6" fill="none" stroke="${C.rule}" stroke-width="2"/>`;
    for (let k = 0; k < 5; k++) o += cell(X0 + (k + sh) * W, 140, vals[k], C.bg);
    if (t > 0.7) o += cell(X0, 140, 0, C.y);
    o += lab(300, 250, 'nums.insert(0, 0): 5 items had to move', C.ink, 17, 'middle', 800);
    return o;
  }
});
