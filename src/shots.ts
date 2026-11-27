// All times in seconds. Source coordinates are pixels on the 1242x2688 recording.
// s = phone width as a fraction of the 1080px frame (0.92 = 92%, 1.4 = 1.4x tight).

export const FPS = 30;
export const SLOW = 1.2; // pacing: 1.0 = original 25s cut, 1.2 = slower
export const SRC_W = 1242;
export const SRC_H = 2688;
export const SRC_TOP_CROP = 150; // hides the iOS status bar and the DEBUG ribbon

export const C = {
  cream: '#F6F1E7',
  ink: '#141414',
  rust: '#B5481F',
  white: '#FFFFFF',
};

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
export type CardShot = {kind: 'guest' | 'recap'; name: string; from: number; to: number};
export type Shot = VideoShot | CardShot;

const W = (t: number, s: number, fx = 621, fy = 1350): Key => ({t, s, fx, fy});

const RAW_SHOTS: Shot[] = [
  {kind: 'video', name: 'Hook – resident home', from: 0, to: 2.0, src: 0, srcEnd: 0.8,
    keys: [W(0, 0.76), W(2.0, 0.77)]},
  {kind: 'video', name: 'Billing summary', from: 2.0, to: 3.4, src: 0.75, srcEnd: 0.75, freeze: 'freeze_billing.png',
    keys: [W(0, 0.77, 621, 1300), {t: 0.35, s: 1.4, fx: 620, fy: 1050}, {t: 1.4, s: 1.44, fx: 620, fy: 1060}],
    tags: [{text: 'TOTAL DUE', x: 640, y: 900, from: 2.45, to: 3.4}]},
  {kind: 'video', name: 'Services + news', from: 3.4, to: 6.4, src: 0.8, srcEnd: 3.9,
    keys: [W(0, 0.765), W(3.0, 0.78, 621, 1300)]},
  {kind: 'video', name: 'Guest Mode tap', from: 6.4, to: 7.8, src: 3.9, srcEnd: 4.6,
    keys: [W(0, 0.78, 621, 1300), {t: 0.35, s: 1.35, fx: 900, fy: 1516}, {t: 1.4, s: 1.38, fx: 900, fy: 1516}],
    ripples: [{src: 4.48, x: 956, y: 1516}],
    tags: [{text: 'GUEST MODE', x: 956, y: 1516, from: 6.8, to: 7.8}]},
  {kind: 'guest', name: 'Interlude – Guest Mode', from: 7.8, to: 10.2},
  {kind: 'video', name: 'Guest home -> Projects', from: 10.2, to: 11.8, src: 4.6, srcEnd: 6.3,
    keys: [W(0, 0.765), W(1.6, 0.775, 621, 1400)],
    ripples: [{src: 6.2, x: 328, y: 1468}]},
  {kind: 'video', name: 'Project list', from: 11.8, to: 14.0, src: 6.3, srcEnd: 7.9,
    keys: [W(0, 0.765, 621, 1200), W(0.7, 0.77, 621, 1200), {t: 1.05, s: 1.3, fx: 621, fy: 1000}, {t: 2.2, s: 1.33, fx: 621, fy: 1000}],
    tags: [{text: '3 PROJECTS', x: 621, y: 700, from: 13.2, to: 14.0}]},
  {kind: 'video', name: 'For Rent tap', from: 14.0, to: 15.4, src: 7.9, srcEnd: 8.88,
    keys: [{t: 0, s: 1.38, fx: 400, fy: 1800}, {t: 1.4, s: 1.4, fx: 400, fy: 1820}],
    ripples: [{src: 8.78, x: 328, y: 1878}],
    tags: [{text: 'FOR RENT', x: 328, y: 1878, from: 14.3, to: 15.4}]},
  {kind: 'video', name: 'Rental grid', from: 15.4, to: 17.0, src: 9.95, srcEnd: 11.17,
    keys: [W(0, 0.765, 621, 1200), W(1.6, 0.775, 621, 1200)],
    tags: [{text: '43 PROPERTIES', x: 240, y: 580, from: 16.0, to: 17.0}]},
  {kind: 'video', name: 'Scroll listings', from: 17.0, to: 19.2, src: 17.0, srcEnd: 19.85,
    keys: [W(0, 0.775, 621, 1300), W(2.2, 0.765, 621, 1300)]},
  {kind: 'video', name: 'Filter by project', from: 19.2, to: 22.2, src: 19.85, srcEnd: 22.4,
    keys: [W(0, 0.765, 621, 1200), {t: 0.35, s: 1.3, fx: 520, fy: 760}, {t: 1.25, s: 1.3, fx: 520, fy: 760}, {t: 1.6, s: 1.32, fx: 900, fy: 760}, {t: 3.0, s: 1.34, fx: 900, fy: 760}],
    ripples: [{src: 19.9, x: 239, y: 417}, {src: 20.68, x: 580, y: 417}, {src: 21.22, x: 1024, y: 417}],
    tags: [
      {text: '20 PROPERTIES', x: 240, y: 580, from: 19.6, to: 20.2},
      {text: '7 PROPERTIES', x: 240, y: 580, from: 20.25, to: 20.85},
      {text: '16 PROPERTIES', x: 240, y: 580, from: 20.9, to: 22.2},
    ]},
  {kind: 'recap', name: 'Interlude – recap', from: 22.2, to: 25.0},
];

