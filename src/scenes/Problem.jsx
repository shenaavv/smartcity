import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, lerp, pulse} from '../anim.js';
import {PartChip, Headline, Body, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';
import {FootageFrame, footageSrc, CREDITS} from '../ui/Footage.jsx';

const ProblemCard = ({t, icon, kicker, title, note, order, frame}) => {
  const on = prog(frame, t, 20);
  return (
    <div
      style={{
        width: 452,
        borderRadius: 22,
        background: C.white,
        border: `1px solid ${C.line}`,
        padding: '18px 20px 16px',
        opacity: on,
        transform: `translateY(${(1 - on) * 26}px)`,
        boxShadow: '0 30px 50px -40px rgba(15,23,42,0.5)',
      }}
    >
      <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
        <div style={{width: 44, height: 44, borderRadius: 14, background: '#FEF2F2', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name={icon} size={22} color="#B91C1C" />
        </div>
        <div>
          <div style={{fontSize: 13, fontWeight: 800, letterSpacing: '0.1em', color: '#B91C1C'}}>{kicker}</div>
          <div style={{fontSize: 22, fontWeight: 800, color: C.ink, marginTop: 1}}>{title}</div>
        </div>
        <div style={{flex: 1}} />
        <div style={{fontSize: 14, fontWeight: 800, color: C.faint}}>{order}</div>
      </div>
      <div style={{fontSize: 17, color: C.muted, fontWeight: 500, lineHeight: 1.45, marginTop: 10}}>{note}</div>
    </div>
  );
};

export const Problem = ({scene, footage}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const pile = footageSrc(footage, 'litter');
  const bin = footageSrc(footage, 'problem');
  const clip = pile ?? bin;
  const swap = prog(f, c[4].from, 26);
  const pileIn = prog(f, c[1].from, 30);
  const overflow = lerp(30, 96, prog(f, c[1].from, 90));
  const truckLate = prog(f, c[2].from + 20, 26);
  const badge = pulse(f, c[3].from, 36);

  return (
    <AbsoluteFill style={{background: `linear-gradient(180deg,${C.paper} 0%,#EDF2EC 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 76}}>
        <PartChip tone="dark">Bagian 2 · Permasalahan</PartChip>
      </div>

      <div style={{position: 'absolute', left: 110, top: 142, width: 900}}>
        <Headline size={62}>Pemantauan masih manual,</Headline>
        <Headline size={62} color={C.greenDark}>angkut pun ikut jadwal.</Headline>
      </div>

      <div style={{position: 'absolute', left: 110, top: 292, display: 'flex', flexDirection: 'column', gap: 12}}>
        <ProblemCard frame={f} t={c[0].from} order="01" icon="ClipboardList" kicker="PEMANTAUAN" title="Dicek dengan mata" note="Kondisi tempat sampah dicatat manual, sehingga datanya datang terlambat." />
        <ProblemCard frame={f} t={c[1].from} order="02" icon="Trash2" kicker="PENUMPUKAN" title="Meluap sebelum diangkut" note="Warga membuang sampah di luar wadah, dan tumpukan menyebar ke trotoar." />
        <ProblemCard frame={f} t={c[2].from} order="03" icon="Truck" kicker="RUTE" title="Jadwal tetap, bukan prioritas" note="Tempat yang penuh belum tentu didahulukan, tempat yang kosong tetap didatangi." />
        <ProblemCard frame={f} t={c[3].from} order="04" icon="Users" kicker="PARTISIPASI" title="Belum ada saluran warga" note="Laporan dan edukasi pemilahan belum terhubung ke petugas." />
      </div>

      {/* ilustrasi di kanan */}
      <div style={{position: 'absolute', right: 96, top: 132, width: 760, height: 780}}>
        <div style={{position: 'absolute', inset: 0, borderRadius: 32, background: 'rgba(255,255,255,0.55)', border: `1px solid ${C.line}`, overflow: 'hidden', opacity: clip ? 0 : 1}}>
          <svg width="760" height="780" viewBox="0 0 760 780">
            <defs>
              <linearGradient id="pb-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#F6FAF7" />
                <stop offset="100%" stopColor="#E6EEE6" />
              </linearGradient>
            </defs>
            <rect width="760" height="780" fill="url(#pb-sky)" />
            {/* trotoar & jalan */}
            <rect y="560" width="760" height="220" fill="#DCE3DA" />
            <rect y="600" width="760" height="16" fill="#CBD5C9" />
            <path d="M0 700 H760" stroke="#F3F1E6" strokeWidth="26" strokeDasharray="70 46" />
            {/* gedung latar */}
            <g fill="#D2DBD3">
              <rect x="60" y="180" width="120" height="300" rx="10" />
              <rect x="560" y="210" width="140" height="270" rx="10" />
              <rect x="250" y="250" width="90" height="230" rx="8" />
            </g>
            <g fill="#C2CDC4">
              <rect x="80" y="206" width="24" height="24" rx="4" />
              <rect x="120" y="206" width="24" height="24" rx="4" />
              <rect x="80" y="250" width="24" height="24" rx="4" />
              <rect x="120" y="250" width="24" height="24" rx="4" />
              <rect x="580" y="240" width="26" height="26" rx="4" />
              <rect x="624" y="240" width="26" height="26" rx="4" />
              <rect x="580" y="288" width="26" height="26" rx="4" />
            </g>
            {/* tempat sampah meluap */}
            <g transform="translate(430 470)">
              <rect x="-8" y="-14" width="176" height="24" rx="8" fill={C.ink} />
              <rect x="34" y="-34" width="92" height="24" rx="8" fill={C.ink} />
              <path d="M0 6 h160 l-14 168 h-132 Z" fill="#3C7A5A" />
              <path d="M0 6 h160 l-14 168 h-132 Z" fill="none" stroke="#2E6349" strokeWidth="4" />
              {/* sampah meluap */}
              <g>
                <ellipse cx="80" cy="4" rx="92" ry="20" fill="#C9B07A" opacity="0.9" />
                <g fill="#D8C88E">
                  <rect x="4" y="-46" width="44" height="30" rx="6" transform={`rotate(${-14 + overflow * 0.1} 26 -31)`} />
                  <rect x="74" y="-62" width="52" height="26" rx="6" transform={`rotate(${10 - overflow * 0.06} 100 -49)`} />
                </g>
                <g fill="#9DB4A6">
                  <rect x="112" y="-34" width="36" height="28" rx="6" transform={`rotate(8 130 -20)`} />
                  <rect x="-18" y="-22" width="34" height="22" rx="6" transform="rotate(-12 -1 -11)" />
                </g>
                <g fill="#E3D6A9" opacity="0.85">
                  <circle cx="46" cy="-66" r="12" />
                  <circle cx="132" cy="-58" r="9" />
                </g>
                <g fill="#B9C6B9" opacity="0.8">
                  <rect x="20" y="34" width="34" height="12" rx="4" transform="rotate(-6 37 40)" />
                </g>
              </g>
            </g>
            {/* tanah berserakan */}
            <g fill="#C8B98C" opacity="0.75">
              <rect x="300" y="676" width="46" height="14" rx="5" transform="rotate(-8 323 683)" />
              <rect x="604" y="668" width="38" height="12" rx="5" transform="rotate(6 623 674)" />
              <circle cx="252" cy="690" r="7" />
              <circle cx="676" cy="700" r="8" />
            </g>
            {/* papan jadwal */}
            <g transform="translate(96 596)" opacity={truckLate}>
              <rect x="0" y="0" width="196" height="112" rx="14" fill={C.white} stroke={C.line} strokeWidth="2" />
              <rect x="16" y="16" width="164" height="10" rx="5" fill="#DDE5DD" />
              <rect x="16" y="38" width="120" height="10" rx="5" fill="#E7EDE7" />
              <rect x="16" y="60" width="150" height="10" rx="5" fill="#E7EDE7" />
              <text x="16" y="98" fontSize="17" fontWeight="800" fill="#B91C1C" fontFamily={FONT}>Jadwal tetap</text>
            </g>
            {/* truk telat */}
            <g transform={`translate(${lerp(1000, 470, prog(f, c[2].from + 10, 190))} 636)`} opacity={0.95}>
              <rect x="0" y="6" width="132" height="62" rx="10" fill={C.white} stroke={C.line} strokeWidth="3" />
              <rect x="132" y="22" width="54" height="46" rx="9" fill="#E8F0E9" stroke={C.line} strokeWidth="3" />
              <circle cx="34" cy="76" r="12" fill={C.ink} />
              <circle cx="112" cy="76" r="12" fill={C.ink} />
              <circle cx="158" cy="76" r="12" fill={C.ink} />
              <path d="M0 26 h132" stroke={C.line} strokeWidth="3" />
            </g>
          </svg>
        </div>

        {pile ? <FootageFrame src={pile} style={{right: 0, top: 0, width: 760, height: 780, opacity: 1 - swap}} radius={28} label="Sampah menumpuk" sub="Tumpukan sampah di tepi jalan" credit={CREDITS.problem} captionBottom={150} /> : null}
        {bin ? <FootageFrame src={bin} style={{right: 0, top: 0, width: 760, height: 780, opacity: pile ? swap : 1}} radius={28} label="Sampah dibuang" sub="Warga membuang kantong ke tempat sampah" credit={CREDITS.opening} captionBottom={150} /> : null}

        <div
          style={{
            position: 'absolute',
            right: 22,
            top: 32,
            padding: '12px 18px',
            borderRadius: 999,
            background: '#B91C1C',
            color: C.white,
            fontSize: 20,
            fontWeight: 800,
            display: 'flex',
            alignItems: 'center',
            gap: 10,
            transform: `scale(${0.92 + badge * 0.08})`,
            boxShadow: '0 18px 30px -18px rgba(185,28,28,0.8)',
          }}
        >
          <Icon name="TriangleAlert" size={20} color={C.white} />
          Petugas belum dapat info
        </div>

        <div style={{position: 'absolute', left: 22, bottom: 22, right: 22, display: 'flex', gap: 14}}>
          <Card pad={18} style={{flex: 1, background: 'rgba(255,255,255,0.96)'}}>
            <div style={{fontSize: 14, fontWeight: 800, color: C.sub, letterSpacing: '0.08em'}}>KONDISI AKTUAL</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6}}>
              <div style={{width: 12, height: 34, borderRadius: 6, background: C.line, display: 'flex', alignItems: 'flex-end', overflow: 'hidden'}}>
                <div style={{width: '100%', height: `${overflow}%`, background: C.red, borderRadius: 6}} />
              </div>
              <div style={{fontSize: 30, fontWeight: 800, color: C.ink}}>{Math.round(overflow)}%</div>
              <div style={{fontSize: 16, fontWeight: 700, color: '#B91C1C'}}>meluap</div>
            </div>
          </Card>
          <Card pad={18} style={{flex: 1, background: 'rgba(255,255,255,0.96)'}}>
            <div style={{fontSize: 14, fontWeight: 800, color: C.sub, letterSpacing: '0.08em'}}>TERCATAT PETUGAS</div>
            <div style={{display: 'flex', alignItems: 'center', gap: 10, marginTop: 6}}>
              <Icon name="Clock" size={28} color={C.faint} />
              <div>
                <div style={{fontSize: 22, fontWeight: 800, color: C.ink}}>Besok 07.00</div>
                <div style={{fontSize: 15, color: C.sub, fontWeight: 600}}>jadwal tetap</div>
              </div>
            </div>
          </Card>
        </div>
      </div>

      <div style={{position: 'absolute', left: 110, bottom: 156, display: 'flex', alignItems: 'center', gap: 12, opacity: prog(f, c[4].from, 20)}}>
        <div style={{width: 44, height: 44, borderRadius: 13, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
          <Icon name="Leaf" size={22} color={C.greenDark} />
        </div>
        <Body size={24} color={C.ink} weight={700}>
          SmartWaste menghubungkan data tempat sampah dengan orang yang menanganinya.
        </Body>
      </div>
    </AbsoluteFill>
  );
};
