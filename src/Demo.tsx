import React from 'react';
import {
  AbsoluteFill, Audio, Easing, Freeze, Img, OffthreadVideo, Sequence, interpolate, spring, staticFile,
  useCurrentFrame, useVideoConfig,
} from 'remotion';
import {loadFont} from '@remotion/google-fonts/Poppins';
import {
  C, CAPTIONS, COUNTER, COUNTER_END, FPS, Key, SHOTS, SRC_H, SRC_TOP_CROP, SRC_W, Shot, VideoShot,
} from './shots';
import {BRAND, INTRO_CARD, RECAP, SOURCE} from './project.config';

const {fontFamily} = loadFont('normal', {weights: ['500', '600', '700', '800'], subsets: ['latin']});

const ease = Easing.inOut(Easing.cubic);
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

// ---------- camera ----------
type Cam = {k: number; tx: number; ty: number; w: number; h: number};
const BEZEL = 22; // device frame thickness in output px
const camFor = (s: number, fx: number, fy: number): Cam => {
  const k = (s * 1080) / SRC_W;
  const w = SRC_W * k;
  const h = SRC_H * k;
  const tx = w >= 1080 ? clamp(540 - fx * k, 1080 - w, 0) : (1080 - w) / 2;
  // Wide: whole device centred. Tight: follow focus, keep status bar off-frame.
  // Blend between the two so punch-ins never jump.
  const centred = (1920 - h) / 2;
  const follow = clamp(960 - fy * k, 1920 - h, -SRC_TOP_CROP * k);
  const wgt = clamp((h - SRC_TOP_CROP * k - 1920) / 250, 0, 1);
  const ty = centred + (follow - centred) * wgt;
  return {k, tx, ty, w, h};
};
const keyAt = (keys: Key[], t: number) => {
  if (t <= keys[0].t) return keys[0];
  for (let i = 0; i < keys.length - 1; i++) {
    const a = keys[i], b = keys[i + 1];
    if (t <= b.t) {
      const p = ease((t - a.t) / Math.max(1e-6, b.t - a.t));
      return {t, s: a.s + (b.s - a.s) * p, fx: a.fx + (b.fx - a.fx) * p, fy: a.fy + (b.fy - a.fy) * p};
    }
  }
  return keys[keys.length - 1];
};
const map = (cam: Cam, x: number, y: number) => ({x: cam.tx + x * cam.k, y: cam.ty + y * cam.k});

// ---------- small pieces ----------
const outline = (px: number, col: string) => {
  const s: string[] = [];
  for (let a = 0; a < 16; a++) {
    const r = (a / 16) * Math.PI * 2;
    s.push(`${(Math.cos(r) * px).toFixed(1)}px ${(Math.sin(r) * px).toFixed(1)}px 0 ${col}`);
  }
  return s.join(',');
};

const Pill: React.FC<{children: React.ReactNode; bg?: string; size?: number; style?: React.CSSProperties}> = ({children, bg = C.accent, size = 30, style}) => (
  <span style={{background: bg, color: C.white, borderRadius: size, padding: `${size * 0.18}px ${size * 0.55}px`, fontWeight: 700, fontSize: size, letterSpacing: 1, display: 'inline-block', lineHeight: 1.15, ...style}}>{children}</span>
);

const Ripple: React.FC<{x: number; y: number; t: number}> = ({x, y, t}) => {
  if (t < 0 || t > 0.6) return null;
  const p = t / 0.6;
  const r = interpolate(p, [0, 1], [20, 110], {easing: Easing.out(Easing.cubic)});
  return (
    <>
      <div style={{position: 'absolute', left: x - r, top: y - r, width: r * 2, height: r * 2, borderRadius: '50%', border: `6px solid ${C.accent}`, opacity: 1 - p}} />
      <div style={{position: 'absolute', left: x - 26, top: y - 26, width: 52, height: 52, borderRadius: '50%', background: C.white, opacity: 0.85 * (1 - p), boxShadow: '0 4px 14px rgba(0,0,0,.35)'}} />
    </>
  );
};

