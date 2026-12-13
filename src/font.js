import {cancelRender, continueRender, delayRender, staticFile} from 'remotion';

// Plus Jakarta Sans (OFL), sama dengan tipografi aplikasi SmartWaste.
const handle = delayRender('Memuat font Plus Jakarta Sans');
const face = new FontFace('Jakarta', `url('${staticFile('fonts/PlusJakartaSans.ttf')}') format('truetype')`, {
  weight: '200 800',
});

face
  .load()
  .then(() => {
    document.fonts.add(face);
    continueRender(handle);
  })
  .catch((err) => cancelRender(err));
