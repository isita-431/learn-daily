// Lesson: Indexes (System Design lesson 10)
registerLesson('2026-12-28-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Without an index: scan every row', text: 'To find user_id 7, the database reads the whole table, one row at a time. That is O(n).'},
    {title: 'An index is a sorted lookup', text: 'A B-tree index keeps the column sorted in a shallow tree. A few hops reach the right row: O(log n).'},
    {title: 'A million rows, about three hops', text: 'Each tree node holds hundreds of keys, so even huge tables are only three or four levels deep.'},
    {title: 'The cost: slower writes and more space', text: 'Every insert or update must also update each index. Index what you filter and sort by, not everything.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      const ids = [4, 9, 2, 7, 5, 1, 8, 3];
      const k = Math.min(3, Math.floor(t * 5));
      ids.forEach((v, i) => { const on = i === k; const done = i < k; o += `<rect x="${40 + i * 66}" y="110" width="58" height="58" rx="8" fill="${on ? C.y : done ? C.rule : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(69 + i * 66, 146, v, on ? C.yi : C.ink, 18, 'middle', 800); });
      o += lab(300, 80, 'find user_id = 7', C.ink, 17, 'middle', 800) + lab(300, 220, 'rows checked: ' + (k + 1), C.ink, 16, 'middle', 800) + lab(300, 280, 'full table scan: O(n)', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 1 || step === 2) {
      const nodes = [[300, 60, '5'], [170, 150, '2 · 3'], [430, 150, '7 · 8'], [100, 240, '1'], [240, 240, '4'], [360, 240, '6'], [500, 240, '9']];
      const edges = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]];
      edges.forEach(([a, b]) => o += `<line x1="${nodes[a][0]}" y1="${nodes[a][1] + 18}" x2="${nodes[b][0]}" y2="${nodes[b][1] - 18}" stroke="${C.ink}" stroke-width="2"/>`);
      const path = [0, 2]; const k = step === 1 ? Math.min(1, Math.floor(t * 2.2)) : 1;
      nodes.forEach(([x, y, s], i) => { const on = path.indexOf(i) >= 0 && path.indexOf(i) <= k; o += `<rect x="${x - 50}" y="${y - 18}" width="100" height="36" rx="8" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 6, s, on ? C.yi : C.ink, 16, 'middle', 800); });
      if (step === 1) o += lab(300, 310, 'find 7: go right of 5, land on 7 · 8', C.ink, 16, 'middle', 800);
      else o += `<rect x="40" y="285" width="520" height="44" rx="10" fill="${C.slate}"/>` + lab(300, 313, '1,000,000 rows, ~500 keys per node → 3 hops', C.bg, 16, 'middle', 800);
      return o;
    }
    const p = cl(t * 1.3);
    o += `<rect x="40" y="70" width="160" height="70" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(120, 112, 'INSERT row', C.yi, 16, 'middle', 800);
    ['table', 'index on user_id', 'index on date'].forEach((s, i) => { o += `<rect x="340" y="${40 + i * 80}" width="220" height="56" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(450, 74 + i * 80, s, C.ink, 15, 'middle', 800); o += `<line x1="200" y1="105" x2="340" y2="${68 + i * 80}" stroke="${C.ink}" stroke-width="2"/><circle cx="${200 + 140 * p}" cy="${105 + (68 + i * 80 - 105) * p}" r="7" fill="${C.ink}"/>`; });
    o += lab(300, 300, 'one write = three updates', C.ink, 16, 'middle', 800) + lab(300, 326, 'index what you filter and sort by', C.soft, 14, 'middle', 700);
    return o;
  }
});
