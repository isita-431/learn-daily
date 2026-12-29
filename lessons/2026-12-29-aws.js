// Lesson: CloudWatch and CloudTrail (AWS lesson 11)
registerLesson('2026-12-29-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'CloudWatch: how is it running?', text: 'CloudWatch collects metrics like CPU, request counts and errors, and logs from your apps.'},
    {title: 'Alarms act on metrics', text: 'An alarm fires when a metric crosses a threshold, like CPU over 80% for 5 minutes, and can notify you or trigger scaling.'},
    {title: 'CloudTrail: who did what?', text: 'CloudTrail records API calls in your account: who called it, from where, when, and what they changed.'},
    {title: 'Two different questions', text: 'CloudWatch is performance and health. CloudTrail is an audit trail of actions. Exams love to test the difference.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0 || step === 1) {
      o += `<line x1="60" y1="250" x2="560" y2="250" stroke="${C.ink}" stroke-width="2"/><line x1="60" y1="250" x2="60" y2="40" stroke="${C.ink}" stroke-width="2"/>` + lab(40, 60, '%', C.soft, 14, 'middle', 700);
      const f = x => 50 + 30 * Math.sin(x / 40) + (x > 300 ? (x - 300) * 0.25 : 0);
      const n = Math.round(cl(t * 1.1) * 500); const pts = [];
      for (let x = 0; x <= n; x += 5) pts.push(`${60 + x},${250 - 2 * Math.min(98, f(x))}`);
      o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
      if (step === 1) { o += `<line x1="60" y1="${250 - 160}" x2="560" y2="${250 - 160}" stroke="${C.slate}" stroke-width="2" stroke-dasharray="8 5"/>` + lab(555, 80, 'threshold 80%', C.ink, 14, 'end', 800); if (t > 0.75) o += `<rect x="380" y="270" width="190" height="44" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(475, 298, 'ALARM → notify', C.yi, 15, 'middle', 800); }
      o += lab(60, 300, step === 0 ? 'CPU utilization metric' : 'CloudWatch alarm', C.ink, 16, 'start', 800);
      return o;
    }
    if (step === 2) {
      const rows = [['alice', 'RunInstances', '09:14'], ['ci-role', 'PutObject', '09:20'], ['bob', 'DeleteBucket', '09:31']];
      o += lab(300, 45, 'CloudTrail event history', C.ink, 16, 'middle', 800);
      ['who', 'API call', 'when'].forEach((h, j) => o += `<rect x="${60 + j * 160}" y="65" width="160" height="34" fill="${C.slate}"/>` + lab(140 + j * 160, 88, h, C.bg, 14, 'middle', 800));
      rows.forEach((r, i) => { const op = cl(t * 3 - i * 0.6); r.forEach((v, j) => o += `<g opacity="${op.toFixed(2)}"><rect x="${60 + j * 160}" y="${99 + i * 44}" width="160" height="44" fill="${i === 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1"/>` + lab(140 + j * 160, 127 + i * 44, v, i === 2 ? C.yi : C.ink, 15, 'middle', 700) + '</g>'); });
      o += lab(300, 290, 'every API call: who, what, when, from where', C.ink, 15, 'middle', 800);
      return o;
    }
    o += `<rect x="30" y="50" width="255" height="200" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(157, 85, 'CloudWatch', C.ink, 18, 'middle', 800) + ['metrics and logs', 'alarms and dashboards', '“is it healthy?”'].map((s, i) => lab(157, 125 + i * 34, s, C.ink, 15, 'middle', 700)).join('');
    o += `<rect x="315" y="50" width="255" height="200" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(442, 85, 'CloudTrail', C.yi, 18, 'middle', 800) + ['API activity log', 'audit and security', '“who changed it?”'].map((s, i) => lab(442, 125 + i * 34, s, C.yi, 15, 'middle', 700)).join('');
    o += lab(300, 295, 'performance vs audit', C.ink, 16, 'middle', 800);
    return o;
  }
});
