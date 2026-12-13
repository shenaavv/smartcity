// Menyusun timeline video dari naskah dan durasi tiap rekaman narasi.
// Dipakai oleh komposisi Remotion dan oleh scripts/prepare.mjs, jadi subtitle,
// audio, dan animasi selalu memakai angka yang sama.

export const FPS = 30;
// Laju narasi. Suara panduan sedikit dipercepat supaya durasi mendekati 7 menit
// dan tempo terdengar seperti narator, bukan pembaca dokumen.
export const NARRATION_RATE = 1.3;
export const SUB_HOLD = 6; // frame tambahan subtitle setelah kalimat selesai
const LEAD = 0.7; // detik sebelum kalimat pertama sebuah adegan
const GAP = 0.45; // jeda antarkalimat
const TAIL = 0.9; // detik setelah kalimat terakhir
const MAX_SUB = 80; // karakter per potongan subtitle (maks. 2 baris)

export const estimateSeconds = (text) => Math.max(1.6, text.length / 14.5);

const splitWords = (text, parts) => {
  const words = text.split(' ');
  const target = text.length / parts;
  const out = [];
  let cur = '';
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (cur && next.length > target && out.length < parts - 1) {
      out.push(cur);
      cur = w;
    } else {
      cur = next;
    }
  }
  if (cur) out.push(cur);
  return out;
};

export function splitSubtitle(text, maxLen = MAX_SUB) {
  if (text.length <= maxLen) return [text];
  // Potong setelah koma/titik dsb., tetapi tidak setelah inisial seperti "S."
  const parts = text.split(/(?<=[,;:?!]|[a-z0-9]\.)\s+/);
  const chunks = [];
  let cur = '';
  for (const part of parts) {
    if (part.length > maxLen) {
      if (cur) chunks.push(cur);
      cur = '';
      chunks.push(...splitWords(part, Math.ceil(part.length / maxLen)));
      continue;
    }
    const next = cur ? `${cur} ${part}` : part;
    if (next.length > maxLen) {
      chunks.push(cur);
      cur = part;
    } else {
      cur = next;
    }
  }
  if (cur) chunks.push(cur);
  return chunks;
}

export function buildTimeline(scenes, durations = {}) {
  let cursor = 0;
  const out = [];
  for (const scene of scenes) {
    let t = scene.lead ?? LEAD;
    const cues = scene.cues.map((cue) => {
      const sec = durations[cue.id] ?? estimateSeconds(cue.text);
      const from = Math.round(t * FPS);
      const duration = Math.max(1, Math.round(sec * FPS));
      t += sec + GAP + (cue.pause ?? 0);
      const chunks = splitSubtitle(cue.text);
      const total = chunks.reduce((a, c) => a + c.length, 0);
      let acc = 0;
      const subs = chunks.map((text) => {
        const s = from + Math.round((duration * acc) / total);
        acc += text.length;
        const e = from + Math.round((duration * acc) / total);
        return {text, from: s, duration: Math.max(1, e - s)};
      });
      return {id: cue.id, text: cue.text, from, duration, subs};
    });
    const sec = Math.max(t - GAP + (scene.tail ?? TAIL), scene.minSeconds ?? 0);
    const duration = Math.round(sec * FPS);
    out.push({id: scene.id, from: cursor, duration, cues});
    cursor += duration;
  }
  return {fps: FPS, durationInFrames: cursor, scenes: out};
}
