import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, pulse, clamp01, lerp} from '../anim.js';
import {PartChip, Headline, Body} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

const LAYERS = [
  {
    id: 'device',
    no: '01',
    title: 'Lapisan perangkat',
    icon: 'Cpu',
    items: ['ESP32 DevKit V1', 'Sensor A02YYUW', '1 unit per tempat sampah'],
    note: 'Mengukur jarak ke permukaan sampah.',
  },
  {
    id: 'network',
    no: '02',
    title: 'Lapisan jaringan',
    icon: 'RadioTower',
    items: ['Modul LoRa pada node', 'Gateway LoRaWAN', 'Network server → MQTT'],
    note: 'Jangkauan lebih jauh, daya lebih hemat.',
    badge: 'LoRaWAN',
  },
  {
    id: 'platform',
    no: '03',
    title: 'Lapisan platform',
    icon: 'Cloud',
    items: ['Penyimpanan telemetri', 'Dasbor pemantauan', 'Rule chain ambang ≥ 80%'],
    note: 'ThingsBoard memeriksa ambang batas.',
  },
  {
    id: 'app',
    no: '04',
    title: 'Lapisan aplikasi',
    icon: 'Smartphone',
    items: ['PWA untuk warga', 'PWA untuk petugas', 'Dasbor pengelola'],
    note: 'Mengambil data lewat REST API.',
  },
];

const Connector = ({x1, x2, y, on, color = C.green, reverse = false}) => (
  <g>
    <path d={`M${x1} ${y} H${x2}`} stroke={C.line} strokeWidth="3" strokeDasharray="10 8" />
    <path d={`M${x1} ${y} H${lerp(x1, x2, on)}`} stroke={color} strokeWidth="3.5" strokeLinecap="round" opacity={0.75} />
    <circle cx={lerp(x1, x2, on)} cy={y} r={7} fill={color} opacity={on > 0.02 && on < 0.99 ? 1 : 0} />
    <path d={`M${x2 - 10} ${y - 7} l10 7 l-10 7`} fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" opacity={reverse ? 0 : 0.8} />
  </g>
);

export const Arch = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const intro = prog(f, 0, 24);
  const active = f >= c[3].from ? 'app' : f >= c[2].from ? 'platform' : f >= c[1].from ? 'network' : 'device';
  const p12 = clamp01(prog(f, c[1].from + 10, 40));
  const p23 = clamp01(prog(f, c[2].from + 10, 40));
  const p34 = clamp01(prog(f, c[3].from + 10, 40));
  const api = clamp01(prog(f, c[4].from + 10, 40));
  const rule = pulse(f, c[3].from + 34, 46);

  const X = [110, 560, 1010, 1460];
  const W = 390;

  return (
    <AbsoluteFill style={{background: `linear-gradient(170deg,${C.paper} 0%,#EAF1EC 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 68}}>
        <PartChip tone="dark">Bagian 3 · Arsitektur empat lapis</PartChip>
      </div>
      <div style={{position: 'absolute', left: 110, top: 132, width: 1200}}>
        <Headline size={56}>Empat lapis, satu alur data.</Headline>
        <Body size={22} style={{marginTop: 10, maxWidth: 1100}}>
          Data bergerak dari sensor di tempat sampah, melewati LoRaWAN, disimpan di ThingsBoard, lalu tampil di aplikasi.
        </Body>
      </div>

      <svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
        <Connector x1={X[0] + W + 18} x2={X[1] - 18} y={572} on={p12} />
        <Connector x1={X[1] + W + 18} x2={X[2] - 18} y={572} on={p23} />
        <Connector x1={X[2] + W + 18} x2={X[3] - 18} y={572} on={p34} />
        <path d={`M${X[3] + W / 2} 744 V800 H${X[2] + W / 2}`} stroke={C.blue} strokeWidth="3" strokeDasharray="9 8" fill="none" opacity={api * 0.9} />
        <path d={`M${X[2] + W / 2 + 14} 800 l-16 -8 v16 Z`} fill={C.blue} opacity={api} />
      </svg>

      <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 10, opacity: prog(f, c[4].from + 20, 20)}}>
        <Icon name="Route" size={18} color={C.blue} />
        <span style={{fontSize: 18, fontWeight: 700, color: C.blue}}>Aplikasi mengambil data dari ThingsBoard lewat REST API</span>
      </div>

      {LAYERS.map((l, i) => {
        const t = prog(f, 8 + i * 8, 22);
        const isHi = active === l.id;
        const hotCard = l.id === 'platform' && rule > 0.35;
        return (
          <div
            key={l.id}
            style={{
              position: 'absolute',
              left: X[i],
              top: 268,
              width: W,
              height: 470,
              borderRadius: 26,
              background: isHi ? C.white : 'rgba(255,255,255,0.72)',
              border: `1.5px solid ${isHi ? C.green : C.line}`,
              boxShadow: isHi ? '0 40px 60px -45px rgba(15,23,42,0.55)' : '0 24px 40px -40px rgba(15,23,42,0.4)',
              opacity: Math.max(0.35, intro) * (0.4 + t * 0.6),
              transform: `translateY(${(1 - t) * 24}px)`,
              padding: '22px 22px 20px',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
              <div style={{fontSize: 15, fontWeight: 800, color: isHi ? C.greenDark : C.faint, letterSpacing: '0.1em'}}>{l.no}</div>
              <div style={{flex: 1}} />
              {l.badge ? (
                <div style={{padding: '4px 10px', borderRadius: 999, background: C.greenSoft, color: C.greenDeep, fontSize: 12, fontWeight: 800, border: `1px solid ${C.green}`}}>
                  {l.badge}
                </div>
              ) : null}
            </div>
            <div style={{width: 56, height: 56, borderRadius: 16, background: isHi ? C.greenSoft : '#F1F6F1', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 12}}>
              <Icon name={l.icon} size={28} color={isHi ? C.greenDark : C.muted} />
            </div>
            <div style={{fontSize: 25, fontWeight: 800, color: C.ink, marginTop: 14, letterSpacing: '-0.02em', lineHeight: 1.15}}>{l.title}</div>
            <div style={{marginTop: 16, display: 'flex', flexDirection: 'column', gap: 9}}>
              {l.items.map((it) => {
                const hot = l.id === 'platform' && it.startsWith('Rule chain') && rule > 0.35;
                return (
                  <div key={it} style={{display: 'flex', alignItems: 'flex-start', gap: 8}}>
                    <span style={{width: 6, height: 6, borderRadius: 999, background: hot ? C.red : isHi ? C.green : C.faint, marginTop: 8, flexShrink: 0}} />
                    <span style={{fontSize: 17, fontWeight: 600, color: hot ? '#B91C1C' : C.muted, lineHeight: 1.4}}>{it}</span>
                  </div>
                );
              })}
              {l.id === 'platform' ? (
                <div style={{alignSelf: 'flex-start', marginTop: 2, padding: '5px 9px', borderRadius: 9, background: hotCard ? C.redSoft : '#F1F5F1', border: `1px solid ${hotCard ? C.red : C.line}`, fontSize: 13, fontWeight: 800, color: hotCard ? '#B91C1C' : C.sub}}>
                  ≥ 80% → peringatan
                </div>
              ) : null}
            </div>
            <div style={{position: 'absolute', left: 22, right: 22, bottom: 18, paddingTop: 10, borderTop: `1px solid ${C.line}`}}>
              <div style={{fontSize: 14, fontWeight: 600, color: C.faint, lineHeight: 1.4}}>{l.note}</div>
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};
