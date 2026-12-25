// Lesson: LoRA (ML concept, Dec 25)
registerLesson('2026-12-25-ml', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Full fine-tuning updates every weight', text: 'A 4096 × 4096 layer has about 16.8 million weights. Updating them all needs lots of GPU memory and a full copy per task.'},
    {title: 'Freeze the original weights', text: 'LoRA leaves W exactly as it is. It is only read, never changed.'},
    {title: 'Add two thin matrices', text: 'A (8 × 4096) and B (4096 × 8). Their product B·A has the same shape as W but only 65,536 trainable numbers: 0.39%.'},
    {title: 'Output = W·x + B·A·x', text: 'The input goes through both paths and they are added. B starts at zero, so at first the model behaves exactly like the original.'},
    {title: 'Swap or merge', text: 'Keep one base model and swap small adapters per task, or merge W + B·A into one matrix for serving with no extra cost.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const Wbox = (x, y, fill, txt, tf) => `<rect x="${x}" y="${y}" width="160" height="160" rx="8" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + 80, y + 86, txt, tf, 18, 'middle', 800);
    let o = '';
    if (step === 0) {
      o += Wbox(60, 50, C.y, 'W', C.yi);
      for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) if ((i * 8 + j) / 64 < t * 1.2) o += `<circle cx="${70 + j * 20}" cy="${60 + i * 20}" r="2.5" fill="${C.ink}" opacity=".5"/>`;
      o += lab(400, 110, '16.8 million', C.ink, 20, 'middle', 800) + lab(400, 138, 'weights to update', C.soft, 15, 'middle', 700) + lab(400, 180, 'per layer, per task', C.soft, 15, 'middle', 700);
      o += lab(300, 300, 'full fine-tuning: expensive', C.ink, 17, 'middle', 800);
      return o;
    }
    o += Wbox(40, 50, C.slate, 'W (frozen)', C.bg);
    if (step === 1) {
      const p = cl(t * 2);
      o += `<g opacity="${p.toFixed(2)}"><rect x="96" y="150" width="48" height="36" rx="6" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/><path d="M106 150 v-10 a14 14 0 0 1 28 0 v10" fill="none" stroke="${C.ink}" stroke-width="3"/></g>`;
      o += lab(400, 130, 'not trained, not copied', C.ink, 17, 'middle', 800);
      o += lab(300, 300, 'the base model stays the same', C.ink, 17, 'middle', 800);
      return o;
    }
    const p = step === 2 ? cl(t * 2) : 1;
    // B tall thin, A short wide
    o += `<g opacity="${p.toFixed(2)}"><rect x="260" y="50" width="24" height="160" rx="4" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(272, 234, 'B', C.ink, 16, 'middle', 800);
    o += `<rect x="300" y="50" width="160" height="24" rx="4" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(380, 96, 'A', C.ink, 16, 'middle', 800) + '</g>';
    if (step === 2) {
      o += lab(470, 150, 'rank 8', C.ink, 16, 'start', 800) + lab(470, 174, '65,536 numbers', C.soft, 14, 'start', 700) + lab(470, 196, '= 0.39% of W', C.soft, 14, 'start', 700);
      o += lab(300, 300, 'only A and B are trained', C.ink, 17, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const q = cl(t * 1.4);
      o += `<circle cx="${520}" cy="270" r="18" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(520, 276, '+', C.ink, 20, 'middle', 800);
      o += `<path d="M120 210 L120 270 L502 270" fill="none" stroke="${C.slate}" stroke-width="4"/>`;
      o += `<path d="M272 234 L272 250 L520 250 L520 252" fill="none" stroke="${C.ink}" stroke-width="3" stroke-dasharray="6 4"/>`;
      o += `<circle cx="${120 + 380 * q}" cy="270" r="7" fill="${C.slate}"/><circle cx="${272 + 240 * q}" cy="250" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>`;
      o += lab(300, 320, 'h = W·x + B·A·x   (B starts at 0)', C.ink, 16, 'middle', 800);
      return o;
    }
    // step 4 swap/merge
    const tasks = ['coding', 'stress', 'support'];
    const k = Math.min(2, Math.floor(t * 3));
    o += lab(480, 140, 'adapter: ' + tasks[k], C.ink, 16, 'middle', 800);
    tasks.forEach((n, i) => o += `<rect x="${420 + i * 42}" y="160" width="34" height="34" rx="6" fill="${i === k ? C.y : C.pan}" stroke="${C.ink}" stroke-width="2"/>`);
    o += lab(300, 290, 'one base model, many tiny adapters', C.ink, 16, 'middle', 800) + lab(300, 316, 'or merge: W′ = W + B·A', C.soft, 15, 'middle', 700);
    return o;
  }
});
