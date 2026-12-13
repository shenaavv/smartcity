import React from 'react';
import {C, FONT, BINS} from '../theme.js';
import {Icon} from './Icon.jsx';
import {MiniMap} from './MiniMap.jsx';

const NAV = [
  {id: 'home', label: 'Beranda', icon: 'House'},
  {id: 'map', label: 'Peta', icon: 'Map'},
  {id: 'report', label: 'Lapor', icon: 'Plus'},
  {id: 'notif', label: 'Notifikasi', icon: 'Bell'},
  {id: 'edu', label: 'Edukasi', icon: 'BookOpen'},
];

const StatusBar = ({dark = false}) => (
  <div
    style={{
      height: 46,
      padding: '0 24px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      color: dark ? C.white : C.ink,
      fontSize: 14,
      fontWeight: 700,
    }}
  >
    <span>08.24</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
      <Icon name="Signal" size={15} />
      <Icon name="Wifi" size={15} />
      <Icon name="BatteryFull" size={18} />
    </div>
  </div>
);

const BottomNav = ({active}) => (
  <div
    style={{
      position: 'absolute',
      bottom: 0,
      left: 0,
      right: 0,
      height: 82,
      background: 'rgba(255,255,255,0.96)',
      borderTop: `1px solid ${C.line}`,
      display: 'flex',
      alignItems: 'center',
      paddingBottom: 10,
    }}
  >
    {NAV.map((n) => {
      const on = n.id === active;
      return (
        <div key={n.id} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4}}>
          <div
            style={{
              width: 34,
              height: 26,
              borderRadius: 999,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: on ? C.greenSoft : 'transparent',
            }}
          >
            <Icon name={n.icon} size={18} color={on ? C.greenDark : C.faint} strokeWidth={on ? 2.4 : 2} />
          </div>
          <span style={{fontSize: 9.5, fontWeight: on ? 800 : 600, color: on ? C.greenDark : C.faint}}>{n.label}</span>
        </div>
      );
    })}
  </div>
);

