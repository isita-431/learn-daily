// Lesson: ELB and Auto Scaling (AWS lesson 10)
registerLesson('2026-12-28-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'One entry point', text: 'An Elastic Load Balancer gives users one address and spreads their requests across several EC2 instances.'},
    {title: 'Health checks', text: 'The load balancer pings each instance. If one stops answering, traffic goes only to the healthy ones.'},
    {title: 'Auto Scaling adds instances', text: 'An Auto Scaling group watches a metric like CPU. When load rises past the target, it launches more instances.'},
    {title: 'And removes them', text: 'When load falls, it terminates extras, down to the minimum you set. You pay for what the traffic needs.'},
    {title: 'Across Availability Zones', text: 'Spread instances over two or more AZs. If one data centre fails, the others keep serving.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    o += `<rect x="30" y="140" width="90" height="50" rx="8" fill="${C.slate}"/>` + lab(75, 170, 'users', C.bg, 15, 'middle', 800);
    o += `<rect x="170" y="130" width="120" height="70" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(230, 162, 'load', C.yi, 15, 'middle', 800) + lab(230, 182, 'balancer', C.yi, 15, 'middle', 800);
    o += `<line x1="120" y1="165" x2="170" y2="165" stroke="${C.ink}" stroke-width="2.5"/>`;
    let n = 3, bad = -1;
    if (step === 1) bad = 1;
    if (step === 2) n = 3 + Math.min(2, Math.floor(t * 3));
    if (step === 3) n = 5 - Math.min(3, Math.floor(t * 4));
    if (step === 4) n = 4;
    const ys = i => 40 + i * 52;
    for (let i = 0; i < n; i++) {
      const y = ys(i); const dead = i === bad && t > 0.3;
      const az = step === 4 ? (i % 2 ? 'AZ b' : 'AZ a') : 'EC2';
      o += `<line x1="290" y1="165" x2="380" y2="${y + 20}" stroke="${dead ? C.rule : C.ink}" stroke-width="2" ${dead ? 'stroke-dasharray="5 4"' : ''}/>`;
      o += `<rect x="380" y="${y}" width="110" height="40" rx="8" fill="${dead ? C.bg : C.pan}" stroke="${dead ? C.rule : C.ink}" stroke-width="2"/>` + lab(435, y + 26, dead ? 'unhealthy' : az, dead ? C.soft : C.ink, 14, 'middle', 800);
      if (!dead) { const q = (t * 2 + i * 0.3) % 1; o += `<circle cx="${290 + 90 * q}" cy="${165 + (y + 20 - 165) * q}" r="5" fill="${C.ink}"/>`; }
    }
    if (step === 4) o += `<rect x="370" y="30" width="130" height="${n * 52}" rx="10" fill="none" stroke="${C.slate}" stroke-width="2" stroke-dasharray="6 4"/>`;
    const cpu = step === 2 ? 85 - 25 * cl(t) : step === 3 ? 20 : 50;
    if (step === 2 || step === 3) o += `<rect x="520" y="60" width="30" height="200" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><rect x="520" y="${260 - 2 * cpu}" width="30" height="${2 * cpu}" fill="${step === 2 ? C.y : C.slate}"/>` + lab(535, 290, 'CPU ' + Math.round(cpu) + '%', C.ink, 14, 'middle', 800);
    const msg = ['one address, many servers', 'health checks route around failures', 'load up → launch instances', 'load down → terminate extras', 'spread across 2+ Availability Zones'][step];
    o += lab(230, 320, msg, C.ink, 16, 'middle', 800);
    return o;
  }
});
