# Asteroids

Clon del clásico arcade Asteroids en canvas HTML5 puro.

## Stack
- HTML5 Canvas 2D + vanilla JavaScript (ES6+), all game logic in one file: `game.js`
- No dependencies, no `package.json`, no bundler, no build step, no tests, no CI
- Entry point: `index.html` loads `game.js` via `<script src="game.js">`; the game starts on load (`initGame()` → `requestAnimationFrame(loop)`)

## Run
- Open `index.html` directly in the browser, or:
  ```bash
  npx serve .
  # http://localhost:3000
  ```
- Edit `game.js` and refresh — there is no compile/watch step.

## Conventions
- Canvas is 800×600 (`W`, `H` in `game.js`); movement wraps toroidally via `wrap(v, max)`.
- Classes: `Ship`, `Bullet`, `Asteroid`, `Particle`. Asteroids split into smaller pieces when shot; `gameover` restarts on Space.
- Controls: ← → rotate, ↑ thrust, Espacio shoot.

## Gotchas
- `npx serve` requires network access (no local `node_modules`).
- No lint/typecheck/test commands exist; verify changes by opening the page and playing.
