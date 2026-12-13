import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {EduScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

export const EduDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const focus = f >= c[3].from ? 'b3' : f >= c[2].from ? 'anorganik' : f >= c[1].from ? 'organik' : null;
  const drop = clamp01(prog(f, c[1].from + 30, 50));

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Edukasi: memilah sebelum dibuang."
        sub="Tiga golongan sampah, dengan contoh yang dekat sehari-hari."
        points={[
          {icon: 'BookOpen', label: 'Panduan pemilahan', note: 'Tiga kartu golongan dalam satu layar.', from: c[0].from, tone: 'green'},
          {icon: 'Sprout', label: 'Organik', note: 'Sisa makanan, daun kering, kulit buah.', from: c[1].from, tone: 'green', highlight: true},
          {icon: 'Recycle', label: 'Anorganik', note: 'Plastik, kertas, kaleng, kaca.', from: c[2].from, tone: 'blue', highlight: true},
          {icon: 'TriangleAlert', label: 'B3', note: 'Baterai, lampu, obat kedaluwarsa.', from: c[3].from, tone: 'amber', highlight: true},
          {icon: 'Sparkles', label: 'Pesan penutup', note: 'Memilah mempercepat daur ulang.', from: c[4].from, tone: 'green'},
        ]}
        phone={<EduScreen focus={focus} drop={drop} />}
      />
      <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 9, opacity: prog(f, c[4].from, 16)}}>
        <Icon name="Sparkles" size={17} color={C.greenDark} />
        <span style={{fontSize: 18, fontWeight: 700, color: C.muted}}>Memilah dari rumah mempercepat daur ulang di TPS</span>
      </div>
    </AbsoluteFill>
  );
};
