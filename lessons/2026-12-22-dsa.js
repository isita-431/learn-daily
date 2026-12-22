// Lesson: sliding window (DSA lesson 4)
registerLesson('2026-12-22-dsa', {
  view: '0 0 600 340', dur: 3800,
  steps: [
    {title: 'Best sum of 3 in a row', text: 'Find the largest total of any 3 neighbouring numbers. Re-adding all 3 each time is O(n·k).'},
    {title: 'First window: add once', text: '2 + 1 + 5 = 8. That is our first window and our best so far.'},
    {title: 'Slide: add one, drop one', text: 'Add the new number 1 and drop the old 2: 8 + 1 − 2 = 7.'},
    {title: 'Slide again', text: 'Add 3, drop 1: 7 + 3 − 1 = 9. New best.'},
    {title: 'Last window', text: 'Add 2, drop 5: 9 + 2 − 5 = 6. The best is 9. Every number is added once and dropped once, so it is O(n).'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const nums = [2, 1, 5, 1, 3, 2];
    const W = 80, X0 = 60, Y = 100;
    const start = Math.max(0, step - 1);
    const sums = [8, 8, 7, 9, 6];
    const best = [8, 8, 8, 9, 9];
    let o = '';
    nums.forEach((v, k) => {
      const inWin = step > 0 && k >= start && k < start + 3;
      const isNew = step >= 2 && k === start + 2;
      const isOld = step >= 2 && k === start - 1;
      o += `<rect x="${X0 + k * W}" y="${Y}" width="${W - 10}" height="60" rx="8" fill="${isNew ? C.y : inWin ? C.pan : C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${isOld ? 0.45 : 1}"/>` + lab(X0 + k * W + 35, Y + 38, v, C.ink, 22, 'middle', 800);
      if (isOld && t > 0.3) o += lab(X0 + k * W + 35, Y + 90, '− ' + v, C.ink, 16, 'middle', 800);
      if (isNew && t > 0.3) o += lab(X0 + k * W + 35, Y + 90, '+ ' + v, C.ink, 16, 'middle', 800);
    });
    if (step > 0) {
      const p = step >= 2 ? Math.min(1, t * 1.6) : 1;
      const x = X0 + (start - (step >= 2 ? 1 - p : 0)) * W - 6;
      o += `<rect x="${x}" y="${Y - 12}" width="${3 * W - 2}" height="84" rx="12" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(300, 260, 'window = ' + sums[step] + '    best = ' + best[step], C.ink, 20, 'middle', 800);
    } else o += lab(300, 260, 'k = 3', C.ink, 20, 'middle', 800);
    return o;
  }
});
