// Lesson: post-training - SFT, RLHF, RLVR (ML concept, Jan 2)
registerLesson('2027-01-02-ml', {
  view: '0 0 600 340', dur: 4600,
  steps: [
    {title: 'Pretraining makes a text predictor', text: 'A base model has read trillions of tokens. It continues text well, but it does not follow instructions reliably.'},
    {title: 'SFT: learn from good examples', text: 'Supervised fine-tuning trains on prompt → ideal answer pairs written or checked by people. The model copies the style.'},
    {title: 'RLHF: learn from preferences', text: 'People pick the better of two answers. A reward model learns their taste, and RL nudges the LLM toward higher reward.'},
    {title: 'RLVR: learn from checkable answers', text: 'For math or code, a program checks if the answer is right. Correct attempts get reward 1, wrong ones 0.'},
    {title: 'Score each try against the group', text: 'GRPO samples several answers per prompt and pushes up the ones that beat the group average.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const box = (x, y, w, h, s, fill, tc, sz = 15) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x + w / 2, y + h / 2 + 6, s, tc, sz, 'middle', 800);
    let o = '';
    const stages = ['pretraining', 'SFT', 'RL'];
    const cur = step === 0 ? 0 : step === 1 ? 1 : 2;
    stages.forEach((s, i) => { o += box(40 + i * 190, 30, 150, 44, s, i === cur ? C.y : C.pan, i === cur ? C.yi : C.ink); if (i < 2) o += `<line x1="${190 + i * 190}" y1="52" x2="${230 + i * 190}" y2="52" stroke="${C.ink}" stroke-width="2.5"/>`; });
    if (step === 0) {
      const words = ['The', 'cat', 'sat', 'on', 'the', 'mat'];
      const k = Math.max(1, Math.ceil(cl(t * 1.2) * 6));
      words.slice(0, k).forEach((w, i) => o += box(60 + i * 82, 140, 72, 40, w, i === k - 1 ? C.y : C.bg, i === k - 1 ? C.yi : C.ink));
      o += lab(300, 240, 'predict the next token, trillions of times', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += box(50, 120, 220, 50, 'prompt: “explain stress”', C.pan, C.ink, 14) + box(330, 120, 220, 50, 'ideal answer', C.slate, C.bg);
      const p = cl(t * 1.3); o += `<line x1="270" y1="145" x2="330" y2="145" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${270 + 60 * p}" cy="145" r="7" fill="${C.y}" stroke="${C.ink}" stroke-width="1.5"/>`;
      o += lab(300, 240, 'train to reproduce good answers', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 2) {
      o += box(50, 110, 160, 50, 'answer A', C.pan, C.ink) + box(50, 180, 160, 50, 'answer B', t > 0.4 ? C.y : C.pan, t > 0.4 ? C.yi : C.ink);
      if (t > 0.4) o += lab(230, 211, '← person prefers B', C.ink, 14, 'start', 800);
      o += box(400, 140, 160, 60, 'reward model', C.slate, C.bg);
      if (t > 0.7) o += `<line x1="380" y1="205" x2="380" y2="170" stroke="${C.ink}" stroke-width="0"/>` + lab(480, 235, 'learns the taste', C.ink, 14, 'middle', 800);
      o += lab(300, 300, 'RL raises answers the reward model likes', C.ink, 15, 'middle', 800);
      return o;
    }
    if (step === 3) {
      const tries = [['x = 12', 1], ['x = 14', 0], ['x = 12', 1], ['x = 10', 0]];
      tries.forEach(([a, r], i) => { const op = cl(t * 3 - i * 0.4); o += `<g opacity="${op.toFixed(2)}">` + box(60 + i * 125, 120, 110, 44, a, C.pan, C.ink) + box(80 + i * 125, 190, 70, 40, r ? 'right: 1' : 'wrong: 0', r ? C.y : C.bg, r ? C.yi : C.soft) + '</g>'; });
      o += lab(300, 290, 'a checker grades each answer: right = 1, wrong = 0', C.ink, 15, 'middle', 800);
      return o;
    }
    const r = [1, 0, 1, 0, 1]; const mean = 0.6;
    o += `<line x1="60" y1="200" x2="520" y2="200" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="6 4"/>` + lab(565, 190, 'avg 0.6', C.ink, 14, 'end', 800);
    r.forEach((v, i) => { const a = (v - mean) * cl(t * 1.3); const h = Math.abs(a) * 100; o += `<rect x="${80 + i * 95}" y="${a > 0 ? 200 - h : 200}" width="60" height="${h}" fill="${a > 0 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>` + lab(110 + i * 95, a > 0 ? 190 - h : 222 + h, (v - mean).toFixed(1), C.ink, 14, 'middle', 800); });
    o += lab(300, 322, 'advantage = reward − group average', C.ink, 15, 'middle', 800);
    return o;
  }
});
