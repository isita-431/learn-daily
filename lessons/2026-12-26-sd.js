// Lesson: CDNs (System Design lesson 8)
registerLesson('2026-12-26-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Far from the origin, everything is slow', text: 'A user in Mumbai loading images from a server in Virginia waits about 200 ms per round trip.'},
    {title: 'A CDN has servers near users', text: 'A content delivery network runs edge servers in hundreds of cities. DNS sends each user to a nearby one.'},
    {title: 'First request: miss, fetch from origin', text: 'The edge doesn\'t have the file yet, so it fetches it from your origin server once and keeps a copy.'},
    {title: 'Next requests: hit at the edge', text: 'Everyone nearby now gets the file from the edge in about 20 ms, and your origin does no work.'},
    {title: 'Cache-Control decides how long', text: 'The origin sets headers like Cache-Control: max-age=86400. Put a version in file names (app.v42.js) so updates show up at once.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const O = {x: 90, y: 110}, U = {x: 500, y: 230}, E = {x: 450, y: 110};
    let o = '';
    o += `<rect x="${O.x - 60}" y="${O.y - 34}" width="120" height="68" rx="10" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(O.x, O.y - 4, 'origin', C.bg, 16, 'middle', 800) + lab(O.x, O.y + 16, 'Virginia', C.bg, 13, 'middle', 700);
    o += `<circle cx="${U.x}" cy="${U.y}" r="16" fill="${C.ink}"/>` + lab(U.x, U.y + 40, 'user, Mumbai', C.ink, 14, 'middle', 800);
    const dot = (a, b, p) => `<circle cx="${a.x + (b.x - a.x) * p}" cy="${a.y + (b.y - a.y) * p}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
    if (step === 0) {
      o += `<line x1="${O.x + 60}" y1="${O.y}" x2="${U.x - 16}" y2="${U.y}" stroke="${C.rule}" stroke-width="3" stroke-dasharray="7 6"/>` + dot(O, U, t);
      o += lab(300, 315, '~200 ms per round trip', C.ink, 17, 'middle', 800);
      return o;
    }
    const edges = [[250, 60], [330, 250], [450, 110], [560, 60], [180, 250]];
    edges.forEach(([x, y], k) => { const main = x === E.x && y === E.y; const a = step === 1 ? cl(t * 5 - k) : 1; o += `<g opacity="${a.toFixed(2)}"><rect x="${x - 24}" y="${y - 18}" width="48" height="36" rx="7" fill="${main && step >= 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 5, 'edge', C.ink, 13, 'middle', 800) + '</g>'; });
    if (step === 1) o += lab(300, 315, 'edge servers in hundreds of cities', C.ink, 17, 'middle', 800);
    if (step === 2) {
      if (t < 0.5) o += `<line x1="${E.x}" y1="${E.y + 18}" x2="${U.x}" y2="${U.y - 16}" stroke="${C.ink}" stroke-width="2"/>` + dot(U, E, t * 2);
      else o += `<line x1="${O.x + 60}" y1="${O.y}" x2="${E.x - 24}" y2="${E.y}" stroke="${C.ink}" stroke-width="2" stroke-dasharray="7 5"/>` + dot(O, {x: E.x - 24, y: E.y}, (t - 0.5) * 2);
      o += lab(300, 315, 'miss: the edge fetches from origin once', C.ink, 17, 'middle', 800);
    }
    if (step === 3) {
      o += `<line x1="${E.x}" y1="${E.y + 18}" x2="${U.x}" y2="${U.y - 16}" stroke="${C.ink}" stroke-width="3"/>` + dot(E, U, (t * 2) % 1);
      o += lab(300, 315, 'hit: ~20 ms, origin does nothing', C.ink, 17, 'middle', 800);
    }
    if (step === 4) {
      o += `<rect x="150" y="135" width="260" height="70" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(280, 163, "Cache-Control:", C.ink, 15, 'middle', 800) + lab(280, 187, "max-age=86400 (1 day)", C.ink, 15, 'middle', 700);
      o += lab(300, 315, 'versioned names: app.v42.js', C.ink, 17, 'middle', 800);
    }
    return o;
  }
});
