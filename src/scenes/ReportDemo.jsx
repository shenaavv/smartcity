import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {ReportScreen} from '../ui/AppScreens.jsx';
import {DemoScene} from '../ui/DemoLayout.jsx';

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
        sub="Satu laporan membawa foto, lokasi, kategori, dan deskripsi singkat, lalu diteruskan ke petugas."
        points={[
          {icon: 'Camera', label: 'Foto kondisi', note: 'Warga memotret tumpukan sampah di sekitar titik.', from: c[1].from, tone: 'green', highlight: true},
          {icon: 'MapPin', label: 'Lokasi otomatis', note: 'Lokasi terisi dari posisi saat ini dan masih bisa diubah.', from: c[2].from, tone: 'blue'},
          {icon: 'ListChecks', label: 'Kategori masalah', note: 'Sampah menumpuk, tempat sampah rusak, pembuangan liar, bau.', from: c[3].from, tone: 'amber', highlight: true},
          {icon: 'Send', label: 'Laporan terkirim', note: 'Nomor laporan dibuat, lalu diteruskan ke petugas.', from: c[4].from, tone: 'green', highlight: true},
          {icon: 'Bell', label: 'Kabar saat selesai', note: 'Warga menerima notifikasi setelah laporan ditangani.', from: c[5].from, tone: 'blue'},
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

      <div style={{position: 'absolute', right: 226, top: 178, width: 356, height: 168, borderRadius: 22, border: `2px solid ${C.green}`, opacity: photo > 0.4 ? 0.55 : 0.2}} />
      <div style={{position: 'absolute', right: 226, top: 480, width: 356, height: 110, borderRadius: 18, border: `2px solid ${C.amber}`, opacity: catOn ? 0.6 : 0.15}} />
      <div style={{position: 'absolute', right: 236, top: 820, width: 336, height: 56, borderRadius: 14, border: `2px solid ${C.green}`, opacity: 0.2 + pressed * 0.6}} />
      <div style={{position: 'absolute', right: 222, top: 72, width: 368, height: 74, borderRadius: 18, border: `2px solid ${C.green}`, opacity: banner * 0.7}} />
    </AbsoluteFill>
  );
};
