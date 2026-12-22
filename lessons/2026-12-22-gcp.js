// Lesson: Compute Engine VMs (GCP lesson 4)
registerLesson('2026-12-22-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'A VM lives in one zone', text: 'A Compute Engine instance runs on Google\'s hardware in a single zone, like us-central1-a.'},
    {title: 'Machine type: CPUs and memory', text: 'e2-medium has 2 vCPUs and 4 GB of memory. Families range from cheap E2 to compute-heavy C and GPU-ready A and G series.'},
    {title: 'Boot disk from an image', text: 'The VM starts from an image, like Debian 12, written to a persistent disk that survives restarts.'},
    {title: 'Stopped means no CPU bill', text: 'A stopped VM doesn\'t pay for CPU and memory, but you still pay for its disk.'},
    {title: 'Spot VMs are much cheaper', text: 'Spot VMs can cost 60–91% less, but Google can stop them any time it needs the capacity. Good for batch training jobs.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    let o = '';
    o += `<rect x="20" y="20" width="560" height="230" rx="14" fill="${C.bg}" stroke="${C.rule}" stroke-width="2"/>` + lab(36, 44, 'region us-central1', C.slate, 13, 'start', 800);
    ['a', 'b', 'c'].forEach((z, k) => o += `<rect x="${40 + k * 180}" y="58" width="160" height="176" rx="10" fill="${C.pan}" stroke="${C.ink}" stroke-width="${k === 0 ? 2 : 1}"/>` + lab(120 + k * 180, 80, 'zone ' + z, C.ink, 14, 'middle', 800));
    const on = step !== 3 || t < 0.4;
    const vmFill = step === 4 ? C.y : (on ? C.slate : C.rule);
    const vmText = step === 4 ? C.yi : (on ? C.bg : C.soft);
    const a = step === 0 ? cl(t * 2) : 1;
    o += `<g opacity="${a.toFixed(2)}"><rect x="60" y="96" width="120" height="70" rx="8" fill="${vmFill}" stroke="${C.ink}" stroke-width="2"/>` + lab(120, 126, step === 4 ? 'Spot VM' : 'stress-api', vmText, 15, 'middle', 800) + lab(120, 148, on ? (step === 3 ? 'running' : 'e2-medium') : 'stopped', vmText, 13, 'middle', 700) + '</g>';
    if (step === 1) {
      const p = cl(t * 2);
      o += `<g opacity="${p.toFixed(2)}">` + [0, 1].map(k => `<rect x="${235 + k * 50}" y="100" width="40" height="40" rx="5" fill="${C.y}" stroke="${C.ink}" stroke-width="2"/>` + lab(255 + k * 50, 125, 'CPU', C.yi, 12, 'middle', 800)).join('') + `<rect x="235" y="150" width="90" height="34" rx="5" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(280, 172, '4 GB', C.ink, 14, 'middle', 800) + '</g>';
      o += `<line x1="180" y1="130" x2="230" y2="130" stroke="${C.ink}" stroke-width="2"/>`;
    }
    if (step >= 2) {
      const p = step === 2 ? cl(t * 2) : 1;
      o += `<g opacity="${p.toFixed(2)}"><rect x="60" y="176" width="120" height="44" rx="8" fill="${C.bg}" stroke="${C.ink}" stroke-width="2"/>` + lab(120, 196, 'boot disk', C.ink, 13, 'middle', 800) + lab(120, 212, 'Debian 12', C.soft, 12, 'middle', 700) + '</g>';
    }
    const foot = ['gcloud compute instances create stress-api --zone=us-central1-a', '--machine-type=e2-medium', '--image-family=debian-12 --image-project=debian-cloud', on ? 'gcloud compute instances stop stress-api' : 'stopped: disk still billed, CPU and memory not', '--provisioning-model=SPOT: cheap, can be stopped any time'][step];
    o += `<rect x="20" y="270" width="560" height="44" rx="8" fill="${C.ink}"/>` + lab(34, 298, foot, C.bg, 14, 'start', 700);
    return o;
  }
});
