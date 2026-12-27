// Lesson: Stacks (DSA lesson 9)
registerLesson('2026-12-27-dsa', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Last in, first out', text: 'A stack only lets you add (push) and remove (pop) at the top, like a pile of plates. Both are O(1).'},
    {title: 'In Python, a list is a stack', text: 'append() pushes onto the end and pop() removes from the end. stack[-1] peeks at the top.'},
    {title: 'Matching brackets', text: 'Scan "{[()]}". Push each opener. On a closer, pop and check it matches. A mismatch means invalid.'},
    {title: 'Empty at the end means valid', text: 'If the stack is empty when the scan ends, every opener found its closer. Leftovers mean something never closed.'},
    {title: 'Where stacks show up', text: 'Undo history, the browser back button, function calls (the call stack) and depth-first search all use stacks.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const stackAt = (x, items, top) => { let s = `<polyline points="${x - 10},60 ${x - 10},290 ${x + 110},290 ${x + 110},60" fill="none" stroke="${C.ink}" stroke-width="3"/>`; items.forEach((v, i) => s += `<rect x="${x}" y="${246 - i * 46}" width="100" height="40" rx="6" fill="${i === items.length - 1 && top ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 50, 272 - i * 46, v, i === items.length - 1 && top ? C.yi : C.ink, 17, 'middle', 800)); return s; };
    let o = '';
    if (step === 0) {
      const seq = [['A'], ['A', 'B'], ['A', 'B', 'C'], ['A', 'B']];
      const k = Math.min(3, Math.floor(t * 4));
      o += stackAt(80, seq[k], true);
      o += lab(400, 140, k < 3 ? 'push ' + seq[k][seq[k].length - 1] : 'pop → C', C.ink, 20, 'middle', 800) + lab(400, 175, 'only the top is reachable', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 1) {
      const lines = ['stack = []', 'stack.append(3)', 'stack.append(7)', 'stack[-1]   # 7', 'stack.pop() # 7'];
      const k = Math.min(4, Math.floor(t * 5));
      lines.forEach((l, i) => o += `<text x="260" y="${80 + i * 38}" font-family="monospace" font-size="16" font-weight="${i === k ? 800 : 500}" fill="${i === k ? C.ink : C.soft}">${l}</text>`);
      const st = [[], ['3'], ['3', '7'], ['3', '7'], ['3']][k];
      o += stackAt(80, st, true);
      return o;
    }
    const s = '{[()]}';
    const states = [['{'], ['{', '['], ['{', '[', '('], ['{', '['], ['{'], []];
    const k = step === 2 ? Math.min(5, Math.floor(t * 6)) : 5;
    if (step === 2 || step === 3) {
      for (let i = 0; i < 6; i++) o += `<rect x="${250 + i * 50}" y="50" width="44" height="44" rx="6" fill="${i === k && step === 2 ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(272 + i * 50, 80, s[i], C.ink, 20, 'middle', 800);
      o += stackAt(80, states[k], true);
      if (step === 2) o += lab(400, 150, k < 3 ? 'opener: push' : 'closer: pop and match', C.ink, 17, 'middle', 800) + lab(400, 180, k >= 3 ? 'popped ' + '([{'[k - 3] + ' fits ' + s[k] : '', C.soft, 15, 'middle', 700);
      if (step === 3) o += lab(400, 160, 'stack empty → valid', C.ink, 20, 'middle', 800) + lab(400, 200, '"([)]" fails: pop [ but see )', C.soft, 15, 'middle', 700);
      return o;
    }
    const uses = ['undo history', 'browser back button', 'function call stack', 'depth-first search'];
    uses.forEach((u, i) => { const op = cl(t * 3 - i * 0.4); o += `<rect x="150" y="${250 - i * 55}" width="300" height="46" rx="8" fill="${i === 3 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2" opacity="${op.toFixed(2)}"/>` + `<g opacity="${op.toFixed(2)}">${lab(300, 279 - i * 55, u, i === 3 ? C.yi : C.ink, 16, 'middle', 800)}</g>`; });
    return o;
  }
});
