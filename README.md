# Jurassic Jumble: Pocket Adventures

A mobile-first, browser-based 2.5D dinosaur adventure platformer built with Three.js and a custom JavaScript game engine.

**Version 0.1.1 — Terrain rendering fix**

[Play on Netlify](https://jurassic-jumble-pocket-adventures.netlify.app)

## Controls
- Left/right arrows or A/D: movement.
- Space, W or Up: jump.
- Touch: hold left/right and tap jump. Landscape recommended.
- Restart button: reset player and gems.

## Development
Node.js 22 recommended. Run `npm install`, `npm test`, `npm run dev`, or `npm run build`. Netlify builds the main branch into dist using netlify.toml.

## Prototype scope
Procedural placeholder dinosaur, scenery, one-way platforms, camera follow, basic physics, 12 amber gems, version/FPS display and touch/keyboard input. Combat, enemies, save data, gamepad and final artwork are not implemented yet.

WebGL 2 is required.

## Acceptance history
- v0.1.0: 26/26 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Ground flicker reported.
- v0.1.1: stacked non-overlapping terrain layers and merged touching ground segments for rendering; mobile regression testing pending.

