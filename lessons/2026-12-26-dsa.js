// Lesson: strings (DSA lesson 8)
registerLesson('2026-12-26-dsa', {
  view: '0 0 600 340', dur: 4000,
  steps: [
    {title: 'A string is a sequence of characters', text: 'You can index s[0] and slice s[1:4] just like a list. len(s) is O(1).'},
    {title: 'Strings are immutable', text: 'You can\'t change a character in place. s.upper() and s + "x" build new strings.'},
    {title: 'Build with join, not repeated +=', text: 'Adding in a loop may copy the whole string each time, O(n²). Collect pieces in a list and call "".join(parts) once: O(n).'},
    {title: 'Palindrome check', text: 'Keep only letters and digits, lowercase them, and compare with the reverse: clean == clean[::-1].'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const cells = (x0, y, str, hl, fill = C.bg) => { let s = ''; [...str].forEach((c, k) => s += `<rect x="${x0 + k * 46}" y="${y}" width="40" height="44" rx="6" fill="${hl && hl.includes(k) ? C.y : fill}" stroke="${C.ink}" stroke-width="2"/>` + lab(x0 + 20 + k * 46, y + 29, c === ' ' ? '␣' : c, C.ink, 17, 'middle', 800)); return s; };
    let o = '';
    if (step === 0) {
      o += cells(70, 60, 'stress', t > 0.4 ? [1, 2, 3] : [0]);
      [...'stress'].forEach((_, k) => o += lab(90 + k * 46, 130, k, C.slate, 13, 'middle', 800));
      o += lab(300, 200, t > 0.4 ? 's[1:4] = "tre"' : 's[0] = "s"', C.ink, 20, 'middle', 800);
      return o;
    }
    if (step === 1) {
      o += cells(70, 60, 'stress', [0]);
      if (t > 0.3) o += `<rect x="60" y="130" width="380" height="44" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(250, 158, 's[0] = "S" → TypeError', C.yi, 16, 'middle', 800);
      if (t > 0.6) o += cells(70, 200, 'STRESS', [], C.pan) + lab(420, 228, 'a new string', C.ink, 14, 'start', 800);
      o += lab(300, 300, 's.upper() makes a copy', C.ink, 16, 'middle', 800);
      return o;
    }
    if (step === 2) {
      const parts = ['hold', 'flight', 'pause'];
      const n = Math.min(3, Math.floor(cl(t * 1.4) * 4));
      parts.forEach((p, k) => o += `<rect x="${60 + k * 110}" y="50" width="100" height="40" rx="8" fill="${k < n ? C.pan : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(110 + k * 110, 76, p, C.ink, 15, 'middle', 800));
      o += lab(450, 76, '← list of parts', C.soft, 14, 'start', 700);
      if (n === 3) o += `<rect x="60" y="140" width="320" height="44" rx="8" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(220, 168, 'hold,flight,pause', C.yi, 17, 'middle', 800);
      o += lab(300, 240, '",".join(parts): one pass, O(n)', C.ink, 17, 'middle', 800) + lab(300, 270, 'repeated += can copy again and again', C.soft, 15, 'middle', 700);
      return o;
    }
    const clean = 'neveroddoreven';
    o += lab(300, 40, '"Never odd or even"', C.ink, 18, 'middle', 800);
    const W = 36;
    const i = Math.min(6, Math.floor(cl(t * 1.3) * 7));
    [...clean].forEach((c, k) => { const hl = k === i || k === clean.length - 1 - i; const done = k < i || k > clean.length - 1 - i; o += `<rect x="${48 + k * W}" y="80" width="${W - 4}" height="44" rx="6" fill="${hl ? C.y : done ? C.pan : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(48 + W / 2 - 2 + k * W, 109, c, C.ink, 16, 'middle', 800); });
    o += lab(300, 180, 'lowercase, keep letters and digits', C.soft, 15, 'middle', 700);
    o += lab(300, 230, 'clean == clean[::-1]  →  True', C.ink, 18, 'middle', 800);
    return o;
  }
});
