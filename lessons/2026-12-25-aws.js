// Lesson: VPC basics (AWS lesson 7)
registerLesson('2026-12-25-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A VPC is your private network', text: 'A VPC lives in one region and has an IP range, like 10.0.0.0/16: 65,536 private addresses.'},
    {title: 'Subnets live in one AZ each', text: 'Split the range into subnets, like 10.0.1.0/24 in us-east-1a and 10.0.2.0/24 in us-east-1b.'},
    {title: 'Public subnet: route to an internet gateway', text: 'A route table sends 0.0.0.0/0 (everything else) to the internet gateway. Instances with public IPs can reach the internet.'},
    {title: 'Private subnet: NAT for outbound only', text: 'Databases go in private subnets. A NAT gateway lets them download updates without accepting connections from the internet.'},
    {title: 'Security groups and NACLs', text: 'Security groups are stateful firewalls on each instance. Network ACLs are stateless rules on each subnet.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const a0 = step === 0 ? cl(t * 2) : 1;
    o += `<rect x="20" y="50" width="440" height="250" rx="16" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5" opacity="${a0.toFixed(2)}"/>` + lab(36, 76, 'VPC 10.0.0.0/16 (us-east-1)', C.ink, 15, 'start', 800);
    if (step === 0) { o += lab(240, 190, '65,536 private addresses', C.ink, 18, 'middle', 800); return o; }
    const subs = [['public 10.0.1.0/24', 'us-east-1a', 'web'], ['private 10.0.2.0/24', 'us-east-1b', 'db']];
    subs.forEach(([n, az, inst], k) => {
      const op = step === 1 ? cl(t * 2.5 - k * 0.7) : 1;
      const x = 40 + k * 210;
      o += `<g opacity="${op.toFixed(2)}"><rect x="${x}" y="95" width="190" height="185" rx="10" fill="${k === 0 && step >= 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(x + 95, 120, n, k === 0 && step >= 2 ? C.yi : C.ink, 14, 'middle', 800) + lab(x + 95, 140, az, k === 0 && step >= 2 ? C.yi : C.soft, 13, 'middle', 700);
      o += `<rect x="${x + 45}" y="170" width="100" height="50" rx="8" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 95, 200, inst, C.bg, 15, 'middle', 800);
      if (step === 4) o += `<rect x="${x + 40}" y="165" width="110" height="60" rx="10" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="5 4"/>` + lab(x + 95, 240, 'security group', C.ink, 13, 'middle', 800);
      o += '</g>';
    });
    if (step >= 2) {
      o += `<rect x="480" y="60" width="105" height="56" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(532, 84, 'internet', C.yi, 14, 'middle', 800) + lab(532, 102, 'gateway', C.yi, 14, 'middle', 800);
      o += `<path d="M85 195 H58 V88 H480" fill="none" stroke="${C.ink}" stroke-width="2.5"/>`;
      if (step === 2) { const p = (t * 1.5) % 1; o += `<circle cx="${58 + 422 * p}" cy="88" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; o += lab(522, 160, '0.0.0.0/0', C.ink, 14, 'middle', 800) + lab(522, 180, '→ IGW', C.ink, 14, 'middle', 800); }
    }
    if (step >= 3) {
      o += `<rect x="55" y="250" width="64" height="32" rx="6" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(87, 271, 'NAT', C.ink, 14, 'middle', 800);
      o += `<line x1="300" y1="220" x2="119" y2="266" stroke="${C.ink}" stroke-width="2" stroke-dasharray="6 4"/>`;
      if (step === 3) { const p = cl(t * 1.5); o += `<circle cx="${300 - 181 * p}" cy="${220 + 46 * p}" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`; o += lab(522, 230, 'outbound', C.ink, 14, 'middle', 800) + lab(522, 250, 'only', C.ink, 14, 'middle', 800); }
    }
    if (step === 4) o += lab(522, 230, 'NACL: per', C.ink, 14, 'middle', 800) + lab(522, 250, 'subnet', C.ink, 14, 'middle', 800);
    return o;
  }
});
