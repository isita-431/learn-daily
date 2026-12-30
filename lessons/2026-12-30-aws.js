// Lesson: Shield, WAF, GuardDuty, KMS (AWS lesson 12)
registerLesson('2026-12-30-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Shield: absorb floods', text: 'AWS Shield Standard protects every account from common DDoS floods at no cost. Shield Advanced adds more help for a fee.'},
    {title: 'WAF: filter bad requests', text: 'AWS WAF checks each web request against rules and blocks things like SQL injection or too many requests from one IP.'},
    {title: 'GuardDuty: spot threats', text: 'GuardDuty reads logs like CloudTrail and VPC flow logs and flags suspicious activity, such as a leaked key used from a strange place.'},
    {title: 'KMS: manage encryption keys', text: 'AWS KMS creates and controls the keys that encrypt your data in S3, EBS, RDS and more, and logs every use.'},
    {title: 'Which one?', text: 'Floods → Shield. Bad web requests → WAF. Suspicious activity → GuardDuty. Encryption keys → KMS.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    const app = `<rect x="470" y="120" width="110" height="80" rx="10" fill="${C.slate}"/>` + lab(525, 165, 'your app', C.bg, 15, 'middle', 800);
    if (step === 0 || step === 1) {
      o += app + `<rect x="300" y="60" width="${step === 0 ? 40 : 30}" height="200" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(320, 285, step === 0 ? 'Shield' : 'WAF', C.ink, 16, 'middle', 800);
      for (let i = 0; i < (step === 0 ? 14 : 5); i++) { const bad = step === 0 ? i !== 3 : i % 2 === 1; const y = 70 + (i * 37) % 180; const p = ((t * 1.5 + i * 0.13) % 1); const stop = bad ? Math.min(p * 280, 270) : p * 440; o += `<circle cx="${20 + stop}" cy="${y}" r="${step === 0 ? 6 : 9}" fill="${bad ? C.ink : C.bg}" stroke="${C.ink}" stroke-width="2"/>`; if (step === 1 && bad) o += lab(20 + stop - 30, y + 5, i === 1 ? 'SQLi' : 'bot', C.ink, 14, 'end', 800); }
      o += lab(300, 320, step === 0 ? 'DDoS flood absorbed before it reaches you' : 'rules block bad requests, good ones pass', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const ev = [['login from usual city', false], ['key used from unknown country', true], ['S3 read, normal', false], ['crypto-mining DNS lookups', true]];
      ev.forEach(([s, bad], i) => { const op = cl(t * 3 - i * 0.5); o += `<g opacity="${op.toFixed(2)}"><rect x="60" y="${40 + i * 62}" width="480" height="48" rx="10" fill="${bad ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(80, 70 + i * 62, s, bad ? C.yi : C.ink, 15, 'start', 800) + lab(520, 70 + i * 62, bad ? 'finding' : 'ok', bad ? C.yi : C.soft, 15, 'end', 800) + '</g>'; });
      o += lab(300, 315, 'GuardDuty reads your logs and flags threats', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 3) {
      o += `<rect x="40" y="110" width="140" height="80" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(110, 156, 'S3 object', C.ink, 15, 'middle', 800);
      o += `<rect x="230" y="40" width="140" height="60" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 76, 'KMS key', C.yi, 16, 'middle', 800);
      o += `<rect x="420" y="110" width="140" height="80" rx="10" fill="${C.slate}"/>` + lab(490, 145, 'stored', C.bg, 15, 'middle', 800) + lab(490, 168, 'encrypted', C.bg, 14, 'middle', 700);
      const p = cl(t * 1.3); o += `<line x1="180" y1="150" x2="420" y2="150" stroke="${C.ink}" stroke-width="2"/><line x1="300" y1="100" x2="300" y2="150" stroke="${C.ink}" stroke-width="2" stroke-dasharray="4 3"/><rect x="${180 + 210 * p}" y="135" width="30" height="30" rx="5" fill="${p > 0.5 ? C.slate : C.pan}" stroke="${C.ink}" stroke-width="2"/>`;
      o += `<rect x="200" y="220" width="200" height="40" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(300, 246, 'every key use → CloudTrail', C.ink, 14, 'middle', 800);
      o += lab(300, 310, 'KMS holds the keys; services call it to encrypt', C.ink, 15, 'middle', 800);
      return o;
    }
    const m = [['DDoS floods', 'Shield'], ['bad web requests', 'WAF'], ['suspicious activity', 'GuardDuty'], ['encryption keys', 'KMS']];
    m.forEach(([a, b], i) => { const op = cl(t * 3 - i * 0.4); o += `<g opacity="${op.toFixed(2)}">` + lab(60, 78 + i * 62, a, C.ink, 16, 'start', 700) + `<rect x="360" y="${50 + i * 62}" width="180" height="44" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(450, 78 + i * 62, b, C.yi, 16, 'middle', 800) + '</g>'; });
    return o;
  }
});
