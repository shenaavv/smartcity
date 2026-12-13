import React from 'react';
import {AbsoluteFill, Html5Audio, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import {SCENES, PARTS} from './script.js';
import {SCENE_COMPONENTS} from './scenes/index.js';
import {Subtitles} from './Subtitles.jsx';
import {C, FONT} from './theme.js';
import {CL} from './anim.js';
import {NARRATION_RATE} from './timeline.js';

const Music = ({music, durationInFrames}) => {
  const f = useCurrentFrame();
  const fadeIn = interpolate(f, [0, 45], [0, 0.12], CL);
  const fadeOut = interpolate(f, [durationInFrames - 110, durationInFrames - 15], [0.12, 0], CL);
  return <Html5Audio src={staticFile(music.src)} volume={Math.min(fadeIn, fadeOut)} loop />;
};

const META = Object.fromEntries(SCENES.map((s) => [s.id, s]));

const SceneFrame = ({scene, meta, children}) => {
  const f = useCurrentFrame();
  const fin = meta.joinPrev ? 1 : interpolate(f, [0, 14], [0, 1], CL);
  const fout = meta.joinNext ? 1 : interpolate(f, [scene.duration - 12, scene.duration], [1, 0], CL);
  return <AbsoluteFill style={{opacity: Math.min(fin, fout)}}>{children}</AbsoluteFill>;
};

export const Video = ({timeline, music, footage}) => (
  <AbsoluteFill style={{background: C.paper, fontFamily: FONT, color: C.ink}}>
    {timeline.scenes.map((scene) => {
      const meta = META[scene.id];
      const Comp = SCENE_COMPONENTS[scene.id];
      return (
        <Sequence key={scene.id} from={scene.from} durationInFrames={scene.duration} name={scene.id}>
          <SceneFrame scene={scene} meta={meta}>
            <Comp scene={scene} meta={meta} partLabel={PARTS[meta.part - 1]} footage={footage} />
          </SceneFrame>
          {(scene.cues ?? []).map((cue) =>
            (cue.audio ?? []).map((a, k) => (
              <Sequence key={`${cue.id}-${k}`} from={cue.from + a.from} durationInFrames={a.duration} name={`narasi ${cue.id}.${k}`}>
                <Html5Audio src={staticFile(a.src)} volume={1} playbackRate={NARRATION_RATE} preservePitch />
              </Sequence>
            )),
          )}
        </Sequence>
      );
    })}
    <Subtitles timeline={timeline} />
    {music ? <Music music={music} durationInFrames={timeline.durationInFrames} /> : null}
  </AbsoluteFill>
);
