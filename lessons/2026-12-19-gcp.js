// Lesson: regions and availability zones (GCP lesson 1)
registerLesson('2026-12-19-gcp', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'Google Cloud runs in Google\u2019s data centers', text: 'You rent servers by the hour instead of buying them, and get a new one in under a minute.'},
    {title: 'Data centers are grouped into regions', text: 'A region is a geographic area, like us-central1 in Iowa. Pick the one close to your users.'},
    {title: 'Each region has three or more zones', text: 'Zones are separate failure domains with their own power and cooling, linked by fast private networks.'},
    {title: 'Run your app in two zones', text: 'A load balancer sends users to copies of your app in us-central1-a and us-central1-b.'},
    {title: 'If one zone fails, the other keeps going', text: 'Zone a loses power. Traffic moves to zone b and users barely notice.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const bld = (x, y, fill, op = 1) => `<g opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="120" height="86" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` +
      [0, 1, 2].map(r => [0, 1, 2, 3].map(c => `<rect x="${x + 12 + c * 26}" y="${y + 12 + r * 22}" width="18" height="12" rx="2" fill="${C.ink}" opacity=".55"/>`).join('')).join('') + '</g>';
    let o = '';
    if (step === 0) {
      o += bld(240, 90, C.bg, 1);
      const n = Math.min(3, Math.floor(t * 4));
      for (let k = 0; k < n; k++) o += `<rect x="${250 + k * 36}" y="200" width="28" height="40" rx="4" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 280, 'you rent servers: ' + n + ' running', C.ink, 16, 'middle', 800);
      return o;
    }
    const regW = 540;
    o += `<rect x="30" y="30" width="${regW}" height="${step >= 3 ? 210 : 280}" rx="14" fill="none" stroke="${C.slate}" stroke-width="3" stroke-dasharray="${step === 1 ? '8 6' : '0'}" opacity="${step === 1 ? cl(t * 2).toFixed(2) : 1}"/>`;
    o += lab(50, 58, 'Region: us-central1 (Iowa)', C.slate, 16, 'start', 800);
    const zx = [60, 240, 420];
    zx.forEach((x, k) => {
      const show = step === 1 ? 1 : 1;
      const down = step === 4 && k === 0 && t > 0.2;
      o += bld(x, 80, down ? C.rule : C.bg, step === 2 ? cl(t * 3 - k * 0.6) + 0.15 : 1);
      if (step >= 2) o += lab(x + 60, 190, 'us-central1-' + 'abc'[k], down ? C.soft : C.ink, 15, 'middle', 800);
      if (down) o += lab(x + 60, 128, 'power out', C.ink, 15, 'middle', 800);
    });
    if (step === 2) o += `<path d="M180 123 H240 M360 123 H420" stroke="${C.y}" stroke-width="5"/>` + lab(300, 300, 'fast private links between zones', C.soft, 15);
    if (step >= 3) {
      o += `<rect x="230" y="262" width="140" height="44" rx="10" fill="${C.ink}"/>` + lab(300, 290, 'Load balancer', C.bg, 15, 'middle', 800);
      const users = 4;
      for (let u = 0; u < users; u++) {
        const p = ((t * 2 + u / users) % 1);
        const toA = step === 3 ? u % 2 === 0 : false;
        const tx = toA ? 120 : 300 - 0 + 0;
        const destX = toA ? 120 : 300, x = 300 + (destX - 300) * p, y = 262 - (262 - 170) * p;
        o += `<circle cx="${x}" cy="${y}" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      }
      if (step === 4) o += lab(560, 330, 'all traffic now goes to us-central1-b', C.ink, 15, 'end', 800);
    }
    return o;
  }
});
