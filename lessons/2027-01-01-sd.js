// Lesson: CAP theorem (System Design lesson 14)
registerLesson('2027-01-01-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Two replicas, one network', text: 'Node A and node B hold copies of the same data and sync over the network.'},
    {title: 'The network splits', text: 'A partition cuts the link. A write reaches A, but B cannot hear about it.'},
    {title: 'Choose C: refuse to answer', text: 'A consistent system makes B reject reads until the link returns. No stale data, but B is unavailable.'},
    {title: 'Choose A: answer anyway', text: 'An available system lets B reply with its old value. Always responds, but may be stale.'},
    {title: 'P is not optional', text: 'Networks do fail, so the real choice during a partition is consistency or availability. CP: etcd, Spanner. AP: Cassandra, DynamoDB by default.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const aVal = step >= 1 && (step > 1 || t > 0.4) ? 'v2' : 'v1';
    const bVal = step === 0 && t > 0.5 ? 'v1' : 'v1';
    o += `<rect x="60" y="80" width="150" height="100" rx="14" fill="${aVal === 'v2' ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(135, 118, 'node A', aVal === 'v2' ? C.yi : C.ink, 15, 'middle', 800) + lab(135, 150, aVal, aVal === 'v2' ? C.yi : C.ink, 20, 'middle', 800);
    o += `<rect x="390" y="80" width="150" height="100" rx="14" fill="${step === 2 ? C.bg : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(465, 118, 'node B', C.ink, 15, 'middle', 800) + lab(465, 150, bVal, C.ink, 20, 'middle', 800);
    if (step === 4) { o += `<rect x="40" y="200" width="250" height="100" rx="12" fill="${C.slate}"/>` + lab(165, 235, 'CP', C.bg, 20, 'middle', 800) + lab(165, 265, 'correct or no answer', C.bg, 14, 'middle', 700); o += `<rect x="310" y="200" width="250" height="100" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(435, 235, 'AP', C.yi, 20, 'middle', 800) + lab(435, 265, 'always an answer, maybe stale', C.yi, 14, 'middle', 700); o += lab(300, 40, 'during a partition, pick one', C.ink, 16, 'middle', 800); o += `<line x1="210" y1="130" x2="290" y2="130" stroke="${C.ink}" stroke-width="3"/><line x1="310" y1="130" x2="390" y2="130" stroke="${C.ink}" stroke-width="3"/>`; return o; }
    if (step === 0) { o += `<line x1="210" y1="130" x2="390" y2="130" stroke="${C.ink}" stroke-width="3"/>`; const p = (t * 2) % 1; o += `<circle cx="${210 + 180 * p}" cy="130" r="7" fill="${C.ink}"/>` + lab(300, 240, 'copies stay in sync', C.ink, 16, 'middle', 800); return o; }
    o += `<line x1="210" y1="130" x2="285" y2="130" stroke="${C.ink}" stroke-width="3"/><line x1="315" y1="130" x2="390" y2="130" stroke="${C.ink}" stroke-width="3"/>` + lab(300, 137, '//', C.ink, 22, 'middle', 800) + lab(300, 105, 'partition', C.ink, 14, 'middle', 800);
    if (step === 1) { const p = cl(t * 2.5); o += `<circle cx="${20 + 100 * p}" cy="${40 + 30 * p}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(40, 30, 'write v2', C.ink, 14, 'start', 800) + lab(300, 240, 'A has v2, B still has v1', C.ink, 16, 'middle', 800); return o; }
    o += `<rect x="420" y="220" width="160" height="44" rx="8" fill="${C.slate}"/>` + lab(500, 248, 'read from B', C.bg, 15, 'middle', 800);
    if (t > 0.4) o += step === 2 ? lab(300, 300, 'B: “error, try later” → consistent, not available', C.ink, 15, 'middle', 800) : lab(300, 300, 'B: “v1” → available, but stale', C.ink, 15, 'middle', 800);
    return o;
  }
});
