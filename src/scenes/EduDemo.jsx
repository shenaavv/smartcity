import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {EduScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';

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
        sub="Panduan singkat tiga golongan sampah, dengan contoh yang dekat dengan kehidupan sehari-hari."
        points={[
          {icon: 'BookOpen', label: 'Panduan pemilahan', note: 'Tiga kartu golongan sampah dalam satu layar.', from: c[0].from, tone: 'green'},
          {icon: 'Sprout', label: 'Organik', note: 'Sisa makanan, daun kering, kulit buah: jadi kompos.', from: c[1].from, tone: 'green', highlight: true},
          {icon: 'Recycle', label: 'Anorganik', note: 'Plastik, kertas, kaleng, kaca: bersihkan lalu pisahkan.', from: c[2].from, tone: 'blue', highlight: true},
          {icon: 'TriangleAlert', label: 'B3', note: 'Baterai, lampu, obat kedaluwarsa: serahkan ke titik khusus.', from: c[3].from, tone: 'amber', highlight: true},
          {icon: 'Sparkles', label: 'Pesan penutup', note: 'Memilah dari rumah mempercepat daur ulang dan mengurangi TPA.', from: c[4].from, tone: 'green'},
        ]}
        phone={<EduScreen focus={focus} drop={drop} />}
      />
      <div style={{position: 'absolute', right: 226, top: 194, width: 356, height: 128, borderRadius: 20, border: `2px solid ${C.green}`, opacity: focus === 'organik' ? 0.55 : 0.12}} />
      <div style={{position: 'absolute', right: 226, top: 334, width: 356, height: 128, borderRadius: 20, border: `2px solid ${C.blue}`, opacity: focus === 'anorganik' ? 0.55 : 0.12}} />
      <div style={{position: 'absolute', right: 226, top: 474, width: 356, height: 128, borderRadius: 20, border: `2px solid ${C.amber}`, opacity: focus === 'b3' ? 0.55 : 0.12}} />
    </AbsoluteFill>
  );
};
