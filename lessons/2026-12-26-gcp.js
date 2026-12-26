// Lesson: BigQuery (GCP lesson 8)
registerLesson('2026-12-26-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A serverless data warehouse', text: 'Load huge tables and query them with SQL. No servers or clusters to manage; BigQuery spreads the work across many machines.'},
    {title: 'Columnar storage', text: 'Data is stored by column. A query that only needs hold_ms reads just that column, not whole rows.'},
    {title: 'You pay for bytes scanned', text: 'With on-demand pricing, cost depends on how much data a query reads. SELECT * on a big table is expensive.'},
    {title: 'Partition and cluster to read less', text: 'Partition by date so a query for one day skips all other days. Clustering sorts data inside partitions by a column like user_id.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      o += `<rect x="40" y="40" width="200" height="60" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(140, 76, 'SQL query', C.yi, 16, 'middle', 800);
      for (let k = 0; k < 8; k++) { const p = cl(t * 2 - k * 0.1); o += `<rect x="${290 + (k % 4) * 70}" y="${50 + Math.floor(k / 4) * 70}" width="56" height="50" rx="8" fill="${C.slate}" stroke="${C.ink}" stroke-width="2" opacity="${(0.2 + 0.8 * p).toFixed(2)}"/>`; o += `<line x1="240" y1="70" x2="${290 + (k % 4) * 70}" y2="${75 + Math.floor(k / 4) * 70}" stroke="${C.rule}" stroke-width="1.5"/>`; }
      o += lab(300, 260, 'thousands of workers, no servers for you', C.ink, 17, 'middle', 800);
      return o;
    }
    const cols = ['user_id', 'ts', 'key', 'hold_ms', 'flight_ms'];
    if (step === 1 || step === 2) {
      cols.forEach((c, k) => {
        const on = c === 'hold_ms' && (step === 1 ? t > 0.4 : false);
        const all = step === 2 && t > 0.4;
        o += `<rect x="${40 + k * 106}" y="40" width="96" height="190" rx="8" fill="${on || all ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(88 + k * 106, 66, c, on || all ? C.yi : C.ink, 14, 'middle', 800);
        for (let r = 0; r < 5; r++) o += `<rect x="${52 + k * 106}" y="${84 + r * 28}" width="72" height="18" rx="4" fill="${C.bg}" opacity=".8"/>`;
      });
      if (step === 1) o += lab(300, 280, 'SELECT AVG(hold_ms): reads 1 column of 5', C.ink, 16, 'middle', 800);
      else o += lab(300, 270, t > 0.4 ? 'SELECT *: reads every column, 5× the cost' : 'cost = bytes scanned', C.ink, 16, 'middle', 800) + lab(300, 298, 'select only the columns you need', C.soft, 15, 'middle', 700);
      return o;
    }
    const days = ['Dec 22', 'Dec 23', 'Dec 24', 'Dec 25', 'Dec 26'];
    days.forEach((d, k) => { const on = k === 4; const fade = t > 0.4 && !on; o += `<rect x="${40 + k * 106}" y="60" width="96" height="150" rx="8" fill="${on && t > 0.4 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2" opacity="${fade ? 0.35 : 1}"/>` + lab(88 + k * 106, 86, d, C.ink, 14, 'middle', 800); });
    o += lab(300, 40, 'table partitioned by DATE(ts)', C.ink, 15, 'middle', 800);
    o += lab(300, 260, 'WHERE DATE(ts) = "2026-12-26"', C.ink, 16, 'middle', 800) + lab(300, 290, 'reads 1 partition of 5', C.soft, 15, 'middle', 700);
    return o;
  }
});
