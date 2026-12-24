// Lesson: load balancers (System Design lesson 6)
registerLesson('2026-12-24-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'One address, many servers', text: 'Clients only know the load balancer\'s address. It forwards each request to one of the servers behind it.'},
    {title: 'Round robin', text: 'Send requests to server 1, 2, 3, 1, 2, 3… Simple, and fine when requests are similar.'},
    {title: 'Least connections', text: 'Send the next request to the server with the fewest requests in progress. Better when some requests are slow.'},
    {title: 'Health checks remove broken servers', text: 'The load balancer pings each server, for example GET /health every 10 seconds, and stops sending traffic to one that fails.'},
    {title: 'Layer 4 vs layer 7', text: 'L4 routes by IP and port, fast and simple. L7 reads HTTP, so it can route /api and /images to different servers.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const SY = [60, 145, 230];
    const LB = {x: 230, y: 145};
    let o = '';
    o += `<rect x="${LB.x - 55}" y="${LB.y - 30}" width="110" height="60" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(LB.x, LB.y - 3, 'load', C.yi, 15, 'middle', 800) + lab(LB.x, LB.y + 16, 'balancer', C.yi, 15, 'middle', 800);
    o += `<circle cx="50" cy="145" r="16" fill="${C.ink}"/>` + lab(50, 185, 'clients', C.ink, 14, 'middle', 800) + `<line x1="66" y1="145" x2="175" y2="145" stroke="${C.ink}" stroke-width="2"/>`;
    const down = step === 3 && t > 0.35;
    const conns = [3, 1, 2];
    SY.forEach((y, k) => {
      const dead = down && k === 1;
      const name = step === 4 ? (k === 0 ? '/api' : k === 1 ? '/api' : '/images') : 'server ' + (k + 1);
      o += `<line x1="285" y1="145" x2="420" y2="${y}" stroke="${dead ? C.rule : C.ink}" stroke-width="2" ${dead ? 'stroke-dasharray="6 5"' : ''}/>`;
      o += `<rect x="420" y="${y - 28}" width="150" height="56" rx="8" fill="${dead ? C.rule : C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(495, y + 6, dead ? 'failed check' : name, dead ? C.ink : C.bg, 15, 'middle', 800);
      if (step === 2) for (let c = 0; c < conns[k]; c++) o += `<circle cx="${440 + c * 16}" cy="${y + 40}" r="6" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>`;
    });
    let target = -1;
    if (step === 0 || step === 1) target = Math.floor(t * 2.99) % 3;
    if (step === 2) target = 1;
    if (step === 3) target = t < 0.5 ? 0 : 2;
    if (step === 4) target = t < 0.5 ? 0 : 2;
    if (target >= 0) {
      const p = (t * 3) % 1;
      const x = 285 + 135 * p, y = 145 + (SY[target] - 145) * p;
      o += `<circle cx="${x}" cy="${y}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
    }
    if (step === 3) SY.forEach((y, k) => o += lab(405, y - 20, k === 1 && down ? '✗' : '✓', C.ink, 16, 'end', 800));
    const foot = ['clients see one address', 'round robin: 1 → 2 → 3 → 1', 'least connections: server 2 has the fewest', 'GET /health every 10 s', t < 0.5 ? 'L7: /api goes to the API servers' : 'L7: /images goes to the image server'][step];
    o += lab(300, 320, foot, C.ink, 16, 'middle', 800);
    return o;
  }
});
