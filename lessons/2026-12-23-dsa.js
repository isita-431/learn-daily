// Lesson: prefix sums (DSA lesson 5)
registerLesson('2026-12-23-dsa', {
  view: '0 0 600 340', dur: 3800,
  steps: [
    {title: 'Many range-sum questions', text: 'What is the sum from index 1 to 3? From 2 to 5? Adding each range again costs O(n) per question.'},
    {title: 'Build running totals once', text: 'pre[i+1] = pre[i] + nums[i]. pre[k] is the sum of the first k numbers. pre starts with 0.'},
    {title: 'A range is a difference of two totals', text: 'sum(nums[1..3]) = pre[4] − pre[1] = 9 − 3 = 6.'},
    {title: 'Every question is now O(1)', text: 'One O(n) pass to build, then each range sum is a single subtraction.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const nums = [3, 1, 4, 1, 5, 9], pre = [0, 3, 4, 8, 9, 14, 23];
    const W = 70, X0 = 70;
    const cell = (x, y, v, fill) => `<rect x="${x}" y="${y}" width="${W - 10}" height="50" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 30, y + 32, v, fill === C.y ? C.yi : C.ink, 19, 'middle', 800);
    let o = lab(20, 82, 'nums', C.slate, 14, 'start', 800) + lab(20, 192, 'pre', C.slate, 14, 'start', 800);
    nums.forEach((v, k) => { const inR = step >= 2 && k >= 1 && k <= 3; o += cell(X0 + 35 + k * W, 55, v, inR ? C.y : C.bg) + lab(X0 + 65 + k * W, 48, 'i=' + k, C.slate, 12); });
    const n = step === 0 ? 0 : step === 1 ? 1 + Math.floor(cl(t * 1.3) * 6.99) : 7;
    pre.forEach((v, k) => { if (k < n) { const hl = step >= 2 && (k === 4 || k === 1); o += cell(X0 + k * W, 165, v, hl ? C.y : C.pan) + lab(X0 + 30 + k * W, 235, 'pre[' + k + ']', C.slate, 12); } });
    if (step === 0) o += lab(300, 290, 'sum(1..3)?  sum(2..5)?  sum(0..4)?', C.ink, 18, 'middle', 800);
    if (step === 1 && n > 1 && n <= 7) o += lab(300, 290, 'pre[' + (n - 1) + '] = ' + pre[n - 2] + ' + ' + nums[n - 2] + ' = ' + pre[n - 1], C.ink, 18, 'middle', 800);
    if (step === 2) o += lab(300, 290, 'pre[4] − pre[1] = 9 − 3 = 6', C.ink, 20, 'middle', 800);
    if (step === 3) o += lab(300, 280, 'build O(n), each query O(1)', C.ink, 20, 'middle', 800) + lab(300, 310, 'sum(2..5) = pre[6] − pre[2] = 23 − 4 = 19', C.soft, 16, 'middle', 700);
    return o;
  }
});
