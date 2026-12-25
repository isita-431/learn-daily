// Lesson: databases (GCP lesson 7)
registerLesson('2026-12-25-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Cloud SQL: managed MySQL and PostgreSQL', text: 'A familiar relational database where Google handles backups, patches and failover. Best for regular apps in one region.'},
    {title: 'Firestore: serverless documents', text: 'Stores JSON-like documents in collections, scales automatically, and syncs live to web and mobile apps.'},
    {title: 'Bigtable: huge, fast wide tables', text: 'A NoSQL wide-column store for billions of rows and very high write rates, like time series and IoT data.'},
    {title: 'Spanner: relational and global', text: 'SQL with strong consistency that scales horizontally across regions. For global apps that can\'t lose a transaction.'},
    {title: 'Pick by data shape and scale', text: 'Tables in one region → Cloud SQL. App documents → Firestore. Massive time series → Bigtable. Global SQL → Spanner.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const dbs = [['Cloud SQL', 'relational', 'one region'], ['Firestore', 'documents', 'serverless'], ['Bigtable', 'wide-column', 'huge writes'], ['Spanner', 'relational', 'global']];
    let o = '';
    dbs.forEach(([n, a, b], k) => {
      const x = 20 + k * 145, on = step === 4 ? true : k === step;
      o += `<rect x="${x}" y="30" width="130" height="80" rx="10" fill="${on && step < 4 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 65, 58, n, on && step < 4 ? C.yi : C.ink, 15, 'middle', 800) + lab(x + 65, 80, a, on && step < 4 ? C.yi : C.soft, 13, 'middle', 700) + lab(x + 65, 98, b, on && step < 4 ? C.yi : C.soft, 13, 'middle', 700);
    });
    const p = cl(t * 2);
    const g = `<g opacity="${p.toFixed(2)}">`;
    if (step === 0) {
      o += g; ['id', 'user', 'stress'].forEach((h, j) => o += `<rect x="${150 + j * 100}" y="140" width="100" height="34" fill="${C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(200 + j * 100, 162, h, C.bg, 14, 'middle', 800));
      [['1', 'isita', '0.42'], ['2', 'ana', '0.18']].forEach((r, i) => r.forEach((v, j) => o += `<rect x="${150 + j * 100}" y="${174 + i * 34}" width="100" height="34" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(200 + j * 100, 196 + i * 34, v, C.ink, 14, 'middle', 700)));
      o += '</g>' + lab(300, 300, 'SQL tables, Google runs the server', C.ink, 16, 'middle', 800);
    }
    if (step === 1) {
      o += g + `<rect x="160" y="135" width="280" height="130" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(180, 162, 'users/isita', C.slate, 14, 'start', 800) + lab(180, 190, '{ name: "Isita",', C.ink, 14, 'start', 700) + lab(180, 214, '  sessions: 42,', C.ink, 14, 'start', 700) + lab(180, 238, '  stress: [0.4, 0.3] }', C.ink, 14, 'start', 700) + '</g>';
      o += lab(300, 300, 'documents in collections, live sync', C.ink, 16, 'middle', 800);
    }
    if (step === 2) {
      const n = Math.floor(t * 14);
      for (let i = 0; i < n; i++) o += `<rect x="${60 + i * 34}" y="150" width="28" height="${20 + (i * 37) % 80}" rx="3" fill="${C.slate}"/>`;
      o += lab(300, 300, 'millions of writes per second, row key lookups', C.ink, 16, 'middle', 800);
    }
    if (step === 3) {
      [[150, 190], [300, 160], [450, 200]].forEach(([x, y], i) => { o += `<circle cx="${x}" cy="${y}" r="22" fill="${C.slate}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 3 - i * 0.4).toFixed(2)}"/>`; });
      o += `<path d="M150 190 L300 160 L450 200" fill="none" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 4"/>` + lab(300, 255, 'one consistent database across regions', C.ink, 15, 'middle', 700);
      o += lab(300, 300, 'global SQL with strong consistency', C.ink, 16, 'middle', 800);
    }
    if (step === 4) {
      const use = ['app in one region', 'mobile app data', 'typing time series', 'global payments'];
      use.forEach((u, k) => o += lab(85 + k * 145, 150, '↑', C.ink, 20, 'middle', 800) + lab(85 + k * 145, 180, u, C.ink, 14, 'middle', 800));
      o += lab(300, 290, 'choose by data shape and scale', C.ink, 16, 'middle', 800);
    }
    return o;
  }
});
