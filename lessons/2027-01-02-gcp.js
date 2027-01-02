// Lesson: Projects, billing accounts and quotas (GCP lesson 15)
registerLesson('2027-01-02-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'The resource hierarchy', text: 'Organization → folders → projects → resources. IAM policies set higher up are inherited below.'},
    {title: 'A project is the unit of work', text: 'Each project has a name, a unique project ID and a project number. APIs, IAM and billing attach to it.'},
    {title: 'Link a billing account', text: 'A project needs a linked billing account to use paid services. One billing account can pay for many projects.'},
    {title: 'Quotas cap usage', text: 'Quotas limit things like CPUs per region or API calls per minute. Hitting one gives an error; you can request an increase.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill, tc, sz = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, sz, 'middle', 800);
    let o = '';
    if (step === 0) {
      o += box(220, 20, 160, 40, 'organization', C.slate, C.bg);
      [['folder: research', 110], ['folder: prod', 390]].forEach(([s, x]) => o += `<line x1="300" y1="60" x2="${x}" y2="100" stroke="${C.ink}" stroke-width="2"/>` + box(x - 80, 100, 160, 40, s, C.pan, C.ink, 14));
      [['stress-dev', 60], ['stress-lab', 170], ['stress-prod', 390]].forEach(([s, x], i) => { const px = i < 2 ? 110 : 390; o += `<line x1="${px}" y1="140" x2="${x}" y2="180" stroke="${C.ink}" stroke-width="2"/>` + box(x - 55, 180, 110, 40, s, C.y, C.yi, 14); });
      [['VM', 390], ['bucket', 470]].forEach(([s, x]) => o += `<line x1="390" y1="220" x2="${x}" y2="250" stroke="${C.ink}" stroke-width="1.5"/>` + box(x - 35, 250, 70, 34, s, C.bg, C.ink, 14));
      const p = cl(t * 1.3); o += `<circle cx="${300 + 90 * p}" cy="${40 + 190 * p}" r="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 320, 'IAM set at the top flows down', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const rows = [['name', 'Stress Prod', 'can change'], ['project ID', 'stress-prod-4821', 'unique, permanent'], ['project number', '730184452918', 'assigned by Google']];
      rows.forEach(([a, b, c], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}">` + lab(50, 90 + i * 70, a, C.ink, 15, 'start', 800) + box(210, 66 + i * 70, 200, 40, b, i === 1 ? C.y : C.pan, i === 1 ? C.yi : C.ink, 14) + lab(560, 90 + i * 70, c, C.soft, 14, 'end', 700) + '</g>'; });
      o += lab(300, 310, 'gcloud and APIs use the project ID', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      o += box(220, 40, 160, 56, 'billing account', C.y, C.yi);
      ['stress-dev', 'stress-lab', 'stress-prod'].forEach((p, i) => { const x = 60 + i * 180; const linked = i < 2 || t > 0.5; o += (linked ? `<line x1="300" y1="96" x2="${x + 60}" y2="180" stroke="${C.ink}" stroke-width="2"/>` : '') + box(x, 180, 120, 44, p, linked ? C.pan : C.bg, linked ? C.ink : C.soft, 14); });
      o += lab(300, 290, t > 0.5 ? 'linked: paid APIs now work' : 'stress-prod not linked yet', C.ink, 15, 'middle', 800);
      return o;
    }
    const used = 24 * cl(t * 1.1);
    o += lab(300, 60, 'quota: 24 CPUs in us-central1', C.ink, 16, 'middle', 800);
    o += `<rect x="60" y="100" width="480" height="50" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><rect x="60" y="100" width="${20 * used}" height="50" rx="8" fill="${used > 23.5 ? C.slate : C.y}"/>` + lab(300, 132, Math.round(used) + ' / 24 CPUs', used > 12 ? C.bg : C.ink, 16, 'middle', 800);
    if (used > 23.5) o += box(150, 190, 300, 44, 'QUOTA_EXCEEDED → request increase', C.y, C.yi, 14);
    o += lab(300, 300, 'quotas protect you and Google from runaway usage', C.soft, 15, 'middle', 700);
    return o;
  }
});
