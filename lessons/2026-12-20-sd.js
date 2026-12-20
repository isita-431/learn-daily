// Lesson: HTTP, HTTPS and status codes (System Design lesson 2)
registerLesson('2026-12-20-sd', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'A request has a method and a path', text: 'GET means read. /users/42 says which thing.'},
    {title: 'Headers carry extra details', text: 'Which site, which formats are OK, and who is asking.'},
    {title: 'The response starts with a status code', text: '200 OK, then headers, then the body, here a bit of JSON.'},
    {title: 'Status codes come in families', text: '2xx worked, 3xx look elsewhere, 4xx the client got it wrong, 5xx the server failed.'},
    {title: 'HTTPS encrypts the whole conversation', text: 'Anyone in the middle sees scrambled bytes. Only the two ends can read it.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const M = 'font-family="ui-monospace,Menlo,Consolas,monospace"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700, fam = F) => `<text x="${x}" y="${y}" text-anchor="${a}" ${fam} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, title) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, title, C.ink, 17, 'middle', 800);
    let o = '';
    if (step <= 2) {
      o += box(16, 190, 110, 60, 'Client') + box(474, 190, 110, 60, 'Server');
      const card = (x, lines, hot) => `<rect x="${x}" y="40" width="300" height="${30 + lines.length * 24}" rx="8" fill="${hot ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lines.map((l, k) => lab(x + 14, 68 + k * 24, l[0], k === 0 ? C.ink : C.soft, 15, 'start', k === 0 ? 800 : 600, M)).join('');
      if (step === 0) o += card(150, [['GET /users/42 HTTP/1.1']], true);
      if (step === 1) {
        const hs = [['GET /users/42 HTTP/1.1'], ['Host: api.keystress.app'], ['Accept: application/json'], ['Authorization: Bearer …']];
        o += card(150, hs.slice(0, 1 + Math.min(3, Math.floor(t * 4))), false);
      }
      if (step === 2) {
        const x = 150;
        o += card(x, [['HTTP/1.1 200 OK'], ['Content-Type: application/json'], [''], ['{"user": 42, "stress": 0.31}']], true);
        o += `<path d="M470 220 H130" stroke="${C.ink}" stroke-width="2"/><path d="M130 220 l10 -6 v12z" fill="${C.ink}"/>`;
      }
      if (step < 2) o += `<path d="M130 220 H470" stroke="${C.ink}" stroke-width="2"/><path d="M470 220 l-10 -6 v12z" fill="${C.ink}"/>`;
      const p = step === 2 ? 1 - t : t;
      o += `<circle cx="${130 + 340 * p}" cy="220" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      return o;
    }
    if (step === 3) {
      const fam = [['2xx', 'success', '200 OK · 201 Created', C.slate], ['3xx', 'look elsewhere', '301 Moved · 304 Not Modified', C.slate], ['4xx', 'client mistake', '400 · 401 · 403 · 404 · 429', C.y], ['5xx', 'server mistake', '500 · 502 · 503', C.ink]];
      fam.forEach((f, k) => {
        const a = cl(t * 5 - k);
        o += `<g opacity="${a.toFixed(2)}"><rect x="30" y="${30 + k * 72}" width="90" height="56" rx="8" fill="${f[3]}" stroke="${C.ink}" stroke-width="2"/>` + lab(75, 66 + k * 72, f[0], f[3] === C.y ? C.yi : C.bg, 20, 'middle', 800) + lab(140, 54 + k * 72, f[1], C.ink, 17, 'start', 800) + lab(140, 76 + k * 72, f[2], C.soft, 15, 'start', 700) + '</g>';
      });
      return o;
    }
    // step 4: HTTPS
    o += box(16, 130, 110, 60, 'Client') + box(474, 130, 110, 60, 'Server');
    const lock = (x) => `<rect x="${x - 12}" y="92" width="24" height="20" rx="3" fill="${C.ink}"/><path d="M${x - 7} 92 v-6 a7 7 0 0 1 14 0 v6" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    o += lock(71) + lock(529);
    const plain = 'GET /users/42', chars = '#$%&*@!?~^=+';
    let s = '';
    for (let i = 0; i < plain.length; i++) s += t > (i + 1) / (plain.length + 2) ? chars[(i * 7) % chars.length] : plain[i];
    o += `<rect x="150" y="140" width="300" height="40" rx="8" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 167, s.replace(/&/g, '&amp;').replace(/</g, '&lt;'), C.ink, 17, 'middle', 800, M);
    o += lab(300, 230, 'someone in the middle sees only this', C.soft, 15);
    o += lab(300, 290, 'TLS handshake first, then everything is encrypted', C.ink, 16, 'middle', 800);
    return o;
  }
});