const ScreenHead = ({title, sub, right}) => (
  <div style={{padding: '4px 22px 12px', display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between'}}>
    <div>
      <div style={{fontSize: 24, fontWeight: 800, letterSpacing: '-0.02em', color: C.ink}}>{title}</div>
      {sub ? <div style={{fontSize: 11.5, color: C.sub, fontWeight: 600, marginTop: 2}}>{sub}</div> : null}
    </div>
    {right}
  </div>
);

export const HomeScreen = ({picked = null}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper}}>
    <StatusBar />
    <div style={{padding: '2px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div>
        <div style={{fontSize: 11.5, color: C.sub, fontWeight: 600}}>Selamat pagi,</div>
        <div style={{fontSize: 23, fontWeight: 800, letterSpacing: '-0.02em', color: C.ink}}>Raya</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{position: 'relative', width: 34, height: 34, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="Bell" size={16} color={C.muted} />
          <span style={{position: 'absolute', top: 7, right: 8, width: 7, height: 7, borderRadius: 999, background: C.red, border: `1.5px solid ${C.white}`}} />
        </div>
        <div style={{width: 34, height: 34, borderRadius: 999, background: C.greenSoft, color: C.greenDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800}}>R</div>
      </div>
    </div>

    {/* kartu ringkasan */}
    <div
      style={{
        margin: '14px 20px 0',
        borderRadius: 24,
        padding: '16px 18px 14px',
        background: `linear-gradient(140deg, ${C.greenDark} 0%, ${C.green} 62%, #34C46A 100%)`,
        color: C.white,
        position: 'relative',
        overflow: 'hidden',
        boxShadow: '0 22px 34px -24px rgba(20,83,45,0.9)',
      }}
    >
      <div style={{position: 'absolute', width: 150, height: 150, borderRadius: 999, background: 'rgba(255,255,255,0.10)', right: -40, top: -50}} />
      <div style={{position: 'absolute', width: 90, height: 90, borderRadius: 999, background: 'rgba(255,255,255,0.08)', right: 26, bottom: -46}} />
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative'}}>
        <div style={{flex: 1}}>
          <div style={{fontSize: 9.5, fontWeight: 800, letterSpacing: '0.12em', opacity: 0.82}}>STATUS DI SEKITARMU</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 7, marginTop: 4}}>
            <span style={{fontSize: 38, fontWeight: 800, letterSpacing: '-0.03em'}}>3</span>
            <span style={{fontSize: 11, fontWeight: 700, opacity: 0.9}}>tempat sampah</span>
          </div>
          <div style={{display: 'flex', gap: 6, marginTop: 8}}>
            <span style={{padding: '3px 9px', borderRadius: 999, background: 'rgba(255,255,255,0.22)', fontSize: 10, fontWeight: 800}}>1 hampir penuh</span>
            <span style={{padding: '3px 9px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', fontSize: 10, fontWeight: 700}}>2 masih lega</span>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 5, paddingTop: 4}}>
          {[24, 62, 85].map((v) => (
            <div key={v} style={{width: 15, height: 34, borderRadius: 5, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
              <div style={{width: '100%', height: `${v}%`, background: v >= 80 ? '#FCA5A5' : v >= 55 ? '#FDE68A' : C.white, borderRadius: 5}} />
            </div>
          ))}
        </div>
      </div>
      <div style={{marginTop: 12, paddingTop: 10, borderTop: '1px solid rgba(255,255,255,0.24)', display: 'flex', alignItems: 'center', gap: 7, position: 'relative'}}>
        <Icon name="Truck" size={14} color={C.white} />
        <span style={{fontSize: 10.5, fontWeight: 700}}>Jadwal angkut berikutnya hari ini, 16.00</span>
      </div>
    </div>

    <div style={{padding: '16px 22px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontSize: 15, fontWeight: 800, color: C.ink}}>Tempat sampah terdekat</div>
      <div style={{fontSize: 11, fontWeight: 700, color: C.greenDark}}>Semua</div>
    </div>

    <div style={{padding: '8px 20px 0', display: 'flex', flexDirection: 'column', gap: 8}}>
      {BINS.map((b) => {
        const sel = picked === b.id;
        return (
          <div
            key={b.id}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              padding: '10px 12px',
              borderRadius: 16,
              background: C.white,
              border: `1.5px solid ${sel ? C.green : C.line}`,
              boxShadow: sel ? '0 12px 24px -18px rgba(22,163,74,0.7)' : 'none',
            }}
          >
            <div style={{width: 34, height: 34, borderRadius: 11, background: b.fill >= 80 ? C.redSoft : b.fill >= 55 ? C.amberSoft : C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: b.fill >= 80 ? '#B91C1C' : b.fill >= 55 ? C.amberInk : C.greenDark}}>
              {b.id}
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 12.5, fontWeight: 800, color: C.ink}}>{b.name}</div>
              <div style={{fontSize: 10.5, color: C.sub, fontWeight: 600, marginTop: 1}}>{b.place} · {b.dist}</div>
              <div style={{marginTop: 5, width: '100%', height: 5, borderRadius: 999, background: C.line, overflow: 'hidden'}}>
                <div style={{width: `${b.fill}%`, height: '100%', borderRadius: 999, background: b.fill >= 80 ? C.red : b.fill >= 55 ? C.amber : C.green}} />
              </div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{fontSize: 17, fontWeight: 800, color: b.fill >= 80 ? '#B91C1C' : b.fill >= 55 ? C.amberInk : C.greenDark, fontVariantNumeric: 'tabular-nums'}}>{b.fill}%</div>
              <div style={{fontSize: 9, fontWeight: 700, color: C.sub}}>{b.fill >= 80 ? 'Hampir penuh' : b.fill >= 55 ? 'Setengah' : 'Masih lega'}</div>
            </div>
          </div>
        );
      })}
    </div>

    <div style={{padding: '14px 20px 0'}}>
      <div
        style={{
          height: 44,
          borderRadius: 14,
          background: C.white,
          border: `1.5px solid ${C.green}`,
          color: C.greenDark,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 8,
          fontSize: 14,
          fontWeight: 800,
        }}
      >
        <Icon name="Map" size={16} color={C.greenDark} />
        Lihat peta
      </div>
    </div>

    <BottomNav active="home" />
  </div>
);

