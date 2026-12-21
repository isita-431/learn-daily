// Lesson: two pointers (DSA lesson 3)
registerLesson('2026-12-21-dsa', {
  view: '0 0 600 340', dur: 3800,
  steps: [
    {title: 'Find two numbers that add to 13', text: 'The list is sorted. Checking every pair would be O(n²). Two pointers do it in one pass.'},
    {title: 'Start at both ends', text: '1 + 11 = 12. Too small, so move the left pointer right to get a bigger number.'},
    {title: 'Too big: move right inward', text: '3 + 11 = 14. Too big, so move the right pointer left to get a smaller number.'},
    {title: 'Still too small', text: '3 + 9 = 12. Too small again, so left moves right.'},
    {title: 'Found it', text: '4 + 9 = 13. Each step throws away one number for good, so the whole search is O(n).'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const nums = [1, 3, 4, 6, 9, 11];
    const states = [[0, 5], [0, 5], [1, 5], [1, 4], [2, 4]];
    const [L, R] = states[step];
    const W = 80, X0 = 60, Y = 120;
    let o = '';
    nums.forEach((v, k) => {
      const out = step > 0 && (k < L || k > R);
      const on = step > 0 && (k === L || k === R);
      const fill = on ? (step === 4 ? C.y : C.pan) : C.bg;
      o += `<rect x="${X0 + k * W}" y="${Y}" width="${W - 10}" height="60" rx="8" fill="${fill}" stroke="${out ? C.rule : C.ink}" stroke-width="2" opacity="${out ? 0.4 : 1}"/>` + lab(X0 + k * W + 35, Y + 38, v, out ? C.soft : C.ink, 22, 'middle', 800) + lab(X0 + k * W + 35, Y - 12, 'i=' + k, C.slate, 12);
    });
    if (step === 0) { o += lab(300, 260, 'sorted list, target = 13', C.ink, 18, 'middle', 800); return o; }
    const arrow = (k, name) => { const x = X0 + k * W + 35; return `<path d="M${x} 230 L${x - 10} 245 L${x + 10} 245 Z" fill="${C.ink}" transform="translate(0,-40)"/>` + lab(x, 230, name, C.ink, 15, 'middle', 800); };
    o += arrow(L, 'left') + arrow(R, 'right');
    const s = nums[L] + nums[R];
    const verdict = s === 13 ? '= 13 ✓ return [' + L + ', ' + R + ']' : s < 13 ? '&lt; 13 → left += 1' : '> 13 → right -= 1';
    if (t > 0.25) o += lab(300, 290, nums[L] + ' + ' + nums[R] + ' = ' + s + '  ' + verdict, C.ink, 19, 'middle', 800);
    return o;
  }
});
