// Lesson: Fast and slow pointers (DSA lesson 13)
registerLesson('2026-12-31-dsa', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Two runners on one list', text: 'Slow moves one node per step, fast moves two. Both start at the head.'},
    {title: 'Find the middle', text: 'When fast reaches the end, slow has gone half as far: it is at the middle.'},
    {title: 'Detect a cycle', text: 'If the list loops back on itself, fast laps slow and they meet. If fast reaches None, there is no cycle.'},
    {title: 'O(n) time, O(1) memory', text: 'No set of visited nodes needed: just two pointers. This is Floyd\'s cycle detection.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step <= 1 || step === 3) {
      const xs = [60, 160, 260, 360, 460];
      xs.forEach((x, i) => { o += `<circle cx="${x + 25}" cy="150" r="26" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 25, 156, i + 1, C.ink, 17, 'middle', 800); if (i < 4) o += `<line x1="${x + 51}" y1="150" x2="${x + 99}" y2="150" stroke="${C.ink}" stroke-width="2.5"/>`; });
      o += lab(560, 156, 'None', C.soft, 14, 'middle', 800);
      const k = step === 0 ? Math.min(1, Math.floor(t * 2)) : step === 1 ? Math.min(2, Math.floor(t * 3)) : 2;
      const s = k, f = Math.min(4, 2 * k);
      o += `<rect x="${xs[s]}" y="190" width="50" height="30" rx="6" fill="${C.slate}"/>` + lab(xs[s] + 25, 211, 'slow', C.bg, 14, 'middle', 800);
      o += `<rect x="${xs[f]}" y="85" width="50" height="30" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(xs[f] + 25, 106, 'fast', C.yi, 14, 'middle', 800);
      const msg = step === 0 ? 'slow +1, fast +2 each step' : step === 1 ? (k === 2 ? 'fast at the end → slow is the middle (3)' : 'step ' + k) : 'two pointers, no extra memory: O(1)';
      o += lab(300, 290, msg, C.ink, 16, 'middle', 800);
      return o;
    }
    // cycle: nodes on a ring
    const cx = 330, cy = 160, r = 100; const N = 6;
    const pos = i => [cx + r * Math.cos(Math.PI * 2 * i / N - Math.PI / 2), cy + r * Math.sin(Math.PI * 2 * i / N - Math.PI / 2)];
    o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
    for (let i = 0; i < N; i++) { const [x, y] = pos(i); o += `<circle cx="${x}" cy="${y}" r="20" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 6, i + 1, C.ink, 15, 'middle', 800); }
    const k = Math.min(6, Math.floor(t * 7));
    const [sx, sy] = pos(k % N), [fx, fy] = pos((2 * k) % N);
    o += `<circle cx="${sx}" cy="${sy}" r="27" fill="none" stroke="${C.slate}" stroke-width="5"/>` + `<circle cx="${fx}" cy="${fy}" r="33" fill="none" stroke="${C.y}" stroke-width="5"/>`;
    const met = k > 0 && k % N === (2 * k) % N;
    o += lab(80, 120, 'slow', C.slate, 16, 'middle', 800) + lab(80, 150, 'fast', C.ink, 16, 'middle', 800) + `<rect x="40" y="138" width="16" height="16" fill="${C.y}"/>`;
    o += lab(300, 310, met ? 'they meet → there is a cycle' : 'fast gains one node per step', C.ink, 16, 'middle', 800);
    return o;
  }
});
