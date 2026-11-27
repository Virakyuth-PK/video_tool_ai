# AI Guide: build a demo video with this project

Give this file to an AI coding assistant (Claude Code, Cursor, etc.) together with your two videos. The assistant fills in `src/project.config.ts` and renders.

## Inputs you provide

- **Recording**: screen recording of your app, saved as `public/<name>.mp4`.
- **Reference video**: a demo whose style you want to copy.
- **Details**: app name, 3-8 features to show, short caption ideas (optional).

## Rules for the assistant

- Edit only `src/project.config.ts`. Do not change `Demo.tsx`, `shots.ts`, `types.ts` unless a feature is missing.
- Never commit videos (`*.mp4`, `*.mov`) or `out/`. They are git-ignored.
- All times in `RAW_SHOTS`, `RAW_CAPTIONS`, `RAW_COUNTER` are seconds, before `SLOW` pacing.
- Source coordinates (`fx`, `fy`, ripple `x`/`y`, tag `x`/`y`) are pixels on the recording, not the output.
- Camera key `s` = phone width as fraction of the 1080px frame: ~0.77 wide, 1.3-1.4 tight punch-in. Keep punch-ins at or below 1.4.
- Each framing lasts at least 1.7s. Punch-in transitions take about 0.4s.
- Cut dead time (loading screens, system overlays) by skipping that source range.
- Hide private data: crop the status bar with `SOURCE.topCrop`; blur personal info in the recording before use.
- Run `npx tsc --noEmit -p .` after edits, then check stills with `npx remotion still src/index.ts OcicDemo --frame=<n> --output=<file>.png`.
- Full render: `npm run render`. Report the output path and duration.

## Steps

1. Run `ffprobe` on both videos: size, fps, duration. Set `SOURCE.width`, `SOURCE.height`, `SOURCE.file`.
2. Study the reference: cut points, zoom moments, caption timing and style, colours, intro/recap cards. Write notes.
3. Watch the recording (extract frames with `ffmpeg`) and find the moment of each feature.
4. Write `RAW_SHOTS`: one shot per moment with `from`/`to` (output), `src`/`srcEnd` (recording), camera `keys`, `ripples` for taps, `tags` for labels.
5. Write `RAW_CAPTIONS` (one highlighted word each) and `RAW_COUNTER`.
6. Set theme `C`, `BRAND`, `INTRO_CARD`, `RECAP` to match the reference style.
7. Typecheck, render stills at key frames, fix framing, then render the full video.

## Prompt template

Copy, fill in the brackets, paste to the assistant:

```
Read AI.md and README.md in this repo.

App: [app name], [one-line description]
Recording: public/[file].mp4
Reference video: [path or link]
Features to show, in order: [feature 1, feature 2, ...]
Style: copy the reference's pacing, zoom, caption style and colours.
Colours: [optional hex values]
Length: about [30] seconds, vertical 1080x1920.

Fill in src/project.config.ts, render stills to check framing,
then render the full video and tell me the output path.
```
