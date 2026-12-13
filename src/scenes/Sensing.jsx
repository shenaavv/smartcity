import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, lerp, pulse, clamp01} from '../anim.js';
import {PartChip, Headline, Body, Card, Gauge} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

const EMPTY_CM = 72;
const FULL_CM = 14;

export const Sensing = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const intro = prog(f, 0, 22);

  // isi naik setelah cue 2 (semakin penuh -> jarak pendek)
  const rise = prog(f, c[2].from, 130);
  const fillPct = lerp(26, 85, rise);
  const dist = EMPTY_CM - ((EMPTY_CM - FULL_CM) * fillPct) / 100;
  const waves = 0.35 + 0.65 * pulse(f, c[1].from, 70) * 1;
  const formulaOn = prog(f, c[3].from, 22);
  const intervalOn = prog(f, c[4].from, 18);

  const bodyTop = 60;
  const bodyBottom = 480;
  const fillH = (420 * fillPct) / 100;
  const surface = bodyBottom - fillH;

  return (
    <AbsoluteFill style={{background: `linear-gradient(190deg,#0E1F17 0%,#13291E 46%,#0B1A12 100%)`, fontFamily: FONT, color: C.white}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 40%, black 20%, transparent 78%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 40%, black 20%, transparent 78%)',
        }}
      />
      <div style={{position: 'absolute', left: 110, top: 74}}>
        <PartChip tone="light">Bagian 3 · Cara alat mengukur</PartChip>
      </div>
      <div style={{position: 'absolute', left: 110, top: 146, width: 700}}>
        <div style={{fontSize: 60, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05}}>Dari jarak,</div>
        <div style={{fontSize: 60, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.05, color: '#66E39A'}}>menjadi persentase.</div>
        <Body size={22} style={{marginTop: 18, maxWidth: 640, color: 'rgba(255,255,255,0.72)'}}>
          Sensor mengukur jarak ke permukaan sampah. Makin pendek jaraknya, makin penuh tempat sampah.
        </Body>
      </div>

      {/* visual alat */}
      <div style={{position: 'absolute', left: 110, top: 368, width: 700, height: 520, opacity: intro}}>
        <svg width={700} height={520} viewBox="0 0 700 520">
          <defs>
            <linearGradient id="s-bin" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="rgba(255,255,255,0.10)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.03)" />
            </linearGradient>
            <linearGradient id="s-trash" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#D9C48E" />
              <stop offset="100%" stopColor="#A98F58" />
            </linearGradient>
            <clipPath id="s-clip">
              <path d="M250 60 h200 l-16 400 a22 22 0 0 1 -22 20 H288 a22 22 0 0 1 -22 -20 Z" />
            </clipPath>
          </defs>

          {/* badan */}
          <path d="M250 60 h200 l-16 400 a22 22 0 0 1 -22 20 H288 a22 22 0 0 1 -22 -20 Z" fill="url(#s-bin)" stroke="rgba(255,255,255,0.28)" strokeWidth="3" />
          <g clipPath="url(#s-clip)">
            <rect x={240} y={surface} width={220} height={480 - surface + 20} fill="url(#s-trash)" />
            <path d={`M240 ${surface} q110 -14 220 0`} fill="none" stroke="#8F7743" strokeWidth="3" />
          </g>

          {/* tutup & sensor */}
          <rect x={232} y={30} width={236} height={30} rx={10} fill="rgba(255,255,255,0.85)" />
          <rect x={300} y={-4} width={100} height={24} rx={8} fill="rgba(255,255,255,0.85)" />
          <g transform="translate(350 62)">
            <rect x={-26} y={-4} width={52} height={16} rx={5} fill={C.green} />
            <circle cx={-12} cy={4} r={4} fill="#0B1A12" />
            <circle cx={12} cy={4} r={4} fill="#0B1A12" />
          </g>

          {/* gelombang */}
          {[0, 1, 2, 3].map((k) => (
            <path
              key={k}
              d={`M${306 + k * 20} 84 q${44 + k * 12} ${30 + k * 18} ${88 - k * 8} 0`}
              stroke="#66E39A"
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              opacity={clamp01(waves - k * 0.16)}
            />
          ))}
          <path d="M350 66 V470" stroke="rgba(102,227,154,0.7)" strokeWidth={2.5} strokeDasharray="7 9" />

          {/* garis ukur */}
          <g>
            <path d="M560 78 V440" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
            <path d="M548 78 h24 M548 440 h24" stroke="rgba(255,255,255,0.4)" strokeWidth="2" />
            <path d={`M560 ${surface} h-16`} stroke="rgba(255,255,255,0.55)" strokeWidth="2" />
            <g transform="translate(576 250)">
              <rect x={0} y={-40} width={112} height={64} rx={12} fill="rgba(255,255,255,0.10)" stroke="rgba(255,255,255,0.24)" />
              <text x={56} y={-10} textAnchor="middle" fontSize="26" fontWeight="800" fill={C.white} fontFamily={FONT}>{Math.round(dist)} cm</text>
              <text x={56} y={10} textAnchor="middle" fontSize="12" fontWeight="700" fill="rgba(255,255,255,0.65)" fontFamily={FONT}>jarak sensor</text>
            </g>
          </g>

          {/* penanda permukaan */}
          <path d={`M240 ${surface} H600`} stroke="rgba(255,255,255,0.5)" strokeWidth="2" strokeDasharray="6 8" />
          <text x={612} y={surface + 6} fontSize="14" fontWeight="700" fill="rgba(255,255,255,0.7)" fontFamily={FONT}>permukaan</text>
        </svg>
      </div>

      {/* panel kanan */}
      <div style={{position: 'absolute', right: 110, top: 168, width: 830}}>
        <div style={{display: 'flex', gap: 16}}>
          <div style={{flex: 1, padding: '22px 24px', borderRadius: 24, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)'}}>
            <div style={{fontSize: 14, fontWeight: 800, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.55)'}}>JARAK TERBACA</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 8, marginTop: 6}}>
              <div style={{fontSize: 58, fontWeight: 800, letterSpacing: '-0.03em', fontVariantNumeric: 'tabular-nums'}}>{Math.round(dist)}</div>
              <div style={{fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>cm</div>
            </div>
            <div style={{marginTop: 10, display: 'flex', alignItems: 'center', gap: 7, fontSize: 15, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>
              <Icon name="ArrowDown" size={15} color="#66E39A" />
              permukaan naik, jarak turun
            </div>
          </div>
          <div style={{flex: 1, padding: '22px 24px', borderRadius: 24, background: 'rgba(102,227,154,0.12)', border: '1px solid rgba(102,227,154,0.4)'}}>
            <div style={{fontSize: 14, fontWeight: 800, letterSpacing: '0.1em', color: 'rgba(255,255,255,0.6)'}}>ISI TEMPAT SAMPAH</div>
            <div style={{display: 'flex', alignItems: 'baseline', gap: 6, marginTop: 6}}>
              <div style={{fontSize: 58, fontWeight: 800, letterSpacing: '-0.03em', color: fillPct >= 80 ? '#FCA5A5' : '#B7F7CB', fontVariantNumeric: 'tabular-nums'}}>{Math.round(fillPct)}</div>
              <div style={{fontSize: 24, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>%</div>
            </div>
            <div style={{marginTop: 12, height: 8, borderRadius: 999, background: 'rgba(255,255,255,0.16)', overflow: 'hidden'}}>
              <div style={{width: `${fillPct}%`, height: '100%', borderRadius: 999, background: fillPct >= 80 ? '#F87171' : fillPct >= 55 ? '#FBBF24' : '#66E39A'}} />
            </div>
          </div>
        </div>

        <div style={{marginTop: 16, padding: '20px 24px', borderRadius: 22, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.14)', opacity: formulaOn}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
            <Icon name="Sigma" size={18} color="#66E39A" />
            <div style={{fontSize: 15, fontWeight: 800, letterSpacing: '0.08em', color: 'rgba(255,255,255,0.6)'}}>RUMUS YANG DIPAKAI ESP32</div>
          </div>
          <div style={{marginTop: 12, fontSize: 27, fontWeight: 800, letterSpacing: '-0.01em'}}>
            isi = (1 − jarak / jarak penuh) × 100%
          </div>
          <div style={{display: 'flex', gap: 10, marginTop: 14}}>
            <div style={{flex: 1, padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.07)'}}>
              <div style={{fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.55)'}}>Saat kosong</div>
              <div style={{fontSize: 22, fontWeight: 800, marginTop: 2}}>± {EMPTY_CM} cm</div>
            </div>
            <div style={{flex: 1, padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.07)'}}>
              <div style={{fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.55)'}}>Saat penuh</div>
              <div style={{fontSize: 22, fontWeight: 800, marginTop: 2}}>± {FULL_CM} cm</div>
            </div>
            <div style={{flex: 1, padding: '10px 14px', borderRadius: 14, background: 'rgba(102,227,154,0.14)'}}>
              <div style={{fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>Contoh terukur</div>
              <div style={{fontSize: 22, fontWeight: 800, marginTop: 2}}>{Math.round(dist)} cm → {Math.round(fillPct)}%</div>
            </div>
          </div>
        </div>

        <div style={{marginTop: 16, display: 'flex', alignItems: 'center', gap: 14, opacity: intervalOn}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '10px 16px', borderRadius: 999, background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.2)', fontSize: 17, fontWeight: 800}}>
            <Icon name="Timer" size={18} color="#66E39A" />
            Pengukuran tiap 5 menit
          </div>
          <div style={{fontSize: 16, fontWeight: 600, color: 'rgba(255,255,255,0.6)'}}>
            Hasilnya estimasi, karena permukaan sampah tidak rata.
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
