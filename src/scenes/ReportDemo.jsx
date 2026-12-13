import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {ReportScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';
import {Icon} from '../ui/Icon.jsx';

const TEXT = 'Sampah meluap sampai ke trotoar sejak pagi.';

export const ReportDemo = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;

  const photo = clamp01(prog(f, c[1].from + 6, 22));
  const catOn = f >= c[3].from;
  const typeStart = c[3].from + 44;
  const typedChars = Math.round(clamp01((f - typeStart) / 96) * TEXT.length);
  const tap = c[4].from + 62;
  const pressed = f >= tap && f < tap + 12 ? 1 - Math.abs(f - tap - 6) / 6 : 0;
  const success = clamp01(prog(f, tap + 8, 20));
  const banner = clamp01(prog(f, c[5].from, 18));

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,#F7FAF7 0%,${C.paper} 55%,#E7EFE9 100%)`}}>
      <DemoScene
        frame={f}
        part={4}
        kicker="Bagian 4 · Demonstrasi aplikasi"
        title="Lapor: dari warga ke petugas."
        sub="Satu laporan membawa foto, lokasi, kategori, dan deskripsi."
        points={[
          {icon: 'Camera', label: 'Foto kondisi', note: 'Memotret tumpukan di sekitar titik.', from: c[1].from, tone: 'green', highlight: true},
          {icon: 'MapPin', label: 'Lokasi otomatis', note: 'Terisi dari posisi saat ini, bisa diubah.', from: c[2].from, tone: 'blue'},
          {icon: 'ListChecks', label: 'Kategori masalah', note: 'Sampah menumpuk dipilih untuk laporan ini.', from: c[3].from, tone: 'amber', highlight: true},
          {icon: 'Send', label: 'Laporan terkirim', note: 'Nomor laporan dibuat, diteruskan ke petugas.', from: c[4].from, tone: 'green', highlight: true},
          {icon: 'Bell', label: 'Kabar saat selesai', note: 'Notifikasi setelah laporan ditangani.', from: c[5].from, tone: 'blue'},
        ]}
        phone={
          <ReportScreen
            photo={photo}
            typed={TEXT.slice(0, typedChars)}
            category={catOn ? 'menumpuk' : null}
            pressed={pressed}
            success={success}
            banner={banner}
          />
        }
      />

      <div style={{position: 'absolute', left: 110, bottom: 176, display: 'flex', alignItems: 'center', gap: 9, opacity: prog(f, c[1].from + 20, 14)}}>
        <Icon name="Camera" size={17} color={C.greenDark} />
        <span style={{fontSize: 18, fontWeight: 700, color: C.muted}}>Foto, lokasi, kategori, deskripsi, lalu kirim</span>
      </div>
    </AbsoluteFill>
  );
};
