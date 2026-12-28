// Lesson: GKE big picture (GCP lesson 10)
registerLesson('2026-12-28-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Kubernetes runs containers on a cluster', text: 'You describe what should run; Kubernetes places containers onto machines (nodes) and keeps them running.'},
    {title: 'Pods are the unit', text: 'A pod wraps one or more containers. A Deployment says how many copies (replicas) of a pod you want.'},
    {title: 'Self-healing', text: 'If a pod or a node dies, Kubernetes notices the gap and starts a replacement somewhere healthy.'},
    {title: 'A Service gives one stable address', text: 'Pods come and go. A Service keeps one address and load-balances across whichever pods are alive.'},
    {title: 'GKE: Google runs the control plane', text: 'In Autopilot mode Google also manages the nodes and you pay per pod. Standard mode lets you manage nodes yourself.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    o += `<rect x="20" y="40" width="150" height="230" rx="12" fill="${step === 4 ? C.y : C.slate}" stroke="${C.ink}" stroke-width="2"/>` + lab(95, 75, 'control', step === 4 ? C.yi : C.bg, 15, 'middle', 800) + lab(95, 95, 'plane', step === 4 ? C.yi : C.bg, 15, 'middle', 800);
    if (step === 4) o += lab(95, 140, 'run by', C.yi, 14, 'middle', 700) + lab(95, 160, 'Google', C.yi, 15, 'middle', 800);
    else o += lab(95, 150, 'wants: 3', C.bg, 14, 'middle', 700) + lab(95, 170, 'replicas', C.bg, 14, 'middle', 700);
    for (let n = 0; n < 2; n++) o += `<rect x="${200 + n * 195}" y="40" width="180" height="230" rx="12" fill="${C.pan}" stroke="${C.ink}" stroke-width="2"/>` + lab(290 + n * 195, 66, 'node ' + (n + 1), C.ink, 15, 'middle', 800);
    let pods = [[0, 0], [0, 1], [1, 0]];
    if (step === 2) { pods = t < 0.5 ? [[0, 0], [1, 0]] : [[0, 0], [1, 0], [1, 1]]; }
    pods.forEach(([n, k]) => { const newp = step === 2 && t >= 0.5 && n === 1 && k === 1; o += `<rect x="${225 + n * 195}" y="${90 + k * 80}" width="130" height="60" rx="10" fill="${newp ? C.y : C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(290 + n * 195, 126 + k * 80, newp ? 'new pod' : 'pod', newp ? C.yi : C.ink, 15, 'middle', 800); });
    if (step === 2 && t < 0.5) o += `<rect x="225" y="170" width="130" height="60" rx="10" fill="none" stroke="${C.soft}" stroke-width="2" stroke-dasharray="5 4"/>` + lab(290, 206, 'crashed', C.soft, 14, 'middle', 700);
    if (step === 0) { const p = cl(t * 1.5); o += `<line x1="170" y1="155" x2="${170 + 55 * p}" y2="155" stroke="${C.ink}" stroke-width="3"/>`; }
    if (step === 3) { o += `<rect x="200" y="285" width="375" height="40" rx="10" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(387, 311, 'Service: one address → any live pod', C.yi, 15, 'middle', 800); return o; }
    const msg = ['you declare, Kubernetes places', 'Deployment: 3 replicas of a pod', 'a pod died → replaced automatically', '', 'Autopilot: Google manages nodes too'][step];
    o += lab(300, 310, msg, C.ink, 16, 'middle', 800);
    return o;
  }
});
