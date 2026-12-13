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
  const linkOn = clamp01(prog(f, c[3].from + 10, 80));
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
        <div style={{marginTop: 10, position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '9px 10px', borderRadius: 12, background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.1)'}}>
          {[['Radar', 'Sensor'], ['Cpu', 'ESP32'], ['RadioTower', 'LoRa'], ['Cloud', 'ThingsBoard'], ['Smartphone', 'App']].map(([ic, label], i) => (
            <React.Fragment key={label}>
              <div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, opacity: linkOn > i * 0.18 ? 1 : 0.4}}>
                <Icon name={ic} size={15} color="#8CF0B1" />
                <span style={{fontSize: 9.5, fontWeight: 700, color: 'rgba(255,255,255,0.7)'}}>{label}</span>
              </div>
              {i < 4 ? <div style={{width: 14, height: 2, background: 'rgba(255,255,255,0.18)', position: 'relative'}} /> : null}
            </React.Fragment>
          ))}
          <div style={{position: 'absolute', left: `${4 + linkOn * 88}%`, top: 8, width: 7, height: 7, borderRadius: 999, background: '#FCD34D', boxShadow: '0 0 10px rgba(252,211,77,0.8)'}} />
        </div>

        <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 12}}>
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

      {/* aplikasi warga menerima status dari alat */}
      <div style={{position: 'absolute', left: 1380, top: 468, width: 430, height: 470, borderRadius: 26, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.16)', padding: '18px 20px'}}>
        <div style={{display: 'flex', alignItems: 'center', gap: 9}}>
          <Icon name="Smartphone" size={19} color="#8CF0B1" />
          <div style={{fontSize: 18, fontWeight: 800}}>Aplikasi warga</div>
          <div style={{flex: 1}} />
          <div style={{fontSize: 12, fontWeight: 800, padding: '4px 9px', borderRadius: 999, background: 'rgba(102,227,154,0.16)', color: '#B7F7CB'}}>LoRaWAN</div>
        </div>

        <div style={{marginTop: 12, borderRadius: 18, background: '#F5F9F6', padding: '12px 12px 10px', color: C.ink}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8}}>
            <div style={{width: 24, height: 24, borderRadius: 7, background: pickedUp ? C.greenSoft : alerted ? C.redSoft : C.amberSoft, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11, fontWeight: 800, color: pickedUp ? C.greenDark : alerted ? '#B91C1C' : C.amberInk}}>A</div>
            <div style={{flex: 1, fontSize: 15, fontWeight: 800}}>Tempat Sampah A</div>
            <div style={{fontSize: 20, fontWeight: 800, color: pickedUp ? C.greenDark : alerted ? '#B91C1C' : C.amberInk}}>{Math.round(fill)}%</div>
          </div>
          <div style={{marginTop: 8, height: 7, borderRadius: 999, background: C.line, overflow: 'hidden'}}>
            <div style={{width: `${fill}%`, height: '100%', borderRadius: 999, background: pickedUp ? C.green : alerted ? C.red : C.amber}} />
          </div>
          <div style={{marginTop: 8, display: 'flex', alignItems: 'center', gap: 7, fontSize: 12, fontWeight: 700, color: C.sub}}>
            <Icon name="RadioTower" size={13} color={C.greenDark} />
            Sensor aktif · diperbarui 5 menit lalu
          </div>

          <div
            style={{
              marginTop: 10,
              borderRadius: 12,
              border: `1.5px solid ${alerted ? C.red : C.line}`,
              background: alerted ? C.redSoft : C.slate,
              padding: '8px 9px',
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              opacity: alerted ? 1 : 0.35,
              transform: `translateY(${alerted ? 0 : 8}px)`,
            }}
          >
            <Icon name={pickedUp ? 'CircleCheck' : 'TriangleAlert'} size={15} color={pickedUp ? C.greenDark : '#B91C1C'} />
            <div style={{flex: 1}}>
              <div style={{fontSize: 11.5, fontWeight: 800, color: pickedUp ? C.greenDeep : '#B91C1C'}}>
                {pickedUp ? 'Sudah diangkut · isi 24%' : 'Hampir penuh · 85%'}
              </div>
              <div style={{fontSize: 10, fontWeight: 600, color: C.sub, marginTop: 1}}>
                {pickedUp ? 'Status diperbarui otomatis' : 'Masuk prioritas angkut hari ini 16.00'}
              </div>
            </div>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 7, marginTop: 9, fontSize: 11.5, fontWeight: 700, color: C.sub}}>
            <Icon name="ClipboardList" size={13} color={C.greenDark} />
            Laporan: sampah menumpuk
            <div style={{flex: 1}} />
            <span style={{fontSize: 11, fontWeight: 800, color: pickedUp ? C.greenDeep : alerted ? C.amberInk : C.faint}}>
              {pickedUp ? 'selesai' : alerted ? 'dikirim' : 'menunggu'}
            </span>
          </div>
        </div>

        <div style={{marginTop: 12, display: 'flex', flexDirection: 'column', gap: 7}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>
            <Icon name="ClipboardList" size={15} color="#8CF0B1" />
            Daftar prioritas petugas
            <div style={{flex: 1}} />
            <span style={{fontSize: 13, fontWeight: 800, color: inPriority ? '#FCA5A5' : 'rgba(255,255,255,0.4)'}}>{inPriority ? 'A · 85%' : 'menunggu'}</span>
          </div>
          <div style={{display: 'flex', alignItems: 'center', gap: 8, fontSize: 13, fontWeight: 700, color: 'rgba(255,255,255,0.6)'}}>
            <Icon name="Bell" size={15} color="#8CF0B1" />
            Notifikasi warga
            <div style={{flex: 1}} />
            <span style={{fontSize: 13, fontWeight: 800, color: alerted ? '#FCA5A5' : 'rgba(255,255,255,0.4)'}}>{pickedUp ? 'selesai' : alerted ? 'terkirim' : 'menunggu'}</span>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};
