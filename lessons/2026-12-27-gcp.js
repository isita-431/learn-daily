// Lesson: Serverless on GCP (GCP lesson 9)
registerLesson('2026-12-27-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Three ways to skip servers', text: 'Cloud Run runs containers, Cloud Run functions run single functions, and App Engine runs whole web apps. Google manages the machines.'},
    {title: 'Cloud Run: bring a container', text: 'Any language, any library, as long as it is a container that listens for HTTP. Each instance can handle many requests at once.'},
    {title: 'Scale to zero', text: 'With no traffic, Cloud Run runs no instances and you pay nothing for compute. A request arriving starts one up.'},
    {title: 'Functions: just the code', text: 'Cloud Run functions (formerly Cloud Functions) take one function and an event trigger, such as a Cloud Storage upload or a Pub/Sub message.'},
    {title: 'Which to choose', text: 'A container or full service → Cloud Run. One small event handler → a function. An older or simple web app → App Engine.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill = C.pan, tc = C.ink, sz = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, sz, 'middle', 800);
    let o = '';
    if (step === 0) {
      [['Cloud Run', 'containers'], ['Cloud Run functions', 'one function'], ['App Engine', 'web apps']].forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}">` + box(25 + i * 190, 90, 170, 110, '', i === 0 ? C.y : C.pan) + lab(110 + i * 190, 140, a, i === 0 ? C.yi : C.ink, 15, 'middle', 800) + lab(110 + i * 190, 168, b, i === 0 ? C.yi : C.soft, 14, 'middle', 700) + '</g>'; });
      o += lab(300, 270, 'Google runs the servers; you ship code', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += box(40, 110, 150, 90, 'container image', C.pan);
      o += box(380, 80, 180, 150, '', C.y) + lab(470, 108, 'instance', C.yi, 15, 'middle', 800);
      const p = cl(t * 1.3);
      for (let i = 0; i < 4; i++) { const q = cl(p * 4 - i); o += `<circle cx="${220 + 200 * q}" cy="${122 + i * 16}" r="7" fill="${C.ink}" opacity="${q > 0 ? 1 : 0}"/>`; }
      o += lab(470, 210, '4 requests at once', C.yi, 14, 'middle', 700);
      o += lab(300, 290, 'one instance can serve many requests (concurrency)', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      o += `<line x1="40" y1="240" x2="560" y2="240" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 265, 'time', C.soft, 14, 'middle', 700);
      const f = x => { const u = (x - 40) / 520; return u < 0.25 ? 0 : u < 0.6 ? 3 * Math.sin((u - 0.25) / 0.35 * Math.PI) : 0; };
      const pts = []; for (let x = 40; x <= 40 + 520 * cl(t); x += 8) pts.push(`${x},${240 - Math.round(f(x)) * 40}`);
      o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      o += lab(80, 225, '0 instances', C.soft, 14, 'start', 700) + lab(300, 90, 'traffic → instances start', C.ink, 15, 'middle', 800) + lab(520, 225, 'back to 0', C.soft, 14, 'end', 700);
      o += lab(300, 310, 'no traffic, no compute bill', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 3) {
      o += box(30, 60, 170, 60, 'file upload', C.pan) + box(30, 180, 170, 60, 'Pub/Sub message', C.pan);
      o += box(380, 115, 190, 70, 'function', C.y, C.yi);
      const i = t < 0.5 ? 0 : 1; const p = cl((t % 0.5) * 2.4);
      o += `<line x1="200" y1="${90 + i * 120}" x2="380" y2="150" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${200 + 180 * p}" cy="${90 + i * 120 + (60 - i * 120) * p}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 300, 'an event triggers one small function', C.ink, 16, 'middle', 800);
      return o;
    }
    const rows = [['container or full service', 'Cloud Run'], ['one small event handler', 'Cloud Run functions'], ['simple or older web app', 'App Engine']];
    rows.forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}">` + lab(40, 85 + i * 75, a, C.ink, 16, 'start', 700) + box(350, 58 + i * 75, 220, 42, b, i === 0 ? C.y : C.pan, i === 0 ? C.yi : C.ink) + '</g>'; });
    return o;
  }
});
