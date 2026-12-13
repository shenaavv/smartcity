import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {NotifScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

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
        title="Notifikasi: kabar yang penting."
        sub="Peringatan dari ambang batas, ditambah status laporan dan pengingat."
        points={[
          {icon: 'Bell', label: 'Peringatan masuk', note: 'Muncul saat isi melewati 80%.', from: c[0].from, tone: 'red', highlight: true},
          {icon: 'TriangleAlert', label: 'Hampir penuh', note: 'Tempat Sampah A 85%, angkut 16.00.', from: c[1].from, tone: 'amber', highlight: true},
          {icon: 'CircleCheck', label: 'Laporan selesai', note: 'Petugas sudah membersihkan tumpukan.', from: c[2].from, tone: 'green'},
          {icon: 'CalendarClock', label: 'Jadwal dan pengingat', note: 'Angkut besok 07.00, pengingat memilah.', from: c[3].from, tone: 'blue'},
        ]}
        phone={
          <div style={{position: 'absolute', inset: 0}}>
            <NotifScreen push={push} revealed={revealed} />
          </div>
        }
      />
      <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 9, opacity: prog(f, c[0].from + 10, 14)}}>
        <Icon name="Bell" size={17} color={C.amberInk} />
        <span style={{fontSize: 18, fontWeight: 700, color: C.muted}}>Peringatan otomatis dari ambang 80% di ThingsBoard</span>
      </div>
    </AbsoluteFill>
  );
};