export type Caption = {from: number; to: number; words: string[]; key: number};
const cap = (from: number, to: number, text: string, key: number): Caption => ({from, to, words: text.split(' '), key});

const RAW_CAPTIONS: Caption[] = [
  cap(0.15, 1.1, 'Your whole condo', 1),
  cap(1.1, 2.0, 'in one app', 1),
  cap(2.1, 3.4, 'Bills? Paid in seconds', 1),
  cap(3.5, 4.9, 'Report repairs fast', 1),
  cap(4.9, 6.4, 'Read the news', 2),
  cap(6.5, 7.8, 'Not a resident yet?', 2),
  cap(8.0, 10.1, 'Try guest mode', 1),
  cap(10.3, 11.8, 'Browse every project', 2),
  cap(11.9, 14.0, 'Three flagship developments', 2),
  cap(14.1, 15.4, 'Looking to rent?', 2),
  cap(15.5, 17.0, '43 units listed', 2),
  cap(17.1, 19.2, 'Real prices, monthly', 1),
  cap(19.3, 22.1, 'Filter by project', 0),
  cap(22.4, 24.9, 'Six features. One app.', 0),
];

// Counter ticks: output time -> value
const RAW_COUNTER: {t: number; n: number}[] = [
  {t: 2.05, n: 1}, // billing
  {t: 3.9, n: 2}, // repairs / feedback / news
  {t: 6.5, n: 3}, // guest mode
  {t: 11.9, n: 4}, // projects
  {t: 15.5, n: 5}, // rentals
  {t: 19.3, n: 6}, // filters
];


// ---------- pacing ----------
const x = (t: number) => +(t * SLOW).toFixed(3);
export const SHOTS: Shot[] = RAW_SHOTS.map((sh) => sh.kind !== 'video' ? {...sh, from: x(sh.from), to: x(sh.to)} : {
  ...sh, from: x(sh.from), to: x(sh.to),
  keys: sh.keys.map((k) => ({...k, t: x(k.t)})),
  tags: sh.tags?.map((g) => ({...g, from: x(g.from), to: x(g.to)})),
});
export const CAPTIONS: Caption[] = RAW_CAPTIONS.map((c) => ({...c, from: x(c.from), to: x(c.to)}));
export const COUNTER = RAW_COUNTER.map((c) => ({...c, t: x(c.t)}));
export const COUNTER_END = x(22.2);
export const TOTAL = SHOTS[SHOTS.length - 1].to;
