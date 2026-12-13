import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, pulse, lerp} from '../anim.js';
import {PartChip, Headline, Body, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';
import {FootageFrame, footageSrc, CREDITS} from '../ui/Footage.jsx';

const ROWS = [
  {id: 'esp', no: '01', icon: 'Cpu', name: 'ESP32 DevKit V1', spec: 'Mikrokontroler: membaca sensor dan menghitung isi', cue: 2, tag: 'Otak rangkaian'},
  {id: 'sen', no: '02', icon: 'Radar', name: 'Sensor ultrasonik A02YYUW', spec: 'Mengukur jarak permukaan sampah, tahan air', cue: 1, tag: 'Dipasang di dalam tutup'},
  {id: 'lora', no: '03', icon: 'RadioTower', name: 'Modul LoRa + antena', spec: 'Mengirim telemetri lewat LoRaWAN', cue: 4, tag: 'Menggantikan Wi-Fi'},
  {id: 'pwr', no: '04', icon: 'BatteryCharging', name: 'Baterai Li-ion 18650 + modul pengisi daya', spec: 'Sumber daya portabel yang bisa diisi ulang', cue: 3, tag: 'Daya'},
  {id: 'buck', no: '05', icon: 'Zap', name: 'Modul buck converter', spec: 'Menstabilkan tegangan untuk ESP32 dan sensor', cue: 3, tag: 'Tegangan'},
  {id: 'case', no: '06', icon: 'Boxes', name: 'PCB, kabel jumper, casing tahan air', spec: 'Menghubungkan komponen dan melindungi rangkaian', cue: 5, tag: 'Pelindung'},
];

const LidCutaway = ({f, c, fill, sonar, hi}) => {
  const dist = lerp(64, 34, prog(f, c[2].from, 110));
  const surface = 214 + (344 * (100 - fill)) / 100;
  return (
    <svg width={720} height={620} viewBox="0 0 720 620" style={{overflow: 'visible'}}>
      <defs>
        <linearGradient id="bin-body" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#F8FBF8" />
          <stop offset="100%" stopColor="#E4EDE5" />
        </linearGradient>
        <linearGradient id="bin-trash" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#E7D9AD" />
          <stop offset="100%" stopColor="#CFBB86" />
        </linearGradient>
        <clipPath id="bin-clip">
          <path d="M212 214 h296 l-24 322 a26 26 0 0 1 -26 22 H262 a26 26 0 0 1 -26 -22 Z" />
        </clipPath>
      </defs>

      {/* tutup */}
      <rect x={190} y={162} width={340} height={50} rx={15} fill={C.ink} />
      <rect x={182} y={200} width={356} height={12} rx={6} fill="#2A3B33" />
      <rect x={266} y={136} width={188} height={32} rx={11} fill={C.ink} />
      <rect x={206} y={176} width={308} height={10} rx={5} fill="rgba(255,255,255,0.18)" />

      {/* badan */}
      <path d="M212 214 h296 l-24 322 a26 26 0 0 1 -26 22 H262 a26 26 0 0 1 -26 -22 Z" fill="url(#bin-body)" stroke="#C7D3C9" strokeWidth="4" />
      <g clipPath="url(#bin-clip)">
        <rect x={196} y={surface} width={328} height={566 - surface} fill="url(#bin-trash)" />
        <path d={`M196 ${surface} q164 -18 328 0`} fill="none" stroke="#B9A46C" strokeWidth="4" />
        <g fill="#C0AC74" opacity="0.85">
          <rect x={246} y={Math.max(300, surface + 46)} width={48} height={14} rx={5} transform="rotate(-8 270 353)" />
          <rect x={352} y={Math.max(330, surface + 84)} width={40} height={13} rx={5} transform="rotate(6 372 391)" />
          <rect x={286} y={Math.max(380, surface + 150)} width={44} height={13} rx={5} transform="rotate(4 308 437)" />
        </g>
      </g>

      {/* modul di dalam tutup */}
      <g transform="translate(360 198)">
        <rect x={-58} y={-2} width={116} height={28} rx={8} fill={hi === 'sen' ? C.greenDark : '#26403A'} />
        <circle cx={-24} cy={12} r={6} fill={hi === 'sen' ? '#B9F6C7' : '#7BB899'} />
        <circle cx={24} cy={12} r={6} fill={hi === 'sen' ? '#B9F6C7' : '#7BB899'} />
        <g opacity={hi === 'lora' ? 1 : 0.85}>
          <rect x={60} y={-32} width={9} height={34} rx={4} fill={C.ink} />
          <path d="M64.5 -32 v-28" stroke={C.ink} strokeWidth="4" strokeLinecap="round" />
        </g>
      </g>

      {/* gelombang sonar */}
      <g opacity={sonar}>
        {[0, 1, 2].map((k) => (
          <path key={k} d={`M${300 + k * 26} 224 q${56 + k * 14} ${34 + k * 18} ${112 - k * 12} 0`} stroke={C.green} strokeWidth={4} fill="none" strokeLinecap="round" opacity={1 - k * 0.26} />
        ))}
      </g>
      <path d="M360 214 V556" stroke={C.green} strokeWidth="3" strokeDasharray="8 10" opacity={sonar * 0.85} />

      {/* penggaris jarak */}
      <path d="M600 214 V520" stroke={C.faint} strokeWidth="2.5" />
      <path d="M588 214 h24 M588 520 h24" stroke={C.faint} strokeWidth="2.5" />
      <path d={`M600 ${surface} h-14`} stroke={C.faint} strokeWidth="2.5" />
      <g transform="translate(622 300)">
        <rect x={0} y={-28} width={104} height={56} rx={12} fill={C.white} stroke={C.line} />
        <text x={52} y={-2} textAnchor="middle" fontSize="23" fontWeight="800" fill={C.ink} fontFamily={FONT}>{Math.round(dist)} cm</text>
        <text x={52} y={18} textAnchor="middle" fontSize="11" fontWeight="700" fill={C.sub} fontFamily={FONT}>jarak terukur</text>
      </g>

      <g transform={`translate(126 ${surface - 20})`}>
        <rect x={0} y={-16} width={84} height={32} rx={9} fill={fill >= 80 ? C.redSoft : C.greenSoft} stroke={fill >= 80 ? C.red : C.green} />
        <text x={42} y={6} textAnchor="middle" fontSize="16" fontWeight="800" fill={fill >= 80 ? '#B91C1C' : C.greenDeep} fontFamily={FONT}>{Math.round(fill)}% isi</text>
      </g>
      <path d={`M210 ${surface - 4} h-16`} stroke={C.greenDark} strokeWidth="2" strokeDasharray="4 5" />

      <g transform="translate(50 168)">
        <rect x={0} y={-24} width={150} height={30} rx={9} fill="rgba(255,255,255,0.95)" stroke={C.line} />
        <text x={12} y={-3} fontSize="15" fontWeight="800" fill={C.ink} fontFamily={FONT}>Sensor jarak</text>
      </g>
      <path d="M200 168 h-52" stroke={C.faint} strokeWidth="2" strokeDasharray="5 6" />

      <g transform="translate(520 118)">
        <rect x={0} y={-22} width={168} height={34} rx={10} fill="rgba(255,255,255,0.95)" stroke={C.line} />
        <text x={12} y={0} fontSize="15" fontWeight="800" fill={C.ink} fontFamily={FONT}>Modul di dalam tutup</text>
      </g>
      <path d="M520 128 L402 178" stroke={C.faint} strokeWidth="2" strokeDasharray="5 6" />
    </svg>
  );
};

export const Device = ({scene, footage}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const clip = footageSrc(footage, 'device');
  const intro = prog(f, 0, 24);
  const sonar = Math.max(prog(f, c[1].from - 6, 24) * (0.55 + 0.45 * pulse(f, c[1].from, 46)), 0.0);
  const fill = lerp(40, 62, prog(f, c[2].from, 120));
  const hiRow = (cueIdx) => {
    if (cueIdx === 1) return 'sen';
    if (cueIdx === 2) return 'esp';
    if (cueIdx === 3) return 'pwr';
    if (cueIdx === 4) return 'lora';
    if (cueIdx === 5) return 'case';
    return 'sen';
  };
  const active = hiRow(c.length > 1 ? Math.max(1, c.findIndex((q) => f >= q.from && f < q.from + q.duration + 40)) : 1);
  const loraBadge = prog(f, c[4].from, 20);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg,${C.paper} 0%,#ECF2ED 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 74}}>
        <PartChip tone="dark">Bagian 3 · Perangkat keras</PartChip>
      </div>

      <div style={{position: 'absolute', left: 110, top: 146, width: 760}}>
        <Headline size={60}>Satu unit alat,</Headline>
        <Headline size={60} color={C.greenDark}>tujuh komponen.</Headline>
        <Body size={23} style={{marginTop: 16, maxWidth: 700}}>
          Setiap tempat sampah membawa satu unit yang dipasang pada tutupnya.
        </Body>
      </div>

      <Card pad={26} style={{position: 'absolute', left: 110, top: 382, width: 780, height: 566, opacity: intro, transform: `translateY(${(1 - intro) * 20}px)`}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 34, height: 34, borderRadius: 10, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="Scissors" size={17} color={C.greenDark} />
          </div>
          <div>
            <div style={{fontSize: 18, fontWeight: 800, color: C.ink}}>{clip ? 'Rekaman perakitan alat' : 'Potongan tutup tempat sampah'}</div>
            <div style={{fontSize: 14, color: C.sub, fontWeight: 600}}>{clip ? 'Komponen dirangkai pada PCB' : 'Sensor dipasang menghadap ke bawah'}</div>
          </div>
        </div>
        <div style={{position: 'absolute', left: 20, top: 92, transform: 'scale(0.74)', transformOrigin: 'top left', opacity: clip ? 0 : 1}}>
          <LidCutaway f={f} c={c} fill={fill} sonar={Math.min(1, sonar)} hi={active} />
        </div>
        {clip ? <FootageFrame src={clip} style={{left: 16, top: 84, width: 748, height: 430}} radius={20} label="Rekaman ilustrasi" sub="Perakitan komponen elektronik · cuplikan stok" credit={CREDITS.device} /> : null}
      </Card>

      <div style={{position: 'absolute', left: 930, top: 146, width: 870}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 17, fontWeight: 800, letterSpacing: '0.1em', color: C.sub}}>KOMPONEN PER UNIT</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, opacity: loraBadge, padding: '6px 12px', borderRadius: 999, background: C.greenSoft, border: `1px solid ${C.green}`}}>
            <Icon name="RadioTower" size={15} color={C.greenDark} />
            <span style={{fontSize: 15, fontWeight: 800, color: C.greenDeep}}>LoRaWAN, bukan Wi-Fi</span>
          </div>
        </div>

        <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 9}}>
          {ROWS.map((r) => {
            const on = prog(f, c[r.cue].from + (r.cue === 3 ? (r.id === 'buck' ? 22 : 0) : 0), 18);
            const isHi = active === r.id;
            return (
              <div
                key={r.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 14,
                  padding: '12px 16px',
                  borderRadius: 16,
                  background: isHi ? C.greenSoft : C.white,
                  border: `1.5px solid ${isHi ? C.green : C.line}`,
                  transform: `translateX(${(1 - on) * 14}px)`,
                }}
              >
                <div style={{fontSize: 15, fontWeight: 800, color: isHi ? C.greenDark : C.faint, width: 24}}>{r.no}</div>
                <div style={{width: 40, height: 40, borderRadius: 11, background: isHi ? C.white : '#F3F7F3', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <Icon name={r.icon} size={20} color={isHi ? C.greenDark : C.muted} />
                </div>
                <div style={{flex: 1}}>
                  <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
                    <div style={{fontSize: 19, fontWeight: 800, color: C.ink}}>{r.name}</div>
                    {r.id === 'lora' ? (
                      <span style={{fontSize: 12, fontWeight: 800, color: C.greenDeep, background: C.white, border: `1px solid ${C.green}`, borderRadius: 999, padding: '2px 8px', opacity: loraBadge}}>
                        hemat daya
                      </span>
                    ) : null}
                  </div>
                  <div style={{fontSize: 15, color: C.sub, fontWeight: 600, marginTop: 2}}>{r.spec}</div>
                </div>
                <div style={{fontSize: 13, fontWeight: 800, color: isHi ? C.greenDeep : C.faint, textAlign: 'right', width: 190, whiteSpace: 'nowrap', overflow: 'hidden'}}>{r.tag}</div>
              </div>
            );
          })}
        </div>

        <div style={{marginTop: 14, display: 'flex', gap: 10}}>
          {[
            ['Sensor', 'A02YYUW'],
            ['Kendali', 'ESP32 DevKit V1'],
            ['Jaringan', 'LoRaWAN'],
            ['Daya', '18650 + buck'],
          ].map(([k, v]) => (
            <div key={k} style={{flex: 1, padding: '10px 12px', borderRadius: 14, background: 'rgba(255,255,255,0.8)', border: `1px solid ${C.line}`}}>
              <div style={{fontSize: 12, fontWeight: 800, color: C.faint, letterSpacing: '0.08em'}}>{k.toUpperCase()}</div>
              <div style={{fontSize: 16, fontWeight: 800, color: C.ink, marginTop: 2}}>{v}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
