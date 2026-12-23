// Lesson: Cloud Storage (GCP lesson 5)
registerLesson('2026-12-23-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Buckets hold objects', text: 'A bucket is a container with a globally unique name, like gs://isita-keystroke-logs. Files inside are objects.'},
    {title: 'Folders are just name prefixes', text: 'raw/2026-12-23.csv is one object whose name contains a slash. There are no real folders.'},
    {title: 'Location: region, dual-region or multi-region', text: 'A bucket lives in one region, two regions, or a large multi-region like US. More places means more resilience.'},
    {title: 'Storage classes trade price for access', text: 'Standard for hot data, Nearline (30-day minimum), Coldline (90 days) and Archive (365 days) are cheaper to store but cost more to read.'},
    {title: 'Lifecycle rules move data for you', text: 'For example: after 30 days move to Nearline, after a year move to Archive.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const obj = (x, y, name, fill = C.bg, op = 1) => `<g opacity="${op.toFixed(2)}"><path d="M${x} ${y} h46 l14 14 v46 h-60 Z" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 30, y + 80, name, C.ink, 14, 'middle', 700) + '</g>';
    let o = '';
    if (step <= 1) {
      o += `<rect x="40" y="40" width="520" height="190" rx="16" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(60, 66, 'gs://isita-keystroke-logs', C.ink, 16, 'start', 800);
      const names = step === 0 ? ['model.pt', 'users.json', 'day1.csv'] : ['raw/day1.csv', 'raw/day2.csv', 'models/v1.pt'];
      names.forEach((n, k) => o += obj(90 + k * 160, 95, n, step === 1 && n.includes('/') ? C.y : C.bg, step === 0 ? cl(t * 3 - k * 0.5) : 1));
      o += lab(300, 290, step === 0 ? 'bucket names are unique across all of Google Cloud' : 'the "/" is just part of the object name', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const opts = [['region', 'us-central1', 1], ['dual-region', 'two regions', 2], ['multi-region', 'US', 4]];
      opts.forEach(([a, b, n], k) => {
        const x = 30 + k * 190, on = Math.floor(cl(t * 1.2) * 2.99) === k;
        o += `<rect x="${x}" y="50" width="170" height="150" rx="12" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 85, 80, a, on ? C.yi : C.ink, 15, 'middle', 800) + lab(x + 85, 102, b, on ? C.yi : C.soft, 13, 'middle', 700);
        for (let i = 0; i < n; i++) o += `<circle cx="${x + 85 + (i - (n - 1) / 2) * 30}" cy="150" r="10" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>`;
      });
      o += lab(300, 260, 'more locations: more resilient, a bit pricier', C.ink, 16, 'middle', 800);
      return o;
    }
    const cls = [['Standard', 'hot data', 'none'], ['Nearline', '~monthly', '30 days'], ['Coldline', '~quarterly', '90 days'], ['Archive', '~yearly', '365 days']];
    cls.forEach(([n, use, min], k) => {
      const x = 20 + k * 145;
      const on = step === 3 ? Math.floor(cl(t * 1.2) * 3.99) === k : false;
      o += `<rect x="${x}" y="40" width="130" height="120" rx="10" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 65, 70, n, on ? C.yi : C.ink, 15, 'middle', 800) + lab(x + 65, 98, use, on ? C.yi : C.soft, 13, 'middle', 700) + lab(x + 65, 122, 'min ' + min, on ? C.yi : C.soft, 13, 'middle', 700);
    });
    if (step === 3) o += lab(300, 205, 'storage price ↓   read price ↑', C.ink, 17, 'middle', 800) + lab(300, 240, 'left to right', C.soft, 14, 'middle', 700);
    if (step === 4) {
      const p = cl(t * 1.4);
      const x = p < 0.5 ? 20 + 145 * (p * 2) : 165 + 290 * ((p - 0.5) * 2);
      o += obj(x + 35, 180, 'day1.csv', C.y);
      o += lab(300, 315, '30 days → Nearline, 365 days → Archive', C.ink, 16, 'middle', 800);
    }
    return o;
  }
});
