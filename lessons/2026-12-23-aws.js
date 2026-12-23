// Lesson: EC2 (AWS lesson 5)
registerLesson('2026-12-23-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Pick an AMI', text: 'An Amazon Machine Image is the template: operating system plus any pre-installed software, like Amazon Linux 2023 or Ubuntu.'},
    {title: 'Pick an instance type', text: 'The type sets CPU and memory. t3.micro: 2 vCPUs, 1 GB. Families: t (burstable), m (general), c (compute), r (memory), g and p (GPU).'},
    {title: 'Add a key pair and a security group', text: 'The key pair lets you SSH in. The security group is the firewall: allow port 22 from your IP and 443 from everyone.'},
    {title: 'Launch: the instance is running', text: 'It gets an EBS root volume and a private IP in your VPC. You pay per second while it runs.'},
    {title: 'Choose how to pay', text: 'On-Demand: no commitment. Savings Plans or Reserved: up to about 72% off for 1–3 years. Spot: up to 90% off, but can be interrupted.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const chip = (x, y, w, a, b, on, op = 1) => `<g opacity="${op.toFixed(2)}"><rect x="${x}" y="${y}" width="${w}" height="64" rx="10" fill="${on ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + 28, a, on ? C.yi : C.ink, 15, 'middle', 800) + lab(x + w / 2, y + 48, b, on ? C.yi : C.soft, 13, 'middle', 700) + '</g>';
    let o = '';
    if (step <= 3) {
      o += chip(20, 40, 130, 'AMI', 'Amazon Linux', step === 0, step === 0 ? cl(t * 3) : 1);
      if (step >= 1) o += chip(165, 40, 130, 'type', 't3.micro', step === 1, step === 1 ? cl(t * 3) : 1);
      if (step >= 2) o += chip(310, 40, 130, 'key pair', 'stress-key', step === 2, step === 2 ? cl(t * 3) : 1) + chip(455, 40, 130, 'security group', '22, 443', step === 2, step === 2 ? cl(t * 3 - 0.5) : 1);
      if (step === 1) ['t burstable', 'm general', 'c compute', 'r memory', 'g/p GPU'].forEach((f, k) => o += lab(60 + k * 115, 160, f, C.ink, 14, 'middle', 800));
      if (step === 3) {
        const p = cl(t * 1.6);
        o += `<rect x="200" y="140" width="200" height="100" rx="12" fill="${C.slate}" stroke="${C.ink}" stroke-width="2" opacity="${p.toFixed(2)}"/>` + lab(300, 178, 'EC2 instance', C.bg, 16, 'middle', 800) + lab(300, 200, p > 0.8 ? 'running' : 'pending', C.bg, 14, 'middle', 700);
        o += `<rect x="230" y="248" width="140" height="30" rx="6" fill="${C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${p.toFixed(2)}"/>` + lab(300, 268, 'EBS root volume', C.ink, 13, 'middle', 800);
      }
      const foot = ['the template it boots from', 'size: CPU + memory', 'access + firewall', 'billed per second while running'][step];
      o += lab(300, 315, foot, C.ink, 16, 'middle', 800);
      return o;
    }
    const rows = [['On-Demand', 1, 'no commitment'], ['Savings Plan / Reserved', 0.28, '1–3 year commitment'], ['Spot', 0.1, 'can be interrupted']];
    rows.forEach(([n, f, note], i) => {
      const y = 40 + i * 80, w = 360 * (i === 0 ? 1 : 1 - (1 - f) * cl(t * 2 - i * 0.3));
      o += lab(20, y + 18, n, C.ink, 15, 'start', 800) + `<rect x="20" y="${y + 28}" width="${w.toFixed(0)}" height="28" rx="6" fill="${i === 0 ? C.slate : C.y}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(400, y + 48, note, C.soft, 14, 'start', 700);
    });
    o += lab(300, 318, 'relative price for the same instance', C.ink, 15, 'middle', 800);
    return o;
  }
});
