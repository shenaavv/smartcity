import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, staticFile} from 'remotion';

// Rekaman nyata dipakai bila berkasnya ada di public/footage/.
// Kalau belum ada, adegan kembali memakai ilustrasi, jadi render tetap jalan.
// Berkas video diputar, berkas gambar (jpg/png) ditampilkan diam.
export const Footage = ({src, startFrom = 0, muted = true, style}) => {
  const isImage = /\.(jpe?g|png)$/i.test(src);
  return (
    <AbsoluteFill style={{overflow: 'hidden', ...style}}>
      {isImage ? (
        <Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      ) : (
        <OffthreadVideo src={staticFile(src)} muted={muted} startFrom={startFrom} style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      )}
    </AbsoluteFill>
  );
};

export const footageSrc = (footage, key) => (footage && footage[key] ? footage[key] : null);

// Bingkai rekaman nyata untuk menggantikan ilustrasi pada posisi yang sama.
export const FootageFrame = ({src, style, label, sub, radius = 34}) => (
  <div style={{position: 'absolute', overflow: 'hidden', borderRadius: radius, border: '1px solid rgba(15,23,42,0.12)', boxShadow: '0 60px 90px -60px rgba(15,23,42,0.55)', ...style}}>
    <Footage src={src} style={{position: 'absolute'}} />
    <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(180deg,rgba(15,23,42,0.28) 0%,rgba(15,23,42,0) 34%,rgba(15,23,42,0.52) 100%)'}} />
    {label ? (
      <div style={{position: 'absolute', left: 16, top: 16, display: 'flex', alignItems: 'center', gap: 8, padding: '7px 13px', borderRadius: 999, background: 'rgba(15,23,42,0.8)', color: '#fff', fontSize: 15, fontWeight: 700}}>
        <span style={{width: 7, height: 7, borderRadius: 999, background: '#F87171'}} />
        {label}
      </div>
    ) : null}
    {sub ? (
      <div style={{position: 'absolute', left: 18, right: 18, bottom: 16, color: '#fff', fontSize: 17, fontWeight: 700, lineHeight: 1.4, textShadow: '0 2px 12px rgba(0,0,0,0.5)'}}>
        {sub}
      </div>
    ) : null}
  </div>
);
