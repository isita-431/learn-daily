// Lesson: IAM basics (GCP lesson 3)
registerLesson('2026-12-21-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Who, can do what, on which resource', text: 'Every IAM grant answers three questions: the principal (who), the role (what they can do) and the resource (on what).'},
    {title: 'A role is a bundle of permissions', text: 'Permissions look like storage.objects.get. You never grant them one by one; you grant a role that contains them.'},
    {title: 'The allow policy binds them', text: 'Each resource has an allow policy: a list of bindings, each joining one role to a list of principals.'},
    {title: 'Grants flow down the hierarchy', text: 'A role granted on a folder applies to every project and resource inside it. Lower levels can add access, not take it away.'},
    {title: 'Least privilege', text: 'Give the smallest role on the lowest level that does the job. A service account for your app should get Storage Object Viewer on one bucket, not Editor on the project.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, fill, a, b, tf = C.ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + (b ? h / 2 - 3 : h / 2 + 5), a, tf, 15, 'middle', 800) + (b ? lab(x + w / 2, y + h / 2 + 17, b, tf, 12, 'middle', 700) : '');
    let o = '';
    if (step <= 2) {
      const a = step === 0 ? cl(t * 3) : 1;
      o += box(20, 110, 150, 70, C.pan, 'Principal', 'app service account');
      o += `<g opacity="${a.toFixed(2)}">` + box(225, 110, 150, 70, C.y, 'Role', 'Storage Object Viewer', C.yi) + '</g>';
      o += `<g opacity="${cl(a * 2 - 0.5).toFixed(2)}">` + box(430, 110, 150, 70, C.slate, 'Resource', 'bucket: keystroke-logs', C.bg) + '</g>';
      o += `<line x1="170" y1="145" x2="225" y2="145" stroke="${C.ink}" stroke-width="3"/><line x1="375" y1="145" x2="430" y2="145" stroke="${C.ink}" stroke-width="3"/>`;
      if (step === 1) {
        ['storage.objects.get', 'storage.objects.list'].forEach((p, i) => { o += `<g opacity="${cl(t * 3 - i).toFixed(2)}"><rect x="215" y="${200 + i * 36}" width="170" height="28" rx="6" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(300, 219 + i * 36, p, C.ink, 13, 'middle', 700) + '</g>'; });
        o += `<line x1="300" y1="180" x2="300" y2="200" stroke="${C.ink}" stroke-width="2"/>`;
      }
      if (step === 2) {
        o += `<rect x="70" y="220" width="460" height="80" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2" opacity="${cl(t * 2).toFixed(2)}"/>`;
        o += `<g opacity="${cl(t * 2).toFixed(2)}">` + lab(90, 248, 'bindings:', C.slate, 14, 'start', 800) + lab(90, 272, '- role: roles/storage.objectViewer', C.ink, 14, 'start', 700) + lab(90, 292, '  members: [serviceAccount:app@…]', C.ink, 14, 'start', 700) + '</g>';
      }
      if (step === 0) o += lab(300, 260, 'who  →  can do what  →  on which resource', C.ink, 17, 'middle', 800);
      return o;
    }
    // hierarchy
    const nodes = [['Organization', 300, 40], ['Folder: research', 300, 110], ['Project: stress-app', 190, 185], ['Project: demo', 410, 185], ['bucket: keystroke-logs', 190, 260]];
    const edges = [[0, 1], [1, 2], [1, 3], [2, 4]];
    edges.forEach(([a, b]) => o += `<line x1="${nodes[a][1]}" y1="${nodes[a][2] + 18}" x2="${nodes[b][1]}" y2="${nodes[b][2] - 18}" stroke="${C.ink}" stroke-width="2"/>`);
    nodes.forEach(([n, x, y], i) => {
      let lit = false;
      if (step === 3) lit = i >= 1 && cl(t * 4 - (i === 1 ? 0 : i === 4 ? 2 : 1)) > 0.5;
      if (step === 4) lit = i === 4 && t > 0.3;
      o += `<rect x="${x - 90}" y="${y - 18}" width="180" height="36" rx="8" fill="${lit ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 5, n, lit ? C.yi : C.ink, 13, 'middle', 800);
    });
    if (step === 3) o += lab(590, 115, 'Editor granted here', C.ink, 13, 'end', 800) + lab(590, 133, 'applies below', C.soft, 13, 'end', 700);
    if (step === 4) o += lab(590, 255, 'Object Viewer', C.ink, 13, 'end', 800) + lab(590, 273, 'on one bucket only', C.soft, 13, 'end', 700) + lab(300, 320, 'smallest role, lowest level', C.ink, 17, 'middle', 800);
    return o;
  }
});
