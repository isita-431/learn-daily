// Lesson: Consistency models (System Design lesson 13)
registerLesson('2026-12-31-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A write lands on one copy first', text: 'With replicas, a new value reaches the leader first and the other copies a moment later.'},
    {title: 'Strong consistency', text: 'Every read sees the latest write, as if there were one copy. Reads may wait until replicas agree.'},
    {title: 'Eventual consistency', text: 'Reads may return old data for a short while, but all copies match once writes stop. Faster and more available.'},
    {title: 'In between: read-your-writes', text: 'You always see your own changes, even if other users briefly see old ones. Good enough for most apps.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const p = cl(t * 1.3);
    const copies = [p > 0.1 ? 'v2' : 'v1', p > 0.6 ? 'v2' : 'v1', p > 0.9 ? 'v2' : 'v1'];
    copies.forEach((v, i) => o += `<rect x="${60 + i * 180}" y="60" width="120" height="70" rx="12" fill="${v === 'v2' ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(120 + i * 180, 92, 'copy ' + (i + 1), v === 'v2' ? C.yi : C.ink, 14, 'middle', 700) + lab(120 + i * 180, 116, v, v === 'v2' ? C.yi : C.ink, 18, 'middle', 800));
    if (step === 0) o += lab(300, 200, 'write v2 → reaches copies one by one', C.ink, 16, 'middle', 800);
    if (step === 1) { o += `<rect x="140" y="180" width="320" height="50" rx="10" fill="${p > 0.9 ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 211, p > 0.9 ? 'read → v2 (latest)' : 'read waits…', p > 0.9 ? C.yi : C.ink, 16, 'middle', 800); o += lab(300, 290, 'always latest; may be slower', C.soft, 15, 'middle', 700); }
    if (step === 2) { o += `<rect x="420" y="180" width="160" height="50" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(500, 211, 'read copy 3: ' + copies[2], C.ink, 15, 'middle', 800); o += lab(300, 290, copies[2] === 'v1' ? 'stale for a moment…' : '…then everyone agrees', C.ink, 15, 'middle', 800); }
    if (step === 3) { o += `<rect x="40" y="180" width="200" height="50" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(140, 211, 'you read: v2', C.yi, 15, 'middle', 800) + `<rect x="360" y="180" width="200" height="50" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(460, 211, 'others: ' + copies[2], C.ink, 15, 'middle', 800) + lab(300, 290, 'your own writes are always visible to you', C.ink, 15, 'middle', 800); }
    return o;
  }
});
