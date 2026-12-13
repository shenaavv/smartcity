import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT, BINS} from '../theme.js';
import {prog, pulse} from '../anim.js';
import {PartChip, Headline, Body} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';
import {MiniMap} from '../ui/MiniMap.jsx';

export const Site = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const mapIn = prog(f, 0, 24);
  const pinIn = (i) => prog(f, c[0].from + 12 + i * 9, 18);
  const noteOn = prog(f, c[1].from, 18);
  const halo = pulse(f, c[1].from + 10, 46);

  const PINS = [
    {id: 'A', x: 330, y: 186, fill: 85},
    {id: 'B', x: 640, y: 300, fill: 62},
    {id: 'C', x: 430, y: 486, fill: 24},
  ];

  return (
    <AbsoluteFill style={{background: C.slate, fontFamily: FONT}}>
      <div style={{position: 'absolute', inset: 0, opacity: mapIn, transform: `scale(${1.04 - mapIn * 0.04})`}}>
        <MiniMap width={1920} pins={PINS} showLabels={false} style={{position: 'absolute', top: 0, left: 0}} />
      </div>
      <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(100deg,rgba(247,250,247,0.97) 0%,rgba(247,250,247,0.86) 34%,rgba(247,250,247,0) 62%)'}} />

      {/* label titik di peta */}
      {PINS.map((p, i) => {
        const on = pinIn(i);
        const px = (p.x / 900) * 1920;
        const py = (p.y / 620) * (1920 * 620) / 900;
        const col = p.fill >= 80 ? C.red : p.fill >= 55 ? C.amber : C.green;
        return (
          <div
            key={p.id}
            style={{
              position: 'absolute',
              left: px - 96,
              top: py - 150,
              width: 192,
              opacity: on,
              transform: `translateY(${(1 - on) * 16}px)`,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <div style={{padding: '8px 14px', borderRadius: 12, background: C.white, border: `2px solid ${col}`, fontSize: 19, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap', boxShadow: '0 16px 24px -18px rgba(15,23,42,0.7)'}}>
              {BINS[i].name.replace('Tempat Sampah', 'Tempat sampah')}
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 7}}>
              <span style={{padding: '4px 9px', borderRadius: 8, background: col, color: C.white, fontSize: 16, fontWeight: 800}}>{p.fill}%</span>
              <span style={{fontSize: 15, fontWeight: 700, color: C.muted}}>{BINS[i].dist}</span>
            </div>
          </div>
        );
      })}

      <div style={{position: 'absolute', left: 110, top: 78}}>
        <PartChip tone="dark">Bagian 3 · Lokasi uji coba</PartChip>
      </div>

      <div style={{position: 'absolute', left: 110, top: 152, width: 780}}>
        <Headline size={64} color={C.ink}>Tiga unit di sekitar</Headline>
        <Headline size={64} color={C.greenDark}>Danau Infinits ITS.</Headline>
        <Body size={26} style={{marginTop: 22, maxWidth: 660}}>
          Lokasi simulasi dipilih karena aktivitas pembuangan berjalan setiap hari, terjangkau petugas, dan mewakili kawasan kampus.
        </Body>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 110,
          bottom: 168,
          width: 760,
          padding: '22px 24px',
          borderRadius: 22,
          background: 'rgba(255,255,255,0.95)',
          border: `1.5px dashed #B45309`,
          opacity: noteOn,
          transform: `translateY(${(1 - noteOn) * 18}px)`,
          boxShadow: '0 30px 50px -40px rgba(15,23,42,0.55)',
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 12}}>
          <div style={{width: 44, height: 44, borderRadius: 13, background: C.amberSoft, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
            <Icon name="MapPin" size={22} color={C.amberInk} />
          </div>
          <div>
            <div style={{fontSize: 15, fontWeight: 800, letterSpacing: '0.1em', color: C.amberInk}}>RENCANA PENEMPATAN SIMULASI</div>
            <div style={{fontSize: 26, fontWeight: 800, color: C.ink, marginTop: 2}}>Danau Infinits, ITS Surabaya</div>
          </div>
          <div style={{flex: 1}} />
          <div style={{display: 'flex', alignItems: 'center', gap: 8, opacity: 0.5 + halo * 0.5}}>
            <span style={{width: 10, height: 10, borderRadius: 999, background: C.green}} />
            <span style={{fontSize: 16, fontWeight: 800, color: C.greenDark}}>3 titik</span>
          </div>
        </div>
        <div style={{marginTop: 12, fontSize: 19, color: C.muted, fontWeight: 600, lineHeight: 1.5}}>
          Titik ini adalah rencana penempatan pada tahap prototipe, bukan pemasangan yang sudah berjalan.
        </div>
      </div>
    </AbsoluteFill>
  );
};
