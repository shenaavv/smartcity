import React from 'react';
import {C, FONT} from '../theme.js';

// Denah kawasan mengikuti tata letak sekitar InfinITS Tekno Sains Park:
// Kantin Pusat ITS di utara, Gedung Tower 2 dan Departemen Teknik Material &
// Metalurgi di timur laut, Jl. Teknik Perkapalan di timur, Jl. Arsitektur di barat.
export const ParkMap = ({width = 860, pins = [], selected = null}) => {
  const height = (width * 736) / 860;
  return (
    <svg width={width} height={height} viewBox="0 0 860 736">
      <defs>
        <linearGradient id="pm-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1A2740" />
          <stop offset="100%" stopColor="#131F34" />
        </linearGradient>
      </defs>
      <rect width="860" height="736" fill="url(#pm-bg)" />

      {/* blok bangunan kampus */}
      <g fill="#22314D" stroke="#2E405F" strokeWidth="2">
        <rect x="40" y="88" width="130" height="96" rx="8" />
        <rect x="196" y="60" width="150" height="70" rx="8" />
        <rect x="330" y="92" width="120" height="90" rx="8" />
        <rect x="640" y="150" width="180" height="90" rx="8" />
        <rect x="620" y="470" width="170" height="96" rx="8" />
        <rect x="40" y="470" width="150" height="120" rx="8" />
      </g>

      {/* jalan */}
      <path d="M0 300 H860" stroke="#2B3D5C" strokeWidth="34" />
      <path d="M0 300 H860" stroke="#3B5075" strokeWidth="2" strokeDasharray="16 14" />
      <path d="M300 0 V736" stroke="#2B3D5C" strokeWidth="26" />
      <path d="M300 0 V736" stroke="#3B5075" strokeWidth="2" strokeDasharray="14 12" />
      <path d="M0 590 Q300 560 470 600 T860 580" stroke="#2B3D5C" strokeWidth="22" fill="none" />
      <path d="M540 320 L660 736" stroke="#22314D" strokeWidth="18" />

      {/* taman */}
      <path
        d="M330 360 Q420 330 540 352 Q640 372 664 456 Q686 552 594 610 Q500 668 400 640 Q320 616 304 528 Q292 440 330 360 Z"
        fill="#1E3B2E"
        stroke="#3D7A5B"
        strokeWidth="3"
      />
      <path
        d="M356 402 Q430 380 520 398 Q596 414 616 486 Q634 560 560 602 Q486 640 414 616 Q350 594 338 524 Q328 452 356 402 Z"
        fill="none"
        stroke="#55A07A"
        strokeWidth="2"
        strokeDasharray="9 9"
      />

      {/* label tempat */}
      <g fontFamily={FONT} fontWeight="700" fill="#7C8EAE" fontSize="15">
        <text x="105" y="80" textAnchor="middle">Kantin Pusat ITS</text>
        <text x="271" y="52" textAnchor="middle">Departemen Teknik</text>
        <text x="271" y="70" textAnchor="middle">Sistem dan Industri</text>
        <text x="390" y="84" textAnchor="middle">Gedung Tower 2 ITS</text>
        <text x="740" y="142" textAnchor="middle">Departemen Teknik</text>
        <text x="740" y="160" textAnchor="middle">Material &amp; Metalurgi</text>
        <text x="705" y="462" textAnchor="middle">Departemen</text>
        <text x="705" y="480" textAnchor="middle">Teknik Perkapalan</text>
        <text x="115" y="462" textAnchor="middle">Jl. Arsitektur</text>
        <text x="800" y="620" textAnchor="middle">Jl. Hidrografi</text>
      </g>

      <text x="470" y="392" textAnchor="middle" fontSize="20" fontWeight="800" fill="#8FE3B4" fontFamily={FONT}>
        InfinITS
      </text>
      <text x="470" y="414" textAnchor="middle" fontSize="20" fontWeight="800" fill="#8FE3B4" fontFamily={FONT}>
        Tekno Sains Park
      </text>

      {/* penanda tengah: lokasi terpilih di peta asli */}
      <g transform="translate(360 512)">
        <circle r="30" fill="#DC2626" opacity="0.18" />
        <path d="M0 -26 C-15 -26 -26 -14 -26 0 C-26 18 0 40 0 40 C0 40 26 18 26 0 C26 -14 15 -26 0 -26 Z" fill="#E23B3B" stroke="#FFFFFF" strokeWidth="3" />
        <circle cy="-2" r="9" fill="#FFFFFF" />
      </g>

      {/* titik tempat sampah */}
      {pins.map((p) => {
        const col = p.fill >= 80 ? C.red : p.fill >= 55 ? C.amber : '#3FB77B';
        const on = selected === p.id;
        return (
          <g key={p.id} transform={`translate(${p.x} ${p.y})`}>
            {on ? <circle r="30" fill={col} opacity="0.22" /> : null}
            <circle r={on ? 16 : 13} fill="#0F1B2D" stroke={col} strokeWidth={on ? 5 : 4} />
            <circle r={on ? 7 : 5} fill={col} />
            <g transform={`translate(0 ${on ? -34 : -30})`}>
              <rect x="-34" y="-15" width="68" height="30" rx="9" fill="#F5F9F6" stroke={col} strokeWidth="2" />
              <text x="0" y="6" textAnchor="middle" fontSize="16" fontWeight="800" fill="#14202F" fontFamily={FONT}>{p.id} · {p.fill}%</text>
            </g>
          </g>
        );
      })}
    </svg>
  );
};
