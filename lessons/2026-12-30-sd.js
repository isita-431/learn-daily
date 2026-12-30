// Lesson: Sharding (System Design lesson 12)
registerLesson('2026-12-30-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Too much for one machine', text: 'When data or writes outgrow one database server, split the data across several servers, called shards.'},
    {title: 'Pick a shard key', text: 'Hash the shard key, like user_id, to choose a shard. All of one user\'s rows land on the same server.'},
    {title: 'Hot spots', text: 'A bad key piles traffic onto one shard. Sharding by date sends all of today\'s writes to the same server.'},
    {title: 'Cross-shard queries are expensive', text: 'A query that needs every user must ask every shard and merge the results. Design keys around your common queries.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const shard = (i, fill, label, load) => { const x = 40 + i * 140; let s = `<rect x="${x}" y="170" width="120" height="100" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 60, 200, label, fill === C.slate ? C.bg : C.ink, 15, 'middle', 800); if (load !== undefined) s += `<rect x="${x + 15}" y="${260 - 50 * load}" width="90" height="${50 * load}" fill="${C.y}" stroke="${C.ink}" stroke-width="1"/>`; return s; };
    if (step === 0) {
      const p = cl(t * 1.3);
      o += `<rect x="${200 - 160 * p}" y="${50}" width="${200 + 360 * p}" height="80" rx="12" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + lab(300, 98, p < 0.5 ? 'one big table' : 'split by rows', C.ink, 16, 'middle', 800);
      for (let i = 0; i < 4; i++) o += `<g opacity="${cl(p * 2 - 0.5).toFixed(2)}">` + shard(i, C.pan, 'shard ' + (i + 1)) + '</g>';
      o += lab(300, 310, 'each shard holds a slice of the rows', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      for (let i = 0; i < 4; i++) o += shard(i, i === 2 ? C.y : C.pan, 'shard ' + i);
      o += `<rect x="200" y="40" width="200" height="44" rx="8" fill="${C.slate}"/>` + lab(300, 68, 'hash(user 42) % 4 = 2', C.bg, 15, 'middle', 800);
      const p = cl(t * 1.4); o += `<circle cx="${300 + (380 - 300) * p}" cy="${84 + 86 * p}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 310, 'shard key decides where each row lives', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const loads = [0.15, 0.1, 0.2, 0.3 + 0.7 * cl(t * 1.3)];
      ['Oct', 'Nov', 'Dec', 'today'].forEach((m, i) => o += shard(i, i === 3 ? C.pan : C.pan, m, loads[i]));
      o += lab(300, 80, 'shard key = date', C.ink, 17, 'middle', 800) + lab(300, 115, 'all new writes hit one shard', C.soft, 15, 'middle', 700);
      o += lab(300, 310, 'hot spot: pick keys that spread load', C.ink, 15, 'middle', 800);
      return o;
    }
    for (let i = 0; i < 4; i++) o += shard(i, C.pan, 'shard ' + i);
    o += `<rect x="200" y="40" width="200" height="44" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 68, 'average stress, all users', C.yi, 14, 'middle', 800);
    const p = cl(t * 1.3);
    for (let i = 0; i < 4; i++) { const x = 100 + i * 140; o += `<line x1="300" y1="84" x2="${x}" y2="170" stroke="${C.ink}" stroke-width="2"/><circle cx="${300 + (x - 300) * (p < 0.5 ? p * 2 : 2 - p * 2)}" cy="${84 + 86 * (p < 0.5 ? p * 2 : 2 - p * 2)}" r="7" fill="${C.ink}"/>`; }
    o += lab(300, 310, 'ask every shard, then merge: slow', C.ink, 15, 'middle', 800);
    return o;
  }
});
