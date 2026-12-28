// Lesson: Queues and deques (DSA lesson 10)
registerLesson('2026-12-28-dsa', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'First in, first out', text: 'A queue adds at the back and removes from the front, like a line at a coffee shop.'},
    {title: "Don't use list.pop(0)", text: 'Removing the front of a Python list shifts every other item: O(n). collections.deque does it in O(1).'},
    {title: 'A deque works at both ends', text: 'append and pop on the right, appendleft and popleft on the left, all O(1).'},
    {title: 'A fixed-size window', text: 'deque(maxlen=3) drops the oldest item when a new one arrives: perfect for the last few keystroke gaps.'},
    {title: 'Where queues show up', text: 'Breadth-first search, task queues, print jobs and message brokers all process items in arrival order.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const cell = (x, y, v, hl) => `<rect x="${x}" y="${y}" width="66" height="56" rx="8" fill="${hl ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 33, y + 35, v, hl ? C.yi : C.ink, 18, 'middle', 800);
    let o = '';
    if (step === 0) {
      const p = cl(t * 1.2); const items = ['A', 'B', 'C', 'D'];
      items.forEach((v, i) => { const x = 120 + i * 80 - 80 * p; if (x > 60) o += cell(x, 130, v, i === 0 && p < 0.2); });
      o += cell(440 + 40 * (1 - p), 130, 'E', true);
      o += lab(90, 115, 'front', C.ink, 14, 'middle', 800) + lab(510, 115, 'back', C.ink, 14, 'middle', 800);
      o += lab(80, 240, '← leaves first', C.soft, 15, 'start', 700) + lab(520, 240, 'joins at back →', C.soft, 15, 'end', 700);
      return o;
    }
    if (step === 1) {
      o += lab(300, 50, 'list.pop(0): everyone shifts', C.ink, 16, 'middle', 800);
      const s = cl(t * 1.5);
      for (let i = 1; i < 6; i++) o += cell(60 + i * 80 - 80 * s, 70, i, true);
      o += lab(300, 190, 'deque.popleft(): just move the front pointer', C.ink, 16, 'middle', 800);
      for (let i = 0; i < 6; i++) if (!(i === 0 && t > 0.4)) o += cell(60 + i * 80, 210, i, false);
      o += `<polygon points="${t > 0.4 ? 173 : 93},285 ${t > 0.4 ? 183 : 103},300 ${t > 0.4 ? 163 : 83},300" fill="${C.ink}"/>` + lab(300, 330, 'O(n) vs O(1)', C.soft, 14, 'middle', 700);
      return o;
    }
    if (step === 2) {
      const k = Math.min(3, Math.floor(t * 4));
      const states = [['1', '2', '3'], ['0', '1', '2', '3'], ['1', '2', '3'], ['1', '2']];
      const ops = ['deque([1, 2, 3])', 'appendleft(0)', 'popleft() → 0', 'pop() → 3'];
      states[k].forEach((v, i) => o += cell(150 + i * 76, 120, v, (k === 1 && i === 0)));
      o += lab(300, 240, ops[k], C.ink, 18, 'middle', 800) + lab(300, 275, 'both ends O(1)', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 3) {
      const seq = [[120], [120, 80], [120, 80, 200], [80, 200, 160]]; const avg = [120, 100, 133, 146];
      const k = Math.min(3, Math.floor(t * 4));
      o += `<rect x="140" y="105" width="320" height="86" rx="12" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + lab(300, 92, 'deque(maxlen=3)', C.ink, 15, 'middle', 800);
      seq[k].forEach((v, i) => o += cell(155 + i * 100, 120, v, i === seq[k].length - 1));
      if (k === 3) o += lab(90, 155, '120 out', C.soft, 14, 'middle', 700);
      o += lab(300, 240, 'average gap: ' + avg[k] + ' ms', C.ink, 18, 'middle', 800);
      return o;
    }
    ['breadth-first search', 'task and job queues', 'print queue', 'message brokers'].forEach((u, i) => { const op = cl(t * 3 - i * 0.4); o += `<g opacity="${op.toFixed(2)}"><rect x="${40 + i * 135}" y="130" width="125" height="70" rx="10" fill="${i === 0 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(102 + i * 135, 162, u.split(' ')[0], i === 0 ? C.yi : C.ink, 14, 'middle', 800) + lab(102 + i * 135, 182, u.split(' ').slice(1).join(' '), i === 0 ? C.yi : C.ink, 14, 'middle', 800) + '</g>'; });
    o += lab(300, 260, 'all handle items in arrival order', C.ink, 16, 'middle', 800);
    return o;
  }
});
