import React from 'react';
import {AbsoluteFill, interpolate, useCurrentFrame} from 'remotion';
import {C, FONT, BINS} from '../theme.js';
import {CL, prog, pop, pulse, lerp, clamp01} from '../anim.js';
import {Logo, Headline, Body, PartChip} from '../ui/Kit.jsx';
import {Footage, FootageFrame, footageSrc} from '../ui/Footage.jsx';
import {Icon} from '../ui/Icon.jsx';

const Word = ({children, delay, frame, color = C.ink, size = 84}) => {
  const t = prog(frame, delay, 20);
  return (
    <div style={{display: 'inline-block', overflow: 'hidden', verticalAlign: 'bottom'}}>
      <div
        style={{
          fontSize: size,
          fontWeight: 800,
          letterSpacing: '-0.035em',
          lineHeight: 1.06,
          color,
          transform: `translateY(${(1 - t) * 100}%)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};

const BinTower = ({bin, x, y, appear, fill, scale = 1, selected}) => {
  const t = prog(clamp01(appear), 0, 22);
  const h = 210 * scale;
  const w = 116 * scale;
  const fillH = (h * 0.62 * fill) / 100;
  return (
    <div
      style={{
        position: 'absolute',
        left: x,
        top: y,
        opacity: t,
        transform: `translateY(${(1 - t) * 24}px) scale(${0.94 + t * 0.06})`,
      }}
    >
      <div
        style={{
          position: 'relative',
          width: w,
          height: h,
          borderRadius: `${w * 0.16}px ${w * 0.16}px ${w * 0.1}px ${w * 0.1}px`,
          background: C.white,
          border: `3px solid ${C.ink}`,
          overflow: 'hidden',
          boxShadow: '0 26px 40px -30px rgba(15,23,42,0.85)',
        }}
      >
        <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: `${fill * 0.62}%`, background: bin.fill >= 80 ? '#F87171' : bin.fill >= 55 ? '#FBBF24' : '#4ADE80', opacity: 0.92}} />
        <div style={{position: 'absolute', left: 0, right: 0, bottom: `${fill * 0.62}%`, height: 3, background: 'rgba(15,23,42,0.22)'}} />
        <div style={{position: 'absolute', left: '18%', right: '18%', top: 8, height: 8, borderRadius: 99, background: C.ink}} />
      </div>
      <div style={{width: w, height: 10, borderRadius: 99, background: 'rgba(15,23,42,0.14)', marginTop: 6, filter: 'blur(1px)'}} />
      <div
        style={{
          marginTop: 8,
          display: 'flex',
          alignItems: 'center',
          gap: 6,
          justifyContent: 'center',
        }}
      >
        <span style={{fontSize: 17 * scale, fontWeight: 800, color: C.ink}}>{bin.id}</span>
        <span
          style={{
            padding: '2px 7px',
            borderRadius: 99,
            background: C.white,
            border: `1px solid ${C.line}`,
            fontSize: 13 * scale,
            fontWeight: 800,
            color: bin.fill >= 80 ? '#B91C1C' : bin.fill >= 55 ? C.amberInk : C.greenDark,
          }}
        >
          {Math.round(bin.fill)}%
        </span>
      </div>
      {selected ? (
        <div
          style={{
            position: 'absolute',
            left: '50%',
            top: -34,
            transform: 'translateX(-50%)',
            width: 30,
            height: 30,
            borderRadius: 99,
            background: C.green,
            border: `3px solid ${C.white}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 8px 16px -8px rgba(22,163,74,0.9)',
          }}
        >
          <Icon name="Check" size={15} color={C.white} />
        </div>
      ) : null}
    </div>
  );
};

