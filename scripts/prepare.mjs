// Menyiapkan narasi, musik, timeline, dan subtitle sebelum render.
// Satu sumber kebenaran: naskah di src/script.js + durasi audio sebenarnya.
//
// Sumber narasi, berurutan prioritas:
// 1. public/voice/<id>.mp3|wav|m4a  -> rekaman tim untuk satu kalimat (dubbing sendiri)
// 2. public/voice/tts/<id>-<n>.mp3  -> suara panduan (dibuat otomatis, ikut di-commit)
//
// Setelah rekaman tim dimasukkan, cukup jalankan render lagi: subtitle dan animasi
// mengikuti panjang rekaman tersebut.

import fs from 'node:fs';
import fsp from 'node:fs/promises';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {SCENES, PRONOUNCE} from '../src/script.js';
import {buildTimeline, FPS, NARRATION_RATE} from '../src/timeline.js';
import {soundDuration} from './sound.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const p = (...s) => path.join(root, ...s);
const voiceDir = p('public', 'voice');
const ttsDir = p('public', 'voice', 'tts');
const musicDir = p('public', 'music');
const outDir = p('out');
const subDir = p('subtitles');

const GAP_BETWEEN_CHUNKS = 0.14;
const MAX_TTS_CHARS = 170;

const log = (...a) => console.log('[siap]', ...a);

const normalize = (text) => {
  let out = text;
  for (const [re, rep] of PRONOUNCE) out = out.replace(re, rep);
  return out.replace(/\s+/g, ' ').trim();
};

