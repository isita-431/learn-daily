// Lesson: latency numbers (System Design lesson 3)
registerLesson('2026-12-21-sd', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Inside the chip: about a nanosecond', text: 'Reading from the CPU\'s L1 cache takes about 1 ns. That is our baseline.'},
    {title: 'Main memory: about 100 ns', text: 'Going out to RAM is roughly 100 times slower than L1 cache.'},
    {title: 'SSD: tens of microseconds', text: 'A random read from an SSD takes around 16 to 100 µs, about 1,000 times slower than RAM.'},
    {title: 'Network: about half a millisecond', text: 'A round trip between two servers in the same data center takes around 0.5 ms.'},
    {title: 'Across the world: about 150 ms', text: 'A round trip from California to Europe and back takes about 150 ms. Light in fibre can only go so fast.'},
    {title: 'Stretch 1 ns into 1 second', text: 'RAM becomes 2 minutes, an SSD read 4 hours, a data-center round trip 6 days, and a trip across the world almost 5 years.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const rows = [
      ['L1 cache', 1, '1 ns', '1 second'],
      ['RAM', 100, '100 ns', '2 minutes'],
      ['SSD read', 16000, '16 µs', '4 hours'],
      ['same data center', 500000, '0.5 ms', '6 days'],
      ['across the world', 150000000, '150 ms', '4.8 years']
    ];
    const W = v => 20 + 330 * Math.log10(v) / Math.log10(150000000);
    let o = '';
    o += lab(160, 30, 'log scale: each tick is 10× slower', C.slate, 13, 'start', 700);
    for (let k = 0; k <= 8; k++) { const x = 180 + 330 * k / Math.log10(150000000); o += `<line x1="${x}" y1="40" x2="${x}" y2="285" stroke="${C.rule}" stroke-width="1"/>`; }
    const n = Math.min(step, 4);
    rows.forEach(([name, v, s, human], i) => {
      if (i > n) return;
      const y = 50 + i * 47;
      const grow = i === step ? cl(t * 1.8) : 1;
      o += lab(150, y + 24, name, C.ink, 14, 'end', 800);
      o += `<rect x="160" y="${y + 6}" width="${(W(v) * grow).toFixed(1)}" height="28" rx="5" fill="${i === step || (step === 5) ? C.y : C.slate}" stroke="${C.ink}" stroke-width="1.5"/>`;
      if (grow > 0.9) o += lab(160 + W(v) + 8, y + 26, step === 5 ? human : s, C.ink, 14, 'start', 800);
    });
    const foot = ['baseline', '100× slower than L1', '~1,000× slower than RAM', 'network hops add up fast', 'speed of light limit', 'if 1 ns took 1 second…'][step];
    o += lab(300, 320, foot, C.ink, 17, 'middle', 800);
    return o;
  }
});
