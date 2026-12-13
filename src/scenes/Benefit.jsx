import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, clamp01} from '../anim.js';
import {PartChip, Headline, Body, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

const GROUPS = [
  {
    id: 'warga',
    who: 'Masyarakat',
    kicker: 'WARGA',
    icon: 'Users',
    accent: C.green,
    soft: C.greenSoft,
    ink: C.greenDark,
    items: [
      'Melihat lokasi dan kondisi tempat sampah di sekitar',
      'Mengirim laporan masalah sampah dengan foto',
      'Belajar memilah lewat panduan tiga golongan',
      'Mencatat setoran dan poin (sesuai proposal)',
    ],
  },
  {
    id: 'petugas',
    who: 'Petugas kebersihan',
    kicker: 'PETUGAS',
    icon: 'Truck',
    accent: C.blue,
    soft: C.blueSoft,
    ink: '#1D4ED8',
    items: [
      'Menerima peringatan tempat sampah hampir penuh',
      'Melihat daftar prioritas pengangkutan',
      'Menindaklanjuti laporan warga',
      'Memverifikasi setoran (sesuai proposal)',
    ],
  },
  {
    id: 'pengelola',
    who: 'Pengelola dan DLH',
    kicker: 'PENGELOLA',
    icon: 'Building2',
    accent: C.amber,
    soft: C.amberSoft,
    ink: C.amberInk,
    items: [
      'Memantau kondisi tempat sampah dari dasbor',
      'Mengevaluasi kegiatan pengangkutan',
      'Menyusun kebijakan berbasis data',
      'Melihat rekap laporan warga',
    ],
  },
];

export const Benefit = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const noteOn = prog(f, c[3].from, 22);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg,${C.paper} 0%,#E9F0EA 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 68}}>
        <PartChip tone="dark">Bagian 6 · Manfaat</PartChip>
      </div>
      <div style={{position: 'absolute', left: 110, top: 132, width: 1000}}>
        <Headline size={56}>Manfaat untuk tiga pihak.</Headline>
        <Body size={22} style={{marginTop: 10, maxWidth: 980}}>
          Satu sistem data, dipakai oleh warga, petugas kebersihan, dan pengelola.
        </Body>
      </div>

      <div style={{position: 'absolute', left: 110, top: 288, display: 'flex', gap: 24}}>
        {GROUPS.map((g, i) => {
          const t = prog(f, c[Math.min(i, 2)].from + i * 8, 22);
          return (
            <Card
              key={g.id}
              pad={26}
              style={{
                width: 552,
                height: 470,
                opacity: 0.15 + t * 0.85,
                transform: `translateY(${(1 - t) * 24}px)`,
                borderColor: t > 0.6 ? g.accent : C.line,
              }}
            >
              <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
                <div style={{width: 54, height: 54, borderRadius: 16, background: g.soft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icon name={g.icon} size={26} color={g.ink} />
                </div>
                <div>
                  <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '0.12em', color: g.ink}}>{g.kicker}</div>
                  <div style={{fontSize: 25, fontWeight: 800, color: C.ink, marginTop: 2, letterSpacing: '-0.02em'}}>{g.who}</div>
                </div>
              </div>
              <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 12}}>
                {g.items.map((it) => (
                  <div key={it} style={{display: 'flex', alignItems: 'flex-start', gap: 9}}>
                    <div style={{width: 20, height: 20, borderRadius: 999, background: g.soft, display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: 2, flexShrink: 0}}>
                      <Icon name="Check" size={12} color={g.ink} strokeWidth={3} />
                    </div>
                    <span style={{fontSize: 19, fontWeight: 600, color: C.muted, lineHeight: 1.45}}>{it}</span>
                  </div>
                ))}
              </div>
            </Card>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 110,
          bottom: 150,
          width: 1704,
          padding: '18px 22px',
          borderRadius: 18,
          background: 'rgba(255,255,255,0.92)',
          border: `1.5px dashed ${C.line}`,
          display: 'flex',
          alignItems: 'center',
          gap: 14,
          opacity: noteOn,
          transform: `translateY(${(1 - noteOn) * 16}px)`,
        }}
      >
        <div style={{padding: '5px 11px', borderRadius: 999, background: '#EEF2EE', border: `1px solid ${C.line}`, fontSize: 14, fontWeight: 800, color: C.muted, letterSpacing: '0.06em'}}>CATATAN</div>
        <div style={{fontSize: 19, fontWeight: 600, color: C.muted, lineHeight: 1.45}}>
          Fitur setoran dan poin, daftar prioritas petugas, serta dasbor pengelola tercantum pada proposal, tetapi belum ditampilkan pada mockup ini.
          Video ini menunjukkan bagian yang sudah dibuat sebagai mockup.
        </div>
      </div>
    </AbsoluteFill>
  );
};
