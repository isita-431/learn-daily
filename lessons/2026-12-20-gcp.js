// Lesson: resource hierarchy (GCP lesson 2)
registerLesson('2026-12-20-gcp', {
  view: '0 0 600 340', dur: 4200,
  steps: [
    {title: 'The organization is the root', text: 'One organization for the whole company, linked to its Workspace or Cloud Identity domain.'},
    {title: 'Folders group projects', text: 'For example, one folder for production and one for development.'},
    {title: 'Projects hold billing, APIs and quotas', text: 'Every project has a project ID that is unique worldwide.'},
    {title: 'Resources live in exactly one project', text: 'VMs, buckets and databases all sit inside a project.'},
    {title: 'Permissions flow down', text: 'Give someone Viewer on the Dev folder, and they can view every project and resource under it.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f, sz = 15, w = 800) => `<text x="${x}" y="${y}" text-anchor="middle" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const node = (x, y, w, s, hot, op = 1, sub) => `<g opacity="${op.toFixed(2)}"><rect x="${x - w / 2}" y="${y - 20}" width="${w}" height="${sub ? 46 : 40}" rx="8" fill="${hot ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>${lab(x, y + 5, s, hot ? C.yi : C.ink, 15)}${sub ? lab(x, y + 21, sub, hot ? C.yi : C.soft, 12, 700) : ''}</g>`;
    const edge = (x1, y1, x2, y2, op = 1, hot) => `<path d="M${x1} ${y1 + 20} C${x1} ${(y1 + y2) / 2} ${x2} ${(y1 + y2) / 2} ${x2} ${y2 - 20}" fill="none" stroke="${hot ? C.ink : C.rule}" stroke-width="${hot ? 3 : 2}" opacity="${op.toFixed(2)}"/>`;
    const org = [300, 40], fol = [[160, 120, 'Prod'], [440, 120, 'Dev']];
    const prj = [[90, 200, 'web-prod'], [230, 200, 'api-prod'], [370, 200, 'keystroke-dev'], [510, 200, 'sandbox']];
    const res = [[320, 285, 'VM'], [420, 285, 'bucket']];
    const flow = step === 4 ? t : 0, inDev = i => i >= 2;
    let o = '';
    const a1 = step === 1 ? cl(t * 2) : step > 1 ? 1 : 0, a2 = step === 2 ? cl(t * 2) : step > 2 ? 1 : 0, a3 = step === 3 ? cl(t * 2) : step > 3 ? 1 : 0;
    fol.forEach(f => { o += edge(org[0], org[1], f[0], f[1], a1, step === 4 && f[2] === 'Dev' && flow > 0.1); });
    prj.forEach((p, i) => { o += edge(fol[i < 2 ? 0 : 1][0], 120, p[0], p[1], a2, step === 4 && inDev(i) && flow > 0.4); });
    res.forEach(r => { o += edge(370, 200, r[0], r[1], a3, step === 4 && flow > 0.7); });
    o += node(org[0], org[1], 180, 'Organization', step === 0, 1, 'example.com');
    fol.forEach(f => { o += node(f[0], f[1], 130, f[2] + ' folder', step === 1 || (step === 4 && f[2] === 'Dev' && flow > 0.1), a1); });
    prj.forEach((p, i) => { o += node(p[0], p[1], 128, p[2], step === 2 && i === 2 || (step === 4 && inDev(i) && flow > 0.4), a2); });
    res.forEach(r => { o += node(r[0], r[1], 90, r[2], step === 3 || (step === 4 && flow > 0.7), a3); });
    if (step === 4) o += `<g><rect x="490" y="100" width="100" height="40" rx="20" fill="${C.ink}"/>${lab(540, 125, 'Viewer', C.bg, 15)}</g>`;
    return o;
  }
});
