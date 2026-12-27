// Lesson: SQL vs NoSQL (System Design lesson 9)
registerLesson('2026-12-27-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'SQL: tables with a fixed schema', text: 'Rows and columns, relationships through keys, and joins to combine tables. PostgreSQL and MySQL are the classics.'},
    {title: 'Transactions keep data correct', text: 'ACID transactions mean a group of changes either all happen or none do, like moving money between two accounts.'},
    {title: 'NoSQL: shaped around how you read', text: 'Key-value, document, wide-column and graph stores. Flexible structure, and built to spread across many machines.'},
    {title: 'Scaling out', text: 'NoSQL databases split data across servers by key (sharding) out of the box. SQL databases usually scale up first, then add replicas.'},
    {title: 'Choose by the questions you ask', text: 'Many relationships and ad-hoc queries → SQL. Huge scale with simple, known lookups → NoSQL. Many systems use both.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const table = (x, y, title, head, rows, hl) => { let s = lab(x, y - 10, title, C.ink, 14, 'start', 800); head.forEach((h, j) => s += `<rect x="${x + j * 80}" y="${y}" width="80" height="30" fill="${C.slate}" stroke="${C.ink}" stroke-width="1"/>` + lab(x + 40 + j * 80, y + 20, h, C.bg, 13, 'middle', 800)); rows.forEach((r, i) => r.forEach((v, j) => s += `<rect x="${x + j * 80}" y="${y + 30 + i * 30}" width="80" height="30" fill="${hl && hl(i, j) ? C.y : C.bg}" stroke="${C.ink}" stroke-width="1"/>` + lab(x + 40 + j * 80, y + 50 + i * 30, v, C.ink, 13, 'middle', 700))); return s; };
    let o = '';
    if (step === 0) {
      o += table(30, 50, 'users', ['id', 'name'], [['1', 'isita'], ['2', 'ana']], (i) => t > 0.5 && i === 0);
      o += table(260, 50, 'sessions', ['id', 'user_id', 'stress'], [['10', '1', '0.42'], ['11', '2', '0.18'], ['12', '1', '0.31']], (i, j) => t > 0.5 && j === 1 && i !== 1);
      o += lab(300, 260, t > 0.5 ? 'JOIN on user_id = id' : 'tables linked by keys', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const p = cl(t * 1.4);
      o += `<rect x="60" y="80" width="160" height="90" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(140, 115, 'account A', C.ink, 15, 'middle', 800) + lab(140, 145, '$' + (100 - Math.round(30 * p)), C.ink, 18, 'middle', 800);
      o += `<rect x="380" y="80" width="160" height="90" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(460, 115, 'account B', C.ink, 15, 'middle', 800) + lab(460, 145, '$' + (50 + Math.round(30 * p)), C.ink, 18, 'middle', 800);
      o += `<circle cx="${220 + 160 * p}" cy="125" r="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += `<rect x="40" y="60" width="520" height="130" rx="14" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="8 6"/>` + lab(300, 215, 'one transaction: both or neither', C.ink, 16, 'middle', 800);
      o += lab(300, 280, 'ACID: atomic, consistent, isolated, durable', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 2) {
      const kinds = [['key-value', 'user:42 → {…}'], ['document', '{ name, stress: […] }'], ['wide-column', 'row key → many columns'], ['graph', 'nodes and edges']];
      kinds.forEach(([k, ex], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}"><rect x="${30 + (i % 2) * 280}" y="${40 + Math.floor(i / 2) * 110}" width="260" height="90" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(160 + (i % 2) * 280, 75 + Math.floor(i / 2) * 110, k, C.ink, 16, 'middle', 800) + lab(160 + (i % 2) * 280, 102 + Math.floor(i / 2) * 110, ex, C.soft, 13, 'middle', 700) + '</g>'; });
      o += lab(300, 300, 'four main NoSQL families', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const keys = ['a…f', 'g…m', 'n…s', 't…z'];
      keys.forEach((k, i) => { o += `<rect x="${40 + i * 135}" y="120" width="115" height="90" rx="10" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(97 + i * 135, 160, 'shard ' + (i + 1), C.bg, 15, 'middle', 800) + lab(97 + i * 135, 182, 'keys ' + k, C.bg, 13, 'middle', 700); });
      const p = cl(t * 1.5); const target = 1; o += `<circle cx="${300 + (97 + target * 135 - 300) * p}" cy="${50 + 60 * p}" r="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 40, 'key "isita"', C.ink, 14, 'middle', 800);
      o += lab(300, 270, 'data spread across servers by key', C.ink, 16, 'middle', 800);
      return o;
    }
    o += `<rect x="40" y="50" width="240" height="170" rx="12" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(160, 85, 'SQL', C.bg, 18, 'middle', 800) + ['joins, ad-hoc queries', 'transactions', 'fixed schema'].map((s, i) => lab(160, 120 + i * 28, s, C.bg, 14, 'middle', 700)).join('');
    o += `<rect x="320" y="50" width="240" height="170" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(440, 85, 'NoSQL', C.yi, 18, 'middle', 800) + ['huge scale', 'known lookups', 'flexible shape'].map((s, i) => lab(440, 120 + i * 28, s, C.yi, 14, 'middle', 700)).join('');
    o += lab(300, 280, 'pick by your access patterns; many apps use both', C.ink, 16, 'middle', 800);
    return o;
  }
});
