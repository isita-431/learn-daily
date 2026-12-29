// Lesson: Replication (System Design lesson 11)
registerLesson('2026-12-29-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Keep copies on several machines', text: 'Replication copies the same data to more than one database server, called replicas.'},
    {title: 'Leader takes writes, followers copy', text: 'In leader-follower replication, all writes go to the leader, which streams each change to the followers.'},
    {title: 'Reads spread across followers', text: 'Followers can answer reads, so a read-heavy app scales by adding followers.'},
    {title: 'Replication lag', text: 'Followers apply changes a little later. A read right after a write may hit a follower that has not caught up yet.'},
    {title: 'Failover', text: 'If the leader dies, a follower is promoted to leader. Asynchronous replication may lose the last few writes.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const db = (x, y, s, fill, tc, dead) => `<rect x="${x}" y="${y}" width="130" height="70" rx="12" fill="${dead ? C.bg : fill}" stroke="${dead ? C.rule : C.ink}" stroke-width="2" ${dead ? 'stroke-dasharray="6 4"' : ''}/>` + lab(x + 65, y + 42, s, dead ? C.soft : tc, 15, 'middle', 800);
    let o = '';
    const dead = step === 4 && t > 0.3; const promoted = step === 4 && t > 0.6;
    o += db(235, 40, dead ? 'leader down' : 'leader', C.y, C.yi, dead);
    const fx = [60, 410];
    fx.forEach((x, i) => o += db(x, 200, promoted && i === 0 ? 'new leader' : 'follower', promoted && i === 0 ? C.y : C.pan, promoted && i === 0 ? C.yi : C.ink, false));
    if (!dead) fx.forEach(x => o += `<line x1="300" y1="110" x2="${x + 65}" y2="200" stroke="${C.ink}" stroke-width="2"/>`);
    if (step === 0) { const p = cl(t * 1.4); fx.forEach(x => o += `<circle cx="${300 + (x + 65 - 300) * p}" cy="${110 + 90 * p}" r="8" fill="${C.ink}"/>`); o += lab(300, 315, 'same data on three servers', C.ink, 16, 'middle', 800); }
    if (step === 1) { const p = cl(t * 2); o += `<rect x="20" y="50" width="120" height="44" rx="8" fill="${C.slate}"/>` + lab(80, 78, 'write', C.bg, 15, 'middle', 800) + `<circle cx="${140 + 95 * cl(p)}" cy="72" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; const q = cl(t * 2 - 1); fx.forEach(x => o += `<circle cx="${300 + (x + 65 - 300) * q}" cy="${110 + 90 * q}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`); o += lab(300, 315, 'writes → leader → followers', C.ink, 16, 'middle', 800); }
    if (step === 2) { const p = cl(t * 1.5); [[90, 0], [180, 0], [440, 1], [530, 1]].forEach(([x, i]) => o += `<circle cx="${x}" cy="${330 - 50 * p}" r="7" fill="${C.ink}"/>`); o += lab(300, 315, 'reads spread over followers', C.ink, 16, 'middle', 800); }
    if (step === 3) { const p = cl(t * 1.2); o += `<circle cx="${300 + (125 - 300) * p}" cy="${110 + 90 * p}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + `<circle cx="${300 + (475 - 300) * p * 0.45}" cy="${110 + 90 * p * 0.45}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; o += lab(475, 300, 'still old data', C.ink, 15, 'middle', 800) + lab(125, 300, 'up to date', C.ink, 15, 'middle', 800) + lab(300, 330, 'replication lag', C.soft, 14, 'middle', 700); }
    if (step === 4) o += lab(300, 315, promoted ? 'a follower is promoted' : 'leader fails', C.ink, 16, 'middle', 800);
    return o;
  }
});
