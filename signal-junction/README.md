# Signal Junction

An original, single-button **railway-routing arcade prototype** for a 1050 × 1680 portrait cabinet. A purposeful gap in the lineup: this is a queue-management / fast planning game, rather than a pusher, stacker, rhythm game, or precision launch/climb.

## Play

Open `index.html` directly in a modern browser; no network, downloads, build step or external assets are needed. Press Space or tap the cabinet to start free play. Each tap cycles the switch PINE (triangle) → SUN (circle) → MOON (diamond). Match the incoming train's symbol before it reaches the junction; the route locks there. Watch the next trains as well as the current one. Correct deliveries score 100 points plus a streak bonus, express trains score double, and a miss breaks the streak. Three mistakes end the shift; a clean shift lasts 72 seconds. Local top-ten initials entry: tap to cycle, hold for 0.35 seconds to lock, or wait ten seconds to finish. Space to retry. M toggles effects and F11 toggles fullscreen.

## Development

- `index.html` contains the pure deterministic rules and canvas renderer, intentionally self-contained.
- `node --test rules.test.cjs` runs the pure rules tests without installing dependencies.
- Portrait rendering scales to fit any viewport; symbols are redundant with destination colors. The original prototype uses simple sound effects, not a music track.
- Prototype scope: browser and cabinet controls; desktop wrapper/LaunchBox export, tuning and physical-cabinet playtesting are future work.
