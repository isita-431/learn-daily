// Lesson: Monotonic stack (DSA lesson 11)
registerLesson('2026-12-29-dsa', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'The question', text: 'For each keystroke gap, how many keystrokes until a longer gap? Checking every later item is O(n²).'},
    {title: 'Keep a stack of waiting items', text: 'The stack holds indexes still waiting for a longer gap, with values going down from bottom to top.'},
    {title: 'A bigger value pops the smaller ones', text: 'When a longer gap arrives, pop every shorter one: each popped item has found its answer, i − j.'},
    {title: 'Each item pushed and popped once', text: 'So the whole scan is O(n). Items left on the stack at the end never found a longer gap: their answer is 0.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const g = [120, 90, 150, 110, 100, 180]; const ans = [2, 1, 3, 2, 1, 0];
    // replay algorithm to step k
    const sim = k => { const st = []; const res = Array(6).fill(null); for (let i = 0; i <= k && i < 6; i++) { while (st.length && g[st[st.length - 1]] < g[i]) { const j = st.pop(); res[j] = i - j; } st.push(i); } return [st, res]; };
    let k = step === 0 ? -1 : step === 1 ? 1 : step === 2 ? 2 + Math.min(3, Math.floor(t * 4)) : 5;
    if (step === 1) k = Math.min(1, Math.floor(t * 2));
    const [st, res] = sim(k);
    let o = '';
    g.forEach((v, i) => { const h = v * 1.1; const hot = i === k; o += `<rect x="${40 + i * 60}" y="${220 - h}" width="44" height="${h}" fill="${hot ? C.y : st.indexOf(i) >= 0 ? C.slate : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(62 + i * 60, 240, v, C.ink, 14, 'middle', 800); if (step >= 2) o += lab(62 + i * 60, 268, res[i] === null ? (step === 3 ? '0' : '·') : res[i], res[i] !== null ? C.ink : C.soft, 16, 'middle', 800); });
    if (step >= 2) o += lab(20, 268, 'ans', C.soft, 14, 'start', 700);
    if (step >= 1) { o += `<polyline points="420,40 420,230 560,230 560,40" fill="none" stroke="${C.ink}" stroke-width="2.5"/>` + lab(490, 30, 'stack (index)', C.ink, 14, 'middle', 800); st.forEach((i, j) => o += `<rect x="430" y="${186 - j * 42}" width="120" height="36" rx="6" fill="${j === st.length - 1 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(490, 210 - j * 42, i + ' (' + g[i] + ')', C.ink, 15, 'middle', 800)); }
    const msg = ['wait until a longer gap: answer for each bar?', 'push indexes; values decrease upward', 'longer gap pops the shorter ones', 'O(n): one push and one pop each'][step];
    o += lab(300, 315, msg, C.ink, 16, 'middle', 800);
    if (step === 0) o += lab(500, 140, 'answers:', C.soft, 15, 'middle', 700) + lab(500, 165, ans.join(', '), C.ink, 16, 'middle', 800);
    return o;
  }
});
