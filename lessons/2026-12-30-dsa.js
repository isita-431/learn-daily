// Lesson: Linked lists (DSA lesson 12)
registerLesson('2026-12-30-dsa', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Nodes that point to the next', text: 'Each node holds a value and a pointer to the next node. The list is just a head pointer; the last node points to None.'},
    {title: 'Insert at the front in O(1)', text: 'Make a new node, point it at the old head, and move head to it. No shifting, unlike a Python list.'},
    {title: 'Finding an item is O(n)', text: 'There is no index. To reach the 3rd node you walk from the head, one pointer at a time.'},
    {title: 'Reverse with three pointers', text: 'Walk the list with prev, cur and next, flipping each arrow to point backwards. When cur is None, prev is the new head.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const node = (x, y, v, hl) => `<rect x="${x}" y="${y}" width="90" height="50" rx="8" fill="${hl ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/><line x1="${x + 60}" y1="${y}" x2="${x + 60}" y2="${y + 50}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(x + 30, y + 31, v, hl ? C.yi : C.ink, 16, 'middle', 800) + `<circle cx="${x + 75}" cy="${y + 25}" r="4" fill="${C.ink}"/>`;
    const arrow = (x1, x2, y, back) => back ? `<line x1="${x2}" y1="${y}" x2="${x1 + 6}" y2="${y}" stroke="${C.ink}" stroke-width="2.5"/><polygon points="${x1},${y} ${x1 + 10},${y - 6} ${x1 + 10},${y + 6}" fill="${C.ink}"/>` : `<line x1="${x1}" y1="${y}" x2="${x2 - 6}" y2="${y}" stroke="${C.ink}" stroke-width="2.5"/><polygon points="${x2},${y} ${x2 - 10},${y - 6} ${x2 - 10},${y + 6}" fill="${C.ink}"/>`;
    let o = '';
    const vals = [120, 90, 150];
    if (step === 0 || step === 2) {
      vals.forEach((v, i) => { const x = 120 + i * 140; const hl = step === 2 && Math.min(2, Math.floor(t * 3)) === i; o += node(x, 130, v, hl); o += arrow(x + 79, i < 2 ? x + 140 : x + 140, 155); });
      o += lab(560, 160, 'None', C.soft, 15, 'middle', 800) + lab(60, 160, 'head', C.ink, 15, 'middle', 800) + arrow(85, 120, 155);
      o += lab(300, 260, step === 0 ? 'value + pointer to the next node' : 'walking: step ' + (Math.min(2, Math.floor(t * 3)) + 1) + ' of 3', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const p = cl(t * 1.4);
      vals.forEach((v, i) => { const x = 220 + i * 120; o += node(x, 160, v, false); if (i < 2) o += arrow(x + 79, x + 120, 185); });
      o += node(60, 60 + 100 * p, 70, true);
      if (p > 0.6) o += arrow(139, 220, 85 + 100 * p);
      o += lab(105, p > 0.8 ? 260 : 50, 'head', C.ink, 15, 'middle', 800);
      o += lab(300, 300, 'new.next = head; head = new', C.ink, 16, 'middle', 800);
      return o;
    }
    const k = Math.min(3, Math.floor(t * 4));
    vals.forEach((v, i) => { const x = 100 + i * 150; o += node(x, 130, v, i < k); if (i < 2) o += arrow(x + 79, x + 150, 155, i < k - 1 || (i === k - 1)); });
    const names = [['prev', -1], ['cur', 0]].map(([n, off]) => [n, k + off]);
    names.forEach(([n, idx]) => { const x = idx < 0 ? 60 : idx > 2 ? 560 : 145 + idx * 150; o += lab(x, 225, n, C.ink, 15, 'middle', 800); });
    o += lab(300, 290, k < 3 ? 'flip one arrow per step' : 'cur is None → prev is the new head', C.ink, 16, 'middle', 800);
    return o;
  }
});