const MiniTag: React.FC<{x: number; y: number; text: string; t: number; dur: number}> = ({x, y, text, t, dur}) => {
  const {fps} = useVideoConfig();
  if (t < 0 || t > dur) return null;
  const inS = spring({frame: t * fps, fps, config: {damping: 12, stiffness: 200}});
  const out = interpolate(t, [dur - 0.18, dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
  const cx = clamp(x, 190, 890);
  return (
    <div style={{position: 'absolute', left: cx, top: y - 92, transform: `translate(-50%,0) translateY(${out * -20}px) scale(${inS * (1 - out * 0.3)})`, opacity: 1 - out, transformOrigin: '50% 100%', display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
      <Pill size={30} style={{boxShadow: '0 6px 18px rgba(0,0,0,.3)'}}>{text}</Pill>
      <div style={{width: 0, height: 0, borderLeft: '12px solid transparent', borderRight: '12px solid transparent', borderTop: `14px solid ${C.accent}`, marginLeft: (x - cx) * 2}} />
    </div>
  );
};

// ---------- device frame ----------
// Generic phone: black bezel, side buttons, island, and a clean status bar
// drawn over the recording's own (which had the DEBUG ribbon).
const StatusBar: React.FC<{k: number; bg: string}> = ({k, bg}) => {
  const fs = 44 * k;
  return (
    <div style={{position: 'absolute', left: 0, top: 0, width: '100%', height: SRC_TOP_CROP * k, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: `${18 * k}px ${96 * k}px 0`, boxSizing: 'border-box', color: C.ink, fontWeight: 600, fontSize: fs}}>
      <span>9:41</span>
      <div style={{position: 'absolute', left: '50%', top: 34 * k, width: 330 * k, height: 96 * k, marginLeft: -165 * k, borderRadius: 60 * k, background: '#000'}} />
      <span style={{display: 'flex', alignItems: 'flex-end', gap: 10 * k}}>
        {[0.45, 0.65, 0.85, 1].map((h, i) => <span key={i} style={{width: 9 * k, height: 30 * k * h, background: C.ink, borderRadius: 2 * k}} />)}
        <span style={{width: 72 * k, height: 34 * k, border: `${3.5 * k}px solid ${C.ink}`, borderRadius: 10 * k, marginLeft: 14 * k, padding: 3 * k, boxSizing: 'border-box'}}>
          <span style={{display: 'block', width: '80%', height: '100%', background: C.ink, borderRadius: 5 * k}} />
        </span>
      </span>
    </div>
  );
};

const Device: React.FC<{cam: Cam; srcT: number; children: React.ReactNode}> = ({cam, srcT, children}) => {
  const r = 120 * cam.k; // screen corner radius
  const barBg = (SOURCE.statusBar.find((b) => srcT < b.until) ?? SOURCE.statusBar[SOURCE.statusBar.length - 1]).color;
  const btn = (side: 'left' | 'right', top: number, len: number) => (
    <div style={{position: 'absolute', [side]: -BEZEL - 7, top: cam.ty + top * cam.h, width: 7, height: len * cam.h, background: '#2a2a2a', borderRadius: 4}} />
  );
  return (
    <div style={{position: 'absolute', left: cam.tx, top: 0, width: cam.w, height: 1920}}>
      {btn('left', 0.17, 0.05)}{btn('left', 0.25, 0.08)}{btn('left', 0.35, 0.08)}{btn('right', 0.27, 0.12)}
      <div style={{position: 'absolute', left: -BEZEL, top: cam.ty - BEZEL, width: cam.w + BEZEL * 2, height: cam.h + BEZEL * 2, background: C.ink, borderRadius: r + BEZEL, boxShadow: '0 30px 80px rgba(20,20,20,.35), inset 0 0 0 3px #3a3a3a'}} />
      <div style={{position: 'absolute', left: 0, top: cam.ty, width: cam.w, height: cam.h, borderRadius: r, overflow: 'hidden', background: '#fff'}}>
        {children}
        <StatusBar k={cam.k} bg={barBg} />
      </div>
    </div>
  );
};

// ---------- video shot ----------
const VideoShotView: React.FC<{shot: VideoShot}> = ({shot}) => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const dur = shot.to - shot.from;
  const rate = (shot.srcEnd - shot.src) / dur;
  const k = keyAt(shot.keys, t);
  const cam = camFor(k.s, k.fx, k.fy);
  const inner: React.CSSProperties = {position: 'absolute', left: 0, top: 0, width: cam.w, height: cam.h};
  return (
    <AbsoluteFill style={{background: C.bg}}>
      <Device cam={cam} srcT={shot.src + t * rate}>
        {shot.freeze
          ? <Img src={staticFile(shot.freeze)} style={inner} />
          : rate > 0
            ? <OffthreadVideo src={staticFile(SOURCE.file)} trimBefore={Math.round(shot.src * FPS)} playbackRate={rate} muted style={inner} />
            : <Freeze frame={0}><OffthreadVideo src={staticFile(SOURCE.file)} trimBefore={Math.round(shot.src * FPS)} muted style={inner} /></Freeze>}
      </Device>
      {(shot.ripples ?? []).map((r, i) => {
        const p = map(cam, r.x, r.y);
        return <Ripple key={i} x={p.x} y={p.y} t={t - (r.src - shot.src) / rate} />;
      })}
      {(shot.tags ?? []).map((g, i) => {
        const p = map(cam, g.x, g.y);
        return <MiniTag key={i} x={p.x} y={p.y} text={g.text} t={t - (g.from - shot.from)} dur={g.to - g.from} />;
      })}
    </AbsoluteFill>
  );
};

// ---------- cards ----------
const useEnter = (delay = 0) => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();
  return spring({frame: frame - delay * fps, fps, config: {damping: 14, stiffness: 160}});
};

const IntroCard: React.FC = () => {
  const e = useEnter();
  const {eyebrow, headline, panelTitle, cta, tiles} = INTRO_CARD;
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily, alignItems: 'center'}}>
      <div style={{marginTop: 220, opacity: e, transform: `translateY(${(1 - e) * 40}px)`, textAlign: 'center'}}>
        <div style={{fontSize: 40, fontWeight: 700, color: C.accent, letterSpacing: 4}}>{eyebrow}</div>
        <div style={{fontSize: 104, fontWeight: 800, color: C.ink, lineHeight: 1.05, marginTop: 14}}>{headline.map((l, i) => <React.Fragment key={i}>{i > 0 && <br />}{l}</React.Fragment>)}</div>
      </div>
      <div style={{marginTop: 70, width: 960, background: C.white, border: `4px solid ${C.ink}`, borderRadius: 40, padding: 40, boxShadow: `14px 14px 0 ${C.ink}`, transform: `scale(${0.85 + 0.15 * e})`, opacity: e}}>
        <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
          <div style={{fontSize: 40, fontWeight: 800, color: C.ink}}>{panelTitle}</div>
          <Pill size={28}>{cta}</Pill>
        </div>
        <div style={{display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, marginTop: 32}}>
          {tiles.map((tl, i) => {
            const p = useEnter(0.35 + i * 0.12); // eslint-disable-line react-hooks/rules-of-hooks
            return (
              <div key={tl.label} style={{background: C.bg, borderRadius: 26, padding: '40px 26px', display: 'flex', alignItems: 'center', gap: 18, transform: `scale(${p})`, opacity: p}}>
                <div style={{width: 80, height: 80, borderRadius: 22, background: C.accent, color: C.white, fontSize: 44, display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800}}>{tl.icon}</div>
                <div style={{fontSize: 46, fontWeight: 700, color: C.ink}}>{tl.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </AbsoluteFill>
  );
};

const RecapCard: React.FC = () => {
  const e = useEnter();
  return (
    <AbsoluteFill style={{background: C.bg, fontFamily, alignItems: 'center'}}>
      <div style={{marginTop: 210, display: 'flex', alignItems: 'center', gap: 28, opacity: e, transform: `translateY(${(1 - e) * 40}px)`}}>
        <div style={{fontSize: 210, fontWeight: 800, color: 'transparent', WebkitTextStroke: `6px ${C.ink}`, lineHeight: 1}}>{String(RECAP.length).padStart(2, '0')}</div>
        <Pill bg={C.ink} size={32}>{BRAND.counterLabel}</Pill>
      </div>
      <div style={{marginTop: 40, width: 960, background: C.ink, borderRadius: 36, padding: '34px 44px', boxShadow: '0 24px 60px rgba(0,0,0,.25)', opacity: e}}>
        <div style={{display: 'flex', gap: 12, marginBottom: 22}}>
          {['#E06C4C', '#E8B04A', '#7FB069'].map((c) => <div key={c} style={{width: 20, height: 20, borderRadius: 10, background: c}} />)}
        </div>
        {RECAP.map((r, i) => {
          const p = useEnter(0.25 + i * 0.16); // eslint-disable-line react-hooks/rules-of-hooks
          return (
            <div key={r} style={{display: 'flex', alignItems: 'center', gap: 22, margin: '20px 0', opacity: p, transform: `translateX(${(1 - p) * -30}px)`, fontFamily: 'Menlo, monospace'}}>
              <span style={{color: C.accent, fontSize: 52, fontWeight: 700}}>✓</span>
              <span style={{color: C.bg, fontSize: 50}}>{r}</span>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ---------- global overlays ----------
const TitlePill: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const e = spring({frame: frame - 3, fps: FPS, config: {damping: 14}});
  return (
    <div style={{position: 'absolute', top: 64, left: 0, right: 0, display: 'flex', justifyContent: 'center', transform: `translateY(${(1 - e) * -120}px)`}}>
      <div style={{background: C.ink, color: C.white, borderRadius: 40, padding: '10px 14px 10px 26px', fontSize: 28, fontWeight: 700, letterSpacing: 2, display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 6px 20px rgba(0,0,0,.25)'}}>
        {BRAND.title} <Pill size={28}>{BRAND.badge}</Pill> {BRAND.suffix}
      </div>
    </div>
  );
};

const Counter: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const cur = [...COUNTER].reverse().find((c) => t >= c.t);
  if (!cur || t >= COUNTER_END) return null;
  const pop = spring({frame: (t - cur.t) * FPS, fps: FPS, config: {damping: 9, stiffness: 220}});
  const enter = interpolate(t, [COUNTER[0].t, COUNTER[0].t + 0.25], [0, 1], {extrapolateRight: 'clamp'});
  return (
    <div style={{position: 'absolute', left: 40, top: 1470, display: 'flex', flexDirection: 'column', alignItems: 'flex-start', opacity: enter, transform: `translateX(${(1 - enter) * -60}px)`}}>
      <div style={{fontSize: 120, fontWeight: 800, lineHeight: 1, color: C.bg, WebkitTextStroke: `5px ${C.ink}`, transform: `scale(${0.7 + 0.3 * pop})`, transformOrigin: '0% 50%', textShadow: '0 8px 24px rgba(0,0,0,.18)'}}>
        {String(cur.n).padStart(2, '0')}
      </div>
      <Pill bg={C.ink} size={20} style={{marginTop: 4}}>{BRAND.counterLabel}</Pill>
    </div>
  );
};

const Captions: React.FC = () => {
  const frame = useCurrentFrame();
  const t = frame / FPS;
  const c = CAPTIONS.find((x) => t >= x.from && t < x.to);
  if (!c) return null;
  return (
    <div style={{position: 'absolute', top: 1320, left: 30, right: 30, display: 'flex', flexWrap: 'wrap', justifyContent: 'center', alignItems: 'center', rowGap: 12}}>
      {c.words.map((w, i) => {
        const at = c.from + i * 0.15;
        if (t < at) return null;
        const s = spring({frame: (t - at) * FPS, fps: FPS, config: {damping: 11, stiffness: 240}});
        const isKey = i === c.key;
        const st: React.CSSProperties = {
          fontSize: 76, fontWeight: 800, color: C.white, lineHeight: 1.1, display: 'inline-block', margin: '0 11px',
          transform: `translateY(${(1 - s) * 24}px) scale(${0.7 + 0.3 * s})`,
        };
        return isKey
          ? <span key={i} style={{...st, background: C.accent, borderRadius: 22, padding: '2px 22px 8px', boxShadow: '0 8px 24px rgba(0,0,0,.3)'}}>{w}</span>
          : <span key={i} style={{...st, textShadow: `${outline(5, C.ink)}, 0 8px 22px rgba(0,0,0,.45)`}}>{w}</span>;
      })}
    </div>
  );
};

// ---------- sound ----------
type Sfx = {t: number; file: string; vol: number};
const buildSfx = (): Sfx[] => {
  const out: Sfx[] = [];
  for (const s of SHOTS) {
    if (s.kind === 'video') {
      const rate = (s.srcEnd - s.src) / (s.to - s.from);
      s.keys.forEach((k, i) => {
        const n = s.keys[i + 1];
        if (n && Math.abs(n.s - k.s) > 0.2) out.push({t: s.from + k.t, file: 'whoosh.wav', vol: 0.35});
      });
      (s.ripples ?? []).forEach((r) => out.push({t: s.from + (r.src - s.src) / rate, file: 'pop.wav', vol: 0.45}));
    } else {
      out.push({t: s.from, file: 'whoosh.wav', vol: 0.4});
      if (s.kind === 'recap') RECAP.forEach((_, i) => out.push({t: s.from + 0.25 + i * 0.16, file: 'tick.wav', vol: 0.35}));
    }
  }
  COUNTER.forEach((c) => out.push({t: c.t, file: 'tick.wav', vol: 0.5}));
  return out.filter((x) => x.t >= 0);
};
const SFX = buildSfx();

// ---------- root ----------
const shotView = (s: Shot) => {
  if (s.kind === 'video') return <VideoShotView shot={s} />;
  if (s.kind === 'intro') return <IntroCard />;
  return <RecapCard />;
};

export const Demo: React.FC = () => (
  <AbsoluteFill style={{background: C.bg, fontFamily}}>
    {SHOTS.map((s) => (
      <Sequence key={s.name} from={Math.round(s.from * FPS)} durationInFrames={Math.round((s.to - s.from) * FPS)} name={s.name}>
        {shotView(s)}
      </Sequence>
    ))}
    <TitlePill />
    <Counter />
    <Captions />
    {SFX.map((x, i) => (
      <Sequence key={i} from={Math.round(x.t * FPS)} durationInFrames={20} name={`sfx ${x.file}`}>
        <Audio src={staticFile(x.file)} volume={x.vol} />
      </Sequence>
    ))}
  </AbsoluteFill>
);
