import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {MapScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

export const MapDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const pageIn = prog(f, 0, 14);
  const sheet = clamp01(prog(f, c[0].from + 40, 22));
  const pin = prog(f, c[0].from, 30);
  const btn = prog(f, c[2].from, 18);
  const tap = c[3].from + 46;
  const ring = prog(f, c[1].from + 30, 20);

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Peta: lokasi dan status tiap titik."
        sub="Peta memperlihatkan tiga titik di sekitar danau, dengan warna yang mengikuti tingkat isi."
        points={[
          {icon: 'Map', label: 'Titik tempat sampah', note: 'Tiga titik di tepi Danau Infinits, dengan persentase isi.', from: c[0].from, tone: 'green'},
          {icon: 'Hand', label: 'Memilih satu titik', note: 'Lembar informasi naik dari bawah layar.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'Gauge', label: 'Detail kondisi', note: 'Isi 62%, sensor aktif, diperbarui 2 menit lalu.', from: c[2].from, tone: 'blue'},
          {icon: 'Route', label: 'Aksi lanjutan', note: 'Buka rute menuju titik, atau laporkan masalah di titik itu.', from: c[3].from, tone: 'red', highlight: true},
        ]}
        phone={
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - pageIn) * 392}px)`}}>
            <MapScreen selected="B" sheet={sheet} />
          </div>
        }
      />

      <div style={{position: 'absolute', right: 214, top: 300, width: 340, height: 240, borderRadius: 24, border: `2px solid ${C.amber}`, opacity: pin * 0.5}} />
      <div style={{position: 'absolute', right: 232, top: 640, width: 360, height: 250, borderRadius: 26, border: `2px solid ${C.blue}`, opacity: ring * 0.55}} />
      <div style={{position: 'absolute', right: 232, top: 862, width: 360, height: 56, borderRadius: 14, border: `2px solid ${C.red}`, opacity: btn * 0.7}} />

      <div style={{position: 'absolute', right: 210, top: 60, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, c[0].from + 20, 14)}}>
        <span style={{padding: '6px 12px', borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, fontSize: 15, fontWeight: 800, color: C.muted}}>
          {sheet > 0.5 ? 'Tempat Sampah B · 62%' : 'memilih titik'}
        </span>
      </div>

      {tap > 0 && f >= tap && f < tap + 22 ? (
        <div style={{position: 'absolute', right: 252, top: 880, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, tap, 8)}}>
          <Icon name="MousePointerClick" size={18} color={C.red} />
          <span style={{fontSize: 17, fontWeight: 800, color: C.red}}>ketuk Lapor titik ini</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
