import React from 'react';
import {C, FONT} from '../theme.js';

// Peta sederhana kawasan Danau Infinits ITS.
// viewBox 0 0 900 620, dipakai di layar aplikasi maupun di adegan peta penuh.
export const MiniMap = ({width = 900, pins = [], selected = null, showLabels = true, dim = 0, style}) => {
  const height = (width * 620) / 900;
  return (
    <svg width={width} height={height} viewBox="0 0 900 620" style={style}>
      <defs>
        <linearGradient id="lake" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#BFE0F0" />
          <stop offset="100%" stopColor="#95C6E2" />
        </linearGradient>
        <linearGradient id="mapground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#EDF3EA" />
          <stop offset="100%" stopColor="#E1EBDD" />
        </linearGradient>
      </defs>

      <rect width="900" height="620" fill="url(#mapground)" />

      {/* area hijau */}
      <path d="M0 40 Q120 10 250 48 T520 30 Q640 22 760 58 T900 40 V0 H0 Z" fill="#D6E8CE" />
      <path d="M0 620 V520 Q140 500 260 540 T520 548 Q700 556 900 512 V620 Z" fill="#D6E8CE" />
      <ellipse cx="120" cy="300" rx="86" ry="120" fill="#D6E8CE" opacity="0.85" />
      <ellipse cx="808" cy="330" rx="86" ry="132" fill="#D6E8CE" opacity="0.85" />

      {/* jalan setapak */}
      <path d="M40 560 Q220 470 300 360 T470 250 Q580 210 700 180 T880 130" stroke="#F3F1E6" strokeWidth="30" fill="none" strokeLinecap="round" />
      <path d="M120 90 Q240 210 330 300 T470 420 Q580 492 740 512" stroke="#F3F1E6" strokeWidth="24" fill="none" strokeLinecap="round" />
      <path d="M40 560 Q220 470 300 360 T470 250 Q580 210 700 180 T880 130" stroke="#E7E3D2" strokeWidth="2" fill="none" strokeDasharray="14 12" />

      {/* danau */}
      <path
        d="M352 196 Q400 150 470 158 Q556 168 596 226 Q640 292 606 366 Q570 444 486 460 Q400 476 350 410 Q306 348 318 288 Q326 232 352 196 Z"
        fill="url(#lake)"
        stroke="#8FBFD9"
        strokeWidth="3"
      />
      <path d="M372 214 Q412 178 470 184" stroke="#FFFFFF" strokeWidth="7" fill="none" opacity="0.5" strokeLinecap="round" />
      <text x={470} y={318} textAnchor="middle" fontSize="21" fontWeight="700" fill={C.lakeInk} fontFamily={FONT}>
        Danau Infinits
      </text>
      <text x={470} y={346} textAnchor="middle" fontSize="16" fontWeight="600" fill={C.lakeInk} opacity="0.75" fontFamily={FONT}>
        ITS Surabaya
      </text>

      {/* bangunan kampus */}
      <g fill={C.building} stroke="#C3CFC5" strokeWidth="2">
        <rect x="60" y="196" width="58" height="76" rx="8" />
        <rect x="72" y="282" width="42" height="46" rx="6" />
        <rect x="754" y="212" width="60" height="88" rx="8" />
        <rect x="700" y="70" width="74" height="46" rx="7" />
        <rect x="146" y="470" width="66" height="42" rx="7" />
      </g>
      <text x="89" y="240" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7C8B7F" fontFamily={FONT}>Gedung</text>
      <text x="89" y="257" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7C8B7F" fontFamily={FONT}>ITS</text>
      <text x="784" y="262" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7C8B7F" fontFamily={FONT}>Gedung</text>
      <text x="784" y="279" textAnchor="middle" fontSize="13" fontWeight="700" fill="#7C8B7F" fontFamily={FONT}>ITS</text>

      {/* titik tempat sampah */}
      {pins.map((p) => {
        const isSel = selected === p.id;
        const col = p.fill >= 80 ? C.red : p.fill >= 55 ? C.amber : C.green;
        return (
          <g key={p.id} transform={`translate(${p.x} ${p.y})`} opacity={1 - dim * (isSel ? 0 : 0.35)}>
            {isSel ? <circle r="42" fill={col} opacity="0.16" /> : null}
            <circle r={isSel ? 21 : 17} fill={C.white} stroke={col} strokeWidth={isSel ? 6 : 5} />
            <circle r={isSel ? 9 : 7} fill={col} />
            {showLabels ? (
              <g transform={`translate(0 ${isSel ? -44 : -38})`}>
                <rect x="-40" y="-19" width="80" height="34" rx="10" fill={C.white} stroke={col} strokeWidth="2" />
                <text x="0" y="5" textAnchor="middle" fontSize="18" fontWeight="800" fill={C.ink} fontFamily={FONT}>
                  {p.label ?? p.id}
                </text>
              </g>
            ) : null}
            {showLabels ? (
              <g transform="translate(30 8)">
                <rect x="0" y="-13" width="62" height="26" rx="8" fill={col} />
                <text x="31" y="6" textAnchor="middle" fontSize="15" fontWeight="800" fill={C.white} fontFamily={FONT}>
                  {p.fill}%
                </text>
              </g>
            ) : null}
          </g>
        );
      })}
    </svg>
  );
};
