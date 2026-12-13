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
  const tap = c[3].from + 46;

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Peta: lokasi dan status."
        sub="Tiga titik di tepi danau, warna mengikuti tingkat isi."
        points={[
          {icon: 'Map', label: 'Titik tempat sampah', note: 'Tiga titik dengan persentase isinya.', from: c[0].from, tone: 'green'},
          {icon: 'Hand', label: 'Memilih satu titik', note: 'Lembar informasi naik dari bawah layar.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'Gauge', label: 'Detail kondisi', note: 'Isi 62%, sensor aktif, 2 menit lalu.', from: c[2].from, tone: 'blue', highlight: true},
          {icon: 'Route', label: 'Aksi lanjutan', note: 'Buka rute atau laporkan titik ini.', from: c[3].from, tone: 'red', highlight: true},
        ]}
        phone={
          <div style={{position: 'absolute', inset: 0, transform: `translateX(${(1 - pageIn) * 392}px)`}}>
            <MapScreen selected="B" sheet={sheet} />
          </div>
        }
      />

      <div style={{position: 'absolute', right: 210, top: 60, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, c[0].from + 20, 14)}}>
        <span style={{padding: '6px 12px', borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, fontSize: 15, fontWeight: 800, color: C.muted}}>
          {sheet > 0.5 ? 'Tempat Sampah B · 62%' : 'memilih titik'}
        </span>
      </div>

      {f >= tap && f < tap + 26 ? (
        <div style={{position: 'absolute', right: 150, top: 760, display: 'flex', alignItems: 'center', gap: 8, opacity: prog(f, tap, 8)}}>
          <Icon name="MousePointerClick" size={18} color={C.red} />
          <span style={{fontSize: 17, fontWeight: 800, color: C.red}}>ketuk Lapor titik ini</span>
        </div>
      ) : null}
    </AbsoluteFill>
  );
};
