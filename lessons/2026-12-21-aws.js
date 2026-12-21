// Lesson: shared responsibility model (AWS lesson 3)
registerLesson('2026-12-21-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'AWS: security OF the cloud', text: 'AWS protects the buildings, hardware, network and the virtualization layer that runs everything.'},
    {title: 'You: security IN the cloud', text: 'You protect what you put there: your data, who can access it, your settings, and your code.'},
    {title: 'On EC2, you own the operating system', text: 'With a virtual server you must patch the guest OS, set firewall rules and manage the app.'},
    {title: 'Managed services move the line up', text: 'With RDS, AWS patches the database engine. With Lambda, AWS also runs the OS and runtime.'},
    {title: 'Your data is always yours', text: 'Whatever the service, you decide who can access the data and whether it is encrypted.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const layers = ['Your data', 'IAM: who can access', 'Application code', 'Guest OS and patches', 'Firewall settings', 'Hypervisor', 'Servers and network', 'Data centers'];
    // line index: layers above `cut` belong to the customer
    let cut = 5;
    if (step === 3) cut = t < 0.5 ? 3 : 2;
    const H = 32, X = 100, Wd = 260, Y0 = 30;
    let o = '';
    layers.forEach((name, i) => {
      const y = Y0 + i * (H + 4);
      const aws = i >= cut;
      let show = 1;
      if (step === 0 && !aws) show = 0.25;
      if (step === 1 && !aws) show = cl(t * 2.5 - i * 0.2) * 0.75 + 0.25;
      const hl = (step === 2 && (i === 3 || i === 4)) || (step === 4 && (i === 0 || i === 1));
      const fill = aws ? C.slate : (hl ? C.y : C.pan);
      o += `<g opacity="${show.toFixed(2)}"><rect x="${X}" y="${y}" width="${Wd}" height="${H}" rx="6" fill="${fill}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(X + Wd / 2, y + 21, name, aws ? C.bg : C.ink, 14, 'middle', 800) + '</g>';
    });
    const ly = Y0 + cut * (H + 4) - 2;
    o += `<line x1="${X - 20}" y1="${ly}" x2="${X + Wd + 20}" y2="${ly}" stroke="${C.ink}" stroke-width="3" stroke-dasharray="7 5"/>`;
    o += lab(X - 30, Y0 + 40, 'YOU', C.ink, 16, 'end', 800);
    o += lab(X - 30, Y0 + 7 * (H + 4), 'AWS', C.ink, 16, 'end', 800);
    const side = ['security OF the cloud', 'security IN the cloud', 'EC2: you patch the OS', t < 0.5 ? 'RDS: AWS patches the engine' : 'Lambda: AWS runs OS and runtime', 'access and encryption: always you'][step];
    o += lab(X + Wd + 24, 160, side.split(': ')[0], C.ink, 15, 'start', 800);
    if (side.includes(': ')) o += lab(X + Wd + 24, 182, side.split(': ')[1], C.soft, 13, 'start', 700);
    return o;
  }
});
