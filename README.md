# Jurassic Jumble: Pocket Adventures

A mobile-first, browser-based 2.5D dinosaur adventure platformer built with Three.js and a custom JavaScript game engine.

**Version 0.5.0 — Eggs and dinosaur rescues**

[Play on Netlify](https://jurassic-jumble-pocket-adventures.netlify.app)

## Controls
- Left/right arrows or A/D: movement.
- Space, W or Up: jump.
- F or X: bite attack (grounded only).
- Touch: hold either side of the movement rocker and slide across without lifting to reverse; center or release to stop. Jump and bite remain separate multitouch buttons. Landscape recommended.
- Restart button: reset player, hearts, enemies, gems, breakables, eggs and dinosaur rescues.
- Approach three eggs to recover them. Bite two wooden cages to rescue friends. All eggs and friends are the main objectives; 36 amber gems are optional for 100% completion. Objectives persist through defeat and falls; no level exit or persistent save yet.
- Contact with a beetle costs a heart. At zero hearts, return to the start with full health while retaining collected gems and defeated enemies. Falling still returns to the start without costing a heart.

## Development
Node.js 22 recommended. Run `npm install`, `npm test`, `npm run dev`, or `npm run build`. Netlify builds the main branch into dist using netlify.toml.

## Prototype scope
Procedural placeholder dinosaur, scenery, one-way platforms, camera follow, basic physics, 36 amber gems (12 placed, 18 from breakables, 6 from enemies), a grounded bite attack, six non-solid destructibles, bouncing/magnetic amber rewards, debris, version/FPS display and touch/keyboard input. Two ground beetles patrol and approach nearby players, with one-hit defeats, a three-heart HUD, knockback and temporary invulnerability. Three recoverable eggs, two bite-open rescue cages, celebration animations and objective counters. Aerial attacks, combos, level transitions, save data, gamepad and final artwork are not implemented yet.

WebGL 2 is required.

## Acceptance history
- v0.1.0: 26/26 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Ground flicker reported.
- v0.1.1: 9/9 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Ground and platform flicker resolved.
- v0.2.0: 23/24 PASS, 1 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Idle breathing lifted the entire character and looked floaty; all other animation, movement and general regression checks passed.
- v0.2.1: 9/9 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome. FPS not recorded; performance smooth. Grounded breathing accepted.
- v0.3.0: 39/39 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. All combat, destructibles, reward and regression checks passed. Known issue: Netlify hosting badge overlaps action buttons when phone is folded closed.
- v0.3.1: raised right-hand action group by 48 CSS pixels to reserve the bottom-right corner for hosting overlays; left-hand controls and gameplay unchanged. Badge clearance subsequently verified in v0.3.2.
- v0.3.2: continuous horizontal touch rocker with 12% center dead zone, pointer capture and release/cancel cleanup. 16/16 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Rocker feels more natural; folded and unfolded layouts and hosting badge clearance accepted.
- v0.4.0: 31/31 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome. FPS not recorded; performance smooth. Enemies, health and damage accepted.
- v0.5.0: three eggs, two caged dinosaur friends, separate HUD counters, objective completion and optional amber for 100%. Mobile acceptance pending.
