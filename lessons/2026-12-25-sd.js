// Lesson: caching and cache invalidation (System Design lesson 7)
registerLesson('2026-12-25-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Cache hit: answered from memory', text: 'The app checks Redis first. If the key is there, it answers in about 1 ms without touching the database.'},
    {title: 'Cache miss: read the database, then fill the cache', text: 'If the key is missing, read the database (about 20 ms), store the result in the cache, then answer. This is cache-aside.'},
    {title: 'TTL: entries expire', text: 'Each entry gets a time to live, like 5 minutes. When it runs out, the next request is a miss and refreshes it.'},
    {title: 'Invalidation on writes', text: 'When data changes, delete its cache key so nobody reads the old value. This is the hard part of caching.'},
    {title: 'Hit rate decides the speed', text: 'With a 90% hit rate: 0.9 × 1 ms + 0.1 × 20 ms = 2.9 ms on average, instead of 20 ms.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, fill, a, b, tf) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + (b ? -2 : 5), a, tf, 15, 'middle', 800) + (b ? lab(x + w / 2, y + h / 2 + 18, b, tf, 13, 'middle', 700) : '');
    const dot = (x1, y1, x2, y2, p) => `<circle cx="${x1 + (x2 - x1) * p}" cy="${y1 + (y2 - y1) * p}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
    let o = '';
    if (step === 4) {
      const hit = 0.9 * cl(t * 1.5);
      o += `<rect x="60" y="80" width="480" height="40" rx="8" fill="${C.rule}"/><rect x="60" y="80" width="${480 * hit}" height="40" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`;
      o += lab(60, 66, 'hit rate ' + Math.round(hit * 100) + '%', C.ink, 16, 'start', 800);
      o += lab(300, 190, '0.9 × 1 ms + 0.1 × 20 ms = 2.9 ms', C.ink, 19, 'middle', 800) + lab(300, 225, 'vs 20 ms with no cache', C.soft, 15, 'middle', 700);
      o += lab(300, 290, 'every extra % of hits saves time', C.ink, 16, 'middle', 800);
      return o;
    }
    o += box(30, 120, 110, 70, C.pan, 'app', '', C.ink);
    o += box(240, 40, 130, 80, C.y, 'cache', 'Redis, ~1 ms', C.yi);
    o += box(240, 200, 130, 80, C.slate, 'database', '~20 ms', C.bg);
    o += `<line x1="140" y1="140" x2="240" y2="80" stroke="${C.ink}" stroke-width="2"/><line x1="140" y1="170" x2="240" y2="240" stroke="${C.ink}" stroke-width="2"/>`;
    if (step === 0) { o += dot(140, 140, 240, 80, t < 0.5 ? t * 2 : 2 - t * 2); o += lab(480, 85, 'key found', C.ink, 15, 'middle', 800); o += lab(300, 322, 'hit: fast answer', C.ink, 16, 'middle', 800); }
    if (step === 1) {
      if (t < 0.33) o += dot(140, 140, 240, 80, t * 3) + lab(480, 85, 'not found', C.ink, 15, 'middle', 800);
      else if (t < 0.66) o += dot(140, 170, 240, 240, (t - 0.33) * 3) + lab(480, 245, 'read row', C.ink, 15, 'middle', 800);
      else o += `<line x1="140" y1="150" x2="240" y2="95" stroke="${C.ink}" stroke-width="3" stroke-dasharray="6 4"/>` + lab(480, 85, 'store it', C.ink, 15, 'middle', 800);
      o += lab(300, 322, 'miss: database, then fill the cache', C.ink, 16, 'middle', 800);
    }
    if (step === 2) {
      const left = Math.max(0, 300 - Math.round(t * 300));
      o += lab(480, 70, 'user:42', C.ink, 15, 'middle', 800) + lab(480, 95, 'TTL ' + Math.floor(left / 60) + ':' + String(left % 60).padStart(2, '0'), C.ink, 18, 'middle', 800);
      if (left === 0) o += lab(480, 122, 'expired', C.soft, 14, 'middle', 700);
      o += lab(300, 322, 'old entries expire on their own', C.ink, 16, 'middle', 800);
    }
    if (step === 3) {
      o += lab(480, 235, 'UPDATE user 42', C.ink, 15, 'middle', 800);
      if (t > 0.4) o += lab(480, 80, 'DEL user:42', C.ink, 15, 'middle', 800) + `<line x1="440" y1="76" x2="520" y2="76" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 322, 'on write: delete the key, no stale reads', C.ink, 16, 'middle', 800);
    }
    return o;
  }
});
