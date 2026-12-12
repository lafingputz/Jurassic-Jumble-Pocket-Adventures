# Jurassic Jumble: Pocket Adventures

A mobile-first, browser-based 2.5D dinosaur adventure platformer built with Three.js and a custom JavaScript game engine.

**Version 1.0.2 — World 1 complete; accepted December 11, 2026**

Stable baseline: 32/32 mobile acceptance checks, 70/70 automated logic tests, Chromium browser smoke test and GitHub Pages deployment passed. Tested on Samsung Z Fold 8 Ultra / Chrome at 60 FPS. Accepted game-code baseline: `a5d1097a51d9141a367bceba5f7ced346da82a08` ([successful workflow](https://github.com/lafingputz/Jurassic-Jumble-Pocket-Adventures/actions/runs/48905686848)). No outstanding reported issues. Art, character assets and synthesized audio remain prototypes.

[Play on GitHub Pages](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/)

[Legacy Netlify build](https://jurassic-jumble-pocket-adventures.netlify.app)

## Controls
- Left/right arrows or A/D: movement.
- Space, W or Up: jump.
- F or X: bite attack (grounded only).
- Touch: hold either side of the movement rocker and slide across without lifting to reverse; center or release to stop. Jump and bite remain separate multitouch buttons. Landscape recommended.
- Pause button or Escape: pause/resume, restart or return to map. Switching to another app/tab pauses active gameplay. Music and sound effects are separately toggled from title and pause screens; Web Audio starts after a user gesture. Original synthesized placeholder audio requires no downloads.
- Restart button: reset player, hearts, enemies, gems, breakables, eggs and dinosaur rescues.
- Approach eggs to recover them. Bite wooden cages to rescue friends. All eggs and friends are the main objectives; amber is optional for ordinary completion and required for 100%. Objectives persist through defeat and falls. Touch the exit at the far right after completing the main objectives; the results screen offers replay or continued exploration. The title screen is the default entry screen; Start/Continue adventure opens the map. Use Map during a run (confirmation required, current run resets) or World map on the results screen. Completing a level at its exit automatically saves completed levels, unlocks and best amber using localStorage; the next trail unlocks. Existing session records migrate when no permanent save exists. A session-only fallback is used if permanent storage is blocked. Clearing site data or switching devices/browsers loses local access to the save; no cloud sync or mid-level save.
- Contact with a beetle costs a heart. In Fernleaf Trail, two automatic ground checkpoints activate at x=26 and x=31.5. Mossy Crossing has one at x=22. At zero hearts, return to the latest checkpoint (or start) with full health, retaining collectibles, defeated enemies and rescues. Falling returns to the latest checkpoint without costing a heart; restart clears checkpoints.

## Adventure levels
- [1-1 Fernleaf Trail](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/?level=1-1): original course, 36 amber, 3 eggs, 2 friends, 2 checkpoints.
- [1-2 Mossy Crossing](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/?level=1-2): alternate course, 21 amber, 2 eggs, 1 friend, 1 checkpoint.
- [1-3 Ancient Fern Ruins](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/?level=1-3): longer authored adventure, 62 amber, 4 eggs, 4 friends, 3 checkpoints, 3 river gaps and 4 regions. Unlocks after completing 1-2. The two introductory courses and their save totals are unchanged.
- [1-4 Crystal Hollow](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/?level=1-4): 48 amber, 3 eggs, 3 friends, 3 checkpoints. Unlocks after 1-3.
- [1-5 Canopy Heights](https://lafingputz.github.io/Jurassic-Jumble-Pocket-Adventures/?level=1-5): 61 amber, 4 eggs, 4 friends, 3 checkpoints. Unlocks after 1-4.
- The default URL shows the title; ?map=1 and unknown level queries show the 2D overworld. Level 1-1 starts available, and 1-2 unlocks after completing 1-1 at its exit. Locked direct URLs redirect to the map. Returning to the map highlights the course you left. Replays start fresh without erasing best completed runs. Records survive navigation, reload and ordinary browser closure when localStorage is available. Reset adventure clears saved records and unlocks after confirmation.

## World 1 finale
Complete all five trails to restore Fernleaf Valley. World statistics are available from the title screen, map, and completed-world results. Best completed runs determine the totals: 228 amber, 16 eggs and 14 friends. Perfect every trail for the Golden Amber Champion achievement. Existing saves automatically qualify; no new save keys or replay required. The finale is replayable through World results; incomplete runs do not contribute to saved world totals. No new level layouts, gameplay mechanics or final character assets in this release.

## Development
Node.js 22 recommended. Run `npm install`, `npm test`, `npm run dev`, or `npm run build`. GitHub Actions tests and builds the main branch, then deploys dist to GitHub Pages using the repository subpath as Vite's base. In repository Settings > Pages, select GitHub Actions as the publishing source, then run the existing Test, build and deploy to GitHub Pages workflow if needed. No package lock is currently committed, so CI uses npm install rather than npm ci. The Netlify configuration is retained for the legacy fallback; stop its automatic builds in Netlify to conserve credits.

## Prototype scope
Procedural placeholder dinosaur, scenery, one-way platforms, camera follow, basic physics, 36 amber gems (12 placed, 18 from breakables, 6 from enemies), a grounded bite attack, six non-solid destructibles, bouncing/magnetic amber rewards, debris, version/FPS display and touch/keyboard input. Two ground beetles patrol and approach nearby players, with one-hit defeats, a three-heart HUD, knockback and temporary invulnerability. Three recoverable eggs, two bite-open rescue cages, celebration animations and objective counters. Aerial attacks, combos, gamepad, cloud saves and final artwork are not implemented yet.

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
- v0.5.0: 33/33 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Eggs, rescues, completion and regression accepted.
- v0.6.0: 34/34 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome. FPS not recorded; performance smooth. Level exits and checkpoints accepted.
- v0.6.1: shared level configuration for physics, collectibles, enemy and breakable spawns, checkpoint/exit positions and reward bounds. Two test courses; mobile acceptance pending.

- v0.6.1.1: moved Fernleaf Trail's first checkpoint from x=21.5 to x=26, clear of the overhead platform; updated Pages actions to Node.js 24-compatible releases while retaining Node.js 22 for the game build. GitHub Pages migration verified by player; full mobile acceptance pending.

- v0.6.1.2: CI caught the second Fernleaf Trail checkpoint overlapping the stepping platform. Moved it from x=30.8 to x=31.5, verified support and overhead clearance for every checkpoint, and updated the ordered-checkpoint regression test. The clearance test remains enabled. Mobile acceptance pending.

- v0.6.2: illustrated SVG Fernleaf Valley overworld, two selectable course nodes, data-driven objective previews, map-to-level navigation and return-to-map controls. Both trails intentionally open for testing. 33/33 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome; FPS not recorded, performance smooth; both levels, checkpoints, navigation and deployment accepted. v0.6.1.2 CI verified 35/35 PASS and successful Pages deployment; user submitted 10/10 maintenance checks using the earlier v0.6.1.1 checklist (second checkpoint position/version not separately confirmed).

- v0.6.3: sequential level unlocking, locked route artwork, guarded direct level links, per-level best completed amber and 100% markers, sessionStorage completion records and confirmed adventure reset. 37/37 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS; no issues.

- v0.7.0: title screen, pause menu, automatic browser-local progress and audio settings, session migration/fallback, synthesized music and gameplay sound effects. 45/45 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, FPS not recorded, performance smooth, no issues.

- v0.8.0: new 1-3 Ancient Fern Ruins, expanded scenery, four named regions, three river crossings, elevated collectible routes, four eggs and friends, four enemies, eight breakables, three safe checkpoints and sequential unlock. Existing level definitions and save format retained. 44/44 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, FPS not recorded, performance smooth, no issues.

- v0.9.0: two new sequential adventure levels, distinct crystal and golden canopy palettes, procedural scenic props, five-node overworld with dynamic route overlays, existing level definitions and save format preserved. 50/50 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Visual note: first rescue cages reported clipping into platforms in Crystal Hollow and Canopy Heights.

- v0.9.1: repositioned first Crystal Hollow cage (15 to 17), first Canopy Heights cage (17 to 19) and second Canopy Heights cage (41 to 45). Added full cage-footprint support and platform-clearance regression test across all 14 friends. Objective counts, existing save records and other level geometry unchanged. 12/12 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS. Visual note: final Canopy Heights cage intersects the exit gate.

- v0.9.2: moved the Canopy Heights exit from x=96 to x=99, extended final ground to x=100 and playable bounds to x=99. Final cage stays at x=95. Reward lanes, collectible totals and save data unchanged. Added all-world cage-to-exit clearance test and new exit reachability/completion test. 11/11 PASS, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS; no issues.

- v1.0.0: world summary and story resolution, world-complete and Golden Amber Champion milestones, original victory fanfare, persistent achievement presentation derived from existing records, and responsive statistics screen. Mobile acceptance pending.

- v1.0.1: user reported unstyled overworld after title navigation in v1.0.0. CI had passed 69/69 and deployed; exact browser/CDN cache cause unconfirmed. Startup CSS now bundled into the hashed entry JavaScript and applied before rendering, with inline hidden-state fallback. Internal routes carry the current version parameter; production build asserts the stylesheet is present in the entry asset. Existing saves and gameplay unchanged. Mobile acceptance pending.

- v1.0.2: user reported a blank green screen in v1.0.1 despite successful deployment and 70/70 logic tests. Production now embeds the entire JS bundle, CSS and SVGs in one HTML document; startup has a visible loading/error/retry screen. Chromium smoke tests run against the built HTML before deployment, including title/map/statistics/gameplay navigation and saved records. No change to the save format or gameplay. Root cause of device failure not confirmed; final mobile acceptance passed 32/32, 0 FAIL, Samsung Z Fold 8 Ultra / Chrome, 60 FPS, no issues (December 11, 2026).

- v1.0.2 CI maintenance: initial build passed all 70 logic tests and self-contained HTML validation, but Playwright 1.51.1 could not install browser dependencies on Ubuntu 26.04. Pin build runner to Ubuntu 24.04; retain required browser smoke test before deployment. Game version remains 1.0.2.

## Progression roadmap
- v0.6.1: data-driven level loading.
- v0.6.2: 2D overworld map with connected level nodes (not an explorable sandbox).
- v0.6.3: level selection, path unlocking and replay.
- v0.7.0: menus, audio and persistent save data.
- v0.8.0: first full authored adventure level.
- v0.9.0: additional levels and visual polish.
- v1.0.0–v1.0.2: first complete world, startup recovery and final acceptance — complete.
- Next: discuss visual identity, character design, asset pipeline and future gameplay before committing to new implementation milestones.