const MetaRow = ({icon, label, value, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
    <Icon name={icon} size={14} color={C.sub} />
    <span style={{fontSize: 11, color: C.sub, fontWeight: 600}}>{label}</span>
    <span style={{flex: 1}} />
    <span style={{fontSize: 11.5, color, fontWeight: 800}}>{value}</span>
  </div>
);

export const MapScreen = ({selected = 'B', sheet = 1, pulse = 0}) => {
  const bin = BINS.find((b) => b.id === selected) ?? BINS[1];
  return (
    <div style={{position: 'absolute', inset: 0, background: C.slate}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <MiniMap
          width={392}
          pins={[
            {id: 'A', x: 210, y: 200, fill: 85},
            {id: 'B', x: 690, y: 330, fill: 62},
            {id: 'C', x: 430, y: 480, fill: 24},
          ]}
          selected={selected}
          style={{position: 'absolute', top: 96, left: -6}}
        />
      </div>
      <StatusBar />
      <div style={{position: 'absolute', top: 46, left: 0, right: 0, padding: '0 18px'}}>
        <div style={{height: 40, borderRadius: 13, background: 'rgba(255,255,255,0.96)', border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 8, padding: '0 12px', boxShadow: '0 10px 20px -16px rgba(15,23,42,0.5)'}}>
          <Icon name="Search" size={15} color={C.faint} />
          <span style={{fontSize: 12, color: C.faint, fontWeight: 600}}>Cari tempat sampah atau lokasi…</span>
        </div>
      </div>

      <div style={{position: 'absolute', right: 14, top: 148, display: 'flex', flexDirection: 'column', gap: 8}}>
        <div style={{width: 34, height: 34, borderRadius: 11, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px -12px rgba(15,23,42,0.6)'}}>
          <Icon name="LocateFixed" size={16} color={C.muted} />
        </div>
        <div style={{width: 34, height: 34, borderRadius: 11, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 16px -12px rgba(15,23,42,0.6)'}}>
          <Icon name="Satellite" size={16} color={C.muted} />
        </div>
      </div>

      <div style={{position: 'absolute', left: 14, top: 148, display: 'flex', flexDirection: 'column', gap: 5, padding: '8px 10px', borderRadius: 12, background: 'rgba(255,255,255,0.94)', border: `1px solid ${C.line}`}}>
        {[
          [C.green, 'Masih lega'],
          [C.amber, 'Setengah'],
          [C.red, 'Hampir penuh'],
        ].map(([col, label]) => (
          <div key={label} style={{display: 'flex', alignItems: 'center', gap: 6}}>
            <span style={{width: 8, height: 8, borderRadius: 999, background: col}} />
            <span style={{fontSize: 9.5, fontWeight: 700, color: C.muted}}>{label}</span>
          </div>
        ))}
      </div>

      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 82,
          background: C.white,
          borderTopLeftRadius: 26,
          borderTopRightRadius: 26,
          padding: '10px 20px 16px',
          boxShadow: '0 -20px 40px -30px rgba(15,23,42,0.6)',
          transform: `translateY(${(1 - sheet) * 250}px)`,
        }}
      >
        <div style={{width: 40, height: 4, borderRadius: 999, background: C.line, margin: '0 auto 10px'}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 38, height: 38, borderRadius: 12, background: bin.fill >= 80 ? C.redSoft : bin.fill >= 55 ? C.amberSoft : C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 800, color: bin.fill >= 80 ? '#B91C1C' : bin.fill >= 55 ? C.amberInk : C.greenDark}}>
            {bin.id}
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 14.5, fontWeight: 800, color: C.ink}}>{bin.name}</div>
            <div style={{fontSize: 10.5, color: C.sub, fontWeight: 600}}>{bin.place} · {bin.dist} dari kamu</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: 22, fontWeight: 800, color: bin.fill >= 80 ? '#B91C1C' : bin.fill >= 55 ? C.amberInk : C.greenDark}}>{bin.fill}%</div>
            <div style={{fontSize: 9, fontWeight: 700, color: C.sub}}>isi</div>
          </div>
        </div>
        <div style={{marginTop: 10, width: '100%', height: 6, borderRadius: 999, background: C.line, overflow: 'hidden'}}>
          <div style={{width: `${bin.fill}%`, height: '100%', borderRadius: 999, background: bin.fill >= 80 ? C.red : bin.fill >= 55 ? C.amber : C.green}} />
        </div>
        <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 7}}>
          <MetaRow icon="Radio" label="Status sensor" value={<span style={{color: C.greenDark}}>Aktif</span>} />
          <MetaRow icon="RefreshCw" label="Diperbarui" value="2 menit lalu" />
          <MetaRow icon="CalendarClock" label="Jadwal angkut" value="Hari ini, 16.00" />
        </div>
        <div style={{marginTop: 12, display: 'flex', gap: 8}}>
          <div style={{flex: 1, height: 40, borderRadius: 12, border: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: C.ink}}>
            <Icon name="Route" size={14} color={C.muted} /> Rute
          </div>
          <div style={{flex: 1, height: 40, borderRadius: 12, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6, fontSize: 12, fontWeight: 800, color: C.white}}>
            <Icon name="Camera" size={14} color={C.white} /> Lapor titik ini
          </div>
        </div>
      </div>
      <div style={{position: 'absolute', bottom: 82, left: 0, right: 0, height: 6, background: 'transparent'}} />
      <BottomNav active="map" />
    </div>
  );
};

