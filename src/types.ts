// Shared types. Times are seconds. Source coordinates are pixels on the recording.
// s = phone width as a fraction of the 1080px frame (0.92 = 92%, 1.4 = 1.4x tight).

export type Key = {t: number; s: number; fx: number; fy: number};
export type Ripple = {src: number; x: number; y: number};
export type Tag = {text: string; x: number; y: number; from: number; to: number}; // from/to = output time

export type VideoShot = {
  kind: 'video';
  name: string;
  from: number;
  to: number;
  src: number; // source start
  srcEnd: number; // source end
  freeze?: string; // still image in /public instead of video
  keys: Key[]; // t relative to shot start
  ripples?: Ripple[];
  tags?: Tag[];
};
// Interlude cards: 'intro' = headline + tile panel, 'recap' = numbered checklist.
export type CardShot = {kind: 'intro' | 'recap'; name: string; from: number; to: number};
export type Shot = VideoShot | CardShot;

export type Caption = {from: number; to: number; words: string[]; key: number};
export type CounterTick = {t: number; n: number};

export type Theme = {bg: string; ink: string; accent: string; white: string};
