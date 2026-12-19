// Lesson: KV cache. Registers steps and a draw(step, t, C) function that returns SVG markup for a 600x340 stage.
registerLesson('2026-12-19-ml', {
  view: '0 0 600 340',
  dur: 4200,
  steps: [
    {title: 'An LLM writes one word at a time', text: 'It reads what it has so far, predicts the next word, adds it, and repeats.'},
    {title: 'Each new word looks back at all earlier words', text: 'To choose well, the newest word checks every earlier word. This is called attention.'},
    {title: 'Without a cache: redo everything, every time', text: 'For attention, each word needs two summaries: a key (K) and a value (V). Without a cache, the model recalculates them for every earlier word at every step. That wastes a lot of work.'},
    {title: 'With a KV cache: save once, reuse', text: 'Keep each word\u2019s K and V after computing them once. Now each step only computes the newest word\u2019s K and V. Generation becomes much faster.'},
    {title: 'The catch: the cache keeps growing', text: 'Every word adds to the cache. With long chats or documents it can fill the GPU\u2019s memory, which limits context length and how many users fit.'},
    {title: 'Today\u2019s research: shrink it', text: 'SealKV stores each number in about 3 bits instead of 16, so the same cache takes about 6.6x less memory with almost no quality loss. Coda takes another route and moves part of the cache to normal RAM.'}
  ],
  draw(step, t, C) {
    const W = ['The', 'cat', 'sat', 'on', 'the', 'mat'];
    const X = k => 24 + k * 94, BW = 82, BH = 34, TY = 26, KY = 150, VY = 196;
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const box = (x, y, w, h, fill, stroke, txt, tf, op = 1, fs = 16) =>
      `<g opacity="${op.toFixed(3)}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${fill}" stroke="${stroke}" stroke-width="2"/>` +
      (txt && h > 12 ? `<text x="${x + w / 2}" y="${y + h / 2 + fs * 0.35}" text-anchor="middle" ${F} font-size="${fs}" font-weight="700" fill="${tf}">${txt}</text>` : '') + '</g>';
    const label = (x, y, s, fill = C.soft, size = 15, anchor = 'start', w = 700) =>
      `<text x="${x}" y="${y}" text-anchor="${anchor}" ${F} font-size="${size}" font-weight="${w}" fill="${fill}">${s}</text>`;
    let out = '';

    // token row
    W.forEach((w, k) => {
      let op = 1;
      if (step === 0) op = cl(t * 6.2 - k);
      const newest = step >= 1 && k === 5;
      out += box(X(k), TY, BW, BH, newest ? C.y : C.bg, C.ink, w, newest ? C.yi : C.ink, op);
    });
    if (step === 0) {
      const n = Math.min(5, Math.floor(t * 6.2));
      out += `<path d="M${X(n) + BW / 2} ${TY + BH + 8} l-7 12 h14z" fill="${C.ink}"/>`;
      out += `<path d="M300 ${TY + BH + 30} V150" stroke="${C.ink}" stroke-width="2" fill="none"/><path d="M300 152 l-6 -10 h12z" fill="${C.ink}"/>`;
      out += box(210, 156, 180, 64, C.ink, C.ink, 'LLM', C.bg, 1, 22);
      out += label(300, 250, 'reads the words so far, predicts the next one', C.soft, 16, 'middle');
      out += label(300, 274, 'adds it, and repeats', C.soft, 16, 'middle');
    }

    // attention arcs
    if (step === 1) {
      for (let k = 0; k < 5; k++) {
        const a = cl(t * 1.6 - (4 - k) * 0.12);
        const x1 = X(5) + BW / 2, x2 = X(k) + BW / 2, y = TY + BH + 2, depth = 26 + (5 - k) * 14;
        out += `<path d="M${x1} ${y} Q${(x1 + x2) / 2} ${y + depth * 2} ${x2} ${y}" fill="none" stroke="${C.slate}" stroke-width="3" opacity="${a.toFixed(3)}"/>`;
      }
      out += label(300, 210, 'the newest word checks every earlier word', C.soft, 16, 'middle');
    }

    // K and V boxes
    if (step >= 2) {
      let hS = 1;
      if (step === 5) hS = 1 - 0.55 * cl(t * 1.3);
      for (let k = 0; k < 6; k++) {
        let fill = C.slate, tf = C.bg, op = 1, ky = KY, vy = VY;
        if (step === 2) {
          const p = 0.5 + 0.5 * Math.sin(t * Math.PI * 8 - k * 0.6);
          fill = C.y; tf = C.yi; op = 0.35 + 0.65 * p;
        }
        if (step === 3 && k === 5) {
          fill = C.y; tf = C.yi;
          ky = TY + (KY - TY) * t; vy = TY + (VY - TY) * t; op = cl(t * 3);
        }
        const h = BH * hS;
        const kt = step === 5 && t > 0.5 ? 'K\u00b73b' : 'K', vt = step === 5 && t > 0.5 ? 'V\u00b73b' : 'V';
        out += box(X(k), ky, BW, h, fill, C.ink, kt, tf, op, h < 20 ? 12 : 16);
        out += box(X(k), vy, BW, h, fill, C.ink, vt, tf, op, h < 20 ? 12 : 16);
      }
      out += label(24, KY - 12, step === 2 ? 'recalculated every step' : 'saved in the KV cache', C.soft, 14);
      if (step === 2) out += label(300, 262, 'work per new word: K and V for all 6 words, and growing', C.ink, 16, 'middle', 800);
      if (step === 3) out += label(300, 262, 'work per new word: K and V for 1 word', C.ink, 16, 'middle', 800);
    }

    // memory bar
    if (step >= 4) {
      let w = 0.95;
      if (step === 4) w = 0.22 + 0.73 * t;
      if (step === 5) w = 0.95 - (0.95 - 0.144) * cl(t * 1.3);
      const full = 552;
      out += label(24, 262, 'GPU memory used by the cache', C.soft, 14);
      out += `<rect x="24" y="272" width="${full}" height="30" rx="6" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>`;
      out += `<rect x="24" y="272" width="${(full * w).toFixed(1)}" height="30" rx="6" fill="${w > 0.8 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="2"/>`;
      if (step === 4) {
        const n = Math.round(6 + (64000 - 6) * (t ** 2));
        out += label(576, 262, n.toLocaleString('en-US') + ' words in memory', C.ink, 14, 'end', 800);
        if (w > 0.8) out += label(300, 324, 'nearly full', C.ink, 15, 'middle', 800);
      }
      if (step === 5) {
        out += label(576, 262, t > 0.5 ? '16-bit \u2192 3-bit numbers' : '16-bit numbers', C.ink, 14, 'end', 800);
        if (t > 0.6) out += label(300, 328, 'about 6.6x smaller (SealKV)', C.ink, 15, 'middle', 800);
      }
    }
    return out;
  }
});
