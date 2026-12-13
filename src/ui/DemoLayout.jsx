import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, clamp01, pulse} from '../anim.js';
import {PartChip, Body} from './Kit.jsx';
import {Icon} from './Icon.jsx';
import {Phone} from './AppScreens.jsx';

const TONE = {
  green: {bg: C.greenSoft, fg: C.greenDark},
  amber: {bg: C.amberSoft, fg: C.amberInk},
  red: {bg: C.redSoft, fg: '#B91C1C'},
  blue: {bg: C.blueSoft, fg: '#1D4ED8'},
};

export const Wipe = ({frame, start, from = 0, to = 1, center, color = C.green}) => {
  const t = prog(frame, start, 12);
  const r = 300 + 1500 * t;
  return (
    <div
      style={{
        position: 'absolute',
        left: center[0] - r,
        top: center[1] - r,
        width: r * 2,
        height: r * 2,
        borderRadius: 9999,
        background: color,
        opacity: from + (to - from) * 1,
        transform: 'translateZ(0)',
      }}
    />
  );
};

export const DemoScene = ({part, kicker, title, sub, points = [], phone, frame, badge = 'UI simulasi · data contoh', accent = C.green}) => (
  <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`, fontFamily: FONT}}>
    <div style={{position: 'absolute', width: 820, height: 820, borderRadius: 999, left: -280, top: 620, background: 'radial-gradient(circle,rgba(22,163,74,0.10),rgba(22,163,74,0) 70%)'}} />
    <div style={{position: 'absolute', left: 110, top: 72}}>
      <PartChip tone="dark">{kicker}</PartChip>
    </div>
    <div style={{position: 'absolute', left: 110, top: 142, width: 1020}}>
      <div style={{fontSize: 54, fontWeight: 800, letterSpacing: '-0.03em', color: C.ink, lineHeight: 1.1}}>{title}</div>
      {sub ? <Body size={23} style={{marginTop: 12, maxWidth: 900}}>{sub}</Body> : null}
    </div>

    <div style={{position: 'absolute', left: 110, top: 306, width: 1000, display: 'flex', flexDirection: 'column', gap: 12}}>
      {points.map((p, i) => {
        const t = prog(frame, p.from, 18);
        const tone = TONE[p.tone ?? 'green'];
        const glow = p.highlight ? 0.5 + 0.5 * pulse(frame, p.from, 40) : 0;
        return (
          <div
            key={p.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 16,
              padding: '16px 20px',
              borderRadius: 18,
              background: C.white,
              border: `1.5px solid ${glow > 0.4 ? tone.fg : C.line}`,
              opacity: t,
              transform: `translateX(${(1 - t) * 22}px)`,
              boxShadow: glow > 0.4 ? `0 22px 36px -30px ${tone.fg}` : '0 18px 30px -30px rgba(15,23,42,0.4)',
            }}
          >
            <div style={{width: 48, height: 48, borderRadius: 14, background: tone.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icon name={p.icon} size={23} color={tone.fg} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 24, fontWeight: 800, color: C.ink, letterSpacing: '-0.01em'}}>{p.label}</div>
              {p.note ? <div style={{fontSize: 18, color: C.sub, fontWeight: 600, marginTop: 3, lineHeight: 1.4}}>{p.note}</div> : null}
            </div>
            {p.value ? <div style={{fontSize: 27, fontWeight: 800, color: tone.fg, fontVariantNumeric: 'tabular-nums'}}>{p.value}</div> : null}
          </div>
        );
      })}
    </div>

    <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(frame, 20, 20)}}>
      <Icon name="Info" size={16} color={C.faint} />
      <span style={{fontSize: 17, fontWeight: 600, color: C.faint}}>{badge}</span>
    </div>

    <div style={{position: 'absolute', right: 210, top: 56}}>
      <Phone>{phone}</Phone>
    </div>
    <div style={{position: 'absolute', right: 0, top: 0, width: 30, height: 1080, background: `linear-gradient(90deg,rgba(233,240,234,0.9),rgba(233,240,234,0))`}} />
    <div style={{position: 'absolute', left: 760, top: 0, width: 5, height: 1080, background: accent, opacity: 0.16}} />
  </AbsoluteFill>
);

export {TONE};
