import {interpolate, Easing, spring} from 'remotion';

export const CL = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'};
export const EASE_OUT = Easing.bezier(0.22, 1, 0.36, 1);
export const EASE_IO = Easing.bezier(0.65, 0, 0.35, 1);
export const LINEAR = (t) => t;

export const prog = (f, start, dur = 18, easing = EASE_OUT) =>
  interpolate(f, [start, start + Math.max(1, dur)], [0, 1], {...CL, easing});
export const progIO = (f, start, dur = 24) => prog(f, start, dur, EASE_IO);
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp01 = (v) => Math.max(0, Math.min(1, v));

export const pop = (f, start) =>
  f < start ? 0 : spring({frame: f - start, fps: 30, config: {damping: 13, stiffness: 170, mass: 0.6}});

// 0 -> 1 -> 0 dalam rentang dur frame.
export const pulse = (f, start, dur = 20) => {
  if (f < start || f > start + dur) return 0;
  return Math.sin(((f - start) / dur) * Math.PI);
};

// Tampil dari a sampai b dengan fade di kedua ujung.
export const span = (f, a, b, fade = 10) => clamp01(Math.min(prog(f, a, fade), 1 - prog(f, b - fade, fade)));

export const cueFns = (scene) => {
  const get = (i) => scene.cues[Math.max(0, Math.min(i, scene.cues.length - 1))];
  return {at: (i) => get(i).from, end: (i) => get(i).from + get(i).duration};
};

// Menyusun keyframe: base, lalu langkah [mulai, durasi, nilai baru].
export function moves(base, steps) {
  const keys = [{f: -100000, ...base}];
  let cur = {...base};
  let last = -100000;
  for (const [start, dur, vals] of steps) {
    const s = Math.max(start, last);
    keys.push({f: s, ...cur});
    cur = {...cur, ...vals};
    last = s + Math.max(1, dur);
    keys.push({f: last, ...cur});
  }
  return keys;
}

export function track(f, keys) {
  const pick = (k) => {
    const o = {...k};
    delete o.f;
    return o;
  };
  if (f <= keys[0].f) return pick(keys[0]);
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i];
    const b = keys[i + 1];
    if (f < b.f) {
      const len = b.f - a.f;
      const t = len <= 0 ? 1 : EASE_IO(clamp01((f - a.f) / len));
      const o = {};
      for (const k of Object.keys(b)) if (k !== 'f') o[k] = lerp(a[k] ?? b[k], b[k], t);
      return o;
    }
  }
  return pick(keys[keys.length - 1]);
}

// Indikator sentuhan jari: posisi dari keyframe, tekan di frame taps.
export function touchAt(f, keys, taps) {
  const p = track(f, keys);
  let press = 0;
  let ripple = -1;
  for (const t of taps) {
    if (f >= t - 5 && f <= t + 5) press = Math.max(press, 1 - Math.abs(f - t) / 5);
    if (f >= t && f < t + 20) ripple = (f - t) / 20;
  }
  return {x: p.x, y: p.y, o: p.o ?? 1, press, ripple};
}

// Titik di sepanjang garis patah, t dari 0 sampai 1.
export function along(pts, t) {
  const seg = [];
  let total = 0;
  for (let i = 0; i < pts.length - 1; i++) {
    const l = Math.hypot(pts[i + 1][0] - pts[i][0], pts[i + 1][1] - pts[i][1]);
    seg.push(l);
    total += l;
  }
  let d = clamp01(t) * total;
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i] || i === seg.length - 1) {
      const r = seg[i] ? Math.min(1, d / seg[i]) : 1;
      return [lerp(pts[i][0], pts[i + 1][0], r), lerp(pts[i][1], pts[i + 1][1], r)];
    }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}

export const fmt1 = (v) => (Math.round(v * 10) / 10).toFixed(1).replace('.', ',');
