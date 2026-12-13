import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {HomeScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

// Posisi ketuk "Lihat peta" pada layar telepon (koordinat video 1920x1080).
const TAP = [1563, 498];

const TapRipple = ({frame, start, at}) => {
  const t = prog(frame, start, 16);
  if (t <= 0 || t >= 1) return null;
  return (
    <div style={{position: 'absolute', left: at[0] - 70, top: at[1] - 70, width: 140, height: 140, borderRadius: 999, pointerEvents: 'none'}}>
      <div style={{position: 'absolute', inset: 0, borderRadius: 999, background: C.green, opacity: (1 - t) * 0.35, transform: `scale(${0.3 + t * 1.3})`}} />
    </div>
  );
};

export const HomeDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const tap = c[4].from + 46;
  const picked = f >= c[3].from ? 'A' : null;
  const pressed = f >= tap && f < tap + 12 ? 1 - Math.abs(f - tap - 6) / 6 : 0;
  const ripple = clamp01(prog(f, tap, 18));

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Beranda: kondisi sekitar."
        sub="Ringkasan tempat sampah di sekitar Danau Infinits, langsung saat aplikasi dibuka."
        points={[
          {icon: 'Hand', label: 'Sapaan dan profil warga', note: 'Masuk sebagai warga sekitar kampus.', from: c[0].from, tone: 'green'},
          {icon: 'Gauge', label: 'Ringkasan kondisi', note: '3 terpantau, 1 hampir penuh.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'Clock', label: 'Jadwal angkut', note: 'Tampil sejak layar pertama.', from: c[2].from, tone: 'blue', highlight: true},
          {icon: 'ListOrdered', label: 'Daftar terdekat', note: 'A 85% merah, B 62%, C 24% hijau.', from: c[3].from, tone: 'red', highlight: true},
          {icon: 'Map', label: 'Menuju peta', note: 'Ketuk Lihat peta untuk membuka lokasi.', from: c[4].from, tone: 'green', highlight: true},
        ]}
        phone={<HomeScreen picked={picked} press={pressed} ripple={ripple} />}
      />

      <TapRipple frame={f} start={tap} at={TAP} />
      <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, tap + 6, 14)}}>
        <Icon name="MousePointerClick" size={18} color={C.greenDark} />
        <span style={{fontSize: 18, fontWeight: 800, color: C.greenDark}}>ketuk Lihat peta</span>
      </div>
    </AbsoluteFill>
  );
};
