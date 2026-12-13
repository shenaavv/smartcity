import React from 'react';
import {AbsoluteFill} from 'remotion';
import {C, FONT} from '../theme.js';
import {Icon} from './Icon.jsx';

export const Logo = ({size = 28, wordColor = C.ink, accent = C.green, showWord = true}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: size * 0.42, fontFamily: FONT}}>
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none">
      <path d="M7 10h18l-1.6 17a3 3 0 0 1-3 2.7H11.6a3 3 0 0 1-3-2.7L7 10Z" fill={accent} />
      <path d="M7 10h18l-1.6 17a3 3 0 0 1-3 2.7H11.6a3 3 0 0 1-3-2.7L7 10Z" stroke={accent} strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M5.5 7.4h21" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12.6 4.6h6.8" stroke={accent} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 15.5c1.4 1.6 2 3.2 2 5.4s-.6 3.8-2 5.4" stroke={C.white} strokeWidth="1.9" strokeLinecap="round" />
      <path d="M17.4 15.5c1.4 1.6 2 3.2 2 5.4s-.6 3.8-2 5.4" stroke={C.white} strokeWidth="1.9" strokeLinecap="round" opacity="0.65" />
    </svg>
    {showWord ? (
      <div style={{fontSize: size * 1.05, fontWeight: 800, letterSpacing: '-0.02em', color: wordColor}}>
        Smart<span style={{color: accent}}>Waste</span>
      </div>
    ) : null}
  </div>
);

export const PartChip = ({children, tone = 'dark'}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '10px 20px 10px 14px',
      borderRadius: 999,
      background: tone === 'dark' ? 'rgba(15,23,42,0.06)' : 'rgba(255,255,255,0.14)',
      border: tone === 'dark' ? `1px solid ${C.line}` : '1px solid rgba(255,255,255,0.22)',
      color: tone === 'dark' ? C.muted : C.white,
      fontSize: 19,
      fontWeight: 600,
      letterSpacing: '0.01em',
    }}
  >
    <span
      style={{
        width: 8,
        height: 8,
        borderRadius: 999,
        background: C.green,
        boxShadow: '0 0 0 4px rgba(22,163,74,0.14)',
      }}
    />
    {children}
  </div>
);

export const Headline = ({children, size = 68, color = C.ink, weight = 800, style}) => (
  <div style={{fontSize: size, fontWeight: weight, letterSpacing: '-0.028em', lineHeight: 1.08, color, fontFamily: FONT, ...style}}>
    {children}
  </div>
);

export const Body = ({children, size = 27, color = C.muted, weight = 500, style}) => (
  <div style={{fontSize: size, lineHeight: 1.5, color, fontWeight: weight, fontFamily: FONT, ...style}}>{children}</div>
);

export const Card = ({children, style, pad = 24}) => (
  <div
    style={{
      background: C.white,
      borderRadius: 22,
      border: `1px solid ${C.line}`,
      boxShadow: '0 18px 40px -28px rgba(15,23,42,0.35)',
      padding: pad,
      ...style,
    }}
  >
    {children}
  </div>
);

export const Gauge = ({value, width = 160, height = 8, soft}) => (
  <div style={{width, height, borderRadius: 999, background: soft ?? C.line, overflow: 'hidden'}}>
    <div
      style={{
        width: `${Math.max(2, Math.min(100, value))}%`,
        height: '100%',
        borderRadius: 999,
        background: value >= 80 ? C.red : value >= 55 ? C.amber : C.green,
      }}
    />
  </div>
);

export const StatusPill = ({value, size = 12, label}) => {
  const text = label ?? (value >= 80 ? 'Hampir penuh' : value >= 55 ? 'Setengah' : 'Masih lega');
  const bg = value >= 80 ? C.redSoft : value >= 55 ? C.amberSoft : C.greenSoft;
  const fg = value >= 80 ? '#B91C1C' : value >= 55 ? C.amberInk : C.greenDark;
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        padding: `${size * 0.32}px ${size * 0.7}px`,
        borderRadius: 999,
        background: bg,
        color: fg,
        fontSize: size,
        fontWeight: 700,
        whiteSpace: 'nowrap',
      }}
    >
      <span style={{width: size * 0.42, height: size * 0.42, borderRadius: 999, background: fg}} />
      {text}
    </div>
  );
};

