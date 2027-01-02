// Lesson: Binary search (DSA lesson 15)
registerLesson('2027-01-02-dsa', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Sorted data lets you skip', text: 'Check the middle. If the target is bigger, throw away the left half; if smaller, the right half.'},
    {title: 'Halve until found', text: 'Searching for 150 in 8 sorted gaps takes 2 checks. A linear scan would take 6.'},
    {title: 'Not found: lo passes hi', text: 'Search for 100: the range shrinks to nothing after 3 checks, and lo lands where 100 would be inserted.'},
    {title: 'O(log n)', text: 'Each check halves the range: a million items need about 20 checks. Python\'s bisect module does this for you.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const g = [60, 75, 90, 110, 130, 150, 180, 220];
    const trace = target => { const s = []; let lo = 0, hi = 7; while (lo <= hi) { const mid = (lo + hi) >> 1; s.push([lo, hi, mid]); if (g[mid] === target) return s; if (g[mid] < target) lo = mid + 1; else hi = mid - 1; } s.push([lo, hi, -1]); return s; };
    let o = '';
    if (step === 3) {
      const ns = [8, 1000, 1000000]; ns.forEach((n, i) => { const c = Math.ceil(Math.log2(n + 1)); const w = c * 12 * cl(t * 1.4); o += lab(40, 80 + i * 70, n.toLocaleString('en-US') + ' items', C.ink, 15, 'start', 800) + `<rect x="230" y="${60 + i * 70}" width="${w}" height="34" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(240 + w, 83 + i * 70, c + ' checks', C.ink, 14, 'start', 800); });
      o += lab(300, 300, 'each check halves what is left: O(log n)', C.ink, 15, 'middle', 800);
      return o;
    }
    const target = step === 2 ? 100 : 150;
    const tr = trace(target);
    const k = step === 0 ? 0 : Math.min(tr.length - 1, Math.floor(t * tr.length));
    const [lo, hi, mid] = tr[k];
    g.forEach((v, i) => { const inRange = i >= lo && i <= hi; const isMid = i === mid; o += `<rect x="${40 + i * 66}" y="120" width="58" height="56" rx="8" fill="${isMid ? C.y : inRange ? C.pan : C.bg}" stroke="${inRange || isMid ? C.ink : C.rule}" stroke-width="2"/>` + lab(69 + i * 66, 154, v, isMid ? C.yi : inRange ? C.ink : C.soft, 17, 'middle', 800) + lab(69 + i * 66, 200, i, C.soft, 14, 'middle', 700); });
    if (lo <= 7) o += lab(69 + lo * 66, 105, 'lo', C.ink, 14, 'middle', 800);
    if (hi >= 0) o += lab(69 + hi * 66, 225, 'hi', C.ink, 14, 'middle', 800);
    o += lab(300, 60, 'find ' + target, C.ink, 17, 'middle', 800);
    let msg;
    if (mid >= 0) msg = 'check ' + (k + 1) + ': middle is ' + g[mid] + (g[mid] === target ? ' → found at index ' + mid : g[mid] < target ? ' → go right' : ' → go left');
    else msg = 'lo > hi: not found; would insert at index ' + lo;
    o += lab(300, 290, msg, C.ink, 16, 'middle', 800);
    return o;
  }
});
