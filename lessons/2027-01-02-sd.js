// Lesson: Consistent hashing (System Design lesson 15)
registerLesson('2027-01-02-sd', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'The problem with hash % N', text: 'Add a fifth server and hash(key) % 5 differs from % 4 for most keys: almost everything moves.'},
    {title: 'Put servers on a ring', text: 'Hash each server to a point on a circle. Hash each key to a point too.'},
    {title: 'A key goes to the next server clockwise', text: 'Walk clockwise from the key until you reach a server. That server owns it.'},
    {title: 'Adding a server moves few keys', text: 'A new server only takes keys from its clockwise neighbour: about 1/N of the keys move.'},
    {title: 'Virtual nodes even it out', text: 'Each server gets many points on the ring, so load spreads evenly and a lost server\'s keys scatter widely.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      const keys = [3, 7, 10, 14, 18, 21, 25, 30];
      keys.forEach((k, i) => { const a = k % 4, b = k % 5; const moved = a !== b && t > 0.4; o += `<rect x="${30 + i * 68}" y="90" width="58" height="40" rx="6" fill="${moved ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(59 + i * 68, 116, 'k' + k, moved ? C.yi : C.ink, 14, 'middle', 800) + lab(59 + i * 68, 158, '%4=' + a, C.soft, 14, 'middle', 700) + (t > 0.4 ? lab(59 + i * 68, 182, '%5=' + b, C.ink, 14, 'middle', 800) : ''); });
      o += lab(300, 250, t > 0.4 ? '7 of 8 keys move to a new server' : 'keys spread by hash % 4', C.ink, 16, 'middle', 800);
      return o;
    }
    const cx = 300, cy = 165, r = 115;
    o += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    const pt = deg => [cx + r * Math.cos((deg - 90) * Math.PI / 180), cy + r * Math.sin((deg - 90) * Math.PI / 180)];
    let servers = [[20, 'A'], [130, 'B'], [250, 'C']];
    if (step === 3 && t > 0.3) servers = servers.concat([[190, 'D']]);
    if (step === 4) { servers = []; ['A', 'B', 'C'].forEach((s, j) => [0, 120, 240].forEach(off => servers.push([(off + 20 + j * 40) % 360, s]))); }
    const owner = deg => { const sorted = servers.slice().sort((a, b) => a[0] - b[0]); for (const s of sorted) if (s[0] >= deg) return s[1]; return sorted[0][1]; };
    if (step >= 2 && step !== 4) { const keys = [60, 100, 160, 210, 300]; keys.forEach(k => { const [x, y] = pt(k); const own = owner(k); const moved = step === 3 && own === 'D'; o += `<circle cx="${x}" cy="${y}" r="8" fill="${moved ? C.y : C.ink}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(x + (x > cx ? 22 : -22), y + 5, own, moved ? C.ink : C.soft, 14, 'middle', 800); }); }
    servers.forEach(([d, s]) => { const [x, y] = pt(d); o += `<rect x="${x - 17}" y="${y - 15}" width="34" height="30" rx="6" fill="${s === 'D' ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(x, y + 6, s, s === 'D' ? C.yi : C.bg, 14, 'middle', 800); });
    if (step === 1) { const [x, y] = pt(60 + 200 * cl(t)); o += `<circle cx="${x}" cy="${y}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; }
    if (step === 2) { const a0 = 60, a1 = 130; const p = cl(t * 1.3); const [x, y] = pt(a0 + (a1 - a0) * p); o += `<circle cx="${x}" cy="${y}" r="11" fill="none" stroke="${C.y}" stroke-width="4"/>`; }
    const msg = ['', 'servers and keys hashed onto one ring', 'label = the server that owns each key', 'new server D takes keys only from its neighbour', '3 servers × 3 virtual nodes each'][step];
    o += lab(300, 325, msg, C.ink, 15, 'middle', 800);
    return o;
  }
});
