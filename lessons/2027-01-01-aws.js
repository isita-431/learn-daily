// Lesson: Billing, budgets and Cost Explorer (AWS lesson 14)
registerLesson('2027-01-01-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'One bill for many accounts', text: 'AWS Organizations can combine member accounts into one consolidated bill, sharing volume discounts.'},
    {title: 'Cost Explorer: where did money go?', text: 'Charts of spending by service, account or tag over time, plus a forecast for the month.'},
    {title: 'AWS Budgets: warn before it hurts', text: 'Set a monthly amount; get an alert when actual or forecast spend crosses 80% or 100%.'},
    {title: 'Tags and the Pricing Calculator', text: 'Cost allocation tags split the bill by project. The Pricing Calculator estimates costs before you build.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      o += `<rect x="220" y="40" width="160" height="60" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 76, 'one bill', C.yi, 16, 'middle', 800);
      ['dev', 'prod', 'research'].forEach((a, i) => { const x = 60 + i * 180; const p = cl(t * 1.5 - i * 0.15); o += `<rect x="${x}" y="200" width="120" height="56" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 60, 234, a, C.ink, 15, 'middle', 800) + `<line x1="${x + 60}" y1="200" x2="300" y2="100" stroke="${C.ink}" stroke-width="2"/><circle cx="${x + 60 + (300 - x - 60) * p}" cy="${200 - 100 * p}" r="7" fill="${C.ink}"/>`; });
      o += lab(300, 300, 'consolidated billing with AWS Organizations', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 1) {
      const svc = [['EC2', 120], ['S3', 40], ['Lambda', 15], ['RDS', 70]];
      svc.forEach(([n, v], i) => { const h = v * 1.4 * cl(t * 1.4); o += `<rect x="${80 + i * 110}" y="${250 - h}" width="70" height="${h}" fill="${i === 0 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(115 + i * 110, 272, n, C.ink, 15, 'middle', 800) + (t > 0.6 ? lab(115 + i * 110, 240 - h, '$' + v, C.ink, 14, 'middle', 800) : ''); });
      o += `<line x1="60" y1="250" x2="540" y2="250" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 40, 'Cost Explorer: spend by service this month', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const spent = 110 * cl(t * 1.1);
      o += `<rect x="60" y="120" width="480" height="50" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/><rect x="60" y="120" width="${Math.min(480, 4.8 * spent)}" height="50" rx="8" fill="${spent > 100 ? C.slate : C.y}"/>`;
      [80, 100].forEach(p => { const x = 60 + 4.8 * p; o += `<line x1="${x}" y1="105" x2="${x}" y2="185" stroke="${C.ink}" stroke-width="2"/>` + lab(x, 98, p + '%', C.ink, 14, 'middle', 800) + (spent >= p ? lab(x, 210, 'email alert', C.ink, 14, 'middle', 800) : ''); });
      o += lab(300, 70, 'budget: $50 a month', C.ink, 16, 'middle', 800) + lab(300, 260, 'spent: $' + (spent / 2).toFixed(0), C.ink, 18, 'middle', 800) + lab(300, 300, 'budgets can also alert on the forecast', C.soft, 15, 'middle', 700);
      return o;
    }
    [['project: stress-app', 62], ['project: research', 28], ['untagged', 10]].forEach(([n, v], i) => { const w = v * 4 * cl(t * 1.4); o += lab(40, 80 + i * 60, n, C.ink, 15, 'start', 800) + `<rect x="250" y="${60 + i * 60}" width="${w}" height="30" fill="${i === 0 ? C.y : i === 1 ? C.slate : C.rule}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(260 + w, 82 + i * 60, v + '%', C.ink, 14, 'start', 800); });
    o += lab(300, 270, 'cost allocation tags split the bill by project', C.ink, 15, 'middle', 800) + lab(300, 300, 'Pricing Calculator: estimate before you build', C.soft, 15, 'middle', 700);
    return o;
  }
});
