// Lesson: RDS and DynamoDB (AWS lesson 8)
registerLesson('2026-12-26-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'RDS: managed relational databases', text: 'Pick an engine (PostgreSQL, MySQL, MariaDB, Oracle, SQL Server) and AWS handles patches, backups and the server.'},
    {title: 'Multi-AZ for availability', text: 'A standby copy in another AZ is kept in sync. If the primary fails, RDS fails over to it automatically.'},
    {title: 'Read replicas for scale', text: 'Extra read-only copies take read traffic off the primary. Aurora is AWS\'s faster MySQL/PostgreSQL-compatible engine.'},
    {title: 'DynamoDB: serverless key-value', text: 'No servers to size. Each item is found by its partition key (and an optional sort key) in single-digit milliseconds at any scale.'},
    {title: 'Pick by access pattern', text: 'Joins and flexible queries → RDS. Known lookups by key at huge scale → DynamoDB.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const db = (x, y, s, sub, fill, op = 1) => `<g opacity="${op.toFixed(2)}"><ellipse cx="${x}" cy="${y - 30}" rx="55" ry="14" fill="${fill}" stroke="${C.ink}" stroke-width="2"/><path d="M${x - 55} ${y - 30} v60 a55 14 0 0 0 110 0 v-60" fill="${fill}" stroke="${C.ink}" stroke-width="2"/><ellipse cx="${x}" cy="${y - 30}" rx="55" ry="14" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 4, s, fill === C.slate ? C.bg : (fill === C.y ? C.yi : C.ink), 15, 'middle', 800) + lab(x, y + 22, sub, fill === C.slate ? C.bg : (fill === C.y ? C.yi : C.soft), 12, 'middle', 700) + '</g>';
    let o = '';
    if (step <= 2) {
      o += db(150, 140, 'primary', 'PostgreSQL', C.slate);
      if (step === 0) ['patches', 'backups', 'monitoring'].forEach((s, k) => o += `<rect x="330" y="${70 + k * 50}" width="180" height="38" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 3 - k * 0.5).toFixed(2)}"/>` + lab(420, 95 + k * 50, 'AWS: ' + s, C.yi, 14, 'middle', 800));
      if (step === 1) {
        const fail = t > 0.55;
        o += db(450, 140, fail ? 'new primary' : 'standby', 'other AZ', fail ? C.y : C.pan);
        o += `<line x1="205" y1="140" x2="395" y2="140" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 4"/>` + lab(300, 130, 'sync copy', C.ink, 13, 'middle', 800);
        if (fail) o += lab(150, 225, 'primary fails', C.ink, 14, 'middle', 800);
      }
      if (step === 2) [0, 1, 2].forEach(k => o += db(380 + (k % 2) * 110, 90 + k * 70, 'replica', 'read-only', C.pan, cl(t * 3 - k * 0.6)));
      o += lab(300, 315, ['managed for you', 'Multi-AZ: automatic failover', 'read replicas spread the reads'][step], C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 3) {
      o += `<rect x="40" y="50" width="520" height="40" rx="6" fill="${C.slate}"/>`;
      ['user_id (partition key)', 'started_at (sort key)', 'avg_hold_ms'].forEach((h, k) => o += lab(40 + 87 + k * 173, 76, h, C.bg, 13, 'middle', 800));
      [['isita', '2026-12-26T09:00', '112'], ['isita', '2026-12-26T14:30', '98'], ['ana', '2026-12-26T10:15', '130']].forEach((r, i) => { const hl = r[0] === 'isita' && t > 0.4; r.forEach((v, k) => o += `<rect x="${40 + k * 173}" y="${90 + i * 40}" width="173" height="40" fill="${hl ? C.y : C.bg}" stroke="${C.ink}" stroke-width="1"/>` + lab(127 + k * 173, 116 + i * 40, v, hl ? C.yi : C.ink, 14, 'middle', 700)); });
      o += lab(300, 260, 'query: user_id = "isita" → both sessions', C.ink, 16, 'middle', 800) + lab(300, 290, 'single-digit ms, no servers to manage', C.soft, 15, 'middle', 700);
      return o;
    }
    o += db(160, 130, 'RDS', 'SQL, joins', C.slate) + db(440, 130, 'DynamoDB', 'key lookups', C.y);
    o += lab(160, 210, 'flexible queries', C.ink, 14, 'middle', 800) + lab(160, 232, 'reports, joins', C.soft, 13, 'middle', 700);
    o += lab(440, 210, 'massive scale', C.ink, 14, 'middle', 800) + lab(440, 232, 'known access patterns', C.soft, 13, 'middle', 700);
    o += lab(300, 300, 'choose by how you read the data', C.ink, 16, 'middle', 800);
    return o;
  }
});
