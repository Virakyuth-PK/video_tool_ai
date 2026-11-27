# Demo Video Maker

Remotion toolkit for developers to turn a raw app screen recording into a polished vertical demo video (1080x1920, 30fps) in their own style.

You provide two things:

1. **Your recording**: a screen recording of your app.
2. **A reference video**: a demo whose look you want (pacing, zoom punches, captions, colours, cards).

You edit one config file to describe the shots and style. Remotion renders the finished video: device frame, camera zooms, tap ripples, animated captions, feature counter, interlude cards and sound effects.

The repo ships with a worked example (the OCIC resident app demo) so you can see every option in use.

**Using an AI assistant?** Give it [`AI.md`](AI.md): rules, steps and a copy-paste prompt template that fills in the config for you.

## Quick start

```bash
npm install
# put your recording in public/ and set SOURCE.file in src/project.config.ts
npm run studio   # live preview
npm run render   # out/ocic_demo_1080x1920.mp4
```

Video files (`*.mp4`, `*.mov`) and `out/` are git-ignored. Each developer supplies their own recording in `public/`.

## Make your own demo

Everything project-specific lives in **`src/project.config.ts`**. Edit it top to bottom:

| Section | What it controls |
|---|---|
| `FPS`, `SLOW` | Frame rate and global pacing (1.0 = as written, 1.2 = 20% slower) |
| `SOURCE` | Recording file, pixel size, top crop (hides status bar), header colour under the drawn status bar |
| `C` | Theme colours: `bg`, `ink`, `accent`, `white` |
| `BRAND` | Top pill text and the counter label |
| `INTRO_CARD`, `RECAP` | Interlude card content: headline, tiles, checklist |
| `RAW_SHOTS` | Shot list: output time, source time, camera keyframes, tap ripples, floating tags |
| `RAW_CAPTIONS` | Captions with one highlighted word each |
| `RAW_COUNTER` | Feature counter ticks |

Matching the reference video:

1. Watch the reference and note cut points, zoom moments, caption timing and colours.
2. Find the matching moments in your recording and write them as shots (`src`/`srcEnd` = source time, `from`/`to` = output time).
3. Add camera keys: `s` is phone width as a fraction of the frame (0.77 = wide, 1.4 = tight punch-in), `fx`/`fy` is the focus point in source pixels.
4. Set colours and captions to match the reference style.

`shot_list.md` shows how the example was planned from a recording, including dead-time cuts, zoom rules and privacy blurring.

## Structure

- `AI.md` - guide and prompt template for AI assistants
- `src/project.config.ts` - **your config** (the only file you normally edit)
- `src/Demo.tsx` - rendering: device frame, camera, captions, cards, sound
- `src/shots.ts` - pacing engine; applies `SLOW` to the config data
- `src/types.ts` - shared types
- `src/Root.tsx`, `src/index.ts` - Remotion composition and entry
- `public/` - recording and sound effects (`whoosh.wav`, `pop.wav`, `tick.wav`)
