import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {NotifScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';

export const NotifDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const push = clamp01(prog(f, 6, 16));
  const revealed = f >= c[1].from + 10 ? 4 : f >= c[0].from + 10 ? 3 : 2;

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Notifikasi: kabar yang perlu ditindak."
        sub="Peringatan dibuat otomatis dari ambang batas, ditambah kabar status laporan dan pengingat pemilahan."
        points={[
          {icon: 'Bell', label: 'Peringatan masuk', note: 'Muncul sebagai notifikasi saat isi melewati 80%.', from: c[0].from, tone: 'red', highlight: true},
          {icon: 'TriangleAlert', label: 'Hampir penuh', note: 'Tempat Sampah A 85%, angkut hari ini pukul 16.00.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'CircleCheck', label: 'Laporan selesai', note: 'Petugas sudah membersihkan, warga diberi kabar.', from: c[2].from, tone: 'green'},
          {icon: 'CalendarClock', label: 'Jadwal dan pengingat', note: 'Jadwal angkut besok 07.00 dan pengingat memilah.', from: c[3].from, tone: 'blue'},
        ]}
        phone={
          <div style={{position: 'absolute', inset: 0}}>
            <NotifScreen push={push} revealed={revealed} />
          </div>
        }
      />
      <div style={{position: 'absolute', right: 222, top: 72, width: 368, height: 76, borderRadius: 18, border: `2px solid ${C.green}`, opacity: push * 0.7}} />
      <div style={{position: 'absolute', right: 226, top: 188, width: 356, height: 108, borderRadius: 18, border: `2px solid ${C.red}`, opacity: f >= c[1].from ? 0.55 : 0.12}} />
      <div style={{position: 'absolute', right: 226, top: 408, width: 356, height: 92, borderRadius: 18, border: `2px solid ${C.green}`, opacity: f >= c[2].from ? 0.5 : 0.12}} />
    </AbsoluteFill>
  );
};
