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
  <div style={{height: 44, padding: '0 22px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', color: dark ? C.white : C.ink, fontSize: 13, fontWeight: 700}}>
    <span>08.24</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 5}}>
      <Icon name="Signal" size={14} />
      <Icon name="Wifi" size={14} />
      <Icon name="BatteryFull" size={17} />
    </div>
  </div>
);

const BottomNav = ({active}) => (
  <div style={{position: 'absolute', bottom: 0, left: 0, right: 0, height: 74, background: 'rgba(255,255,255,0.97)', borderTop: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', paddingBottom: 8}}>
    {NAV.map((n) => {
      const on = n.id === active;
      return (
        <div key={n.id} style={{flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3}}>
          <div style={{width: 32, height: 24, borderRadius: 999, display: 'flex', alignItems: 'center', justifyContent: 'center', background: on ? C.greenSoft : 'transparent'}}>
            <Icon name={n.icon} size={17} color={on ? C.greenDark : C.faint} strokeWidth={on ? 2.4 : 2} />
          </div>
          <span style={{fontSize: 9, fontWeight: on ? 800 : 600, color: on ? C.greenDark : C.faint}}>{n.label}</span>
        </div>
      );
    })}
  </div>
);

const Head = ({title, sub, right, onBack}) => (
  <div style={{padding: '0 20px 8px', display: 'flex', alignItems: 'center', gap: 9}}>
    {onBack ? (
      <div style={{width: 28, height: 28, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <Icon name="ChevronLeft" size={14} color={C.ink} />
      </div>
    ) : null}
    <div style={{flex: 1}}>
      <div style={{fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: C.ink}}>{title}</div>
      {sub ? <div style={{fontSize: 10, color: C.sub, fontWeight: 600, marginTop: 1}}>{sub}</div> : null}
    </div>
    {right}
  </div>
);

const Bar = ({value, h = 4}) => (
  <div style={{width: '100%', height: h, borderRadius: 999, background: C.line, overflow: 'hidden'}}>
    <div style={{width: `${Math.max(2, value)}%`, height: '100%', borderRadius: 999, background: value >= 80 ? C.red : value >= 55 ? C.amber : C.green}} />
  </div>
);

const Pill = ({value, size = 9}) => {
  const bg = value >= 80 ? C.redSoft : value >= 55 ? C.amberSoft : C.greenSoft;
  const fg = value >= 80 ? '#B91C1C' : value >= 55 ? C.amberInk : C.greenDark;
  const label = value >= 80 ? 'Hampir penuh' : value >= 55 ? 'Setengah' : 'Masih lega';
  return <span style={{padding: `${size * 0.3}px ${size * 0.65}px`, borderRadius: 999, background: bg, color: fg, fontSize: size, fontWeight: 800, whiteSpace: 'nowrap'}}>{label}</span>;
};

export const HomeScreen = ({picked = null, press = 0, ripple = 0}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper, display: 'flex', flexDirection: 'column'}}>
    <StatusBar />
    <div style={{padding: '0 20px', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div>
        <div style={{fontSize: 10.5, color: C.sub, fontWeight: 600}}>Selamat pagi,</div>
        <div style={{fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: C.ink}}>Nadia</div>
      </div>
      <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
        <div style={{position: 'relative', width: 30, height: 30, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="Bell" size={15} color={C.muted} />
          <span style={{position: 'absolute', top: 6, right: 7, width: 6, height: 6, borderRadius: 999, background: C.red, border: `1.5px solid ${C.white}`}} />
        </div>
        <div style={{width: 30, height: 30, borderRadius: 999, background: C.greenSoft, color: C.greenDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800}}>N</div>
      </div>
    </div>

    <div style={{margin: '12px 16px 0', borderRadius: 20, padding: '13px 14px 11px', background: `linear-gradient(140deg, ${C.greenDark} 0%, ${C.green} 62%, #34C46A 100%)`, color: C.white, position: 'relative', overflow: 'hidden', boxShadow: '0 20px 30px -24px rgba(20,83,45,0.9)'}}>
      <div style={{position: 'absolute', width: 120, height: 120, borderRadius: 999, background: 'rgba(255,255,255,0.10)', right: -34, top: -44}} />
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', position: 'relative'}}>
        <div>
          <div style={{fontSize: 8.5, fontWeight: 800, letterSpacing: '0.12em', opacity: 0.85}}>STATUS DI SEKITARMU</div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 5, marginTop: 2}}>
            <span style={{fontSize: 30, fontWeight: 800, letterSpacing: '-0.03em'}}>3</span>
            <span style={{fontSize: 10, fontWeight: 700, opacity: 0.92}}>tempat sampah</span>
          </div>
          <div style={{display: 'flex', gap: 5, marginTop: 6}}>
            <span style={{padding: '2px 7px', borderRadius: 999, background: 'rgba(255,255,255,0.22)', fontSize: 9, fontWeight: 800}}>1 hampir penuh</span>
            <span style={{padding: '2px 7px', borderRadius: 999, background: 'rgba(255,255,255,0.16)', fontSize: 9, fontWeight: 700}}>2 masih lega</span>
          </div>
        </div>
        <div style={{display: 'flex', alignItems: 'flex-end', gap: 4, paddingTop: 2}}>
          {[24, 62, 85].map((v) => (
            <div key={v} style={{width: 12, height: 30, borderRadius: 4, background: 'rgba(255,255,255,0.22)', display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
              <div style={{width: '100%', height: `${v}%`, background: v >= 80 ? '#FCA5A5' : v >= 55 ? '#FDE68A' : C.white, borderRadius: 4}} />
            </div>
          ))}
        </div>
      </div>
      <div style={{marginTop: 9, paddingTop: 8, borderTop: '1px solid rgba(255,255,255,0.24)', display: 'flex', alignItems: 'center', gap: 6, position: 'relative'}}>
        <Icon name="Truck" size={12} color={C.white} />
        <span style={{fontSize: 9.5, fontWeight: 700}}>Jadwal angkut berikutnya hari ini, 16.00</span>
      </div>
    </div>

    <div style={{padding: '12px 20px 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
      <div style={{fontSize: 13, fontWeight: 800, color: C.ink}}>Tempat sampah terdekat</div>
      <div style={{fontSize: 10, fontWeight: 700, color: C.greenDark}}>Semua</div>
    </div>

    <div style={{padding: '6px 16px 0', display: 'flex', flexDirection: 'column', gap: 6}}>
      {BINS.map((b) => {
        const sel = picked === b.id;
        return (
          <div key={b.id} style={{display: 'flex', alignItems: 'center', gap: 9, padding: '8px 10px', borderRadius: 14, background: C.white, border: `1.5px solid ${sel ? C.green : C.line}`, boxShadow: sel ? '0 12px 22px -18px rgba(22,163,74,0.7)' : 'none'}}>
            <div style={{width: 28, height: 28, borderRadius: 9, background: b.fill >= 80 ? C.redSoft : b.fill >= 55 ? C.amberSoft : C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: b.fill >= 80 ? '#B91C1C' : b.fill >= 55 ? C.amberInk : C.greenDark}}>{b.id}</div>
            <div style={{flex: 1, minWidth: 0}}>
              <div style={{fontSize: 11.5, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{b.name}</div>
              <div style={{fontSize: 9, color: C.sub, fontWeight: 600, marginTop: 1, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{b.place} · {b.dist}</div>
              <div style={{marginTop: 4}}><Bar value={b.fill} /></div>
            </div>
            <div style={{textAlign: 'right'}}>
              <div style={{fontSize: 15, fontWeight: 800, color: b.fill >= 80 ? '#B91C1C' : b.fill >= 55 ? C.amberInk : C.greenDark, fontVariantNumeric: 'tabular-nums'}}>{b.fill}%</div>
              <div style={{fontSize: 8, fontWeight: 700, color: C.sub}}>{b.fill >= 80 ? 'Hampir penuh' : b.fill >= 55 ? 'Setengah' : 'Masih lega'}</div>
            </div>
          </div>
        );
      })}
    </div>

    <div style={{padding: '10px 16px 0'}}>
      <div style={{height: 40, borderRadius: 12, background: C.white, border: `1.5px solid ${C.green}`, color: C.greenDark, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 12.5, fontWeight: 800, position: 'relative', overflow: 'hidden', transform: `scale(${1 - press * 0.04})`}}>
        {ripple > 0 ? <div style={{position: 'absolute', left: '50%', top: '50%', width: 260, height: 260, marginLeft: -130, marginTop: -130, borderRadius: 999, background: 'rgba(22,163,74,0.16)', transform: `scale(${0.2 + ripple * 1.1})`, opacity: 1 - ripple}} /> : null}
        <Icon name="Map" size={14} color={C.greenDark} />
        Lihat peta
      </div>
    </div>

    <BottomNav active="home" />
  </div>
);

const MetaRow = ({icon, label, value, color = C.ink}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 6}}>
    <Icon name={icon} size={12} color={C.sub} />
    <span style={{fontSize: 9.5, color: C.sub, fontWeight: 600}}>{label}</span>
    <span style={{flex: 1}} />
    <span style={{fontSize: 10, color, fontWeight: 800}}>{value}</span>
  </div>
);

export const MapScreen = ({selected = 'B', sheet = 1}) => {
  const bin = BINS.find((b) => b.id === selected) ?? BINS[1];
  return (
    <div style={{position: 'absolute', inset: 0, background: C.slate}}>
      <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
        <MiniMap width={392} pins={[{id: 'A', x: 210, y: 200, fill: 85}, {id: 'B', x: 690, y: 330, fill: 62}, {id: 'C', x: 430, y: 480, fill: 24}]} selected={selected} style={{position: 'absolute', top: 92, left: -6}} />
      </div>
      <StatusBar />
      <div style={{position: 'absolute', top: 44, left: 0, right: 0, padding: '0 16px'}}>
        <div style={{height: 36, borderRadius: 12, background: 'rgba(255,255,255,0.97)', border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', gap: 7, padding: '0 10px', boxShadow: '0 10px 18px -16px rgba(15,23,42,0.5)'}}>
          <Icon name="Search" size={14} color={C.faint} />
          <span style={{fontSize: 11, color: C.faint, fontWeight: 600}}>Cari tempat sampah…</span>
        </div>
      </div>

      <div style={{position: 'absolute', right: 12, top: 140, display: 'flex', flexDirection: 'column', gap: 6}}>
        {['LocateFixed', 'Layers'].map((n) => (
          <div key={n} style={{width: 30, height: 30, borderRadius: 10, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 8px 14px -12px rgba(15,23,42,0.6)'}}>
            <Icon name={n} size={15} color={C.muted} />
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', left: 12, top: 140, display: 'flex', flexDirection: 'column', gap: 4, padding: '7px 9px', borderRadius: 11, background: 'rgba(255,255,255,0.95)', border: `1px solid ${C.line}`}}>
        {[[C.green, 'Masih lega'], [C.amber, 'Setengah'], [C.red, 'Hampir penuh']].map(([col, label]) => (
          <div key={label} style={{display: 'flex', alignItems: 'center', gap: 5}}>
            <span style={{width: 7, height: 7, borderRadius: 999, background: col}} />
            <span style={{fontSize: 8.5, fontWeight: 700, color: C.muted}}>{label}</span>
          </div>
        ))}
      </div>

      <div style={{position: 'absolute', left: 0, right: 0, bottom: 74, background: C.white, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: '8px 16px 14px', boxShadow: '0 -20px 36px -30px rgba(15,23,42,0.6)', transform: `translateY(${(1 - sheet) * 250}px)`}}>
        <div style={{width: 34, height: 4, borderRadius: 999, background: C.line, margin: '0 auto 8px'}} />
        <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
          <div style={{width: 32, height: 32, borderRadius: 10, background: bin.fill >= 80 ? C.redSoft : bin.fill >= 55 ? C.amberSoft : C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800, color: bin.fill >= 80 ? '#B91C1C' : bin.fill >= 55 ? C.amberInk : C.greenDark}}>{bin.id}</div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 12.5, fontWeight: 800, color: C.ink}}>{bin.name}</div>
            <div style={{fontSize: 9, color: C.sub, fontWeight: 600}}>{bin.place} · {bin.dist} dari kamu</div>
          </div>
          <div style={{textAlign: 'right'}}>
            <div style={{fontSize: 19, fontWeight: 800, color: bin.fill >= 80 ? '#B91C1C' : bin.fill >= 55 ? C.amberInk : C.greenDark}}>{bin.fill}%</div>
            <div style={{fontSize: 8, fontWeight: 700, color: C.sub}}>isi</div>
          </div>
        </div>
        <div style={{marginTop: 8}}><Bar value={bin.fill} h={5} /></div>
        <div style={{marginTop: 9, display: 'flex', flexDirection: 'column', gap: 5}}>
          <MetaRow icon="Radio" label="Status sensor" value="Aktif" color={C.greenDark} />
          <MetaRow icon="RefreshCw" label="Diperbarui" value="2 menit lalu" />
          <MetaRow icon="CalendarClock" label="Jadwal angkut" value="Hari ini, 16.00" />
        </div>
        <div style={{marginTop: 10, display: 'flex', gap: 7}}>
          <div style={{flex: 1, height: 36, borderRadius: 11, border: `1.5px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 11, fontWeight: 800, color: C.ink}}>
            <Icon name="Route" size={13} color={C.muted} /> Rute
          </div>
          <div style={{flex: 1, height: 36, borderRadius: 11, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 5, fontSize: 11, fontWeight: 800, color: C.white}}>
            <Icon name="Camera" size={13} color={C.white} /> Lapor titik ini
          </div>
        </div>
      </div>
      <BottomNav active="map" />
    </div>
  );
};

const PhotoScene = () => (
  <svg width="100%" height="100%" viewBox="0 0 320 150" preserveAspectRatio="xMidYMid slice">
    <defs>
      <linearGradient id="phSky" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#CFE6F2" />
        <stop offset="100%" stopColor="#E8F3E6" />
      </linearGradient>
    </defs>
    <rect width="320" height="150" fill="url(#phSky)" />
    <path d="M0 96 Q70 84 140 94 T320 86 V150 H0 Z" fill="#BFD8B8" />
    <path d="M0 120 Q90 110 180 122 T320 114 V150 H0 Z" fill="#A9CCA1" />
    <g transform="translate(116 26)">
      <rect x="0" y="10" width="56" height="80" rx="8" fill="#2F6B4A" />
      <rect x="-5" y="2" width="66" height="12" rx="4" fill="#1F4733" />
      <g fill="#E4C86A">
        <circle cx="14" cy="4" r="9" />
        <circle cx="34" cy="-2" r="10" />
        <circle cx="50" cy="5" r="8" />
      </g>
      <g fill="#8C9A8F">
        <rect x="8" y="22" width="11" height="16" rx="3" transform="rotate(-10 14 30)" />
        <rect x="36" y="20" width="10" height="18" rx="3" transform="rotate(8 41 29)" />
      </g>
      <g fill="#C9D6CB">
        <rect x="10" y="46" width="16" height="9" rx="3" />
        <rect x="32" y="50" width="16" height="8" rx="3" />
      </g>
      <path d="M0 90 q28 6 56 0 v6 h-56 Z" fill="#31694B" />
    </g>
    <g fill="#B8A98F">
      <circle cx="76" cy="120" r="4" />
      <circle cx="94" cy="132" r="3" />
      <circle cx="216" cy="122" r="4" />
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
      <Head title="Lapor masalah" sub="Diteruskan ke petugas kebersihan" onBack />
      <div style={{padding: '0 16px'}}>
        <div style={{fontSize: 9.5, fontWeight: 800, color: C.muted, letterSpacing: '0.06em'}}>FOTO KONDISI</div>
        <div style={{marginTop: 5, height: 122, borderRadius: 14, overflow: 'hidden', border: photo > 0 ? `1.5px solid ${C.green}` : `1.6px dashed ${C.line}`, background: C.white, position: 'relative'}}>
          {photo > 0 ? (
            <div style={{position: 'absolute', inset: 0, opacity: Math.min(1, photo)}}>
              <PhotoScene />
              <div style={{position: 'absolute', bottom: 6, left: 6, padding: '3px 7px', borderRadius: 7, background: 'rgba(15,23,42,0.72)', color: C.white, fontSize: 8.5, fontWeight: 700}}>IMG_2041 · Tepi timur Infinits Park</div>
            </div>
          ) : (
            <div style={{position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6}}>
              <div style={{width: 36, height: 36, borderRadius: 12, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name="Camera" size={18} color={C.greenDark} />
              </div>
              <div style={{fontSize: 11, fontWeight: 800, color: C.ink}}>Ambil atau unggah foto</div>
              <div style={{fontSize: 8.5, color: C.faint, fontWeight: 600}}>Maks. 3 foto · JPG atau PNG</div>
            </div>
          )}
        </div>

        <div style={{marginTop: 9, display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', borderRadius: 12, background: C.white, border: `1px solid ${C.line}`}}>
          <Icon name="MapPin" size={14} color={C.greenDark} />
          <div style={{flex: 1}}>
            <div style={{fontSize: 10.5, fontWeight: 800, color: C.ink}}>Infinits Park ITS · Tepi timur</div>
            <div style={{fontSize: 8.5, color: C.sub, fontWeight: 600}}>Lokasi saat ini</div>
          </div>
          <div style={{fontSize: 9.5, fontWeight: 800, color: C.greenDark}}>Ubah</div>
        </div>

        <div style={{marginTop: 9, fontSize: 9.5, fontWeight: 800, color: C.muted, letterSpacing: '0.06em'}}>KATEGORI MASALAH</div>
        <div style={{marginTop: 5, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 6}}>
          {cats.map((c) => {
            const on = category === c.id;
            return (
              <div key={c.id} style={{height: 34, borderRadius: 11, display: 'flex', alignItems: 'center', gap: 6, padding: '0 8px', background: on ? C.greenSoft : C.white, border: `1.5px solid ${on ? C.green : C.line}`}}>
                <Icon name={c.icon} size={12} color={on ? C.greenDark : C.faint} />
                <span style={{fontSize: 8.5, fontWeight: 800, color: on ? C.greenDeep : C.muted, lineHeight: 1.15}}>{c.label}</span>
              </div>
            );
          })}
        </div>

        <div style={{marginTop: 9, fontSize: 9.5, fontWeight: 800, color: C.muted, letterSpacing: '0.06em'}}>DESKRIPSI</div>
        <div style={{marginTop: 5, minHeight: 50, borderRadius: 12, background: C.white, border: `1.5px solid ${typed ? C.green : C.line}`, padding: '7px 9px', fontSize: 10, lineHeight: 1.4, color: typed ? C.ink : C.faint, fontWeight: 600}}>
          {typed || 'Ceritakan kondisi yang kamu temui…'}
          <span style={{display: 'inline-block', width: 1.2, height: 10, background: C.greenDark, marginLeft: 1, transform: 'translateY(1px)'}} />
        </div>

        <div style={{marginTop: 11, height: 40, borderRadius: 12, background: C.green, color: C.white, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 7, fontSize: 12, fontWeight: 800, transform: `scale(${1 - pressed * 0.035})`, boxShadow: '0 16px 24px -20px rgba(22,163,74,0.9)'}}>
          <Icon name="Send" size={14} color={C.white} />
          Kirim laporan
        </div>
      </div>

      {success > 0 ? (
        <div style={{position: 'absolute', inset: 0, background: 'rgba(15,23,42,0.32)', opacity: Math.min(1, success * 1.6), display: 'flex', alignItems: 'flex-end'}}>
          <div style={{width: '100%', background: C.white, borderTopLeftRadius: 22, borderTopRightRadius: 22, padding: '14px 18px 20px', transform: `translateY(${(1 - success) * 200}px)`}}>
            <div style={{width: 40, height: 40, borderRadius: 999, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto'}}>
              <Icon name="CircleCheck" size={22} color={C.greenDark} />
            </div>
            <div style={{marginTop: 8, textAlign: 'center', fontSize: 14, fontWeight: 800, color: C.ink}}>Laporan terkirim</div>
            <div style={{marginTop: 3, textAlign: 'center', fontSize: 9.5, color: C.sub, fontWeight: 600, lineHeight: 1.45}}>
              Nomor <b style={{color: C.ink}}>#A-1042</b> diteruskan ke petugas kebersihan. Kamu akan menerima kabar setelah laporan selesai.
            </div>
          </div>
        </div>
      ) : null}

      {banner > 0 ? (
        <div style={{position: 'absolute', top: 8, left: 9, right: 9, transform: `translateY(${(banner - 1) * 90}px)`, opacity: Math.min(1, banner)}}>
          <div style={{borderRadius: 16, background: 'rgba(15,23,42,0.94)', padding: '8px 10px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 18px 28px -18px rgba(15,23,42,0.9)'}}>
            <div style={{width: 20, height: 20, borderRadius: 7, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <Icon name="Trash2" size={11} color={C.white} />
            </div>
            <div style={{flex: 1}}>
              <div style={{fontSize: 9, fontWeight: 800, color: C.white}}>Laporan #A-1042 sudah ditangani</div>
              <div style={{fontSize: 8, color: 'rgba(255,255,255,0.72)', fontWeight: 600}}>Petugas membersihkan tumpukan · baru saja</div>
            </div>
          </div>
        </div>
      ) : null}
      <BottomNav active="report" />
    </div>
  );
};

const NOTIFS = [
  {icon: 'TriangleAlert', tone: 'red', title: 'Tempat Sampah A hampir penuh', body: 'Isi 85%. Angkut hari ini 16.00.', time: '5 mnt'},
  {icon: 'CircleCheck', tone: 'green', title: 'Laporan #A-1023 selesai', body: 'Tumpukan di tepi jalan sudah dibersihkan.', time: '1 jam'},
  {icon: 'Truck', tone: 'blue', title: 'Jadwal pengangkutan', body: 'Truk melewati Infinits Park besok 07.00.', time: '3 jam'},
  {icon: 'Recycle', tone: 'amber', title: 'Pengingat pemilahan', body: 'Pisahkan organik dan anorganik.', time: 'Kemarin'},
];

export const NotifScreen = ({push = 0, revealed = 4}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper}}>
    <StatusBar />
    <div style={{padding: '0 18px', display: 'flex', alignItems: 'center', paddingTop: 2 + push * 36}}>
      <div style={{flex: 1}}>
        <div style={{fontSize: 20, fontWeight: 800, letterSpacing: '-0.02em', color: C.ink}}>Notifikasi</div>
        <div style={{fontSize: 9.5, color: C.sub, fontWeight: 600, marginTop: 1}}>Hari ini</div>
      </div>
      <div style={{fontSize: 9.5, fontWeight: 800, color: C.greenDark}}>Tandai dibaca</div>
    </div>

    <div style={{padding: '10px 16px 0', display: 'flex', flexDirection: 'column', gap: 7}}>
      {NOTIFS.map((n, i) => {
        const bg = n.tone === 'red' ? C.redSoft : n.tone === 'green' ? C.greenSoft : n.tone === 'blue' ? C.blueSoft : C.amberSoft;
        const fg = n.tone === 'red' ? '#B91C1C' : n.tone === 'green' ? C.greenDark : n.tone === 'blue' ? C.blue : C.amberInk;
        const on = i < revealed;
        return (
          <div key={n.title} style={{display: 'flex', gap: 8, padding: '8px 9px', minHeight: 54, borderRadius: 13, background: C.white, border: `1px solid ${C.line}`, opacity: on ? 1 : 0, transform: `translateY(${on ? 0 : 10}px)`, boxSizing: 'border-box'}}>
            <div style={{width: 26, height: 26, borderRadius: 8, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
              <Icon name={n.icon} size={13} color={fg} />
            </div>
            <div style={{flex: 1, minWidth: 0}}>
              <div style={{display: 'flex', gap: 5, alignItems: 'baseline'}}>
                <div style={{fontSize: 10, fontWeight: 800, color: C.ink, flex: 1, lineHeight: 1.25, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{n.title}</div>
                <span style={{fontSize: 8, color: C.faint, fontWeight: 700, whiteSpace: 'nowrap'}}>{n.time}</span>
              </div>
              <div style={{fontSize: 9, color: C.sub, fontWeight: 600, marginTop: 2, lineHeight: 1.35}}>{n.body}</div>
            </div>
          </div>
        );
      })}
    </div>

    <div style={{margin: '10px 16px 0', padding: '8px 10px', borderRadius: 12, background: '#EEF4EC', border: `1px dashed ${C.line}`, display: 'flex', gap: 7, alignItems: 'center'}}>
      <Icon name="Info" size={12} color={C.sub} />
      <div style={{fontSize: 8.5, color: C.sub, fontWeight: 600, lineHeight: 1.35}}>Peringatan dibuat otomatis ketika isi melewati ambang 80%.</div>
    </div>

    {push > 0 ? (
      <div style={{position: 'absolute', top: 8, left: 9, right: 9, transform: `translateY(${(push - 1) * 92}px)`, opacity: Math.min(1, push), zIndex: 5}}>
        <div style={{borderRadius: 16, background: 'rgba(15,23,42,0.95)', padding: '9px 11px', display: 'flex', alignItems: 'center', gap: 8, boxShadow: '0 18px 28px -18px rgba(15,23,42,0.9)'}}>
          <div style={{width: 22, height: 22, borderRadius: 7, background: C.green, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="Trash2" size={12} color={C.white} />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 9.5, fontWeight: 800, color: C.white}}>Tempat Sampah A hampir penuh</div>
            <div style={{fontSize: 8, color: 'rgba(255,255,255,0.75)', fontWeight: 600}}>Isi 85% · diangkut hari ini 16.00</div>
          </div>
          <span style={{fontSize: 7.5, color: 'rgba(255,255,255,0.6)', fontWeight: 700}}>sekarang</span>
        </div>
      </div>
    ) : null}
    <BottomNav active="notif" />
  </div>
);

const EDU = [
  {id: 'organik', title: 'Organik', icon: 'Sprout', color: C.green, soft: C.greenSoft, ink: C.greenDark, items: ['Sisa makanan', 'Daun kering', 'Kulit buah'], note: 'Bisa diolah menjadi kompos.'},
  {id: 'anorganik', title: 'Anorganik', icon: 'Recycle', color: C.blue, soft: C.blueSoft, ink: '#1D4ED8', items: ['Plastik', 'Kertas', 'Kaleng & kaca'], note: 'Bersihkan lalu pisahkan untuk didaur ulang.'},
  {id: 'b3', title: 'B3 · bahan berbahaya', icon: 'TriangleAlert', color: C.amber, soft: C.amberSoft, ink: C.amberInk, items: ['Baterai', 'Lampu', 'Obat kedaluwarsa'], note: 'Jangan dicampur, serahkan ke titik khusus.'},
];

export const EduScreen = ({focus = null, drop = 0}) => (
  <div style={{position: 'absolute', inset: 0, background: C.paper}}>
    <StatusBar />
    <Head title="Edukasi" sub="Panduan pemilahan sampah" right={<div style={{width: 28, height: 28, borderRadius: 999, background: C.white, border: `1px solid ${C.line}`, display: 'flex', alignItems: 'center', justifyContent: 'center'}}><Icon name="BookOpen" size={14} color={C.muted} /></div>} />

    <div style={{padding: '0 16px', display: 'flex', flexDirection: 'column', gap: 7}}>
      {EDU.map((s) => {
        const on = focus === s.id;
        return (
          <div key={s.id} style={{borderRadius: 15, background: C.white, border: `1.5px solid ${on ? s.color : C.line}`, overflow: 'hidden', boxShadow: on ? `0 16px 26px -24px ${s.color}` : 'none'}}>
            <div style={{display: 'flex', alignItems: 'center', gap: 8, padding: '8px 10px', background: on ? s.soft : C.white}}>
              <div style={{width: 26, height: 26, borderRadius: 9, background: s.soft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                <Icon name={s.icon} size={13} color={s.ink} />
              </div>
              <div style={{flex: 1}}>
                <div style={{fontSize: 11, fontWeight: 800, color: C.ink}}>{s.title}</div>
                <div style={{fontSize: 8.5, color: C.sub, fontWeight: 600, marginTop: 1}}>{s.note}</div>
              </div>
              <Icon name="ChevronRight" size={12} color={C.faint} />
            </div>
            <div style={{display: 'flex', gap: 4, padding: '0 10px 9px'}}>
              {s.items.map((it, k) => {
                const lit = on && drop > k * 0.35;
                return (
                  <div key={it} style={{padding: '3px 6px', borderRadius: 7, background: lit ? s.soft : '#F2F6F2', border: `1px solid ${lit ? s.color : C.line}`, fontSize: 8, fontWeight: 700, color: lit ? s.ink : C.muted}}>{it}</div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>

    <div style={{margin: '9px 16px 0', padding: '8px 10px', borderRadius: 13, background: C.greenSoft, display: 'flex', gap: 8}}>
      <Icon name="Sparkles" size={13} color={C.greenDark} />
      <div style={{fontSize: 8.5, color: C.greenDeep, fontWeight: 600, lineHeight: 1.4}}>
        <b>Tahukah kamu?</b> Sampah yang sudah dipilah dari rumah membuat daur ulang lebih cepat dan mengurangi sampah yang berakhir di TPA.
      </div>
    </div>
    <BottomNav active="edu" />
  </div>
);

export const Phone = ({children, scale = 1}) => (
  <div style={{transform: `scale(${scale})`, transformOrigin: 'center'}}>
    <div style={{width: 414, padding: 11, borderRadius: 56, background: 'linear-gradient(160deg,#1F2A37,#0B1220)', boxShadow: '0 60px 90px -45px rgba(15,23,42,0.65), 0 0 0 1px rgba(255,255,255,0.10) inset'}}>
      <div style={{position: 'relative', width: 392, height: 845, borderRadius: 46, overflow: 'hidden', background: C.paper, fontFamily: FONT}}>
        {children}
        <div style={{position: 'absolute', top: 9, left: '50%', transform: 'translateX(-50%)', width: 100, height: 20, borderRadius: 999, background: '#0B1220', zIndex: 20}} />
      </div>
    </div>
  </div>
);
