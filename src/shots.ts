// Pacing engine: applies SLOW to the raw shot data in project.config.ts.
// Nothing project-specific lives here.
import {COUNTER_END_RAW, FPS, RAW_CAPTIONS, RAW_COUNTER, RAW_SHOTS, SLOW, SOURCE} from './project.config';
import type {Caption, Shot} from './types';

export {FPS, C, RECAP} from './project.config';
export const SRC_W = SOURCE.width;
export const SRC_H = SOURCE.height;
export const SRC_TOP_CROP = SOURCE.topCrop;
export type {Caption, Key, Ripple, Shot, Tag, VideoShot} from './types';

const x = (t: number) => +(t * SLOW).toFixed(3);
export const SHOTS: Shot[] = RAW_SHOTS.map((sh) => sh.kind !== 'video' ? {...sh, from: x(sh.from), to: x(sh.to)} : {
  ...sh, from: x(sh.from), to: x(sh.to),
  keys: sh.keys.map((k) => ({...k, t: x(k.t)})),
  tags: sh.tags?.map((g) => ({...g, from: x(g.from), to: x(g.to)})),
});
export const CAPTIONS: Caption[] = RAW_CAPTIONS.map((c) => ({...c, from: x(c.from), to: x(c.to)}));
export const COUNTER = RAW_COUNTER.map((c) => ({...c, t: x(c.t)}));
export const COUNTER_END = x(COUNTER_END_RAW);
export const TOTAL = SHOTS[SHOTS.length - 1].to;
