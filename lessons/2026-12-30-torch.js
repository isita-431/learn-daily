// Lesson: MSE and cross-entropy (PyTorch lesson 12)
registerLesson('2026-12-30-torch', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'MSE for numbers', text: 'Mean squared error averages the squared gaps between predictions and targets. Use it for regression, like predicting a stress score.'},
    {title: 'Logits to probabilities', text: 'A classifier outputs raw scores (logits). Softmax turns them into probabilities that add up to 1.'},
    {title: 'Cross-entropy: −log of the right answer', text: 'The loss is −log(probability given to the correct class). 0.66 for the right class gives a loss of 0.42.'},
    {title: 'Confidently wrong costs the most', text: 'As the probability of the right class falls toward 0, −log shoots up. The model is punished hardest for confident mistakes.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    if (step === 0) {
      o += `<line x1="60" y1="270" x2="560" y2="270" stroke="${C.ink}" stroke-width="2"/>`;
      const pts = [[1, 3.0, 2.5], [2, -0.5, 0.0], [3, 2.0, 2.4], [4, 1.0, 0.6]];
      const Y = v => 190 - v * 35;
      pts.forEach(([i, y, p]) => { const x = 60 + i * 100; const s = cl(t * 1.5); const gap = Math.abs(Y(y) - Y(p)); o += `<line x1="${x}" y1="${Y(y)}" x2="${x}" y2="${Y(p)}" stroke="${C.slate}" stroke-width="2" stroke-dasharray="4 3"/>` + `<rect x="${x + 6}" y="${Math.min(Y(y), Y(p))}" width="${gap * s}" height="${gap * s}" fill="${C.y}" opacity=".55" stroke="${C.ink}" stroke-width="1"/>` + `<circle cx="${x}" cy="${Y(y)}" r="7" fill="${C.ink}"/><circle cx="${x}" cy="${Y(p)}" r="7" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>`; });
      o += lab(300, 305, 'MSE = average area of the yellow squares', C.ink, 16, 'middle', 800) + lab(560, 40, 'dot: target, ring: prediction', C.soft, 14, 'end', 700);
      return o;
    }
    const logits = [2.0, 1.0, 0.1], probs = [0.659, 0.242, 0.099], names = ['calm', 'tense', 'stressed'];
    if (step === 1 || step === 2) {
      const p = step === 1 ? cl(t * 1.3) : 1;
      names.forEach((n, i) => { const y = 60 + i * 70; o += lab(40, y + 30, n, C.ink, 15, 'start', 800); o += `<rect x="130" y="${y}" width="${logits[i] * 60}" height="44" fill="${C.slate}"/>` + lab(140 + logits[i] * 60, y + 28, logits[i].toFixed(1), C.ink, 14, 'start', 800); o += `<rect x="330" y="${y}" width="${probs[i] * 240 * p}" height="44" fill="${i === 0 && step === 2 ? C.y : C.pan}" stroke="${C.ink}" stroke-width="1.5"/>` + (p > 0.5 ? lab(340 + probs[i] * 240 * p, y + 28, probs[i].toFixed(2), C.ink, 14, 'start', 800) : ''); });
      o += lab(190, 40, 'logits', C.soft, 14, 'middle', 700) + lab(430, 40, 'softmax', C.soft, 14, 'middle', 700);
      o += lab(300, 300, step === 1 ? 'probabilities add up to 1' : 'correct class: calm → loss = −log(0.66) = 0.42', C.ink, 15, 'middle', 800);
      return o;
    }
    o += `<line x1="70" y1="270" x2="550" y2="270" stroke="${C.ink}" stroke-width="2"/><line x1="70" y1="270" x2="70" y2="30" stroke="${C.ink}" stroke-width="2"/>`;
    const X = p => 70 + p * 480, Y = l => 270 - l * 50;
    const pts = []; for (let p = 0.012; p <= 1; p += 0.01) pts.push(`${X(p)},${Y(-Math.log(p))}`);
    o += `<polyline points="${pts.join(' ')}" fill="none" stroke="${C.ink}" stroke-width="3"/>`;
    const p = 0.9 - 0.85 * cl(t * 1.2);
    o += `<circle cx="${X(p)}" cy="${Y(-Math.log(p))}" r="9" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(330, 70, 'p(correct) = ' + p.toFixed(2) + '  loss = ' + (-Math.log(p)).toFixed(2), C.ink, 16, 'middle', 800);
    o += lab(310, 300, 'probability given to the right class', C.soft, 14, 'middle', 700);
    return o;
  }
});
