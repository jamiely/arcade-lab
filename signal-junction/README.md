# Signal Junction

An original, single-button **railway-routing arcade prototype** for a 1050 × 1680 portrait cabinet. A purposeful gap in the lineup: this is a queue-management / fast planning game, rather than a pusher, stacker, rhythm game, or precision launch/climb.

## Play

Open `index.html` directly in a modern browser; no network, downloads, build step or external assets are needed. Press Space or tap the cabinet to start free play. Each tap cycles the switch PINE (triangle) → SUN (circle) → MOON (diamond). Match the incoming train's symbol before it reaches the junction; the route locks there. Watch the next trains as well as the current one. Correct deliveries score 100 points plus a streak bonus, express trains score double, and a miss breaks the streak. Three mistakes end the shift; a clean shift lasts 72 seconds. Local top-ten initials entry: tap to cycle, hold for 0.35 seconds to lock, or wait ten seconds to finish. Space to retry. M toggles sound (saved locally) and F11 toggles fullscreen. Reduced motion follows the OS/browser preference.

## Development

- `index.html` contains the pure deterministic rules and canvas renderer, intentionally self-contained.
- `node --test rules.test.cjs feedback.test.cjs` runs the deterministic rules and feedback tests without installing dependencies.
- With Playwright and Chromium available, `node browser-smoke.cjs` exercises the actual offline page in portrait and mobile touch contexts (optional `CHROMIUM_EXECUTABLE_PATH` for a local Chromium binary).
- Portrait rendering scales to fit any viewport; symbols are redundant with destination colors. The feedback layer is separate from simulation: switch sweep/latch, local delivery pulses and points, smooth score roll-up, expressive express/streak cues and differentiated original short sound effects. Reduced-motion mode replaces moving bursts and sweeps with steady local highlights; mute retains all visual cues. End-of-shift feedback compares your score with the previous yard record.
- The seed 17 perfect-driver regression remains 32 arrivals, 9,120 points, zero mistakes in the 72-second shift. The score/timing rules are unchanged.
- Prototype scope: browser and cabinet controls; desktop wrapper/LaunchBox export, tuning and physical-cabinet playtesting are future work.
