// Lesson: Support plans and the Well-Architected Framework (AWS lesson 15)
registerLesson('2027-01-02-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Support plans (from Jan 1, 2027)', text: 'Basic is free. Business Support+ adds 24/7 experts and AI help. Enterprise adds a technical account manager. Unified Operations adds a dedicated team.'},
    {title: 'Faster response as you go up', text: 'Critical-case response targets: 30 minutes on Business Support+, 15 on Enterprise, 5 on Unified Operations.'},
    {title: 'The Well-Architected Framework', text: 'Six pillars for judging a design: operational excellence, security, reliability, performance efficiency, cost optimization and sustainability.'},
    {title: 'Check your design with the tool', text: 'The Well-Architected Tool asks questions per pillar and lists high-risk issues to fix.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0 || step === 1) {
      const plans = [['Basic', 'free', '—'], ['Business Support+', 'from $29/mo', '30 min'], ['Enterprise', 'from $5,000/mo', '15 min'], ['Unified Operations', 'from $50,000/mo', '5 min']];
      plans.forEach(([n, p, r], i) => { const op = cl(t * 3 - i * 0.4); const y = 40 + i * 62; o += `<g opacity="${op.toFixed(2)}"><rect x="40" y="${y}" width="${200 + i * 45}" height="48" rx="10" fill="${i === 3 ? C.y : i === 0 ? C.bg : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(55, y + 30, n, i === 3 ? C.yi : C.ink, 15, 'start', 800) + lab(570, y + 30, step === 0 ? p : r, C.ink, 15, 'end', 800) + '</g>'; });
      o += lab(300, 318, step === 0 ? 'more help and people as you go up' : 'critical-case response target', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const pillars = ['operational excellence', 'security', 'reliability', 'performance efficiency', 'cost optimization', 'sustainability'];
      o += `<rect x="40" y="40" width="520" height="34" rx="6" fill="${C.slate}"/>` + lab(300, 63, 'your architecture', C.bg, 15, 'middle', 800);
      pillars.forEach((p, i) => { const h = 180 * cl(t * 2 - i * 0.15); o += `<rect x="${48 + i * 86}" y="${260 - h}" width="76" height="${h}" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`; const words = p.split(' '); words.forEach((w, j) => o += lab(86 + i * 86, 282 + j * 17, w, C.ink, 14, 'middle', 800)); });
      o += `<rect x="40" y="255" width="520" height="8" fill="${C.ink}"/>`;
      return o;
    }
    const qs = [['security', 'MFA on root user?', true], ['reliability', 'multi-AZ database?', false], ['cost', 'unused instances?', false], ['operations', 'alarms set up?', true]];
    qs.forEach(([p, q, ok], i) => { const op = cl(t * 3 - i * 0.4); const y = 45 + i * 62; o += `<g opacity="${op.toFixed(2)}"><rect x="50" y="${y}" width="500" height="48" rx="10" fill="${ok ? C.pan : C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(70, y + 30, p + ': ' + q, ok ? C.ink : C.yi, 15, 'start', 800) + lab(530, y + 30, ok ? 'ok' : 'high risk', ok ? C.soft : C.yi, 15, 'end', 800) + '</g>'; });
    o += lab(300, 318, 'Well-Architected Tool: free review, pillar by pillar', C.ink, 15, 'middle', 800);
    return o;
  }
});
