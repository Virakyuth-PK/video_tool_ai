# OCIC Demo Video

Remotion project that renders a 30s vertical (1080x1920, 30fps) demo video of the OCIC resident app from a screen recording.

## Setup

```bash
npm install
```

## Assets

Large video files are not tracked in git. Put these in `public/`:

- `src_clean.mp4`
- `src_sdr.mp4`

Source recording is HDR 1242x2688 60fps; `src_sdr.mp4` is the SDR conversion used for editing. Other assets (`freeze_billing.png`, `whoosh.wav`, `pop.wav`, `tick.wav`) are tracked.

## Usage

```bash
npm run studio   # preview in Remotion Studio
npm run render   # render to out/ocic_demo_1080x1920.mp4 (H.264, crf 18)
```

`out/` is git-ignored.

## Structure

- `src/index.ts` - entry, registers root
- `src/Root.tsx` - `OcicDemo` composition
- `src/Demo.tsx` - scenes, captions, overlays
- `src/shots.ts` - shot timings and pacing (`SLOW`)
- `shot_list.md` - shot-by-shot breakdown (zoom, focus point, captions)