// Ilustrasi tempat sampah dengan isi yang bisa dianimasikan (0–100).
export const Bin = ({fill = 0, width = 86, lid = true, accent = C.green, sensor = false, wave = 0}) => {
  const h = width * 1.32;
  const bodyTop = h * 0.2;
  const bodyH = h - bodyTop;
  const fillH = (bodyH * Math.max(0, Math.min(100, fill))) / 100;
  return (
    <svg width={width} height={h} viewBox={`0 0 ${width} ${h}`} style={{overflow: 'visible'}}>
      <defs>
        <clipPath id={`binclip-${Math.round(width)}-${Math.round(fill)}`}>
          <path d={`M${width * 0.13} ${bodyTop} h${width * 0.74} l${-width * 0.07} ${bodyH} h${-width * 0.6} Z`} />
        </clipPath>
      </defs>
      <path
        d={`M${width * 0.13} ${bodyTop} h${width * 0.74} l${-width * 0.07} ${bodyH} h${-width * 0.6} Z`}
        fill={C.white}
        stroke={C.ink}
        strokeWidth={width * 0.035}
        strokeLinejoin="round"
      />
      <g clipPath={`url(#binclip-${Math.round(width)}-${Math.round(fill)})`}>
        <rect x={0} y={bodyTop + bodyH - fillH} width={width} height={fillH} fill={accent} opacity={0.9} />
        <rect x={0} y={bodyTop + bodyH - fillH} width={width} height={fillH * 0.18} fill={C.greenDeep} opacity={0.18} />
      </g>
      {lid ? (
        <>
          <rect x={width * 0.08} y={bodyTop - h * 0.055} width={width * 0.84} height={h * 0.062} rx={h * 0.02} fill={C.ink} />
          <rect x={width * 0.34} y={bodyTop - h * 0.105} width={width * 0.32} height={h * 0.055} rx={h * 0.018} fill={C.ink} />
        </>
      ) : null}
      {sensor ? <circle cx={width * 0.5} cy={bodyTop - h * 0.135} r={width * 0.055} fill={C.blue} /> : null}
      {wave > 0 ? (
        <g opacity={wave}>
          <path d={`M${width * 0.5 - 26} ${h * 0.12} q26 18 52 0`} stroke={C.blue} strokeWidth={3} fill="none" strokeLinecap="round" />
          <path d={`M${width * 0.5 - 42} ${h * 0.12} q42 30 84 0`} stroke={C.blue} strokeWidth={3} fill="none" strokeLinecap="round" opacity={0.55} />
        </g>
      ) : null}
    </svg>
  );
};

export const SceneBg = ({children, tone = 'light', style}) => (
  <AbsoluteFill
    style={{
      background: tone === 'dark' ? 'linear-gradient(160deg,#0B1F16 0%,#10301F 55%,#0E2A1C 100%)' : `linear-gradient(180deg,#F7FAF7 0%,${C.paper} 60%,#E9F0EA 100%)`,
      fontFamily: FONT,
      ...style,
    }}
  >
    {children}
  </AbsoluteFill>
);

export const SimBadge = ({label = 'SIMULASI ALUR KERJA', note, tone = 'dark'}) => (
  <div
    style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: 12,
      padding: '9px 18px',
      borderRadius: 10,
      border: `1.5px dashed ${tone === 'dark' ? 'rgba(15,23,42,0.35)' : 'rgba(255,255,255,0.45)'}`,
      color: tone === 'dark' ? C.muted : 'rgba(255,255,255,0.85)',
      fontSize: 17,
      fontWeight: 700,
      letterSpacing: '0.08em',
    }}
  >
    <Icon name="CircleDashed" size={17} color="currentColor" />
    {label}
    {note ? <span style={{letterSpacing: 0, fontWeight: 500, opacity: 0.8}}>· {note}</span> : null}
  </div>
);

export const Kbd = ({children}) => <span style={{padding: '2px 8px', borderRadius: 6, background: C.slate, border: `1px solid ${C.line}`, fontSize: 15, fontWeight: 700}}>{children}</span>;
