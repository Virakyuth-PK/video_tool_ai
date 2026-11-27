// ============================================================
// PROJECT CONFIG - the only file a developer edits to make their own demo.
//
// Inputs:
//   1. Your screen recording  -> public/<SOURCE.file>
//   2. Your reference video   -> use it to decide pacing, zoom, captions, colours
//                                (see shot_list.md for how the example was derived)
// Output: a styled vertical video, rendered with `npm run render`.
//
// The values below are the OCIC example. Replace them with your own.
// ============================================================
import type {Caption, CounterTick, Key, Shot, Theme} from './types';

// ---------- output ----------
export const FPS = 30;
export const SLOW = 1.2; // pacing: 1.0 = original cut, 1.2 = 20% slower (all times below are pre-pacing)

// ---------- your recording ----------
export const SOURCE = {
  file: 'src_clean.mp4', // in public/
  width: 1242,
  height: 2688,
  topCrop: 150, // px hidden at the top (status bar / debug ribbon)
  // App header colour under the drawn status bar, switched by source time.
  statusBar: [
    {until: 6.3, color: '#E9E6D7'},
    {until: Infinity, color: '#EEEEEE'},
  ],
};

// ---------- your style ----------
export const C: Theme = {
  bg: '#F6F1E7',
  ink: '#141414',
  accent: '#B5481F',
  white: '#FFFFFF',
};

export const BRAND = {
  title: 'OCIC', // top pill: <title> <badge> <suffix>
  badge: 'RESIDENT',
  suffix: 'APP DEMO',
  counterLabel: 'FEATURES SHOWN',
};

// ---------- interlude cards ----------
export const INTRO_CARD = {
  eyebrow: 'NO ACCOUNT NEEDED',
  headline: ['Explore before', 'you sign up'],
  panelTitle: 'EXPLORE IN GUEST MODE',
  cta: 'GO →',
  tiles: [
    {label: 'Projects', icon: '◎'},
    {label: 'Loan Calc', icon: '±'},
    {label: 'For Rent', icon: '⌂'},
    {label: 'For Sale', icon: '✎'},
  ],
};

export const RECAP = ['Bills & payments', 'Repairs & feedback', 'Guest mode', 'Project directory', 'Rental listings', 'Filter by project'];

// ---------- shots (output time + source time + camera) ----------
const W = (t: number, s: number, fx = 621, fy = 1350): Key => ({t, s, fx, fy});

export const RAW_SHOTS: Shot[] = [
  {kind: 'video', name: 'Hook – resident home', from: 0, to: 2.0, src: 0, srcEnd: 0.8,
    keys: [W(0, 0.76), W(2.0, 0.77)]},
  {kind: 'video', name: 'Billing summary', from: 2.0, to: 3.4, src: 0.75, srcEnd: 0.75,
    keys: [W(0, 0.77, 621, 1300), {t: 0.35, s: 1.4, fx: 620, fy: 1050}, {t: 1.4, s: 1.44, fx: 620, fy: 1060}],
    tags: [{text: 'TOTAL DUE', x: 640, y: 900, from: 2.45, to: 3.4}]},
  {kind: 'video', name: 'Services + news', from: 3.4, to: 6.4, src: 0.8, srcEnd: 3.9,
    keys: [W(0, 0.765), W(3.0, 0.78, 621, 1300)]},
  {kind: 'video', name: 'Guest Mode tap', from: 6.4, to: 7.8, src: 3.9, srcEnd: 4.6,
    keys: [W(0, 0.78, 621, 1300), {t: 0.35, s: 1.35, fx: 900, fy: 1516}, {t: 1.4, s: 1.38, fx: 900, fy: 1516}],
    ripples: [{src: 4.48, x: 956, y: 1516}],
    tags: [{text: 'GUEST MODE', x: 956, y: 1516, from: 6.8, to: 7.8}]},
  {kind: 'intro', name: 'Interlude – Guest Mode', from: 7.8, to: 10.2},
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

// ---------- captions (key = index of the highlighted word) ----------
const cap = (from: number, to: number, text: string, key: number): Caption => ({from, to, words: text.split(' '), key});

export const RAW_CAPTIONS: Caption[] = [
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
export const RAW_COUNTER: CounterTick[] = [
  {t: 2.05, n: 1}, // billing
  {t: 3.9, n: 2}, // repairs / feedback / news
  {t: 6.5, n: 3}, // guest mode
  {t: 11.9, n: 4}, // projects
  {t: 15.5, n: 5}, // rentals
  {t: 19.3, n: 6}, // filters
];
export const COUNTER_END_RAW = 22.2; // counter hides after this output time