export const Opening = ({scene, footage}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const clip = footageSrc(footage, 'opening');
  const titleIn = prog(f, 4, 22);
  const sceneIn = prog(f, 26, 26);
  const wave = pulse(f, c[3].from, 34);
  const fillA = lerp(62, 85, prog(f, c[2].from, 80));
  const fillB = lerp(52, 62, prog(f, c[2].from + 10, 80));
  const fillC = lerp(18, 24, prog(f, c[2].from + 20, 80));

  return (
    <AbsoluteFill style={{background: 'linear-gradient(165deg,#F6FBF4 0%,#EAF3EC 45%,#DDEBF0 100%)', fontFamily: FONT}}>
      {/* dekorasi latar */}
      <div style={{position: 'absolute', width: 900, height: 900, borderRadius: 999, right: -220, top: -320, background: 'radial-gradient(circle,rgba(255,255,255,0.9),rgba(255,255,255,0) 68%)'}} />
      <div style={{position: 'absolute', width: 760, height: 760, borderRadius: 999, left: -260, bottom: -420, background: 'radial-gradient(circle,rgba(22,163,74,0.10),rgba(22,163,74,0) 70%)'}} />
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(${C.line} 1px, transparent 1px), linear-gradient(90deg, ${C.line} 1px, transparent 1px)`,
          backgroundSize: '96px 96px',
          opacity: 0.35,
          maskImage: 'radial-gradient(ellipse at 60% 40%, black 20%, transparent 72%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 60% 40%, black 20%, transparent 72%)',
        }}
      />

      {/* kolom kiri */}
      <div style={{position: 'absolute', left: 128, top: 112, width: 880}}>
        <div style={{opacity: titleIn, transform: `translateY(${(1 - titleIn) * 12}px)`}}>
          <Logo size={54} />
        </div>
        <div style={{marginTop: 34}}>
          <Word frame={f} delay={10} size={86}>Sampah kota</Word>
          <br />
          <Word frame={f} delay={18} size={86} color={C.greenDark}>dikelola dengan data.</Word>
        </div>
        <Body size={27} style={{marginTop: 26, maxWidth: 720, opacity: prog(f, 34, 20), transform: `translateY(${(1 - prog(f, 34, 20)) * 14}px)`}}>
          Sistem pemantauan kepenuhan tempat sampah dan pelaporan masyarakat berbasis Internet of Things untuk pengelolaan sampah perkotaan.
        </Body>

        <div style={{display: 'flex', alignItems: 'center', gap: 14, marginTop: 34, opacity: prog(f, 44, 18)}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 9, padding: '9px 18px', borderRadius: 999, background: C.ink, color: C.white, fontSize: 21, fontWeight: 800, letterSpacing: '0.01em'}}>
            <Icon name="Award" size={20} color={C.white} />
            GEMASTIK Smart City
          </div>
          <div style={{padding: '9px 18px', borderRadius: 999, border: `1.5px solid ${C.line}`, background: 'rgba(255,255,255,0.7)', fontSize: 21, fontWeight: 800, color: C.ink}}>
            Kelompok 11
          </div>
        </div>

        <div style={{marginTop: 24, display: 'flex', flexDirection: 'column', gap: 7, opacity: prog(f, 54, 18)}}>
          {[
            ['Kanafira Vanesha Putri', '5027241010'],
            ['S. Farhan Baig', '5027241097'],
            ['Adiwidya Budi Pratama', '5027241012'],
          ].map(([name, nrp]) => (
            <div key={nrp} style={{display: 'flex', alignItems: 'center', gap: 9, fontSize: 20, fontWeight: 600, color: C.muted}}>
              <span style={{width: 6, height: 6, borderRadius: 999, background: C.green}} />
              <span>{name}</span>
              <span style={{fontSize: 15, fontWeight: 700, color: C.faint}}>{nrp}</span>
            </div>
          ))}
        </div>

        <div
          style={{
            marginTop: 26,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 10,
            padding: '10px 18px',
            borderRadius: 14,
            border: '1.5px dashed #B45309',
            background: 'rgba(255,255,255,0.7)',
            opacity: prog(f, 62, 18),
          }}
        >
          <Icon name="MapPin" size={18} color={C.amberInk} />
          <span style={{fontSize: 18, fontWeight: 700, color: C.amberInk}}>Rencana penempatan simulasi: Danau Infinits ITS</span>
        </div>
      </div>

      {/* panel ilustrasi */}
      <div
        style={{
          position: 'absolute',
          right: 118,
          top: 194,
          width: 720,
          height: 600,
          borderRadius: 34,
          background: 'rgba(255,255,255,0.92)',
          border: `1px solid ${C.line}`,
          boxShadow: '0 60px 90px -60px rgba(15,23,42,0.45)',
          opacity: sceneIn,
          transform: `translateY(${(1 - sceneIn) * 26}px)`,
          overflow: 'hidden',
        }}
      >
        <svg width={720} height={600} viewBox="0 0 720 600" style={{position: 'absolute', inset: 0}}>
          <defs>
            <linearGradient id="op-ground" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#EDF4E9" />
              <stop offset="100%" stopColor="#DCE9D8" />
            </linearGradient>
            <linearGradient id="op-lake" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#C4E4F2" />
              <stop offset="100%" stopColor="#9ACBE2" />
            </linearGradient>
          </defs>
          <rect width="720" height="600" fill="url(#op-ground)" />
          <ellipse cx="360" cy="300" rx="230" ry="150" fill="url(#op-lake)" />
          <ellipse cx="360" cy="300" rx="230" ry="150" fill="none" stroke="#8FC0D8" strokeWidth="2" />
          <path d="M150 190 Q250 260 250 350 T360 470" stroke="#F6F3E6" strokeWidth="22" fill="none" strokeLinecap="round" opacity="0.9" />
          <text x="360" y="296" textAnchor="middle" fontSize="26" fontWeight="800" fill={C.lakeInk} fontFamily={FONT}>Danau Infinits</text>
          <text x="360" y="324" textAnchor="middle" fontSize="18" fontWeight="600" fill={C.lakeInk} opacity="0.8" fontFamily={FONT}>ITS Surabaya</text>
          {/* sinyal LoRa */}
          <g transform="translate(590 108)" opacity={0.9}>
            <rect x="-44" y="-30" width="88" height="60" rx="14" fill={C.white} stroke={C.line} />
            <g transform="translate(-13 -14)" opacity={0.25 + wave * 0.75}>
              <path d="M2 30 V16" stroke={C.greenDark} strokeWidth="4" strokeLinecap="round" />
              <path d="M8 24 q10 -12 0 -22" stroke={C.greenDark} strokeWidth="3.4" fill="none" strokeLinecap="round" />
              <path d="M14 26 q16 -16 0 -30" stroke={C.greenDark} strokeWidth="3.4" fill="none" strokeLinecap="round" opacity="0.55" />
            </g>
            <text x="12" y="10" textAnchor="middle" fontSize="17" fontWeight="800" fill={C.ink} fontFamily={FONT}>LoRa</text>
          </g>
        </svg>

        <BinTower bin={BINS[0]} x={286} y={254} appear={prog(f, 34, 20)} fill={fillA} scale={1.02} selected={prog(f, c[3].from, 16) > 0.5} />
        <BinTower bin={BINS[1]} x={430} y={300} appear={prog(f, 42, 20)} fill={fillB} scale={0.9} />
        <BinTower bin={BINS[2]} x={540} y={344} appear={prog(f, 50, 20)} fill={fillC} scale={0.78} />

        <div style={{position: 'absolute', left: 18, top: 18, display: 'flex', alignItems: 'center', gap: 8, padding: '7px 12px', borderRadius: 999, background: 'rgba(15,23,42,0.86)', color: C.white, fontSize: 16, fontWeight: 700}}>
          <span style={{width: 7, height: 7, borderRadius: 999, background: '#4ADE80'}} />
          Rencana penempatan simulasi
        </div>
        <div style={{position: 'absolute', left: 18, bottom: 18, right: 18, display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.96)', border: `1px solid ${C.line}`}}>
          <div style={{width: 34, height: 34, borderRadius: 10, background: C.greenSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="RadioTower" size={17} color={C.greenDark} />
          </div>
          <div style={{flex: 1}}>
            <div style={{fontSize: 17, fontWeight: 800, color: C.ink}}>3 unit prototipe tempat sampah</div>
            <div style={{fontSize: 14, color: C.sub, fontWeight: 600}}>Telemetri tiap 5 menit lewat LoRaWAN ke ThingsBoard</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 6, padding: '5px 10px', borderRadius: 999, background: C.greenSoft, color: C.greenDeep, fontSize: 14, fontWeight: 800}}>
            <span style={{width: 7, height: 7, borderRadius: 999, background: C.green}} />
            aktif
          </div>
        </div>
      </div>
      {clip ? <FootageFrame src={clip} style={{right: 118, top: 194, width: 720, height: 600}} label="Rekaman lokasi" sub="Danau Infinits ITS · rekaman tim" /> : null}
    </AbsoluteFill>
  );
};