function chunkText(text, max = MAX_TTS_CHARS) {
  if (text.length <= max) return [text];
  const sentences = text.split(/(?<=[.!?])\s+/);
  const chunks = [];
  let cur = '';
  const push = (s) => {
    if (!s) return;
    if (s.length <= max) {
      cur = cur ? `${cur} ${s}` : s;
      if (cur.length >= max * 0.8) {
        chunks.push(cur);
        cur = '';
      }
      return;
    }
    if (cur) {
      chunks.push(cur);
      cur = '';
    }
    // terlalu panjang: potong di koma, lalu di spasi
    const parts = s.split(/(?<=[,;:])\s+/);
    for (const part of parts) {
      if (part.length <= max) {
        cur = cur ? `${cur} ${part}` : part;
        if (cur.length >= max * 0.8) {
          chunks.push(cur);
          cur = '';
        }
      } else {
        if (cur) {
          chunks.push(cur);
          cur = '';
        }
        const words = part.split(' ');
        let line = '';
        for (const w of words) {
          const next = line ? `${line} ${w}` : w;
          if (next.length > max && line) {
            chunks.push(line);
            line = w;
          } else {
            line = next;
          }
        }
        if (line) {
          chunks.push(line);
          line = '';
        }
      }
    }
  };
  push(sentences[0]);
  for (let i = 1; i < sentences.length; i++) push(sentences[i]);
  if (cur) chunks.push(cur);
  return chunks.filter(Boolean);
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function downloadTTS(text, dest) {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&client=tw-ob&tl=id&q=${encodeURIComponent(text)}`;
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const res = await fetch(url, {
        headers: {
          'User-Agent': 'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36',
          Referer: 'https://translate.google.com/',
        },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 800) throw new Error('berkas terlalu kecil');
      await fsp.writeFile(dest, buf);
      return true;
    } catch (err) {
      log(`TTS gagal (${attempt + 1}/3): ${err.message}`);
      await sleep(1200 * (attempt + 1));
    }
  }
  return false;
}

function wavBuffer(samples, sampleRate) {
  const buf = Buffer.alloc(44 + samples.length * 2);
  buf.write('RIFF', 0);
  buf.writeUInt32LE(36 + samples.length * 2, 4);
  buf.write('WAVE', 8);
  buf.write('fmt ', 12);
  buf.writeUInt32LE(16, 16);
  buf.writeUInt16LE(1, 20);
  buf.writeUInt16LE(1, 22);
  buf.writeUInt32LE(sampleRate, 24);
  buf.writeUInt32LE(sampleRate * 2, 28);
  buf.writeUInt16LE(2, 32);
  buf.writeUInt16LE(16, 34);
  buf.write('data', 36);
  buf.writeUInt32LE(samples.length * 2, 40);
  for (let i = 0; i < samples.length; i++) buf.writeInt16LE(samples[i], 44 + i * 2);
  return buf;
}

async function writeSilence(dest, seconds) {
  const sr = 16000;
  const n = Math.max(1, Math.round(seconds * sr));
  await fsp.writeFile(dest.replace(/\.mp3$/, '.wav'), wavBuffer(new Int16Array(n), sr));
  return dest.replace(/\.mp3$/, '.wav');
}

// Pad ambient lembut, 64 detik, dibuat sendiri supaya bebas lisensi.
function makePad() {
  const sr = 32000;
  const dur = 64;
  const n = sr * dur;
  const samples = new Int16Array(n);
  const chords = [
    [130.81, 164.81, 196.0, 246.94],
    [110.0, 130.81, 164.81, 196.0],
    [87.31, 110.0, 130.81, 164.81],
    [98.0, 123.47, 146.83, 174.61],
  ];
  const chordLen = 16;
  for (let i = 0; i < n; i++) {
    const t = i / sr;
    const chord = chords[Math.floor(t / chordLen) % chords.length];
    const lt = t % chordLen;
    const env = Math.min(1, lt / 2.6) * Math.min(1, (chordLen - lt) / 3.2);
    let v = 0;
    for (let k = 0; k < chord.length; k++) {
      const fr = chord[k];
      v += Math.sin(2 * Math.PI * fr * t + k * 0.6) * 0.3;
      v += Math.sin(2 * Math.PI * fr * 1.004 * t + k) * 0.16;
    }
    v *= env * 0.2;
    v += Math.sin(2 * Math.PI * 0.05 * t) * 0.015;
    samples[i] = Math.max(-1, Math.min(1, v)) * 32767;
  }
  return wavBuffer(samples, sr);
}

const srtTime = (sec) => {
  const ms = Math.max(0, Math.round(sec * 1000));
  const h = Math.floor(ms / 3600000);
  const m = Math.floor((ms % 3600000) / 60000);
  const s = Math.floor((ms % 60000) / 1000);
  const r = ms % 1000;
  const pad = (v, l = 2) => String(v).padStart(l, '0');
  return `${pad(h)}:${pad(m)}:${pad(s)},${pad(r, 3)}`;
};

async function main() {
  for (const d of [voiceDir, ttsDir, musicDir, outDir, subDir]) {
    await fsp.mkdir(d, {recursive: true});
  }

  // musik
  const padPath = path.join(musicDir, 'pad.wav');
  if (!fs.existsSync(padPath)) {
    log('membuat musik latar (pad ambient 64 detik)');
    await fsp.writeFile(padPath, makePad());
  }

  const durations = {};
  const audioByCue = {};
  const missing = [];

  for (const scene of SCENES) {
    for (const cue of scene.cues) {
      const rec = ['.mp3', '.wav', '.m4a']
        .map((ext) => `voice/${cue.id}${ext}`)
        .find((rel) => fs.existsSync(p(`public`, rel)));

      if (rec) {
        let sec = 0;
        try {
          sec = soundDuration(p('public', rec));
        } catch (err) {
          log(`durasi rekaman gagal dibaca: ${rec}`);
        }
        if (!Number.isFinite(sec) || sec <= 0.2) sec = Math.max(1.6, cue.text.length / 14.5);
        sec = sec / NARRATION_RATE;
        durations[cue.id] = sec + 0.15;
        audioByCue[cue.id] = [{src: rec, from: 0, duration: Math.max(1, Math.round((sec + 0.15) * FPS))}];
        continue;
      }

      const chunks = chunkText(normalize(cue.text));
      const files = [];
      let total = 0;
      for (let i = 0; i < chunks.length; i++) {
        const base = `${cue.id}-${i}`;
        let file = path.join(ttsDir, `${base}.mp3`);
        if (!fs.existsSync(file)) {
          const ok = await downloadTTS(chunks[i], file);
          if (!ok) {
            file = await writeSilence(file, Math.max(1.6, chunks[i].length / 14.5));
            missing.push(`${cue.id}.${i}`);
          }
          await sleep(250);
        }
        let sec = 0;
        try {
          sec = soundDuration(file);
        } catch (err) {
          log(`durasi gagal dibaca ${path.basename(file)}, dilewati`);
          continue;
        }
        if (!Number.isFinite(sec) || sec <= 0.2) {
          sec = Math.max(1.6, chunks[i].length / 14.5);
          log(`durasi ${path.basename(file)} diisi perkiraan ${sec.toFixed(1)} detik`);
        }
        sec = sec / NARRATION_RATE;
        files.push({
          src: `voice/tts/${path.basename(file)}`,
          from: Math.round(total * FPS),
          duration: Math.max(1, Math.round(sec * FPS)),
        });
        total += sec + GAP_BETWEEN_CHUNKS;
      }
      const sec = Math.max(1.2, total - GAP_BETWEEN_CHUNKS + 0.2);
      durations[cue.id] = sec;
      audioByCue[cue.id] = files;
    }
  }

  const timeline = buildTimeline(SCENES, durations);
  timeline.scenes.forEach((s) => {
    s.cues.forEach((c) => {
      c.audio = audioByCue[c.id] ?? [];
    });
  });

  const props = {timeline, music: {src: 'music/pad.wav'}, footage: {}};

  // Rekaman nyata (opsional): taruh di public/footage/<nama>.mp4
  // opening, problem, site, device. Kalau ada, adegan memakai rekaman itu.
  const footageDir = p('public', 'footage');
  for (const key of ['opening', 'problem', 'site', 'device']) {
    for (const ext of ['.mp4', '.webm', '.mov', '.jpg', '.jpeg', '.png']) {
      const rel = `footage/${key}${ext}`;
      if (fs.existsSync(p('public', rel))) {
        props.footage[key] = rel;
        log(`rekaman nyata ${key}: ${rel}`);
        break;
      }
    }
  }
  await fsp.writeFile(path.join(outDir, 'timeline.json'), JSON.stringify(props, null, 1));

  // SRT
  let index = 1;
  let srt = '';
  const rows = [];
  for (const scene of timeline.scenes) {
    for (const cue of scene.cues) {
      for (const sub of cue.subs) {
        const start = (scene.from + cue.from + sub.from) / FPS;
        const end = start + sub.duration / FPS;
        srt += `${index}\n${srtTime(start)} --> ${srtTime(end)}\n${sub.text}\n\n`;
        rows.push({n: index, start, end, text: sub.text});
        index += 1;
      }
    }
  }
  await fsp.writeFile(path.join(subDir, 'SmartWaste.srt'), srt);

  // naskah narasi + waktu
  let md = `# Naskah narasi SmartWaste\n\n`;
  md += `Durasi total: ${(timeline.durationInFrames / FPS / 60).toFixed(2)} menit (${timeline.durationInFrames} frame @ ${FPS} fps).\n\n`;
  md += `Kalimat di bawah ini dibacakan berurutan. Animasi dan subtitle mengikuti awal tiap kalimat, jadi rekaman tim cukup menggantikan berkas audio per kalimat.\n\n`;
  for (const scene of timeline.scenes) {
    const meta = SCENES.find((s) => s.id === scene.id);
    md += `## ${scene.id} (${(scene.from / FPS).toFixed(1)}s – ${((scene.from + scene.duration) / FPS).toFixed(1)}s)\n\n`;
    for (const cue of scene.cues) {
      md += `- \`${cue.id}\` · \`${(cue.from / FPS).toFixed(1)}s\` (${(cue.duration / FPS).toFixed(1)}s) ${cue.text}\n`;
    }
    md += `\n`;
  }
  await fsp.writeFile(path.join(outDir, 'naskah.md'), md);
  await fsp.writeFile(path.join(p('docs'), 'NASKAH.md'), md).catch(() => {});

  log(`total ${(timeline.durationInFrames / FPS / 60).toFixed(2)} menit, ${index - 1} baris subtitle`);
  if (missing.length) {
    log(`PERHATIAN: ${missing.length} bagian narasi memakai keheningan karena suara gagal dibuat:`);
    missing.slice(0, 20).forEach((m) => log(`  - ${m}`));
  }
  if (timeline.durationInFrames / FPS > 600) {
    log('PERHATIAN: durasi melewati 10 menit, perpendek beberapa kalimat.');
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
