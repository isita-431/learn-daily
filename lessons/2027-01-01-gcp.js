// Lesson: gcloud CLI and Cloud Shell (GCP lesson 14, Associate Cloud Engineer level)
registerLesson('2027-01-01-gcp', {
  view: '0 0 600 340', dur: 4400,
  steps: [
    {title: 'Cloud Shell: a terminal in your browser', text: 'A free, temporary VM with gcloud, kubectl, git and a 5 GB home folder already set up.'},
    {title: 'gcloud GROUP COMMAND', text: 'Commands read like sentences: gcloud compute instances list, gcloud storage ls.'},
    {title: 'Configurations hold defaults', text: 'Set a default project, region and zone once, so you don\'t repeat them on every command.'},
    {title: 'Scripts and output formats', text: '--format=json or --format="value(name)" makes output easy for scripts. Add --quiet to skip prompts.'}
  ],
  draw(step, t, C) {
    const F = 'font-family="Manrope,system-ui,sans-serif"';
    const M = 'font-family="ui-monospace,Menlo,monospace"';
    const cl = v => Math.max(0, Math.min(1, v));
    const lab = (x, y, s, f = C.soft, sz = 15, a = 'middle', w = 700) => `<text x="${x}" y="${y}" text-anchor="${a}" ${F} font-size="${sz}" font-weight="${w}" fill="${f}">${s}</text>`;
    const mono = (x, y, s, f) => `<text x="${x}" y="${y}" ${M} font-size="15" fill="${f}">${s}</text>`;
    let o = `<rect x="40" y="30" width="520" height="230" rx="12" fill="${C.ink}"/><circle cx="62" cy="50" r="5" fill="${C.y}"/><circle cx="80" cy="50" r="5" fill="${C.soft}"/>`;
    const lines = [
      ['$ gcloud --version', 'Google Cloud SDK …', '$ ls', 'README-cloudshell.txt'],
      ['$ gcloud compute instances list', 'NAME     ZONE           STATUS', 'trainer  us-central1-a  RUNNING'],
      ['$ gcloud config set project stress-prod', '$ gcloud config set compute/zone us-central1-a', '$ gcloud config list'],
      ['$ gcloud compute instances list \\', '    --format="value(name)"', 'trainer']
    ][step];
    const n = Math.max(1, Math.ceil(cl(t * 1.3) * lines.length));
    lines.slice(0, n).forEach((l, i) => o += mono(60, 90 + i * 32, l.replace(/</g, '&lt;'), l.startsWith('$') || l.startsWith('    ') ? C.bg : C.y));
    const msg = ['free browser terminal, tools pre-installed', 'gcloud + group + resource + verb', 'defaults saved in a configuration', 'machine-friendly output for scripts'][step];
    o += lab(300, 300, msg, C.ink, 16, 'middle', 800);
    if (step === 1) o += lab(300, 326, 'group: compute   resource: instances   verb: list', C.soft, 14, 'middle', 700);
    return o;
  }
});
