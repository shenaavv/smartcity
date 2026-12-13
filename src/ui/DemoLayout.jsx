import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, pulse} from '../anim.js';
import {PartChip, Body} from './Kit.jsx';
import {Icon} from './Icon.jsx';
import {Phone} from './AppScreens.jsx';

const TONE = {
  green: {bg: C.greenSoft, fg: C.greenDark},
  amber: {bg: C.amberSoft, fg: C.amberInk},
  red: {bg: C.redSoft, fg: '#B91C1C'},
  blue: {bg: C.blueSoft, fg: '#1D4ED8'},
};

export const Wipe = ({frame, start, center, color = C.green}) => {
  const t = prog(frame, start, 12);
  if (t <= 0) return null;
  const r = 1600 * t;
  return (
    <div style={{position: 'absolute', left: center[0] - r, top: center[1] - r, width: r * 2, height: r * 2, borderRadius: 9999, background: color}} />
  );
};

export const DemoScene = ({part, kicker, title, sub, points = [], phone, frame, badge = 'UI simulasi · data contoh', accent = C.green}) => (
  <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`, fontFamily: FONT}}>
    <div style={{position: 'absolute', width: 820, height: 820, borderRadius: 999, left: -280, top: 620, background: 'radial-gradient(circle,rgba(22,163,74,0.10),rgba(22,163,74,0) 70%)'}} />
    <div style={{position: 'absolute', left: 110, top: 72}}>
      <PartChip tone="dark">{kicker}</PartChip>
    </div>
    <div style={{position: 'absolute', left: 110, top: 142, width: 1030}}>
      <div style={{fontSize: 47, fontWeight: 800, letterSpacing: '-0.03em', color: C.ink, lineHeight: 1.12}}>{title}</div>
      {sub ? <Body size={21} style={{marginTop: 10, maxWidth: 980}}>{sub}</Body> : null}
    </div>

    <div style={{position: 'absolute', left: 110, top: 330, width: 1010, display: 'flex', flexDirection: 'column', gap: 10}}>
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
              gap: 14,
              padding: '13px 18px',
              borderRadius: 16,
              background: C.white,
              border: `1.5px solid ${glow > 0.4 ? tone.fg : C.line}`,
              opacity: t,
              transform: `translateX(${(1 - t) * 22}px)`,
              boxShadow: glow > 0.4 ? `0 22px 36px -30px ${tone.fg}` : '0 18px 30px -30px rgba(15,23,42,0.4)',
            }}
          >
            <div style={{width: 42, height: 42, borderRadius: 13, background: tone.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icon name={p.icon} size={21} color={tone.fg} />
            </div>
            <div style={{flex: 1, minWidth: 0}}>
              <div style={{fontSize: 21, fontWeight: 800, color: C.ink, letterSpacing: '-0.01em', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{p.label}</div>
              {p.note ? <div style={{fontSize: 16, color: C.sub, fontWeight: 600, marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{p.note}</div> : null}
            </div>
            {p.value ? <div style={{fontSize: 25, fontWeight: 800, color: tone.fg, fontVariantNumeric: 'tabular-nums'}}>{p.value}</div> : null}
          </div>
        );
      })}
    </div>

    <div style={{position: 'absolute', left: 110, bottom: 170, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(frame, 20, 20)}}>
      <Icon name="Info" size={16} color={C.faint} />
      <span style={{fontSize: 16, fontWeight: 600, color: C.faint}}>{badge}</span>
    </div>

    <div style={{position: 'absolute', right: 150, top: 56}}>
      <Phone>{phone}</Phone>
    </div>
  </AbsoluteFill>
);

export {TONE};
