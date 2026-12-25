// Lesson: hash sets (DSA lesson 7)
registerLesson('2026-12-25-dsa', {
  view: '0 0 600 340', dur: 4000,
  steps: [
    {title: 'A set stores keys only', text: 'Like a dict with no values. It answers one question fast: is x in here? O(1) on average.'},
    {title: 'Duplicates are ignored', text: 'Adding something already in the set does nothing, so a set always holds unique items.'},
    {title: 'Find a duplicate in one pass', text: 'Walk the list; if x is already in seen, we found a repeat. Otherwise add it. [3, 1, 4, 1]: the second 1 is a repeat.'},
    {title: 'Set operations', text: 'a & b keeps items in both, a | b items in either, a − b items only in a. Great for comparing two groups of users.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const chip = (x, y, v, fill) => `<circle cx="${x}" cy="${y}" r="24" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 6, v, fill === C.y ? C.yi : C.ink, 17, 'middle', 800);
    let o = '';
    if (step <= 1) {
      o += `<ellipse cx="380" cy="160" rx="170" ry="110" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(380, 40, 'seen', C.ink, 16, 'middle', 800);
      [[300, 120, 3], [380, 200, 1], [460, 130, 4]].forEach(([x, y, v]) => o += chip(x, y, v, C.bg));
      if (step === 0) {
        o += chip(90, 160, 4, C.y) + lab(90, 215, '4 in seen?', C.ink, 15, 'middle', 800);
        if (t > 0.5) o += lab(90, 240, 'yes, O(1)', C.ink, 15, 'middle', 800);
      } else {
        const p = cl(t * 1.6);
        o += chip(90 + 290 * p, 160 - 40 * p, 1, C.y);
        if (p >= 1) o += lab(380, 300, 'add(1): already there, nothing changes', C.ink, 16, 'middle', 800);
      }
      return o;
    }
    if (step === 2) {
      const nums = [3, 1, 4, 1, 5];
      const i = Math.min(3, Math.floor(cl(t * 1.2) * 4));
      nums.forEach((v, k) => o += `<rect x="${40 + k * 70}" y="40" width="60" height="50" rx="8" fill="${k === i ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${k > i ? 0.4 : 1}"/>` + lab(70 + k * 70, 72, v, C.ink, 18, 'middle', 800));
      o += `<rect x="40" y="130" width="340" height="70" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(56, 120, 'seen', C.slate, 14, 'start', 800);
      nums.slice(0, i).forEach((v, k) => o += chip(80 + k * 60, 165, v, C.bg));
      o += lab(300, 260, i === 3 ? '1 is already in seen → True' : 'not seen: add ' + nums[i], C.ink, 18, 'middle', 800);
      return o;
    }
    const pa = cl(t * 2);
    o += `<circle cx="230" cy="150" r="110" fill="${C.pan}" stroke="${C.ink}" stroke-width="2" opacity=".9"/><circle cx="370" cy="150" r="110" fill="${C.pan}" stroke="${C.ink}" stroke-width="2" opacity=".9"/>`;
    o += `<path d="M300 65 A110 110 0 0 1 300 235 A110 110 0 0 1 300 65" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${pa.toFixed(2)}"/>`;
    o += lab(180, 150, 'alice', C.ink, 15, 'middle', 800) + lab(180, 176, 'cara', C.ink, 15, 'middle', 800) + lab(300, 158, 'bob', C.yi, 16, 'middle', 800) + lab(420, 158, 'dan', C.ink, 15, 'middle', 800);
    o += lab(230, 30, 'a', C.ink, 16, 'middle', 800) + lab(370, 30, 'b', C.ink, 16, 'middle', 800);
    o += lab(300, 300, "a &amp; b = {'bob'}", C.ink, 18, 'middle', 800);
    return o;
  }
});
