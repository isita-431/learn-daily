// Lesson: edge locations, Local Zones, Outposts (AWS lesson 2)
registerLesson('2026-12-20-aws', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'Regions are big and few', text: 'Your app runs in a region, like Oregon. Users far away wait longer for every request.'},
    {title: 'Edge locations are small and many', text: 'AWS has small sites in many cities around the world, close to where people are.'},
    {title: 'CloudFront caches content at the edge', text: 'The first request goes all the way to the region. After that, the nearby edge location answers in a few milliseconds.'},
    {title: 'Local Zones put compute in a city', text: 'A Local Zone, like Los Angeles for the Oregon region, runs your servers right next to local users.'},
    {title: 'Outposts put AWS in your building', text: 'An AWS-managed rack inside your own data center, for data that must stay on site.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    // simple world band
    o += `<rect x="10" y="20" width="580" height="250" rx="16" fill="${C.bg}" stroke="${C.rule}" stroke-width="2"/>`;
    const R = {x: 110, y: 110};
    o += `<rect x="${R.x - 50}" y="${R.y - 35}" width="100" height="70" rx="10" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(R.x, R.y - 2, 'Region', C.bg, 15, 'middle', 800) + lab(R.x, R.y + 18, 'Oregon', C.bg, 14, 'middle', 700);
    const edges = [[250, 70], [330, 200], [420, 90], [500, 180], [540, 60], [200, 220], [460, 240]];
    const user = {x: 500, y: 130};
    if (step >= 1 && step <= 2) edges.forEach(([x, y], k) => { const a = step === 1 ? cl(t * 8 - k) : 1; o += `<circle cx="${x}" cy="${y}" r="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2" opacity="${a.toFixed(2)}"/>`; });
    if (step === 1) o += lab(380, 300, 'edge locations in many cities', C.ink, 16, 'middle', 800);
    if (step === 0 || step === 2) {
      o += `<circle cx="${user.x}" cy="${user.y}" r="14" fill="${C.ink}"/>` + lab(user.x, user.y + 34, 'user', C.ink, 14, 'middle', 800);
    }
    if (step === 0) {
      const p = t;
      o += `<line x1="${R.x + 50}" y1="${R.y}" x2="${user.x - 14}" y2="${user.y}" stroke="${C.rule}" stroke-width="3" stroke-dasharray="6 6"/>`;
      o += `<circle cx="${user.x - 14 - (user.x - 14 - R.x - 50) * p}" cy="${user.y + (R.y - user.y) * p}" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 300, 'every request travels far: about 150 ms', C.ink, 16, 'middle', 800);
    }
    if (step === 2) {
      const first = t < 0.5, p = first ? t * 2 : (t - 0.5) * 2;
      const ex = 500, ey = 180;
      if (first) {
        o += `<line x1="${R.x + 50}" y1="${R.y}" x2="${ex}" y2="${ey}" stroke="${C.rule}" stroke-width="3" stroke-dasharray="6 6"/>`;
        o += `<circle cx="${R.x + 50 + (ex - R.x - 50) * p}" cy="${R.y + (ey - R.y) * p}" r="7" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>`;
        o += lab(300, 300, 'first request: fetched from the region, then cached', C.ink, 16, 'middle', 800);
      } else {
        o += `<line x1="${ex}" y1="${ey}" x2="${user.x}" y2="${user.y}" stroke="${C.ink}" stroke-width="3"/>`;
        o += `<circle cx="${ex + (user.x - ex) * p}" cy="${ey + (user.y - ey) * p}" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
        o += lab(300, 300, 'next requests: answered nearby in a few ms', C.ink, 16, 'middle', 800);
      }
    }
    if (step === 3) {
      const lz = {x: 170, y: 220};
      o += `<line x1="${R.x}" y1="${R.y + 35}" x2="${lz.x}" y2="${lz.y - 25}" stroke="${C.ink}" stroke-width="3"/>`;
      o += `<g opacity="${cl(t * 2).toFixed(2)}"><rect x="${lz.x - 55}" y="${lz.y - 25}" width="110" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(lz.x, lz.y - 2, 'Local Zone', C.yi, 15, 'middle', 800) + lab(lz.x, lz.y + 16, 'Los Angeles', C.yi, 13, 'middle', 700) + '</g>';
      for (let k = 0; k < 4; k++) o += `<circle cx="${280 + k * 30}" cy="${225 + (k % 2) * 16}" r="9" fill="${C.ink}" opacity="${cl(t * 3 - 1).toFixed(2)}"/>`;
      o += lab(300, 305, 'players in LA: single-digit milliseconds', C.ink, 16, 'middle', 800);
    }
    if (step === 4) {
      o += `<rect x="330" y="70" width="220" height="180" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(440, 96, 'Your data center', C.ink, 16, 'middle', 800);
      o += `<g opacity="${cl(t * 2).toFixed(2)}"><rect x="405" y="115" width="70" height="115" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + [0, 1, 2, 3].map(k => `<rect x="415" y="${128 + k * 24}" width="50" height="14" rx="2" fill="${C.ink}" opacity=".6"/>`).join('') + '</g>';
      o += `<line x1="${R.x + 50}" y1="${R.y}" x2="405" y2="170" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 5"/>`;
      o += lab(300, 300, 'AWS Outposts: managed by AWS, runs on site', C.ink, 16, 'middle', 800);
    }
    return o;
  }
});
