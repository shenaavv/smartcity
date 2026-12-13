// Render beberapa still untuk memeriksa tampilan tanpa merender seluruh video.
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {execFileSync} from 'node:child_process';
import {fileURLToPath} from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => path.join(root, ...s);

const WANT = [
  ['opening', 0.55],
  ['problem', 0.6],
  ['site', 0.5],
  ['device', 0.55],
  ['sensing', 0.6],
  ['arch', 0.7],
  ['home', 0.5],
  ['map', 0.55],
  ['report', 0.6],
  ['notif', 0.5],
  ['edu', 0.55],
  ['flow', 0.7],
  ['benefit', 0.5],
  ['roadmap', 0.5],
  ['closing', 0.5],
];

const main = async () => {
  const props = JSON.parse(await fsp.readFile(p('out', 'timeline.json'), 'utf8'));
  const dir = p('stills');
  await fsp.mkdir(dir, {recursive: true});
  const fps = props.timeline.fps;
  let i = 0;
  const failed = [];
  for (const scene of props.timeline.scenes) {
    const want = WANT.find((w) => w[0] === scene.id);
    if (!want) continue;
    const frame = Math.round(scene.from + scene.duration * want[1]);
    i += 1;
    const name = `${String(i).padStart(2, '0')}-${scene.id}.png`;
    console.log(`[still] ${name} frame ${frame}`);
    try {
      execFileSync(
        'npx',
        ['remotion', 'still', 'src/index.jsx', 'SmartWaste', path.join('stills', name), `--frame=${frame}`, '--props=out/timeline.json', '--scale=0.5', '--overwrite'],
        {cwd: root, stdio: 'inherit'},
      );
    } catch (err) {
      console.log(`[still] gagal ${name}`);
      failed.push(name);
    }
  }
  const total = props.timeline.durationInFrames / fps;
  const info = `Durasi ${total.toFixed(1)} detik (${props.timeline.durationInFrames} frame @ ${fps} fps)\n`;
  fs.writeFileSync(p('stills', 'INFO.txt'), failed.length ? `${info}Gagal: ${failed.join(', ')}\n` : info);
  if (failed.length) {
    console.log(`[still] ${failed.length} adegan gagal dirender`);
    process.exit(1);
  }
};

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
