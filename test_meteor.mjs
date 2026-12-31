import { createContext, runInContext } from "vm";
import * as fs from "fs";

const code = fs.readFileSync("game.js", "utf8");

const arcs = [];
const ctx = new Proxy({}, {
  get(t, p) {
    if (p === "arc") return (x, y, r) => arcs.push(r);
    if (p === "beginPath") return () => {};
    if (p === "moveTo") return (x, y) => {};
    if (p === "lineTo") return (x, y) => {};
    if (p === "closePath") return () => {};
    if (p === "fillStyle") return () => {};
    if (p === "fill") return () => {};
    if (p === "strokeStyle") return () => {};
    if (p === "stroke") return () => {};
    if (p === "lineWidth") return () => {};
    if (p === "lineJoin") return () => {};
    return () => {};
  },
  set() { return true; }
});

const canvas = { getContext: () => ctx, width: 800, height: 600 };

const sandbox = {
  document: { getElementById: () => canvas },
  window: { addEventListener: () => {} },
  requestAnimationFrame: cb => { sandbox._raf = cb; },
  console, Math,
  randInt: (min, max) => Math.floor(Math.random() * (max - min + 1)) + min,
};

const context = createContext(sandbox);
runInContext(code, context, { filename: "game.js" });

// Initialize the game
context.initGame();

// Run a few frames - 15 seconds
let t = 0;
let visibleFrames = 0;
for (let i = 0; i < 60 * 15; i++) {
  t += 1000 / 60;
  arcs.length = 0;
  sandbox._raf(t);
  // Check each meteor for visible radius
  if (context.meteors && context.meteors.length > 0) {
    context.meteors.forEach(m => {
      // The draw function pushes arc radii; check if any arc is in hittable range
      if (arcs.some(r => r > 12 && r < 20)) {
        visibleFrames++;
      }
    });
  }
}

console.log("meteors after init:", context.meteors ? context.meteors.length : "null");
console.log("frames con radio visible (12-20):", visibleFrames);
console.log("radio esperada: 15 (asteroide chico)");

// Also log first meteor properties
if (context.meteors && context.meteors.length > 0) {
  const m = context.meteors[0];
  console.log("radio meteor:", m.radius);
  console.log("TTL meteor:", m.ttl.toFixed(2));
  console.log("speed meteor:", Math.hypot(m.vx, m.vy).toFixed(0));
  console.log("position meteor:", {x: m.x.toFixed(0), y: m.y.toFixed(0)});
}
