# Pocket Forge

Original portrait, six-order score attack. No timer, payments, accounts or external assets. Play in a browser or offline from this folder.

- Space or touch the large button to start.
- Tap to alternate Heavy Stamp (more pieces now) and Echo Stamp (one fewer immediate piece, one Echo for the next order).
- Hold for 480 ms to commit. Release never commits a second stamp. A banked Echo automatically contributes one piece on the next order, then disappears; it cannot stack.
- Fill all requested pieces for 100 + 25 per demanded piece + the displayed premium. A partial order pays 25 per filled piece. No bonus for excess pieces. The next order preview shows its demand and heavy stamp capacity. The shift plan exposes all six orders’ demand, Heavy capacity and full reward so the entire strategy is visible. The two deterministic deal layouts have the same maximum score (1,425). A final bank does not pay.
- Six orders finish the shift. Qualifying scores can enter three initials by tapping to cycle A–Z, holding to advance, then restart. The top ten and sound setting are local to the browser. M toggles original short sound effects, or use the sound button. Reduced-motion preference respected.
- Enter is an optional alternate single-press confirmation for stamping or locking an initial; Space and touch retain single-button tap/hold. No external requests are needed for play.

## Verify

From repository root: `node --test pocket-forge/rules.test.cjs`. For interactive browser smoke, install Playwright and Chromium, then run `node pocket-forge/browser-smoke.cjs` (optional `CHROMIUM_EXECUTABLE_PATH` and `SCREENSHOT_DIR`).
