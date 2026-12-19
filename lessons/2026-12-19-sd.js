// Lesson: how a web request travels (System Design day 1)
registerLesson('2026-12-19-sd', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'You type a name, not an address', text: 'Your browser, the client, needs the server\u2019s IP address, but you only gave it a name: example.com.'},
    {title: 'DNS turns the name into an IP address', text: 'The browser asks a DNS server, which answers with something like 93.184.215.14. The answer is cached for next time.'},
    {title: 'The request travels to the server', text: 'The browser opens a secure HTTPS connection on port 443 and sends GET /index.html.'},
    {title: 'The server does the work', text: 'It may read from a database or a cache to build the page.'},
    {title: 'The response comes back', text: 'Status 200 OK plus the page. The browser draws it, and fetches images and scripts the same way.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const node = (x, y, w, h, title, hot) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${hot ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, title, hot ? C.yi : C.ink, 17, 'middle', 800);
    const msg = (x1, y1, x2, y2, p, txt) => {
      p = 0.12 + 0.76 * p; const x = x1 + (x2 - x1) * p, y = y1 + (y2 - y1) * p;
      return `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${C.rule}" stroke-width="3" stroke-dasharray="6 6"/>` +
        `<g transform="translate(${x},${y})"><rect x="-62" y="-15" width="124" height="30" rx="15" fill="${C.ink}"/><text y="5" text-anchor="middle" ${F} font-size="14" font-weight="700" fill="${C.bg}">${txt}</text></g>`;
    };
    let o = '';
    o += node(24, 140, 130, 64, 'Browser', step === 0);
    o += node(235, 24, 130, 56, 'DNS', step === 1);
    o += node(446, 140, 130, 64, 'Server', step === 3);
    o += `<rect x="446" y="254" width="130" height="50" rx="10" fill="${step === 3 ? C.slate : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(511, 285, 'Database', step === 3 ? C.bg : C.ink, 15, 'middle', 800);
    o += `<line x1="511" y1="204" x2="511" y2="254" stroke="${C.ink}" stroke-width="2"/>`;
    if (step === 0) o += lab(89, 236, 'example.com = ?', C.ink, 16, 'middle', 800);
    if (step === 1) {
      o += t < 0.5 ? msg(120, 140, 270, 80, t * 2, 'example.com?') : msg(270, 80, 120, 140, (t - 0.5) * 2, '93.184.215.14');
    }
    if (step === 2) o += msg(154, 172, 446, 172, t, 'GET /index.html');
    if (step === 3) {
      const p = t < 0.5 ? t * 2 : 2 - t * 2;
      o += `<circle cx="511" cy="${204 + 50 * p}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 250, 'reading data…', C.soft, 16);
    }
    if (step === 4) o += msg(446, 172, 154, 172, t, '200 OK + page');
    return o;
  }
});
