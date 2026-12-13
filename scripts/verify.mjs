// Pemeriksaan akhir: durasi video, jumlah subtitle, dan kelengkapan audio tiap kalimat.
import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {getVideoMetadata} from '@remotion/media-utils';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => path.join(root, ...s);
const log = (...a) => console.log('[periksa]', ...a);

const read = async (f) => {
  try {
    return await fsp.readFile(f, 'utf8');
  } catch {
    return null;
  }
};

const main = async () => {
  const raw = await read(p('out', 'timeline.json'));
  if (!raw) throw new Error('out/timeline.json belum ada: jalankan npm run prepare');
  const {timeline, music} = JSON.parse(raw);
  const seconds = timeline.durationInFrames / timeline.fps;
  log(`timeline: ${seconds.toFixed(1)} detik (${timeline.durationInFrames} frame @ ${timeline.fps} fps)`);

  let cues = 0;
  let subs = 0;
  let noAudio = 0;
  let overlaps = 0;
  let lastEnd = -1;
  for (const scene of timeline.scenes) {
    for (const cue of scene.cues) {
      cues += 1;
      subs += cue.subs.length;
      if (!cue.audio || cue.audio.length === 0) noAudio += 1;
      const end = scene.from + cue.from + cue.duration;
      if (scene.from + cue.from < lastEnd - 2) overlaps += 1;
      lastEnd = end;
    }
  }
  log(`${cues} kalimat, ${subs} baris subtitle, ${noAudio} kalimat tanpa audio, ${overlaps} tumpang tindih`);

  const srt = await read(p('subtitles', 'SmartWaste.srt'));
  if (!srt) throw new Error('subtitles/SmartWaste.srt belum ada');
  const blocks = srt.trim().split(/\n\n+/).length;
  log(`SRT: ${blocks} baris`);
  const lastBlock = srt.trim().split(/\n\n+/).pop();
  const lastTime = lastBlock.split('\n')[1].split(' --> ')[1];
  log(`SRT berakhir di ${lastTime}`);

  if (fs.existsSync(p('public', 'music', 'pad.wav'))) log('musik latar: public/music/pad.wav');
  if (music) log(`musik dipakai: ${music.src}`);

  const video = p('out', 'SmartWaste-final.mp4');
  if (fs.existsSync(video)) {
    const meta = await getVideoMetadata(video);
    const size = (fs.statSync(video).size / 1024 / 1024).toFixed(1);
    log(`video: ${meta.width}x${meta.height}, ${meta.fps.toFixed(2)} fps, ${meta.durationInSeconds.toFixed(1)} detik, ${size} MB`);
    if (meta.width < 1920 || meta.height < 1080) throw new Error('resolusi kurang dari Full HD');
    if (meta.durationInSeconds < 300 || meta.durationInSeconds > 601) {
      throw new Error(`durasi ${meta.durationInSeconds.toFixed(1)} detik di luar rentang 5–10 menit`);
    }
  } else {
    log('video belum ada (hanya memeriksa naskah dan subtitle)');
  }

  if (noAudio > 0) throw new Error(`${noAudio} kalimat belum punya audio`);
  if (seconds < 300 || seconds > 601) {
    throw new Error(`durasi ${seconds.toFixed(1)} detik di luar rentang 5–10 menit`);
  }
  log('semua pemeriksaan lolos');
};

main().catch((err) => {
  console.error(err.message ?? err);
  process.exit(1);
});