const PhotoScene = () => (
  <svg width="100%" height="100%" viewBox="0 0 320 190" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="phSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CFE6F2" />
        <stop offset="100%" stopColor="#E8F3E6" />
      </linearGradient>
    </defs>
    <rect width="320" height="190" fill="url(#phSky)" />
    <path d="M0 118 Q70 104 140 116 T320 108 V190 H0 Z" fill="#BFD8B8" />
    <path d="M0 148 Q90 136 180 150 T320 142 V190 H0 Z" fill="#A9CCA1" />
    <g transform="translate(112 34)">
      <rect x="0" y="12" width="58" height="92" rx="8" fill="#2F6B4A" />
      <rect x="-5" y="4" width="68" height="12" rx="4" fill="#1F4733" />
      <g fill="#E4C86A">
        <circle cx="14" cy="8" r="9" />
        <circle cx="34" cy="2" r="11" />
        <circle cx="52" cy="9" r="8" />
      </g>
      <g fill="#D8B24E">
        <rect x="6" y="-6" width="16" height="10" rx="3" transform="rotate(-14 14 -1)" />
        <rect x="38" y="-12" width="14" height="9" rx="3" transform="rotate(12 45 -7)" />
      </g>
      <g fill="#8C9A8F">
        <rect x="8" y="24" width="12" height="18" rx="3" transform="rotate(-10 14 33)" />
        <rect x="36" y="22" width="10" height="20" rx="3" transform="rotate(8 41 32)" />
      </g>
      <g fill="#C9D6CB">
        <rect x="10" y="52" width="16" height="10" rx="3" />
        <rect x="32" y="56" width="18" height="9" rx="3" />
      </g>
      <path d="M0 104 q29 6 58 0 v8 h-58 Z" fill="#31694B" />
    </g>
    <g fill="#B8A98F">
      <circle cx="74" cy="150" r="4" />
      <circle cx="92" cy="162" r="3" />
      <circle cx="216" cy="152" r="4" />
      <circle cx="242" cy="164" r="3" />
    </g>
  </svg>
);

