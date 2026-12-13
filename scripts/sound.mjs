// Membaca durasi berkas suara tanpa pustaka tambahan: WAV, MP3, dan M4A/MP4.
// Dipakai scripts/prepare.mjs dan scripts/verify.mjs.

import fs from 'node:fs';

const MPEG1_L3 = [0, 32, 40, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 0];
const MPEG2_L3 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const MPEG1_L2 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 160, 192, 224, 256, 320, 384, 0];
const MPEG2_L2 = [0, 8, 16, 24, 32, 40, 48, 56, 64, 80, 96, 112, 128, 144, 160, 0];
const MPEG1_L1 = [0, 32, 64, 96, 128, 160, 192, 224, 256, 288, 320, 352, 384, 416, 448, 0];
const MPEG2_L1 = [0, 32, 48, 56, 64, 80, 96, 112, 128, 144, 160, 176, 192, 224, 256, 0];

function id3End(b) {
  let pos = 0;
  let guard = 0;
  while (b.toString('ascii', pos, pos + 3) === 'ID3' && guard < 4) {
    const size = ((b[pos + 6] & 0x7f) << 21) | ((b[pos + 7] & 0x7f) << 14) | ((b[pos + 8] & 0x7f) << 7) | (b[pos + 9] & 0x7f);
    pos += 10 + size;
    guard += 1;
  }
  return pos;
}

function wavDuration(b) {
  let pos = 12;
  let fmt = null;
  let guard = 0;
  while (pos + 8 <= b.length && guard < 64) {
    guard += 1;
    const id = b.toString('ascii', pos, pos + 4);
    const size = b.readUInt32LE(pos + 4);
    if (id === 'fmt ') {
      fmt = {
        channels: b.readUInt16LE(pos + 10),
        sampleRate: b.readUInt32LE(pos + 12),
        bits: b.readUInt16LE(pos + 22),
      };
    }
    if (id === 'data') {
      if (!fmt || !fmt.sampleRate || !fmt.channels || !fmt.bits) return 0;
      const dataSize = Math.min(size || b.length - pos - 8, b.length - pos - 8);
      return dataSize / (fmt.sampleRate * fmt.channels * (fmt.bits / 8));
    }
    pos += 8 + size + (size % 2);
  }
  return 0;
}

function mp3Duration(b, start) {
  let pos = start;
  let total = 0;
  let guard = 0;
  while (pos + 4 <= b.length && guard < 2000000) {
    guard += 1;
    if (b[pos] !== 0xff || (b[pos + 1] & 0xe0) !== 0xe0) {
      pos += 1;
      continue;
    }
    const verBits = (b[pos + 1] >> 3) & 3;
    const layerBits = (b[pos + 1] >> 1) & 3;
    if (verBits === 1 || layerBits === 0) {
      pos += 1;
      continue;
    }
    const brIndex = (b[pos + 2] >> 4) & 0xf;
    const srIndex = (b[pos + 2] >> 2) & 3;
    const padding = (b[pos + 2] >> 1) & 1;
    if (brIndex === 0 || brIndex === 15 || srIndex === 3) {
      pos += 1;
      continue;
    }
    const isMpeg1 = verBits === 3;
    const table = layerBits === 1 ? (isMpeg1 ? MPEG1_L3 : MPEG2_L3) : layerBits === 2 ? (isMpeg1 ? MPEG1_L2 : MPEG2_L2) : isMpeg1 ? MPEG1_L1 : MPEG2_L1;
    const bitrate = table[brIndex] * 1000;
    const rates = isMpeg1 ? [44100, 48000, 32000] : verBits === 2 ? [22050, 24000, 16000] : [11025, 12000, 8000];
    const sr = rates[srIndex];
    const spf = layerBits === 1 ? (isMpeg1 ? 1152 : 576) : layerBits === 2 ? 1152 : 384;
    if (!bitrate || !sr) {
      pos += 1;
      continue;
    }
    const frameLen = Math.floor(((spf / 8) * bitrate) / sr) + padding;
    if (frameLen < 8) {
      pos += 1;
      continue;
    }
    total += spf / sr;
    pos += frameLen;
  }
  return total;
}

function mp4Duration(b) {
  const idx = b.indexOf('mvhd');
  if (idx < 0) return 0;
  const version = b[idx + 4];
  try {
    if (version === 1) {
      const timescale = b.readUInt32BE(idx + 24);
      const duration = Number(b.readBigUInt64BE(idx + 28));
      return timescale ? duration / timescale : 0;
    }
    const timescale = b.readUInt32BE(idx + 16);
    const duration = b.readUInt32BE(idx + 20);
    return timescale ? duration / timescale : 0;
  } catch {
    return 0;
  }
}

export function soundDuration(file) {
  const b = fs.readFileSync(file);
  if (b.length < 64) return 0;
  const head4 = b.toString('ascii', 0, 4);
  if (head4 === 'RIFF') return wavDuration(b);
  if (head4 === 'ID3') return mp3Duration(b, id3End(b));
  if (b[0] === 0xff && (b[1] & 0xe0) === 0xe0) return mp3Duration(b, 0);
  if (b.toString('ascii', 4, 8) === 'ftyp') return mp4Duration(b);
  if (b.indexOf('ftyp') > 0 && b.indexOf('ftyp') < 64) return mp4Duration(b);
  return 0;
}
