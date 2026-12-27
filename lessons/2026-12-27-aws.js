// Lesson: Lambda and serverless (AWS lesson 9)
registerLesson('2026-12-27-aws', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'An event arrives', text: 'An upload to S3, an API request or a timer fires. Lambda runs your function only when something like this happens.'},
    {title: 'Cold start, then warm', text: 'The first call starts a fresh environment (a cold start). Calls soon after reuse it and are faster.'},
    {title: 'Scales out by itself', text: 'A burst of events gets many copies of your function running in parallel. When traffic stops, it drops back to zero.'},
    {title: 'Pay per request and per millisecond', text: 'You pay for requests and for memory × run time. Idle time costs nothing. A single run can last at most 15 minutes.'},
    {title: 'Good fits and poor fits', text: 'Short, spiky, event-driven work fits well. Long-running jobs or steady heavy traffic often fit EC2 or containers better.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill = C.pan, tc = C.ink) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, 15, 'middle', 800);
    let o = '';
    if (step === 0) {
      ['S3 upload', 'API request', 'timer'].forEach((s, i) => o += box(30, 50 + i * 80, 140, 56, s));
      o += box(380, 130, 180, 70, 'Lambda function', C.y, C.yi);
      const p = cl(t * 1.4); const i = Math.min(2, Math.floor(t * 3));
      o += `<line x1="170" y1="${78 + i * 80}" x2="380" y2="165" stroke="${C.ink}" stroke-width="2.5"/>`;
      o += `<circle cx="${170 + 210 * p}" cy="${78 + i * 80 + (165 - 78 - i * 80) * p}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 315, 'code runs only when an event comes in', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += lab(40, 60, 'call 1', C.ink, 15, 'start', 800) + lab(40, 160, 'call 2', C.ink, 15, 'start', 800);
      const a = cl(t * 1.5);
      o += `<rect x="110" y="40" width="${300 * a}" height="32" fill="${C.slate}"/>` + `<rect x="${110 + 300 * a}" y="40" width="${120 * cl(t * 1.5 - 1)}" height="32" fill="${C.y}"/>`;
      o += lab(260, 100, 'start environment (cold)', C.soft, 14, 'middle', 700) + lab(470, 100, 'your code', C.soft, 14, 'middle', 700);
      const b = cl(t * 2 - 0.6);
      o += `<rect x="110" y="140" width="${120 * b}" height="32" fill="${C.y}"/>` + lab(170, 200, 'warm: code only', C.soft, 14, 'middle', 700);
      o += `<line x1="110" y1="30" x2="110" y2="220" stroke="${C.ink}" stroke-width="2"/>` + lab(300, 290, 'warm calls skip the start-up cost', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const n = Math.max(1, Math.round(1 + 11 * Math.sin(Math.PI * cl(t))));
      for (let i = 0; i < 12; i++) { const on = i < n; o += `<rect x="${40 + (i % 6) * 90}" y="${50 + Math.floor(i / 6) * 90}" width="70" height="60" rx="8" fill="${on ? C.y : C.bg}" stroke="${on ? C.ink : C.rule}" stroke-width="2"/>` + (on ? lab(75 + (i % 6) * 90, 87 + Math.floor(i / 6) * 90, 'λ', C.yi, 20, 'middle', 800) : ''); }
      o += lab(300, 270, 'running copies: ' + n, C.ink, 18, 'middle', 800) + lab(300, 300, 'rises with traffic, back down when it stops', C.soft, 14, 'middle', 700);
      return o;
    }
    if (step === 3) {
      o += `<line x1="40" y1="220" x2="560" y2="220" stroke="${C.ink}" stroke-width="2"/>`;
      const runs = [[60, 40], [150, 25], [170, 30], [330, 60], [480, 20]];
      runs.forEach(([x, w], i) => { const op = cl(t * 3 - i * 0.4); o += `<rect x="${x}" y="150" width="${w}" height="70" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5" opacity="${op.toFixed(2)}"/>`; });
      o += lab(300, 250, 'time', C.soft, 14, 'middle', 700) + lab(300, 120, 'billed: only the yellow bars', C.ink, 17, 'middle', 800);
      o += lab(300, 290, 'cost = requests + memory × milliseconds', C.ink, 16, 'middle', 800) + lab(300, 316, 'max 15 minutes per run', C.soft, 14, 'middle', 700);
      return o;
    }
    o += `<rect x="30" y="40" width="255" height="200" rx="12" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(157, 75, 'good fit', C.yi, 18, 'middle', 800) + ['resize an uploaded image', 'small API backend', 'nightly cleanup job', 'react to a queue'].map((s, i) => lab(157, 110 + i * 30, s, C.yi, 14, 'middle', 700)).join('');
    o += `<rect x="315" y="40" width="255" height="200" rx="12" fill="${C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(442, 75, 'poor fit', C.bg, 18, 'middle', 800) + ['hour-long training run', 'steady heavy traffic', 'needs a GPU', 'long-lived connections'].map((s, i) => lab(442, 110 + i * 30, s, C.bg, 14, 'middle', 700)).join('');
    o += lab(300, 290, 'short and spiky → Lambda', C.ink, 16, 'middle', 800);
    return o;
  }
});
