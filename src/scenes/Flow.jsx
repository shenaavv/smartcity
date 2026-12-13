import React from 'react';
import {AbsoluteFill, useCurrentFrame} from 'remotion';
import {C, FONT} from '../theme.js';
import {prog, pulse, clamp01, lerp} from '../anim.js';
import {PartChip, Headline, Body, SimBadge, Card} from '../ui/Kit.jsx';
import {Icon} from '../ui/Icon.jsx';

const STAGES = [
  {id: 'sen', label: 'Sensor A02YYUW', sub: 'ukur jarak', icon: 'Radar'},
  {id: 'esp', label: 'ESP32', sub: 'hitung isi', icon: 'Cpu'},
  {id: 'lora', label: 'LoRaWAN', sub: 'kirim telemetri', icon: 'RadioTower'},
  {id: 'tb', label: 'ThingsBoard', sub: 'simpan & rule chain', icon: 'Cloud'},
  {id: 'app', label: 'Aplikasi', sub: 'warga & petugas', icon: 'Smartphone'},
];

export const Flow = ({scene}) => {
  const f = useCurrentFrame();
  const c = scene.cues;

  const riseStart = c[2].from + 26;
  const emptyStart = c[6].from + 30;
  let fill = lerp(62, 85, prog(f, riseStart, 74));
  if (f >= emptyStart) fill = lerp(85, 24, prog(f, emptyStart, 70));
  const alerted = f >= c[4].from;
  const inPriority = f >= c[5].from;
  const pickedUp = f >= c[6].from + 26;
  const alertPulse = pulse(f, c[4].from, 48);
  const stageOn = (i) => clamp01(prog(f, c[0].from + 12 + i * 10, 18));

  const radius = 128;
  const circumference = 2 * Math.PI * radius;
  const arc = (circumference * Math.min(100, fill)) / 100;

  return (
    <AbsoluteFill style={{background: 'linear-gradient(175deg,#0C1D15 0%,#12291E 48%,#0A1912 100%)', fontFamily: FONT, color: C.white}}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)`,
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse at 50% 45%, black 25%, transparent 80%)',
          WebkitMaskImage: 'radial-gradient(ellipse at 50% 45%, black 25%, transparent 80%)',
        }}
      />
      <div style={{position: 'absolute', left: 110, top: 66, display: 'flex', alignItems: 'center', gap: 18}}>
        <PartChip tone="light">Bagian 5 · Simulasi alur kerja</PartChip>
        <SimBadge tone="light" label="SIMULASI ALUR KERJA" note="data contoh" />
      </div>

      <div style={{position: 'absolute', left: 110, top: 132, width: 900}}>
        <div style={{fontSize: 54, fontWeight: 800, letterSpacing: '-0.03em', lineHeight: 1.08}}>Satu skenario, dari 62% ke 85%.</div>
        <Body size={21} color="rgba(255,255,255,0.7)" style={{marginTop: 12, maxWidth: 860}}>
          Tempat sampah A terisi bertahap, melewati ambang 80%, masuk prioritas petugas, lalu diperbarui setelah diangkut.
        </Body>
      </div>

      {/* pipeline */}
      <div style={{position: 'absolute', left: 110, top: 300, width: 1700}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 0}}>
          {STAGES.map((s, i) => (
            <React.Fragment key={s.id}>
              <div
                style={{
                  width: 300,
                  padding: '16px 16px 14px',
                  borderRadius: 18,
                  background: 'rgba(255,255,255,0.07)',
                  border: `1.5px solid ${i === 0 || i === 4 ? 'rgba(102,227,154,0.5)' : 'rgba(255,255,255,0.16)'}`,
                  opacity: 0.3 + stageOn(i) * 0.7,
                  transform: `translateY(${(1 - stageOn(i)) * 12}px)`,
                }}
              >
                <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
                  <div style={{width: 34, height: 34, borderRadius: 10, background: 'rgba(102,227,154,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                    <Icon name={s.icon} size={17} color="#8CF0B1" />
                  </div>
                  <div style={{fontSize: 14, fontWeight: 800, color: 'rgba(255,255,255,0.55)'}}>{`0${i + 1}`}</div>
                </div>
                <div style={{fontSize: 19, fontWeight: 800, marginTop: 8}}>{s.label}</div>
                <div style={{fontSize: 14, fontWeight: 600, color: 'rgba(255,255,255,0.6)', marginTop: 2}}>{s.sub}</div>
              </div>
              {i < STAGES.length - 1 ? (
                <div style={{width: 50, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
                  <div style={{position: 'relative', width: 50, height: 3, background: 'rgba(255,255,255,0.16)'}}>
                    <div
                      style={{
                        position: 'absolute',
                        left: 0,
                        top: -3,
                        width: 6,
                        height: 6,
                        borderRadius: 999,
                        background: '#8CF0B1',
                        transform: `translateX(${Math.min(1, stageOn(i + 1)) * 44}px)`,
                        opacity: stageOn(i + 1) > 0.05 && stageOn(i + 1) < 0.98 ? 1 : 0.3,
                      }}
                    />
                  </div>
                </div>
              ) : null}
            </React.Fragment>
          ))}
        </div>
      </div>

      {/* gauge tempat sampah A */}
      <div style={{position: 'absolute', left: 110, top: 468, width: 620, height: 470, borderRadius: 26, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.14)', padding: '20px 24px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 10}}>
          <div style={{width: 30, height: 30, borderRadius: 9, background: 'rgba(102,227,154,0.16)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 13, fontWeight: 800, color: '#8CF0B1'}}>A</div>
          <div style={{fontSize: 18, fontWeight: 800}}>Tempat Sampah A</div>
          <div style={{flex: 1}} />
          <div style={{fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.5)'}}>telemetri tiap 5 menit</div>
        </div>
        <div style={{position: 'relative', marginTop: 8, display: 'flex', alignItems: 'center', gap: 26}}>
          <svg width={320} height={320} viewBox="0 0 320 320">
            <circle cx={160} cy={160} r={radius} stroke="rgba(255,255,255,0.12)" strokeWidth="26" fill="none" />
            <circle
              cx={160}
              cy={160}
              r={radius}
              stroke={fill >= 80 ? '#F87171' : fill >= 55 ? '#FBBF24' : '#4ADE80'}
              strokeWidth="26"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={`${arc} ${circumference}`}
              transform="rotate(-90 160 160)"
            />
            <text x={160} y={162} textAnchor="middle" fontSize="76" fontWeight="800" fill={C.white} fontFamily={FONT} style={{fontVariantNumeric: 'tabular-nums'}}>
              {Math.round(fill)}%
            </text>
            <text x={160} y={196} textAnchor="middle" fontSize="17" fontWeight="700" fill="rgba(255,255,255,0.6)" fontFamily={FONT}>
              isi tempat sampah
            </text>
          </svg>
          <div style={{display: 'flex', flexDirection: 'column', gap: 12}}>
            <div style={{padding: '10px 14px', borderRadius: 14, background: 'rgba(255,255,255,0.06)'}}>
              <div style={{fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.5)'}}>Jarak sensor</div>
              <div style={{fontSize: 24, fontWeight: 800, marginTop: 2}}>{Math.round(lerp(72, 14, fill / 100))} cm</div>
            </div>
            <div style={{padding: '10px 14px', borderRadius: 14, background: alerted ? 'rgba(248,113,113,0.16)' : 'rgba(255,255,255,0.06)', border: alerted ? '1px solid rgba(248,113,113,0.6)' : '1px solid transparent', transform: `scale(${1 + alertPulse * 0.03})`}}>
              <div style={{fontSize: 12, fontWeight: 700, color: 'rgba(255,255,255,0.5)'}}>Status</div>
              <div style={{fontSize: 20, fontWeight: 800, marginTop: 2, color: alerted ? '#FCA5A5' : '#8CF0B1'}}>
                {pickedUp ? 'Sudah diangkut' : alerted ? 'Hampir penuh' : 'Setengah terisi'}
              </div>
            </div>
            <div style={{display: 'flex', alignItems: 'center', gap: 7, fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.55)'}}>
              <Icon name="RadioTower" size={15} color="#8CF0B1" />
              LoRaWAN terhubung
            </div>
          </div>
        </div>
      </div>

      {/* grafik riwayat */}
      <div style={{position: 'absolute', left: 760, top: 468, width: 560, height: 470, borderRadius: 26, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.14)', padding: '20px 24px'}}>
        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
          <div style={{fontSize: 18, fontWeight: 800}}>Riwayat 24 jam</div>
          <div style={{display: 'flex', alignItems: 'center', gap: 6, fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.5)'}}>
            <span style={{width: 8, height: 8, borderRadius: 999, background: '#8CF0B1'}} /> isi (%)
          </div>
        </div>
        <svg width={500} height={300} viewBox="0 0 500 300" style={{marginTop: 12}}>
          {[0, 1, 2, 3].map((k) => (
            <line key={k} x1={40} x2={490} y1={40 + k * 62} y2={40 + k * 62} stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
          ))}
          <line x1={40} x2={40} y1={30} y2={240} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <line x1={40} x2={490} y1={240} y2={240} stroke="rgba(255,255,255,0.2)" strokeWidth="1.5" />
          <line x1={40} x2={490} y1={60} y2={60} stroke="rgba(248,113,113,0.6)" strokeWidth="1.5" strokeDasharray="7 7" />
          <text x={44} y={54} fontSize="13" fontWeight="700" fill="rgba(248,113,113,0.9)" fontFamily={FONT}>ambang 80%</text>
          <path
            d="M40 210 L110 200 L180 188 L250 156 L320 118 L390 86 L460 74"
            stroke="#8CF0B1"
            strokeWidth="4"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="900"
            strokeDashoffset={900 - 900 * clamp01(prog(f, c[2].from, 80))}
            opacity={pickedUp ? 0.4 : 1}
          />
          {pickedUp ? (
            <path
              d="M460 74 L480 190"
              stroke="#8CF0B1"
              strokeWidth="4"
              fill="none"
              strokeLinejoin="round"
              strokeDasharray="200"
              strokeDashoffset={200 - 200 * clamp01(prog(f, emptyStart, 40))}
            />
          ) : null}
          <text x={40} y={272} fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.45)" fontFamily={FONT}>06.00</text>
          <text x={250} y={272} fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.45)" fontFamily={FONT}>14.00</text>
          <text x={440} y={272} fontSize="13" fontWeight="600" fill="rgba(255,255,255,0.45)" fontFamily={FONT}>22.00</text>
        </svg>
      </div>

      {/* daftar prioritas petugas */}
      <div
        style={{
          position: 'absolute',
          left: 1380,
          top: 468,
          width: 430,
          height: 470,
          borderRadius: 26,
          background: 'rgba(255,255,255,0.06)',
          border: '1px solid rgba(255,255,255,0.16)',
          padding: '20px 22px',
          opacity: inPriority ? 1 : 0.32,
          transform: `translateY(${inPriority ? 0 : 18}px)`,
        }}
      >
        <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
          <Icon name="ClipboardList" size={19} color="#8CF0B1" />
          <div style={{fontSize: 18, fontWeight: 800}}>Prioritas angkut</div>
        </div>
        <div style={{marginTop: 14, display: 'flex', flexDirection: 'column', gap: 9}}>
          {[
            {id: 'A', v: 85, on: inPriority, first: true},
            {id: 'B', v: 62, on: true},
            {id: 'C', v: 24, on: true},
          ].map((r) => (
            <div
              key={r.id}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                padding: '11px 12px',
                borderRadius: 14,
                background: r.first && inPriority ? 'rgba(248,113,113,0.16)' : 'rgba(255,255,255,0.05)',
                border: r.first && inPriority ? '1px solid rgba(248,113,113,0.55)' : '1px solid rgba(255,255,255,0.08)',
                opacity: r.on ? 1 : 0,
              }}
            >
              <div style={{width: 26, height: 26, borderRadius: 8, background: 'rgba(255,255,255,0.12)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 800}}>{r.id}</div>
              <div style={{flex: 1, fontSize: 16, fontWeight: 700}}>Tempat Sampah {r.id}</div>
              <div style={{fontSize: 17, fontWeight: 800, color: r.v >= 80 ? '#FCA5A5' : r.v >= 55 ? '#FCD34D' : '#8CF0B1'}}>{r.v}%</div>
            </div>
          ))}
        </div>
        <div style={{marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(255,255,255,0.14)'}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 14, fontWeight: 700, color: 'rgba(255,255,255,0.55)'}}>
            <Icon name="Smartphone" size={15} color="#8CF0B1" />
            Warga melihat status hampir penuh
          </div>
          <div
            style={{
              marginTop: 10,
              padding: '10px 12px',
              borderRadius: 12,
              background: pickedUp ? 'rgba(102,227,154,0.18)' : 'rgba(255,255,255,0.08)',
              border: pickedUp ? '1px solid rgba(102,227,154,0.6)' : '1px solid transparent',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              fontSize: 15,
              fontWeight: 800,
              color: pickedUp ? '#B7F7CB' : 'rgba(255,255,255,0.6)',
            }}
          >
            <Icon name={pickedUp ? 'CircleCheck' : 'Truck'} size={16} color={pickedUp ? '#B7F7CB' : 'rgba(255,255,255,0.6)'} />
            {pickedUp ? 'Sudah diangkut · isi turun ke 24%' : 'Menunggu pengangkutan'}
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
