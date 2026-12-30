# LUNAR DROP 2088

A free, ad-free 3D lunar colony-rescue flight game. Fly an open sunlit regolith basin, answer distress calls from pressurized domes, salvage wrecks, and upgrade the dropship.

```bash
npm install
npm run dev
```

Smoke tests:

```bash
npx playwright install chromium
npm test
```

Production build:

```bash
npm run build
npm run preview
```

## Flight

- Choose **EASY** (default), **STANDARD**, or **VETERAN** on the launch screen
- `WASD` thrust and strafe, mouse or arrows to steer
- `Space` afterburner and climb, `Shift` descend
- Easy Mode auto-levels and hovers when you release the stick
- `E` hover lock, `C` camera, `M` colony map or dock terminal
- `V` Combat Mode, `1`–`4` weapons (Pulse, Plasma, Missile, EMP)
- `F` / left click fire, `T` tractor beam
- `P` pause. Progress is stored in this browser.

**ICE Crystals** are rare exotic mission/power cores from surface wrecks. **Water** is bulk colony life-support. They are different cargo. **Genesis Crystals** permanently stabilize a colony. Install one at each of the 8 domes to complete Lunar Rescue.

Phones show a left **MOVE** stick, right-side drag to steer, **COMBAT**, numbered weapons `1`–`4`, and **FIRE**. Land on a glowing pad to trade, deliver relief, and buy shipyard upgrades.
