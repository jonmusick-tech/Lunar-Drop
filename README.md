# LUNAR DROP 2088

A free, ad-free 3D lunar colony-rescue flight game. Fly an open sunlit regolith basin, answer distress calls from pressurized domes, salvage ICE crystals, and upgrade the dropship.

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

- `WASD` thrust and strafe, mouse or arrows to steer
- `Space` afterburner and climb, `Shift` descend
- `E` hover lock, `C` camera, `M` colony map or dock terminal
- `F` / left click plasma, `Q` / right click missiles, `T` tractor beam
- `P` pause. Progress is stored in this browser.

Phones show a left **MOVE** stick (up flies forward, down brakes, left/right turn), right-side drag to steer, and big **CLIMB / BOOST**, **DESCEND**, **FIRE**, and **MISSILE** buttons. Land on a glowing pad to trade, deliver relief, and buy shipyard upgrades.
