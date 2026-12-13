import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, pulse} from '../anim.js';
import {HomeScreen} from '../ui/AppScreens.jsx';
import {DemoScene, Wipe} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

const TapRipple = ({frame, start, x, y}) => {
  const t = prog(frame, start, 16);
  if (t <= 0 || t >= 1) return null;
  return (
    <div style={{position: 'absolute', left: x - 60, top: y - 60, width: 120, height: 120, borderRadius: 999, background: C.green, opacity: (1 - t) * 0.5, transform: `scale(${0.4 + t * 1.6})`}}>
      <div style={{position: 'absolute', inset: 34, borderRadius: 999, background: C.green, opacity: 0.9}} />
    </div>
  );
};

export const HomeDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const tap = c[4].from + 42;
  const picked = f >= c[3].from ? 'A' : null;
  const press = f >= tap && f < tap + 10 ? 1 - Math.abs(f - tap - 5) / 5 : 0;
  const ring1 = 0.6 + 0.4 * pulse(f, c[1].from, 40);
  const ring2 = 0.6 + 0.4 * pulse(f, c[2].from, 40);

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Beranda: kondisi sekitar dalam satu layar."
        sub="Warga membuka aplikasi, langsung melihat ringkasan tempat sampah di sekitar Danau Infinits."
        points={[
          {icon: 'Hand', label: 'Sapaan dan profil warga', note: 'Pengguna masuk sebagai warga sekitar kampus.', from: c[0].from, tone: 'green'},
          {icon: 'Gauge', label: 'Ringkasan kondisi', note: '3 tempat sampah terpantau, 1 hampir penuh.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'Clock', label: 'Jadwal angkut berikutnya', note: 'Informasi waktu angkut ditampilkan sejak awal.', from: c[2].from, tone: 'blue'},
          {icon: 'ListOrdered', label: 'Daftar terdekat', note: 'A 85% merah, B 62% kuning, C 24% hijau.', from: c[3].from, tone: 'red', highlight: true},
          {icon: 'Map', label: 'Menuju peta', note: 'Ketuk Lihat peta untuk membuka lokasi.', from: c[4].from, tone: 'green', highlight: true},
        ]}
        phone={<HomeScreen picked={picked} />}
      />
      {/* lapisan getaran ringkas */}
      <div style={{position: 'absolute', right: 236, top: 430, width: 360, height: 200, borderRadius: 24, border: `2px solid ${C.amber}`, opacity: ring1 * 0.55}} />
      <div style={{position: 'absolute', right: 246, top: 640, width: 340, height: 250, borderRadius: 24, border: `2px solid ${C.red}`, opacity: ring2 * 0.45}} />
      <TapRipple frame={f} start={tap} x={1437} y={861} />
      {press > 0 ? <div style={{position: 'absolute', right: 236, top: 830, width: 292, height: 52, borderRadius: 14, background: 'rgba(22,163,74,0.16)'}} /> : null}

      <div style={{position: 'absolute', left: 1080, top: 150, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, c[4].from + 40, 14)}}>
        <Icon name="MousePointerClick" size={18} color={C.greenDark} />
        <span style={{fontSize: 18, fontWeight: 800, color: C.greenDark}}>ketuk Lihat peta</span>
      </div>
      {/* transisi iris di akhir adegan */}
      <Wipe frame={f} start={scene.duration - 13} center={[1437, 800]} />
    </AbsoluteFill>
  );
};
