import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog} from '../anim.js';
import {PartChip, Headline, Body, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

const NOW = [
  {icon: 'Map', label: 'Peta tiga titik', note: 'Lokasi dan persentase isi'},
  {icon: 'Camera', label: 'Lapor masalah', note: 'Foto, lokasi, kategori'},
  {icon: 'Bell', label: 'Notifikasi', note: 'Hampir penuh, status laporan'},
  {icon: 'BookOpen', label: 'Edukasi pemilahan', note: 'Organik, anorganik, B3'},
];

const NEXT = [
  {icon: 'Plus', label: 'Menambah jumlah tempat sampah', note: 'Memperluas titik di lokasi simulasi'},
  {icon: 'Bell', label: 'Notifikasi push', note: 'Peringatan tanpa membuka aplikasi'},
  {icon: 'Route', label: 'Rekomendasi rute angkut', note: 'Urutan rute dari data isi dan lokasi'},
  {icon: 'Gauge', label: 'Sensor tambahan', note: 'Sensor berat atau gas'},
  {icon: 'LineChart', label: 'Prediksi waktu penuh', note: 'Dari data historis tiap titik'},
];

export const Roadmap = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const nowOn = prog(f, c[0].from, 22);
  const nextOn = prog(f, c[0].from + 30, 22);
  const lastOn = prog(f, c[1].from, 22);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg,${C.paper} 0%,#E9F0EA 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 68}}>
        <PartChip tone="dark">Bagian 6 · Rencana pengembangan</PartChip>
      </div>
      <div style={{position: 'absolute', left: 110, top: 132, width: 1100}}>
        <Headline size={56}>Apa yang sudah ada,</Headline>
        <Headline size={56} color={C.greenDark}>dan apa yang direncanakan.</Headline>
      </div>

      <Card pad={26} style={{position: 'absolute', left: 110, top: 292, width: 700, height: 500, opacity: nowOn, transform: `translateY(${(1 - nowOn) * 20}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 40, height: 40, borderRadius: 12, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="CircleCheck" size={20} color={C.greenDark} />
          </div>
          <div>
            <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', color: C.greenDark}}>SUDAH TAMPIL DI MOCKUP</div>
            <div style={{fontSize: 24, fontWeight: 800, color: C.ink, marginTop: 2}}>Bagian yang didemonstrasikan</div>
          </div>
        </div>
        <div style={{marginTop: 18, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12}}>
          {NOW.map((n) => (
            <div key={n.label} style={{padding: '14px 14px', borderRadius: 16, background: '#F5F9F4', border: `1px solid ${C.line}`}}>
              <div style={{width: 34, height: 34, borderRadius: 10, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={n.icon} size={17} color={C.greenDark} />
              </div>
              <div style={{fontSize: 18, fontWeight: 800, color: C.ink, marginTop: 10, lineHeight: 1.25}}>{n.label}</div>
              <div style={{fontSize: 15, color: C.sub, fontWeight: 600, marginTop: 3, lineHeight: 1.4}}>{n.note}</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 14, display: 'flex', alignItems: 'center', gap: 9, fontSize: 15, fontWeight: 700, color: C.greenDark}}>
          <Icon name="Cpu" size={16} color={C.greenDark} />
          Prototipe alat dengan LoRaWAN
        </div>
      </Card>

      <Card pad={26} style={{position: 'absolute', left: 850, top: 292, width: 964, height: 500, opacity: nextOn, transform: `translateY(${(1 - nextOn) * 20}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 40, height: 40, borderRadius: 12, background: C.amberSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="Route" size={20} color={C.amberInk} />
          </div>
          <div>
            <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', color: C.amberInk}}>RENCANA PENGEMBANGAN</div>
            <div style={{fontSize: 24, fontWeight: 800, color: C.ink, marginTop: 2}}>Langkah berikutnya</div>
          </div>
        </div>
        <div style={{marginTop: 18, display: 'flex', flexDirection: 'column', gap: 10}}>
          {NEXT.map((n, i) => (
            <div
              key={n.label}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 12,
                padding: '11px 14px',
                borderRadius: 14,
                background: 'rgba(254,243,199,0.34)',
                border: `1px solid rgba(245,158,11,0.34)`,
                opacity: lastOn * 0.4 + nextOn * 0.6,
              }}
            >
              <div style={{width: 32, height: 32, borderRadius: 10, background: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={n.icon} size={16} color={C.amberInk} />
              </div>
              <div style={{flex: 1}}>
                <div style={{fontSize: 18, fontWeight: 800, color: C.ink}}>{n.label}</div>
                <div style={{fontSize: 15, color: C.sub, fontWeight: 600, marginTop: 1}}>{n.note}</div>
              </div>
              <div style={{fontSize: 13, fontWeight: 800, color: C.amberInk, opacity: 0.75}}>{`0${i + 1}`}</div>
            </div>
          ))}
        </div>
      </Card>
    </AbsoluteFill>
  );
};
