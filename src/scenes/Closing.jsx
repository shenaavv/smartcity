import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, pulse} from '../anim.js';
import {Logo} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

export const Closing = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const t1 = prog(f, 0, 22);
  const t2 = prog(f, c[0].from + 10, 22);
  const t3 = prog(f, c[1].from + 10, 22);
  const t4 = prog(f, c[2].from, 24);
  const glow = pulse(f, c[2].from + 10, 60);

  return (
    <AbsoluteFill style={{background: 'linear-gradient(165deg,#0B1D15 0%,#123024 52%,#0A1810 100%)', fontFamily: FONT, color: C.white}}>
      <div style={{position: 'absolute', width: 1100, height: 1100, borderRadius: 999, left: 410, top: 130, background: 'radial-gradient(circle,rgba(102,227,154,0.16),rgba(102,227,154,0) 68%)', transform: `scale(${1 + glow * 0.06})`}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)`,
          backgroundSize: '80px 80px',
          maskImage: 'radial-gradient(ellipse at 50% 46%, black 18%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 46%, black 18%, transparent 72%)',
        }}
      />

      <div style={{position: 'absolute', left: 0, right: 0, top: 214, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: t1, transform: `translateY(${(1 - t1) * 18}px)`}}>
        <Logo size={74} wordColor={C.white} accent="#66E39A" />
        <div style={{marginTop: 26, fontSize: 18, fontWeight: 800, letterSpacing: '0.16em', color: 'rgba(255,255,255,0.55)'}}>GEMASTIK · SMART CITY · KELOMPOK 11</div>
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 424, textAlign: 'center', opacity: t2, transform: `translateY(${(1 - t2) * 16}px)`}}>
        <div style={{fontSize: 74, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.05}}>Kota lebih bersih,</div>
        <div style={{fontSize: 74, fontWeight: 800, letterSpacing: '-0.035em', lineHeight: 1.05, color: '#66E39A'}}>dimulai dari data.</div>
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 634, display: 'flex', justifyContent: 'center', gap: 18, opacity: t3, transform: `translateY(${(1 - t3) * 14}px)`}}>
        {[
          ['RadioTower', 'Pemantauan otomatis berbasis IoT'],
          ['Smartphone', 'Partisipasi warga lewat aplikasi'],
          ['Recycle', 'Pemilahan dan pengangkutan lebih tepat'],
        ].map(([icon, label]) => (
          <div key={label} style={{display: 'flex', alignItems: 'center', gap: 9, padding: '11px 18px', borderRadius: 999, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.14)'}}>
            <Icon name={icon} size={17} color="#8CF0B1" />
            <span style={{fontSize: 18, fontWeight: 700, color: 'rgba(255,255,255,0.85)'}}>{label}</span>
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, top: 730, textAlign: 'center', opacity: t4, transform: `translateY(${(1 - t4) * 14}px)`}}>
        <div style={{fontSize: 42, fontWeight: 800, letterSpacing: '-0.02em'}}>Terima kasih.</div>
        <div style={{marginTop: 10, fontSize: 20, fontWeight: 600, color: 'rgba(255,255,255,0.6)'}}>
          Kanafira Vanesha Putri · S. Farhan Baig · Adiwidya Budi Pratama
        </div>
      </div>
    </AbsoluteFill>
  );
};
