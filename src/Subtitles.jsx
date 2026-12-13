import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT} from './theme.js';
import {CL} from './anim.js';
import {SUB_HOLD} from './timeline.js';

// Subtitle tertanam: putih di atas kotak gelap, maks. 2 baris, di zona bawah yang
// dikosongkan semua adegan agar tidak menutupi UI.
export const Subtitles = ({timeline}) => {
  const frame = useCurrentFrame();
  let active = null;
  for (const scene of timeline.scenes) {
    if (frame < scene.from || frame > scene.from + scene.duration + SUB_HOLD) continue;
    for (const cue of scene.cues) {
      cue.subs.forEach((sub, k) => {
        const st = scene.from + sub.from;
        const en = st + sub.duration + (k === cue.subs.length - 1 ? SUB_HOLD : 0);
        if (frame >= st && frame < en) active = {text: sub.text, st, en};
      });
    }
  }
  if (!active) return null;
  const fade = Math.min(3, Math.floor((active.en - active.st) / 3));
  const o = interpolate(frame, [active.st, active.st + fade, active.en - fade, active.en], [0, 1, 1, 0], CL);
  return (
    <AbsoluteFill style={{justifyContent: 'flex-end', alignItems: 'center', paddingBottom: 34, pointerEvents: 'none'}}>
      <div
        style={{
          maxWidth: 1360,
          padding: '9px 24px 11px',
          borderRadius: 12,
          background: 'rgba(15, 23, 42, 0.84)',
          color: C.white,
          fontFamily: FONT,
          fontSize: 35,
          lineHeight: 1.28,
          fontWeight: 600,
          textAlign: 'center',
          opacity: o,
        }}
      >
        {active.text}
      </div>
    </AbsoluteFill>
  );
};
