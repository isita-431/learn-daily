// Lesson: IAM users, groups, roles, policies (AWS lesson 4)
registerLesson('2026-12-22-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'The root user: lock it away', text: 'The account\'s root user can do everything. Turn on MFA and don\'t use it for daily work.'},
    {title: 'IAM users are people', text: 'Each person gets their own IAM user with their own sign-in, so every action can be traced to them.'},
    {title: 'Groups share permissions', text: 'Put users in groups like Developers. Attach a policy to the group and every member gets it.'},
    {title: 'A policy is a JSON document', text: 'It lists Effect (Allow or Deny), Action (like s3:GetObject) and Resource (which bucket). Anything not allowed is denied.'},
    {title: 'Roles are for apps and services', text: 'An EC2 instance assumes a role and gets short-lived credentials automatically. No passwords or keys in your code.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const person = (x, y, name, fill = C.pan) => `<circle cx="${x}" cy="${y}" r="14" fill="${fill}" stroke="${C.ink}" stroke-width="2"/><path d="M${x - 22} ${y + 42} Q${x} ${y + 8} ${x + 22} ${y + 42} Z" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x, y + 62, name, C.ink, 14, 'middle', 800);
    let o = '';
    if (step === 0) {
      o += person(300, 90, 'root user', C.slate);
      const a = cl(t * 2);
      o += `<g opacity="${a.toFixed(2)}"><rect x="262" y="210" width="76" height="56" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/><path d="M280 210 v-16 a20 20 0 0 1 40 0 v16" fill="none" stroke="${C.ink}" stroke-width="4"/>` + lab(300, 245, 'MFA', C.yi, 16, 'middle', 800) + '</g>';
      o += lab(300, 300, 'use only for a few account-level tasks', C.ink, 16, 'middle', 800);
      return o;
    }
    const users = ['Isita', 'Ana', 'Raj'];
    if (step === 1 || step === 2) {
      users.forEach((u, k) => { const op = step === 1 ? cl(t * 3 - k * 0.6) : 1; o += `<g opacity="${op.toFixed(2)}">` + person(120 + k * 110, 70, u) + '</g>'; });
      if (step === 2) {
        o += `<rect x="60" y="40" width="340" height="120" rx="14" fill="none" stroke="${C.ink}" stroke-width="2.5" stroke-dasharray="8 5" opacity="${cl(t * 2.5).toFixed(2)}"/>` + lab(230, 185, 'group: Developers', C.ink, 15, 'middle', 800);
        const p = cl(t * 2 - 0.6);
        o += `<rect x="${430}" y="${70}" width="140" height="60" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(500, 98, 'policy', C.yi, 15, 'middle', 800) + lab(500, 117, 'read S3 logs', C.yi, 13, 'middle', 700);
        o += `<line x1="430" y1="100" x2="${430 - 30 * p}" y2="100" stroke="${C.ink}" stroke-width="3"/>`;
        o += lab(300, 260, 'attach once, every member gets it', C.ink, 16, 'middle', 800);
      } else o += lab(300, 260, 'one IAM user per person, never shared', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const lines = ['{', '  "Effect": "Allow",', '  "Action": "s3:GetObject",', '  "Resource": "arn:aws:s3:::keystroke-logs/*"', '}'];
      o += `<rect x="60" y="40" width="480" height="180" rx="10" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>`;
      lines.forEach((l, k) => { const hl = t * 4 > k && k >= 1 && k <= 3 && Math.floor(t * 4) === k; o += (hl ? `<rect x="72" y="${58 + k * 32}" width="456" height="28" rx="5" fill="${C.y}"/>` : '') + lab(84, 78 + k * 32, l.replace(/"/g, '&quot;'), C.ink, 15, 'start', 700); });
      o += lab(300, 260, 'Effect + Action + Resource', C.ink, 17, 'middle', 800) + lab(300, 290, 'not allowed = denied by default', C.soft, 15, 'middle', 700);
      return o;
    }
    o += `<rect x="40" y="90" width="140" height="80" rx="10" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(110, 125, 'EC2 instance', C.bg, 15, 'middle', 800) + lab(110, 147, 'stress API', C.bg, 13, 'middle', 700);
    o += `<rect x="230" y="90" width="140" height="80" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 125, 'IAM role', C.yi, 15, 'middle', 800) + lab(300, 147, 'S3 read', C.yi, 13, 'middle', 700);
    o += `<rect x="420" y="90" width="140" height="80" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(490, 135, 'S3 bucket', C.ink, 15, 'middle', 800);
    o += `<line x1="180" y1="130" x2="230" y2="130" stroke="${C.ink}" stroke-width="3"/><line x1="370" y1="130" x2="420" y2="130" stroke="${C.ink}" stroke-width="3"/>`;
    const p = cl(t * 1.5);
    o += `<rect x="${150 + 120 * p}" y="190" width="70" height="30" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(185 + 120 * p, 210, 'temp key', C.yi, 13, 'middle', 800);
    o += lab(300, 290, 'short-lived credentials, rotated automatically', C.ink, 16, 'middle', 800);
    return o;
  }
});
