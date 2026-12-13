import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame} from 'remotion';
import {C, FONT, BINS} from '../theme.js';
import {prog, pulse} from '../anim.js';
import {PartChip, Headline, Body, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';
import {ParkMap} from '../ui/ParkMap.jsx';
import {FootageFrame, footageSrc, CREDITS} from '../ui/Footage.jsx';

const PINS = [
  {id: 'A', x: 330, y: 186, fill: 85},
  {id: 'B', x: 640, y: 300, fill: 62},
  {id: 'C', x: 430, y: 486, fill: 24},
];

export const Site = ({scene, footage}) => {
  const f = useCurrentFrame();
  const c = scene.cues;
  const clip = null;
  const photo = footageSrc(footage, 'site');
  const photo2 = footageSrc(footage, 'site2');
  const mapIn = prog(f, 0, 24);
  const pinsOn = prog(f, c[0].from + 16, 20);
  const noteOn = prog(f, c[1].from, 18);
  const halo = pulse(f, c[1].from + 10, 46);

  return (
    <AbsoluteFill style={{background: `linear-gradient(160deg,${C.paper} 0%,#EAF1EB 100%)`, fontFamily: FONT}}>
      <div style={{position: 'absolute', left: 110, top: 74}}>
        <PartChip tone="dark">Bagian 3 · Lokasi simulasi</PartChip>
      </div>

      <div style={{position: 'absolute', left: 110, top: 148, width: 780}}>
        <Headline size={58} color={C.ink}>Tiga unit di sekitar</Headline>
        <Headline size={58} color={C.greenDark}>InfinITS Tekno Sains Park.</Headline>
        <Body size={22} style={{marginTop: 18, maxWidth: 700}}>
          Lokasi dipilih karena aktivitas pembuangan berjalan setiap hari, terjangkau petugas, dan mewakili kawasan kampus.
        </Body>
      </div>

      <div
        style={{
          position: 'absolute',
          left: 110,
          top: 470,
          width: 780,
          padding: '20px 22px',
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
          <div style={{flex: 1}}>
            <div style={{fontSize: 14, fontWeight: 800, letterSpacing: '0.1em', color: C.amberInk}}>RENCANA PENEMPATAN SIMULASI</div>
            <div style={{fontSize: 26, fontWeight: 800, color: C.ink, marginTop: 2}}>InfinITS Tekno Sains Park</div>
            <div style={{fontSize: 15, color: C.sub, fontWeight: 600, marginTop: 2}}>Jl. Arief Rahman Hakim, Keputih, Sukolilo, Surabaya</div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 7, opacity: 0.55 + halo * 0.45}}>
            <span style={{width: 9, height: 9, borderRadius: 999, background: C.green}} />
            <span style={{fontSize: 15, fontWeight: 800, color: C.greenDark}}>3 titik</span>
          </div>
        </div>
        <div style={{marginTop: 12, fontSize: 18, color: C.muted, fontWeight: 600, lineHeight: 1.5}}>
          Titik ini adalah rencana penempatan pada tahap prototipe, bukan pemasangan yang sudah berjalan.
        </div>
        <div style={{marginTop: 14, display: 'flex', gap: 8}}>
          {BINS.map((b) => (
            <div key={b.id} style={{display: 'flex', alignItems: 'center', gap: 7, padding: '8px 12px', borderRadius: 12, background: C.slate, border: `1px solid ${C.line}`}}>
              <span style={{padding: '2px 7px', borderRadius: 7, background: b.fill >= 80 ? C.redSoft : b.fill >= 55 ? C.amberSoft : C.greenSoft, color: b.fill >= 80 ? '#B91C1C' : b.fill >= 55 ? C.amberInk : C.greenDark, fontSize: 13, fontWeight: 800}}>{b.id}</span>
              <span style={{fontSize: 15, fontWeight: 700, color: C.muted}}>{b.fill}%</span>
            </div>
          ))}
        </div>
      </div>

      <Card pad={0} style={{position: 'absolute', right: 110, top: 148, width: 860, height: 736, overflow: 'hidden', opacity: mapIn, transform: `translateY(${(1 - mapIn) * 20}px)`}}>
        {photo ? (
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <Img src={staticFile(photo)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
            <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(15,23,42,0.34) 0%,rgba(15,23,42,0) 26%,rgba(15,23,42,0.42) 100%)'}} />
            {[
              {id: 'A', l: 24, t: 46, fill: 85},
              {id: 'B', l: 58, t: 56, fill: 62},
              {id: 'C', l: 40, t: 72, fill: 24},
            ].map((p) => {
              const col = p.fill >= 80 ? C.red : p.fill >= 55 ? C.amber : '#3FB77B';
              return (
                <div key={p.id} style={{position: 'absolute', left: `${p.l}%`, top: `${p.t}%`, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 6, opacity: pinsOn}}>
                  <div style={{padding: '5px 10px', borderRadius: 999, background: 'rgba(255,255,255,0.95)', border: `2px solid ${col}`, fontSize: 16, fontWeight: 800, color: C.ink, whiteSpace: 'nowrap'}}>{p.id} · {p.fill}%</div>
                  <div style={{width: 16, height: 16, borderRadius: 999, background: col, border: `3px solid ${C.white}`, boxShadow: '0 6px 12px rgba(15,23,42,0.5)'}} />
                </div>
              );
            })}
            <div style={{position: 'absolute', left: 16, top: 16, display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px', borderRadius: 999, background: 'rgba(15,23,42,0.88)', border: '1px solid rgba(255,255,255,0.18)', color: C.white, fontSize: 16, fontWeight: 700}}>
              <span style={{width: 7, height: 7, borderRadius: 999, background: '#4ADE80'}} />
              InfinITS Tekno Sains Park
            </div>
            {photo2 ? (
              <div style={{position: 'absolute', right: 16, top: 16, width: 230, height: 160, borderRadius: 14, overflow: 'hidden', border: '3px solid rgba(255,255,255,0.92)', boxShadow: '0 18px 30px -18px rgba(15,23,42,0.8)'}}>
                <Img src={staticFile(photo2)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
                <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, padding: '3px 7px', background: 'rgba(15,23,42,0.7)', color: C.white, fontSize: 11, fontWeight: 700}}>Danau InfinITS</div>
              </div>
            ) : null}
          </div>
        ) : (
          <div style={{position: 'absolute', inset: 0, overflow: 'hidden'}}>
            <ParkMap width={860} pins={[
              {id: 'A', x: 404, y: 470, fill: 85},
              {id: 'B', x: 572, y: 508, fill: 62},
              {id: 'C', x: 470, y: 606, fill: 24},
            ]} selected={null} />
            <div style={{position: 'absolute', left: 16, top: 16, display: 'flex', alignItems: 'center', gap: 9, padding: '8px 14px', borderRadius: 999, background: 'rgba(15,23,42,0.9)', border: '1px solid rgba(255,255,255,0.18)', color: C.white, fontSize: 16, fontWeight: 700}}>
              <span style={{width: 7, height: 7, borderRadius: 999, background: '#4ADE80'}} />
              Denah kawasan InfinITS Tekno Sains Park
            </div>
          </div>
        )}
        <div style={{position: 'absolute', left: 16, right: 16, bottom: 16, display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.96)', border: `1px solid ${C.line}`}}>
          <Icon name="Info" size={18} color={C.amberInk} />
          <div style={{fontSize: 16, fontWeight: 700, color: C.muted, lineHeight: 1.4}}>
            Titik A, B, dan C adalah rencana penempatan simulasi di tepi danau.
          </div>
        </div>
      </Card>
    </AbsoluteFill>
  );
};
