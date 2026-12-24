// Lesson: S3 (AWS lesson 6)
registerLesson('2026-12-24-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Buckets and objects', text: 'S3 stores files as objects in buckets. Each object has a key, like raw/2026-12-24.csv, and can be up to 5 TB.'},
    {title: 'Built to not lose data', text: 'S3 Standard copies each object across at least 3 availability zones and is designed for 99.999999999% (11 nines) durability.'},
    {title: 'Storage classes', text: 'Standard for hot data, Standard-IA for rarely read data, Glacier classes for archives, and Intelligent-Tiering to move data automatically.'},
    {title: 'Versioning keeps old copies', text: 'With versioning on, overwriting or deleting an object keeps the old version, so mistakes can be undone.'},
    {title: 'Private by default', text: 'New buckets block all public access. Grant access with IAM policies or bucket policies, and data is encrypted at rest by default.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const obj = (x, y, name, fill = C.bg, op = 1) => `<g opacity="${op.toFixed(2)}"><path d="M${x} ${y} h40 l12 12 v40 h-52 Z" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + (name ? lab(x + 26, y + 72, name, C.ink, 14, 'middle', 700) : '') + '</g>';
    let o = '';
    if (step === 0) {
      o += `<rect x="40" y="40" width="520" height="180" rx="16" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(60, 66, 's3://isita-keystroke-logs', C.ink, 16, 'start', 800);
      ['raw/day1.csv', 'raw/day2.csv', 'models/v1.pt'].forEach((n, k) => o += obj(100 + k * 160, 90, n, C.bg, cl(t * 3 - k * 0.5)));
      o += lab(300, 280, 'bucket names are unique across all of AWS', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      ['AZ a', 'AZ b', 'AZ c'].forEach((z, k) => { o += `<rect x="${40 + k * 180}" y="50" width="160" height="150" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(120 + k * 180, 76, z, C.ink, 15, 'middle', 800); o += obj(94 + k * 180, 100, '', C.y, k === 0 ? 1 : cl(t * 2.5 - k * 0.5)); });
      o += lab(300, 250, '11 nines of durability', C.ink, 18, 'middle', 800) + lab(300, 278, 'lose 1 object in 10 million every 10,000 years', C.soft, 15, 'middle', 700);
      return o;
    }
    if (step === 2) {
      const cls = [['Standard', 'hot'], ['Standard-IA', 'rare reads'], ['Glacier', 'archive'], ['Deep Archive', 'cheapest']];
      cls.forEach(([n, u], k) => { const on = Math.floor(cl(t * 1.2) * 3.99) === k; o += `<rect x="${20 + k * 145}" y="50" width="130" height="110" rx="10" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(85 + k * 145, 92, n, on ? C.yi : C.ink, 15, 'middle', 800) + lab(85 + k * 145, 118, u, on ? C.yi : C.soft, 13, 'middle', 700); });
      o += `<rect x="120" y="190" width="360" height="50" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + lab(300, 221, 'Intelligent-Tiering moves objects for you', C.ink, 15, 'middle', 800);
      o += lab(300, 290, 'colder = cheaper to store, slower or pricier to read', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const n = 1 + Math.floor(cl(t * 1.3) * 2.99);
      for (let k = 0; k < n; k++) o += obj(120 + k * 40, 90 - k * 10, '', k === n - 1 ? C.y : C.pan);
      o += lab(170, 190, 'day1.csv: ' + n + (n > 1 ? ' versions' : ' version'), C.ink, 16, 'middle', 800);
      o += `<rect x="330" y="80" width="230" height="110" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(445, 115, 'overwrite or delete?', C.ink, 15, 'middle', 800) + lab(445, 142, 'old versions stay', C.soft, 14, 'middle', 700) + lab(445, 166, 'restore any one', C.soft, 14, 'middle', 700);
      o += lab(300, 280, 'versioning: protection from mistakes', C.ink, 16, 'middle', 800);
      return o;
    }
    o += `<rect x="200" y="60" width="200" height="140" rx="14" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 90, 'bucket', C.ink, 16, 'middle', 800);
    o += `<rect x="270" y="120" width="60" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/><path d="M282 120 v-12 a18 18 0 0 1 36 0 v12" fill="none" stroke="${C.ink}" stroke-width="4"/>`;
    const p = cl(t * 1.5);
    o += `<circle cx="${60 + 100 * p}" cy="130" r="12" fill="${C.ink}"/>` + lab(60, 170, 'public', C.ink, 14, 'middle', 800);
    if (p > 0.9) o += lab(140, 100, 'blocked', C.ink, 14, 'middle', 800);
    o += `<circle cx="${540 - 120 * p}" cy="130" r="12" fill="${C.slate}"/>` + lab(540, 170, 'IAM role', C.ink, 14, 'middle', 800);
    o += lab(300, 260, 'Block Public Access on by default', C.ink, 16, 'middle', 800) + lab(300, 288, 'grant access with IAM or bucket policies', C.soft, 15, 'middle', 700);
    return o;
  }
});
