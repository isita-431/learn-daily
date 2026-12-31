// Lesson: Cloud Digital Leader exam review (GCP lesson 13)
registerLesson('2026-12-31-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'The exam at a glance', text: '90 minutes, 50 to 60 multiple-choice and multiple-select questions, $99, online or at a test centre.'},
    {title: 'Six sections', text: 'Digital transformation, data, AI, modernizing infrastructure and apps, trust and security, and operations.'},
    {title: 'Read the scenario, find the need', text: 'Most questions describe a business need. Spot the key words, like "no servers to manage" or "steady usage for 3 years".'},
    {title: 'Match need to service', text: 'Containers without servers → Cloud Run. Big SQL analytics → BigQuery. Steady VMs → committed use discounts.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      [['90', 'minutes'], ['50–60', 'questions'], ['$99', 'fee']].forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}"><rect x="${45 + i * 180}" y="80" width="150" height="120" rx="14" fill="${i === 1 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(120 + i * 180, 140, a, i === 1 ? C.yi : C.ink, 28, 'middle', 800) + lab(120 + i * 180, 175, b, i === 1 ? C.yi : C.soft, 15, 'middle', 700) + '</g>'; });
      o += lab(300, 270, 'Cloud Digital Leader: the foundational exam', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      ['digital transformation', 'data transformation', 'AI', 'modernize infra and apps', 'trust and security', 'scaling with operations'].forEach((s, i) => { const op = cl(t * 3 - i * 0.3); o += `<g opacity="${op.toFixed(2)}"><rect x="${40 + (i % 2) * 270}" y="${40 + Math.floor(i / 2) * 85}" width="250" height="64" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(165 + (i % 2) * 270, 78 + Math.floor(i / 2) * 85, (i + 1) + '. ' + s, C.ink, 15, 'middle', 800) + '</g>'; });
      return o;
    }
    if (step === 2) {
      o += `<rect x="40" y="50" width="520" height="120" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>`;
      const words = [['A startup wants to run its', false], ['containerized API', true], ['with', false], ['no servers to manage', true], ['and', false], ['pay only when used.', true]];
      let x = 60, y = 95; words.forEach(([w, key], i) => { const len = w.length * 8.2; if (x + len > 545) { x = 60; y += 34; } const on = key && t * 3 > i / 2; if (on) o += `<rect x="${x - 4}" y="${y - 20}" width="${len + 8}" height="28" rx="5" fill="${C.y}"/>`; o += lab(x, y, w, C.ink, 16, 'start', key ? 800 : 600); x += len + 10; });
      o += lab(300, 240, 'highlight the requirements, ignore the story', C.ink, 16, 'middle', 800);
      return o;
    }
    [['containers, no servers', 'Cloud Run'], ['SQL analytics on huge data', 'BigQuery'], ['steady VMs for years', 'committed use discounts'], ['who did what, audit', 'Cloud Audit Logs']].forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.4); o += `<g opacity="${op.toFixed(2)}">` + lab(40, 78 + i * 62, a, C.ink, 15, 'start', 700) + `<rect x="330" y="${50 + i * 62}" width="230" height="44" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(445, 78 + i * 62, b, C.yi, 15, 'middle', 800) + '</g>'; });
    return o;
  }
});
