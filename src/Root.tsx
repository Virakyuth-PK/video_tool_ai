import React from 'react';
import {Composition} from 'remotion';
import {Demo} from './Demo';
import {FPS, TOTAL} from './shots';

export const RemotionRoot: React.FC = () => (
  <Composition id="OcicDemo" component={Demo} durationInFrames={Math.round(TOTAL * FPS)} fps={FPS} width={1080} height={1920} />
);
