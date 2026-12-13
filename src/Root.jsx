import React from 'react';
import {Composition} from 'remotion';
import './font.js';
import {Video} from './Video.jsx';
import {SCENES} from './script.js';
import {buildTimeline, FPS} from './timeline.js';

// Tanpa props (Remotion Studio), durasi diperkirakan dari panjang naskah.
// Saat render, scripts/prepare.mjs mengirim timeline dari durasi rekaman sebenarnya.
export const Root = () => (
  <Composition
    id="SmartWaste"
    component={Video}
    width={1920}
    height={1080}
    fps={FPS}
    durationInFrames={300}
    defaultProps={{timeline: null, music: null, footage: null}}
    calculateMetadata={({props}) => {
      const timeline = props.timeline ?? buildTimeline(SCENES);
      return {durationInFrames: timeline.durationInFrames, props: {timeline, music: props.music ?? null, footage: props.footage ?? null}};
    }}
  />
);
