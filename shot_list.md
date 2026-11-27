# OCIC app demo — shot list v4 (device frame, wider shots, slower pacing, no CTA)

Source: `ScreenRecording_11-27-2026 08-12-42_1.MP4` — 1242x2688, 60fps, 23.4s, HDR (converted to SDR for editing).
Output: 1080x1920, 30fps, H.264, **30.0s**. Pacing = original cut x1.2 (`SLOW` in src/shots.ts). Ends on recap card (CTA removed).
Zoom % = phone width as % of frame width (100% = phone fills 1080px). TIGHT = scale factor on the focus point.
Focus points are in source pixels (x, y on the 1242x2688 recording).

Dead time cut: source 10.1s–17.0s (property photos loading) and 22.4s–23.4s (iOS Control Center).

| # | Out time | Source time | Shot | Zoom | Focus point | Caption (KEY word = orange pill) | Overlays |
|---|---|---|---|---|---|---|---|
| 1 | 0.0–2.4 | 0.00–0.80 (0.33x) | WIDE | 76% -> 77% drift | centre | "Your WHOLE condo" -> "in ONE app" | Top pill "OCIC RESIDENT APP DEMO" |
| 2 | 2.4–4.1 | freeze 0.75 | TIGHT (0.42s punch) | 1.40x | Billing card (620, 1050) | "Bills? PAID in seconds" | Counter 01 · tag "TOTAL DUE" |
| 3 | 4.1–7.7 | 0.80–3.90 (0.86x) | WIDE (hard cut) | 76.5% -> 78% drift | centre | "Report REPAIRS fast" -> "Read the NEWS" | Counter 02 |
| 4 | 7.7–9.4 | 3.90–4.60 (0.42x) | TIGHT | 1.35x | Guest Mode button (956, 1516) | "Not a RESIDENT yet?" | Counter 03 · ripple 4.48 · tag "GUEST MODE" |
| 5 | 9.4–12.2 | — | INTERLUDE card | — | — | "Try GUEST mode" | "Explore before you sign up" + guest-mode mock card |
| 6 | 12.2–14.2 | 4.60–6.30 (0.88x) | WIDE | 76.5% -> 77.5% | centre | "Browse every PROJECT" | Ripple on Projects (328, 1468) at 6.20 |
| 7 | 14.2–16.8 | 6.30–7.90 (0.61x) | WIDE -> TIGHT at 15.5 | 76.5% -> 1.33x | Koh Pich card (621, 1000) | "Three flagship DEVELOPMENTS" | Counter 04 · tag "3 PROJECTS" |
| 8 | 16.8–18.5 | 7.90–8.88 (0.58x) | TIGHT (hard cut) | 1.40x | For Rent tile (328, 1878) | "Looking to RENT?" | Ripple 8.78 · tag "FOR RENT" |
| 9 | 18.5–20.4 | 9.95–11.17 (0.63x) | WIDE | 76.5% -> 77.5% | centre | "43 units LISTED" | Counter 05 · tag "43 PROPERTIES" |
| 10 | 20.4–23.0 | 17.00–19.85 (1.08x) | WIDE | 77.5% -> 76.5% | centre | "Real PRICES, monthly" | Jump cut skips photo loading |
| 11 | 23.0–26.6 | 19.85–22.40 (0.71x) | TIGHT, pans right at 24.5 | 1.30x -> 1.34x | Chip row (520 -> 900, 760) | "FILTER by project" | Counter 06 · ripples on 3 chips · tag 20 -> 7 -> 16 PROPERTIES |
| 12 | 26.6–30.0 | — | INTERLUDE card | — | — | "SIX features. One app." | 06 FEATURES SHOWN + terminal-style checklist |

Zoom rule check: 6 punch-ins (shots 2, 4, 7, 8, 11 + ease-outs), all <= 1.40x, wide shots: screen 76–78% of frame width, device with bezel about 82% (whole device fits vertically), every framing >= 1.7s, punches 0.42–0.48s ease-in-out.

## Privacy / clean-up (done)
- Blurred: "Welcome, Non", unit line, invoice rows. $467.50 total still visible.
- Recording status bar (with DEBUG ribbon) covered by a clean drawn status bar (9:41, island, signal, battery) inside a generic black device frame.
- White level fixed: HDR->SDR copy had whites at Y=188; colorlevels stretch brings them to about 232.

## Caption style
English, Poppins ExtraBold (or Inter Black), white + soft shadow, ~72% down the frame, word-by-word, max 4 words; key word on rust #B5481F rounded pill.
Palette: cream #F6F1E7, ink #141414, rust #B5481F.