export const ReportScreen = ({photo = 0, typed = '', category = null, pressed = 0, success = 0, banner = 0}) => {
  const cats = [
    {id: 'menumpuk', label: 'Sampah menumpuk', icon: 'Trash2'},
    {id: 'rusak', label: 'Tempat sampah rusak', icon: 'Wrench'},
    {id: 'liar', label: 'Pembuangan liar', icon: 'TriangleAlert'},
    {id: 'bau', label: 'Bau menyengat', icon: 'Wind'},
  ];
  return (
    <div style={{position: 'absolute', inset: 0, background: C.paper}}>
      <StatusBar />
      <div style={{padding: '2px 20px 8px', display: 'flex', alignItems: 'center', gap: 10}}>
        <div style={{width: 30, height: 30, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="ChevronLeft" size={15} color={C.ink} />
        </div>
        <div>
          <div style={{fontSize: 18, fontWeight: 800, color: C.ink}}>Lapor masalah</div>
          <div style={{fontSize: 10, color: C.sub, fontWeight: 600}}>Laporan diteruskan ke petugas kebersihan</div>
        </div>
      </div>

      <div style={{padding: '0 20px'}}>
        <div style={{fontSize: 11, fontWeight: 800, color: C.muted, letterSpacing: '0.04em'}}>FOTO KONDISI</div>
        <div
          style={{
            marginTop: 6,
            height: 148,
            borderRadius: 16,
            overflow: 'hidden',
            border: photo > 0 ? `1.5px solid ${C.green}` : `1.6px dashed ${C.line}`,
            background: C.white,
            position: 'relative',
          }}
        >
          {photo > 0 ? (
            <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, photo)}}>
              <PhotoScene />
              <div style={{position: 'absolute', bottom: 8, left: 8, padding: '4px 8px', borderRadius: 8, background: 'rgba(15,23,42,0.72)', color: C.white, fontSize: 9.5, fontWeight: 700}}>
                IMG_2041 · Tepi timur Danau Infinits
              </div>
            </div>
          ) : (
            <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8}}>
              <div style={{width: 42, height: 42, borderRadius: 14, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name="Camera" size={20} color={C.greenDark} />
              </div>
              <div style={{fontSize: 12, fontWeight: 800, color: C.ink}}>Ambil atau unggah foto</div>
              <div style={{fontSize: 9.5, color: C.faint, fontWeight: 600}}>Maks. 3 foto · JPG atau PNG</div>
            </div>
          )}
        </div>

        <div style={{marginTop: 12, display: 'flex', alignItems: 'center', gap: 9, padding: '10px 12px', borderRadius: 14, background: C.white, border: `1px solid ${C.line}`}}>
          <Icon name="MapPin" size={16} color={C.greenDark} />
          <div style={{flex: 1}}>
            <div style={{fontSize: 11.5, fontWeight: 800, color: C.ink}}>Danau Infinits ITS · Tepi timur</div>
            <div style={{fontSize: 9.5, color: C.sub, fontWeight: 600}}>Lokasi saat ini</div>
          </div>
          <div style={{fontSize: 10.5, fontWeight: 800, color: C.greenDark}}>Ubah</div>
        </div>

        <div style={{marginTop: 12, fontSize: 11, fontWeight: 800, color: C.muted, letterSpacing: '0.04em'}}>KATEGORI MASALAH</div>
        <div style={{marginTop: 6, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 7}}>
          {cats.map((c) => {
            const on = category === c.id;
            return (
              <div
                key={c.id}
                style={{
                  height: 38,
                  borderRadius: 12,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 7,
                  padding: '0 9px',
                  background: on ? C.greenSoft : C.white,
                  border: `1.5px solid ${on ? C.green : C.line}`,
                }}
              >
                <Icon name={c.icon} size={13} color={on ? C.greenDark : C.faint} />
                <span style={{fontSize: 9.5, fontWeight: 800, color: on ? C.greenDeep : C.muted, lineHeight: 1.15}}>{c.label}</span>
              </div>
            );
          })}
        </div>

        <div style={{marginTop: 12, fontSize: 11, fontWeight: 800, color: C.muted, letterSpacing: '0.04em'}}>DESKRIPSI</div>
        <div style={{marginTop: 6, minHeight: 58, borderRadius: 14, background: C.white, border: `1.5px solid ${typed ? C.green : C.line}`, padding: '9px 11px', fontSize: 11, lineHeight: 1.45, color: typed ? C.ink : C.faint, fontWeight: 600}}>
          {typed || 'Ceritakan kondisi yang kamu temui…'}
          <span style={{display: 'inline-block', width: 1.4, height: 11, background: C.greenDark, marginLeft: 1, transform: 'translateY(1px)'}} />
        </div>

        <div
          style={{
            marginTop: 14,
            height: 46,
            borderRadius: 14,
            background: C.green,
            color: C.white,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 8,
            fontSize: 13.5,
            fontWeight: 800,
            transform: `scale(${1 - pressed * 0.035})`,
            boxShadow: '0 16px 26px -20px rgba(22,163,74,0.9)',
          }}
        >
          <Icon name="Send" size={15} color={C.white} />
          Kirim laporan
        </div>
      </div>

      {success > 0 ? (
        <div style={{position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.32)', opacity: Math.min(1, success * 1.6), display: 'flex', alignItems: 'flex-end'}}>
          <div style={{width: '100%', background: C.white, borderTopLeftRadius: 26, borderTopRightRadius: 26, padding: '18px 22px 26px', transform: `translateY(${(1 - success) * 220}px)`}}>
            <div style={{width: 46, height: 46, borderRadius: 999, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
              <Icon name="CircleCheck" size={24} color={C.greenDark} />
            </div>
            <div style={{marginTop: 10, textAlign: 'center', fontSize: 16, fontWeight: 800, color: C.ink}}>Laporan terkirim</div>
            <div style={{marginTop: 4, textAlign: 'center', fontSize: 11, color: C.sub, fontWeight: 600, lineHeight: 1.5}}>
              Nomor <b style={{color: C.ink}}>#A-1042</b> diteruskan ke petugas kebersihan. Kamu akan menerima kabar saat laporan selesai ditangani.
            </div>
          </div>
        </div>
      ) : null}

      {banner > 0 ? (
        <div style={{position: 'absolute', top: 8, left: 10, right: 10, transform: `translateY(${(banner - 1) * 90}px)`, opacity: Math.min(1, banner)}}>
          <div style={{borderRadius: 18, background: 'rgba(15,23,42,0.93)', padding: '9px 12px', display: 'flex', alignItems: 'center', gap: 9, boxShadow: '0 18px 30px -18px rgba(15,23,42,0.9)'}}>
            <div style={{width: 22, height: 22, borderRadius: 7, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="Trash2" size={12} color={C.white} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 10, fontWeight: 800, color: C.white}}>Laporan #A-1042 sudah ditangani</div>
              <div style={{fontSize: 9, color: 'rgba(255,255,255,0.72)', fontWeight: 600}}>Petugas membersihkan tumpukan · baru saja</div>
            </div>
          </div>
        </div>
      ) : null}
      <BottomNav active="report" />
    </div>
  );
};

const NOTIFS = [
  {icon: 'TriangleAlert', tone: 'red', title: 'Tempat Sampah A hampir penuh', body: 'Isi 85%. Pengangkutan dijadwalkan hari ini pukul 16.00.', time: '5 mnt'},
  {icon: 'CircleCheck', tone: 'green', title: 'Laporan #A-1023 selesai', body: 'Petugas telah membersihkan tumpukan di tepi danau.', time: '1 jam'},
  {icon: 'Truck', tone: 'blue', title: 'Jadwal pengangkutan', body: 'Truk sampah melewati Danau Infinits besok pukul 07.00.', time: '3 jam'},
  {icon: 'Recycle', tone: 'amber', title: 'Pengingat pemilahan', body: 'Pisahkan sampah organik dan anorganik sebelum dibuang.', time: 'Kemarin'},
];

export const NotifScreen = ({push = 0, revealed = 4}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper}}>
    <div
      style={{
        position: 'absolute',
        top: 10,
        left: 10,
        right: 10,
        transform: `translateY(${(push - 1) * 96}px)`,
        opacity: push,
        zIndex: 5,
      }}
    >
      <div style={{borderRadius: 18, background: 'rgba(15,23,42,0.94)', padding: '10px 12px', display: 'flex', alignItems: 'center', gap: 9, boxShadow: '0 18px 30px -18px rgba(15,23,42,0.9)'}}>
        <div style={{width: 24, height: 24, borderRadius: 7, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="Trash2" size={13} color={C.white} />
        </div>
        <div style={{flex: 1}}>
          <div style={{fontSize: 10.5, fontWeight: 800, color: C.white}}>Tempat Sampah A hampir penuh</div>
          <div style={{fontSize: 9, color: 'rgba(255,255,255,0.75)', fontWeight: 600}}>Isi 85% · diangkut hari ini 16.00</div>
        </div>
        <span style={{fontSize: 8.5, color: 'rgba(255,255,255,0.6)', fontWeight: 700}}>sekarang</span>
      </div>
    </div>
    <StatusBar />
    <ScreenHead title="Notifikasi" sub="Hari ini" right={<div style={{fontSize: 10.5, fontWeight: 800, color: C.greenDark}}>Tandai dibaca</div>} />
    <div style={{padding: '0 20px', display: 'flex', flexDirection: 'column', gap: 8, marginTop: 26}}>
      {NOTIFS.map((n, i) => {
        const bg = n.tone === 'red' ? C.redSoft : n.tone === 'green' ? C.greenSoft : n.tone === 'blue' ? C.blueSoft : C.amberSoft;
        const fg = n.tone === 'red' ? '#B91C1C' : n.tone === 'green' ? C.greenDark : n.tone === 'blue' ? C.blue : C.amberInk;
        const on = i < revealed;
        return (
          <div
            key={n.title}
            style={{
              display: 'flex',
              gap: 10,
              padding: '11px 12px',
              borderRadius: 16,
              background: C.white,
              border: `1px solid ${C.line}`,
              opacity: on ? 1 : 0,
              transform: `translateY(${on ? 0 : 14}px)`,
            }}
          >
            <div style={{width: 32, height: 32, borderRadius: 10, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icon name={n.icon} size={16} color={fg} />
            </div>
            <div style={{flex: 1}}>
              <div style={{display: 'flex', gap: 6, alignItems: 'baseline'}}>
                <div style={{fontSize: 11.5, fontWeight: 800, color: C.ink, flex: 1, lineHeight: 1.25}}>{n.title}</div>
                <span style={{fontSize: 9, color: C.faint, fontWeight: 700, whiteSpace: 'nowrap'}}>{n.time}</span>
              </div>
              <div style={{fontSize: 10, color: C.sub, fontWeight: 600, marginTop: 2, lineHeight: 1.4}}>{n.body}</div>
            </div>
          </div>
        );
      })}
    </div>
    <div style={{margin: '12px 20px 0', padding: '10px 12px', borderRadius: 14, background: '#EEF4EC', border: `1px dashed ${C.line}`, display: 'flex', gap: 8, alignItems: 'center'}}>
      <Icon name="Info" size={14} color={C.sub} />
      <div style={{fontSize: 9.5, color: C.sub, fontWeight: 600, lineHeight: 1.4}}>
        Peringatan dibuat otomatis ketika isi tempat sampah melewati ambang 80%.
      </div>
    </div>
    <BottomNav active="notif" />
  </div>
);

const EDU = [
  {
    id: 'organik',
    title: 'Organik',
    icon: 'Sprout',
    color: C.green,
    soft: C.greenSoft,
    ink: C.greenDark,
    items: ['Sisa makanan', 'Daun kering', 'Kulit buah'],
    note: 'Bisa diolah menjadi kompos.',
  },
  {
    id: 'anorganik',
    title: 'Anorganik',
    icon: 'Recycle',
    color: C.blue,
    soft: C.blueSoft,
    ink: '#1D4ED8',
    items: ['Plastik', 'Kertas', 'Kaleng & kaca'],
    note: 'Bersihkan lalu pisahkan untuk didaur ulang.',
  },
  {
    id: 'b3',
    title: 'B3 · bahan berbahaya',
    icon: 'TriangleAlert',
    color: C.amber,
    soft: C.amberSoft,
    ink: C.amberInk,
    items: ['Baterai', 'Lampu', 'Obat kedaluwarsa'],
    note: 'Jangan dicampur, serahkan ke titik khusus.',
  },
];

export const EduScreen = ({focus = null, drop = 0}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper}}>
    <StatusBar />
    <ScreenHead title="Edukasi" sub="Panduan pemilahan sampah" right={<div style={{width: 30, height: 30, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="BookOpen" size={15} color={C.muted} /></div>} />

    <div style={{padding: '0 18px', display: 'flex', flexDirection: 'column', gap: 9}}>
      {EDU.map((s, i) => {
        const on = focus === s.id;
        return (
          <div
            key={s.id}
            style={{
              borderRadius: 18,
              background: C.white,
              border: `1.5px solid ${on ? s.color : C.line}`,
              overflow: 'hidden',
              boxShadow: on ? `0 16px 28px -24px ${s.color}` : 'none',
            }}
          >
            <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '10px 12px', background: on ? s.soft : C.white}}>
              <div style={{width: 30, height: 30, borderRadius: 10, background: s.soft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={s.icon} size={15} color={s.ink} />
              </div>
              <div style={{flex: 1}}>
                <div style={{fontSize: 12.5, fontWeight: 800, color: C.ink}}>{s.title}</div>
                <div style={{fontSize: 9.5, color: C.sub, fontWeight: 600}}>{s.note}</div>
              </div>
              <Icon name="ChevronRight" size={14} color={C.faint} />
            </div>
            <div style={{display: 'flex', gap: 5, padding: '0 12px 11px'}}>
              {s.items.map((it, k) => (
                <div
                  key={it}
                  style={{
                    padding: '4px 8px',
                    borderRadius: 8,
                    background: i === 0 && drop > k * 0.5 ? s.soft : '#F1F5F1',
                    border: `1px solid ${i === 0 && drop > k * 0.5 ? s.color : C.line}`,
                    fontSize: 9,
                    fontWeight: 700,
                    color: i === 0 && drop > k * 0.5 ? s.ink : C.muted,
                  }}
                >
                  {it}
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>

    <div style={{margin: '12px 18px 0', padding: '11px 12px', borderRadius: 16, background: C.greenSoft, display: 'flex', gap: 9}}>
      <Icon name="Sparkles" size={15} color={C.greenDark} />
      <div style={{fontSize: 9.5, color: C.greenDeep, fontWeight: 600, lineHeight: 1.45}}>
        <b>Tahukah kamu?</b> Sampah yang sudah dipilah dari rumah membuat proses daur ulang lebih cepat dan mengurangi sampah yang berakhir di TPA.
      </div>
    </div>
    <BottomNav active="edu" />
  </div>
);

export const Phone = ({children, scale = 1}) => (
  <div style={{transform: `scale(${scale})`, transformOrigin: 'center'}}>
    <div
      style={{
        width: 414,
        padding: 11,
        borderRadius: 56,
        background: 'linear-gradient(160deg,#1F2A37,#0B1220)',
        boxShadow: '0 60px 90px -45px rgba(15,23,42,0.65), 0 0 0 1px rgba(255,255,255,0.10) inset',
      }}
    >
      <div style={{position: 'relative', width: 392, height: 845, borderRadius: 46, overflow: 'hidden', background: C.paper, fontFamily: FONT}}>
        {children}
        <div style={{position: 'absolute', top: 10, left: '50%', transform: 'translateX(-50%)', width: 104, height: 22, borderRadius: 999, background: '#0B1220', zIndex: 20}} />
      </div>
    </div>
  </div>
);
