// Lesson: Security on Google Cloud (GCP lesson 11)
registerLesson('2026-12-29-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Defense in depth', text: 'Security comes in layers: hardware and data centres, network, identity, data and your apps. Google secures the bottom layers.'},
    {title: 'Encrypted by default', text: 'Google Cloud encrypts data at rest and in transit by default. Cloud KMS lets you manage your own keys if you need to.'},
    {title: 'Zero trust: check every request', text: 'BeyondCorp-style access checks who you are and your device on every request, instead of trusting the office network.'},
    {title: 'One place to see risks', text: 'Security Command Center collects findings like public buckets, weak IAM and threats across your projects.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      const layers = ['your apps', 'data', 'identity (IAM)', 'network', 'hardware and data centres'];
      layers.forEach((s, i) => { const op = cl(t * 3 - (4 - i) * 0.4); const g = i >= 3; o += `<g opacity="${op.toFixed(2)}"><rect x="${60 + i * 20}" y="${40 + i * 50}" width="${480 - i * 40}" height="42" rx="8" fill="${g ? C.slate : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 67 + i * 50, s, g ? C.bg : C.ink, 15, 'middle', 800) + '</g>'; });
      o += lab(300, 310, 'dark layers: secured by Google', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const p = cl(t * 1.3);
      o += `<rect x="40" y="110" width="130" height="80" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(105, 156, 'your data', C.ink, 15, 'middle', 800);
      o += `<rect x="430" y="110" width="130" height="80" rx="10" fill="${C.slate}"/>` + lab(495, 145, 'stored', C.bg, 15, 'middle', 800) + lab(495, 168, 'encrypted', C.bg, 14, 'middle', 700);
      o += `<line x1="170" y1="150" x2="430" y2="150" stroke="${C.ink}" stroke-width="2"/>`;
      o += `<rect x="${170 + 230 * p}" y="132" width="34" height="36" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 115, 'in transit: encrypted', C.ink, 14, 'middle', 800);
      o += `<rect x="230" y="230" width="140" height="44" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 258, 'Cloud KMS keys', C.yi, 15, 'middle', 800);
      o += lab(300, 315, 'at rest and in transit, by default', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const reqs = [['laptop, MFA', true], ['unknown device', false], ['phone, MFA', true]];
      o += `<rect x="250" y="110" width="110" height="90" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(305, 150, 'identity +', C.yi, 14, 'middle', 800) + lab(305, 170, 'device check', C.yi, 14, 'middle', 800);
      o += `<rect x="460" y="120" width="110" height="70" rx="10" fill="${C.slate}"/>` + lab(515, 160, 'app', C.bg, 16, 'middle', 800);
      reqs.forEach(([s, ok], i) => { const y = 70 + i * 85; const p = cl(t * 1.4 - i * 0.15); o += `<rect x="20" y="${y - 20}" width="150" height="40" rx="8" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(95, y + 6, s, C.ink, 14, 'middle', 700); const x = 170 + 80 * Math.min(1, p * 2); o += `<line x1="170" y1="${y}" x2="${x}" y2="${155}" stroke="${C.ink}" stroke-width="2"/>`; if (p > 0.6) o += lab(410, 100 + i * 50, ok ? 'allowed' : 'blocked', ok ? C.ink : C.soft, 14, 'middle', 800); });
      o += lab(300, 315, 'trust nothing by default; check every request', C.ink, 15, 'middle', 800);
      return o;
    }
    const f = [['public bucket', 'high'], ['owner role on a user', 'medium'], ['crypto-mining VM', 'critical']];
    o += lab(300, 45, 'Security Command Center', C.ink, 17, 'middle', 800);
    f.forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}"><rect x="70" y="${70 + i * 66}" width="460" height="52" rx="10" fill="${i === 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(95, 102 + i * 66, a, i === 2 ? C.yi : C.ink, 15, 'start', 800) + lab(505, 102 + i * 66, b, i === 2 ? C.yi : C.soft, 15, 'end', 800) + '</g>'; });
    o += lab(300, 300, 'findings across all projects, ranked by severity', C.ink, 15, 'middle', 800);
    return o;
  }
});
