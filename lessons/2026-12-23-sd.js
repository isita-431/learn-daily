// Lesson: vertical vs horizontal scaling (System Design lesson 5)
registerLesson('2026-12-23-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'One server is getting busy', text: 'Traffic grows until one server\'s CPU is near 100%. Requests start to queue and slow down.'},
    {title: 'Vertical scaling: a bigger machine', text: 'Scale up by moving to a server with more CPUs and memory. Simple: no code changes.'},
    {title: 'But there is a ceiling', text: 'The biggest machines are expensive, have a hard size limit, and are still a single point of failure.'},
    {title: 'Horizontal scaling: more machines', text: 'Scale out by adding servers behind a load balancer, which spreads requests across them.'},
    {title: 'Survives failures', text: 'If one server dies, the others keep serving. Servers must be stateless: keep sessions and data in a shared store.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const server = (x, y, w, h, load, dead) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${dead ? C.rule : C.slate}" stroke="${C.ink}" stroke-width="2"/>` + `<rect x="${x + 8}" y="${y + h - 18}" width="${(w - 16)}" height="8" rx="4" fill="${C.bg}"/>` + `<rect x="${x + 8}" y="${y + h - 18}" width="${((w - 16) * load).toFixed(1)}" height="8" rx="4" fill="${load > 0.85 ? C.y : C.pan}"/>` + (dead ? lab(x + w / 2, y + h / 2 + 2, 'down', C.ink, 15, 'middle', 800) : '');
    const dots = (x0, x1, y, n) => { let s = ''; for (let k = 0; k < n; k++) { const p = (t * 1.3 + k / n) % 1; s += `<circle cx="${x0 + (x1 - x0) * p}" cy="${y}" r="5" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`; } return s; };
    let o = '';
    if (step === 0) {
      o += dots(40, 250, 150, 8) + server(260, 110, 90, 80, 0.97);
      o += lab(305, 220, 'CPU 97%', C.ink, 15, 'middle', 800) + lab(300, 290, 'requests queue up', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 1 || step === 2) {
      const g = step === 1 ? cl(t * 1.5) : 1;
      const w = 90 + 80 * g, h = 80 + 80 * g;
      o += dots(40, 260 - 40 * g, 150, 8) + server(260 - 40 * g, 150 - h / 2, w, h, 0.97 - 0.5 * g);
      if (step === 1) o += lab(300, 300, 'scale up: more CPU and memory', C.ink, 17, 'middle', 800);
      else {
        o += `<rect x="420" y="60" width="160" height="150" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>`;
        ['size limit', 'high price', 'single point', 'of failure'].forEach((s, k) => o += lab(500, 95 + k * 30, s, C.ink, 15, 'middle', 800));
        o += lab(300, 300, 'simple, but it hits a ceiling', C.ink, 17, 'middle', 800);
      }
      return o;
    }
    o += `<rect x="150" y="125" width="80" height="50" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(190, 147, 'load', C.yi, 14, 'middle', 800) + lab(190, 164, 'balancer', C.yi, 14, 'middle', 800);
    o += dots(20, 150, 150, 5);
    const n = step === 3 ? 1 + Math.floor(cl(t * 1.4) * 3.99) : 4;
    for (let k = 0; k < 4; k++) {
      if (k >= n) continue;
      const y = 30 + k * 70, dead = step === 4 && k === 1 && t > 0.3;
      o += `<line x1="230" y1="150" x2="320" y2="${y + 28}" stroke="${dead ? C.rule : C.ink}" stroke-width="2"/>` + server(320, y, 110, 56, dead ? 0 : (step === 4 && t > 0.3 ? 0.55 : 0.97 / n + 0.1), dead);
    }
    if (step === 3) o += lab(510, 160, n + (n > 1 ? ' servers' : ' server'), C.ink, 16, 'middle', 800);
    if (step === 4) o += lab(510, 140, 'one fails,', C.ink, 15, 'middle', 800) + lab(510, 162, 'others keep going', C.ink, 15, 'middle', 800) + lab(300, 325, 'keep servers stateless', C.ink, 16, 'middle', 800);
    return o;
  }
});
