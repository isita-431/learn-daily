// Lesson: hash maps (DSA lesson 6)
registerLesson('2026-12-24-dsa', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'A hash function picks the slot', text: 'hash(key) turns a key into a number. Take it modulo the table size to get a slot index.'},
    {title: 'Lookup jumps straight there', text: 'To find a key, hash it again and look in that one slot. On average that is O(1), no matter how many items.'},
    {title: 'Collisions share a slot', text: 'Two keys can land in the same slot. The table keeps both and checks keys one by one there, so a good hash spreads keys out.'},
    {title: 'Two sum in one pass', text: 'For each number x, check if target − x is already in the map. If not, store x → its index. Target 6: at 4 we find 2.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step <= 2) {
      const slots = 6, SX = 380, SY = k => 30 + k * 46;
      for (let k = 0; k < slots; k++) o += `<rect x="${SX}" y="${SY(k)}" width="190" height="40" rx="6" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(SX - 12, SY(k) + 26, k, C.slate, 14, 'end', 800);
      const items = [['"alice"', 4, '82 ms'], ['"bob"', 1, '95 ms'], ['"cara"', 4, '77 ms']];
      const n = step === 0 ? 1 : step === 1 ? 2 : 3;
      items.slice(0, n).forEach(([k, s, v], i) => {
        const cur = i === n - 1;
        const p = cur ? cl(t * 1.6) : 1;
        const off = step === 2 && i === 2 ? 95 : 0;
        if (p >= 1 || !cur) o += `<rect x="${SX + 6 + off}" y="${SY(s) + 5}" width="88" height="30" rx="5" fill="${cur ? C.y : C.bg}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(SX + 50 + off, SY(s) + 25, k.replace(/"/g, ''), cur ? C.yi : C.ink, 13, 'middle', 800);
        if (cur) {
          o += `<rect x="30" y="110" width="110" height="40" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(85, 136, k.replace(/"/g, '&quot;'), C.yi, 15, 'middle', 800);
          o += `<rect x="170" y="110" width="140" height="40" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(240, 136, 'hash % 6 = ' + s, C.ink, 14, 'middle', 800);
          o += `<line x1="140" y1="130" x2="170" y2="130" stroke="${C.ink}" stroke-width="2"/><line x1="310" y1="130" x2="${310 + 70 * p}" y2="${130 + (SY(s) + 20 - 130) * p}" stroke="${C.ink}" stroke-width="2.5"/>`;
        }
      });
      const foot = ['key → slot index', 'one jump: O(1) on average', 'collision: alice and cara share slot 4'][step];
      o += lab(190, 300, foot, C.ink, 16, 'middle', 800);
      return o;
    }
    const nums = [7, 2, 11, 15, 4];
    const i = Math.min(4, Math.floor(cl(t * 1.15) * 5));
    nums.forEach((v, k) => o += `<rect x="${40 + k * 74}" y="40" width="64" height="50" rx="8" fill="${k === i ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(72 + k * 74, 72, v, k === i ? C.yi : C.ink, 18, 'middle', 800) + lab(72 + k * 74, 108, 'i=' + k, C.slate, 13));
    o += `<rect x="430" y="40" width="150" height="230" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(505, 64, 'seen', C.ink, 15, 'middle', 800);
    for (let k = 0; k < i; k++) o += lab(505, 94 + k * 28, nums[k] + ' → ' + k, C.ink, 15, 'middle', 800);
    const need = 6 - nums[i];
    const found = nums.slice(0, i).includes(need);
    o += lab(220, 170, 'need = 6 − ' + nums[i] + ' = ' + need, C.ink, 18, 'middle', 800);
    o += lab(220, 205, found ? 'found 2 at index 1 → [1, 4]' : 'not seen yet: store ' + nums[i] + ' → ' + i, found ? C.ink : C.soft, 16, 'middle', 800);
    o += lab(220, 300, 'O(n) time instead of O(n²)', C.ink, 16, 'middle', 800);
    return o;
  }
});
