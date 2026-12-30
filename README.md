# LUNAR DROP 2088

A free, ad-free 3D lunar colony-rescue flight game. Fly an open sunlit regolith basin, answer distress calls from pressurized domes, salvage wrecks, and upgrade the dropship.

**Play live:** [https://jonmusick-tech.github.io/Lunar-Drop/](https://jonmusick-tech.github.io/Lunar-Drop/)

GitHub Pages serves the production build from the `main` branch root. Source lives in [`game-src/`](game-src/).

## Develop from source

```bash
cd game-src
npm install
npm run dev
```

Production build:

```bash
cd game-src
npm run build
npm run preview
```

Vite is configured with `base: './'`, so a rebuilt `dist/` can be copied to the repository root for Pages.

## Flight

- Choose **EASY** (default), **STANDARD**, or **VETERAN** on the launch screen
- First launch shows a short skippable **HOW TO FLY** briefing
- **GFX** cycles AUTO / LOW / MED / HIGH / ULTRA. AUTO picks a tier for the device so phones stay near 60fps
- `WASD` thrust and strafe, mouse or arrows to steer
- `Space` afterburner and climb, `Shift` descend
- Easy Mode auto-levels and hovers when you release the stick
- `E` hover lock, `C` camera, `M` colony map or dock terminal
- `V` Combat Mode, `1`–`4` weapons (Pulse, Plasma, Missile, EMP)
- `F` / left click fire, `T` tractor beam
- `P` pause. Progress is stored in this browser.

**ICE Crystals** are rare exotic mission/power cores from surface wrecks. **Water** is bulk colony life-support. They are different cargo. **Genesis Crystals** permanently stabilize a colony. Install one at each of the 8 domes to complete Lunar Rescue.

Phones show a left **MOVE** stick, right-side drag to steer, a compact **FIRE / TRACTOR / CLIMB / DESCEND** cluster, numbered weapons `1`–`4` along the edge, and **COMBAT / CAM / MAP / TILT / TOUCH / PAUSE / GFX / AUDIO / ?** in the top-right strip. **AUDIO** cycles MUSIC + SFX, SFX only, and fully muted. **TRACTOR** pulses when a wreck is in range; hold or tap it to pull salvage. **TILT** is optional accelerometer steering and starts off. Land on a glowing pad to trade, deliver relief, and buy shipyard upgrades. The score is an original dynamic orchestral cue that shifts from menu overture to lunar patrol, combat, and docked colony themes.
