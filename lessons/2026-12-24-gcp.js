// Lesson: VPC networks (GCP lesson 6)
registerLesson('2026-12-24-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A VPC network is global', text: 'In Google Cloud one VPC network spans every region. That is different from AWS, where a VPC lives in one region.'},
    {title: 'Subnets are regional', text: 'Each subnet belongs to one region and has an IP range, like 10.0.1.0/24 in us-central1.'},
    {title: 'VMs talk privately across regions', text: 'A VM in us-central1 and one in europe-west1 on the same network can reach each other on internal IPs, over Google\'s backbone.'},
    {title: 'Firewall rules control traffic', text: 'Rules allow or deny traffic by protocol, port, source range and target tags. By default, incoming traffic is denied.'},
    {title: 'Auto vs custom mode', text: 'Auto mode creates one subnet in every region for you. Custom mode lets you choose regions and ranges, which is best for production.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const a0 = step === 0 ? cl(t * 2) : 1;
    o += `<rect x="20" y="30" width="560" height="220" rx="16" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5" opacity="${a0.toFixed(2)}"/>` + lab(40, 56, 'VPC network: stress-net (global)', C.ink, 15, 'start', 800);
    const regs = [['us-central1', '10.0.1.0/24'], ['europe-west1', '10.0.2.0/24'], ['asia-east1', '10.0.3.0/24']];
    const shown = step === 4 && t > 0.5 ? 3 : (step === 0 ? 0 : 2);
    regs.forEach(([r, ip], k) => {
      if (k >= shown && !(step === 0)) return;
      if (step === 0) { o += lab(120 + k * 180, 150, r, C.soft, 14, 'middle', 700); return; }
      const op = step === 1 ? cl(t * 2.5 - k * 0.6) : 1;
      o += `<g opacity="${op.toFixed(2)}"><rect x="${40 + k * 180}" y="75" width="160" height="150" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(120 + k * 180, 100, r, C.ink, 14, 'middle', 800) + lab(120 + k * 180, 120, 'subnet ' + ip, C.soft, 13, 'middle', 700);
      o += `<rect x="${80 + k * 180}" y="140" width="80" height="44" rx="8" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(120 + k * 180, 167, 'VM', C.bg, 14, 'middle', 800) + '</g>';
    });
    if (step === 2) {
      const p = cl(t * 1.4);
      o += `<line x1="160" y1="162" x2="260" y2="162" stroke="${C.ink}" stroke-width="3"/>`;
      o += `<circle cx="${160 + 100 * p}" cy="162" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(210, 242, 'internal IPs', C.ink, 14, 'middle', 800);
    }
    if (step === 3) {
      o += `<rect x="20" y="0" width="0" height="0"/>`;
      o += `<rect x="410" y="80" width="150" height="100" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(485, 108, 'firewall rule', C.yi, 15, 'middle', 800) + lab(485, 132, 'allow tcp:22', C.yi, 13, 'middle', 700) + lab(485, 152, 'from your IP only', C.yi, 13, 'middle', 700);
    }
    const foot = ['one network, all regions', 'subnets: one region each', 'private traffic across regions', 'ingress denied unless a rule allows it', t > 0.5 ? 'auto mode: a subnet in every region' : 'custom mode: you pick regions and ranges'][step];
    o += lab(300, 300, foot, C.ink, 16, 'middle', 800);
    return o;
  }
});
