'use strict';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');
const W = 800;
const H = 600;

// ── Input ─────────────────────────────────────────────────────────────────────
const keys = {};
const justPressed = {};

window.addEventListener('keydown', e => {
  justPressed[e.code] = !keys[e.code];
  keys[e.code] = true;
  if (['Space', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.code))
    e.preventDefault();
  if (e.code === 'ShiftLeft' || e.code === 'ShiftRight') {
    ship.shield.duration = ship.shield.max;
  }
});
window.addEventListener('keyup', e => { keys[e.code] = false; });

function pressed(code) {
  const val = justPressed[code];
  justPressed[code] = false;
  return val;
}

// ── Switch skin ────────────────────────────────────────────────────────────────
const SKIN_KEYS = {
  'Digit1': 0, 'Digit2': 1, 'Digit3': 2, 'Digit4': 3, 'Digit5': 4,
  'Digit6': 5, 'Digit7': 6, 'Digit8': 7, 'Digit9': 8,
  'Numpad1': 0, 'Numpad2': 1, 'Numpad3': 2, 'Numpad4': 3, 'Numpad5': 4,
  'Numpad6': 5, 'Numpad7': 6, 'Numpad8': 7, 'Numpad9': 8,
};

window.addEventListener('keydown', e => {
  if (SKIN_KEYS[e.code] !== undefined) {
    e.preventDefault();
    if (window.ship) {
      window.ship.skin = SKIN_KEYS[e.code];
    }
  }
});

// ── Skins ──────────────────────────────────────────────────────────────────────
// Definiciones de skins: id, nombre, color principal y función de dibujo personalizada.
const skins = [
  {
    id: 0,
    name: 'Default',
    color: '#fff',
    // Dibuja la silueta clásica blanca
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#fff';
      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.3, -h * 0.45);
      ctx.lineTo(-w * 0.15, 0);
      ctx.lineTo(-w * 0.3, h * 0.45);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 1,
    name: 'Roja',
    color: '#ff4444',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#ff4444';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Detalle: llama roja en el motor
      ctx.beginPath();
      ctx.moveTo(-w * 0.25, -h * 0.2);
      ctx.lineTo(-w * 0.6 - rand(4, 12), 0);
      ctx.lineTo(-w * 0.25, h * 0.2);
      ctx.strokeStyle = 'rgba(255, 100, 0, 0.9)';
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 2,
    name: 'Verde',
    color: '#44ff44',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#44ff44';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Patrón de borde verde neón con gradiente sutil
      ctx.globalAlpha = 0.8;
      ctx.strokeStyle = '#00ff00';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
    },
  },
  {
    id: 3,
    name: 'Azul',
    color: '#4488ff',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#4488ff';
      ctx.lineWidth = 1.5;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.3, -h * 0.4);
      ctx.lineTo(-w * 0.15, 0);
      ctx.lineTo(-w * 0.3, h * 0.4);
      ctx.closePath();
      ctx.stroke();
      // Cuadrado en el centro (simulando reactor)
      ctx.fillStyle = 'rgba(20, 60, 180, 0.5)';
      ctx.fillRect(-w * 0.1, -h * 0.1, w * 0.2, h * 0.2);
      ctx.restore();
    },
  },
  {
    id: 4,
    name: 'Dorado',
    color: '#ffd700',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#ffd700';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Brillo simulado: línea adicional
      ctx.strokeStyle = 'rgba(255, 255, 200, 0.6)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.1, -h * 0.3);
      ctx.stroke();
      ctx.restore();
    },
  },
  {
    id: 5,
    name: 'Cian',
    color: '#00ffff',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Patrón de diamante cian
      ctx.strokeStyle = '#00ffff';
      ctx.lineWidth = 1;
      ctx.globalAlpha = 0.5;
      ctx.beginPath();
      ctx.moveTo(0, -h * 0.5);
      ctx.lineTo(w * 0.6, 0);
      ctx.lineTo(0, h * 0.5);
      ctx.lineTo(-w * 0.6, 0);
      ctx.closePath();
      ctx.stroke();
      ctx.globalAlpha = 1;
      ctx.restore();
    },
  },
  {
    id: 6,
    name: 'Magenta',
    color: '#ff00ff',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#ff00ff';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Patrón de rayos
      ctx.globalAlpha = 0.7;
      for (let i = 0; i < 8; i++) {
        const a = (angle + (i * Math.PI / 4));
        const len = Math.max(w, h) * 0.3;
        ctx.beginPath();
        ctx.moveTo(x + Math.cos(a) * len, y + Math.sin(a) * len);
        ctx.lineTo(x + Math.cos(a) * (len + w * 0.4), y + Math.sin(a) * (len + h * 0.4));
        ctx.strokeStyle = '#ff00ff';
        ctx.stroke();
      }
      ctx.globalAlpha = 1;
      ctx.restore();
    },
  },
  {
    id: 7,
    name: 'Pixel',
    color: '#777',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#777';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      // Dibujo estilo pixel art: triángula llena con borde
      ctx.fillStyle = '#555';
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.35, -h * 0.5);
      ctx.lineTo(-w * 0.2, 0);
      ctx.lineTo(-w * 0.35, h * 0.5);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Ojos estilo pixel pequeños
      ctx.fillStyle = '#fff';
      ctx.globalAlpha = 0.8;
      ctx.font = '10px monospace';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText('(', -w * 0.15, -h * 0.15);
      ctx.fillText(')', -w * 0.15, h * 0.15);
      ctx.globalAlpha = 1;
      ctx.restore();
    },
  },
  {
    id: 8,
    name: 'Delta',
    color: '#ff6600',
    drawShip: (ctx, x, y, angle, w, h) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle);
      ctx.strokeStyle = '#ff6600';
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      // Forma delta alada
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.5, -h * 0.5);
      ctx.lineTo(0, -h * 0.1);
      ctx.lineTo(w * 0.5, -h * 0.5);
      ctx.closePath();
      ctx.stroke();
      // Segunda capa delta invertida
      ctx.beginPath();
      ctx.moveTo(w * 0.6, 0);
      ctx.lineTo(-w * 0.5, h * 0.5);
      ctx.lineTo(0, h * 0.1);
      ctx.lineTo(w * 0.5, h * 0.5);
      ctx.closePath();
      ctx.stroke();
      ctx.restore();
    },
  },
];

// ── Utils ─────────────────────────────────────────────────────────────────────
const wrap  = (v, max) => ((v % max) + max) % max;
const dist  = (a, b)   => Math.hypot(a.x - b.x, a.y - b.y);
const rand  = (min, max) => min + Math.random() * (max - min);
const randInt = (min, max) => Math.floor(rand(min, max + 1));

// ── Bullet ────────────────────────────────────────────────────────────────────
class Bullet {
  constructor(x, y, angle) {
    this.x = x;
    this.y = y;
    const SPEED = 520;
    this.vx = Math.cos(angle) * SPEED;
    this.vy = Math.sin(angle) * SPEED;
    this.ttl  = 1.1;
    this.radius = 2;
    this.dead = false;
  }

  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  draw() {
    ctx.fillStyle = '#fff';
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fill();
  }
}

// ── Asteroid ──────────────────────────────────────────────────────────────────
const RADII  = [0, 16, 30, 50];   // por tamaño 1, 2, 3
const SPEEDS = [0, 85, 55, 32];   // velocidad base por tamaño
const POINTS = [0, 100, 50, 20];  // puntos por tamaño

class Asteroid {
  constructor(x, y, size = 3) {
    this.x    = x;
    this.y    = y;
    this.size = size;
    this.radius = RADII[size];
    this.dead = false;

    const angle = rand(0, Math.PI * 2);
    const speed = SPEEDS[size] + rand(-15, 15);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.rotSpeed = rand(-1.2, 1.2);
    this.rot = rand(0, Math.PI * 2);

    // Polígono irregular
    const n = randInt(8, 13);
    this.verts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const r = this.radius * rand(0.6, 1.0);
      this.verts.push([Math.cos(a) * r, Math.sin(a) * r]);
    }
  }

  update(dt) {
    this.x   = wrap(this.x + this.vx * dt, W);
    this.y   = wrap(this.y + this.vy * dt, H);
    this.rot += this.rotSpeed * dt;
  }

  split() {
    if (this.size <= 1) return [];
    return [
      new Asteroid(this.x, this.y, this.size - 1),
      new Asteroid(this.x, this.y, this.size - 1),
    ];
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.rotate(this.rot);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth   = 1.5;
    ctx.lineJoin    = 'round';
    ctx.beginPath();
    ctx.moveTo(this.verts[0][0], this.verts[0][1]);
    for (let i = 1; i < this.verts.length; i++)
      ctx.lineTo(this.verts[i][0], this.verts[i][1]);
    ctx.closePath();
    ctx.stroke();
    ctx.restore();
  }
}

// ── Ship ──────────────────────────────────────────────────────────────────────
class Ship {
  constructor() { this.reset(); }

  reset() {
    this.x       = W / 2;
    this.y       = H / 2;
    this.angle   = -Math.PI / 2;
    this.vx      = 0;
    this.vy      = 0;
    this.radius  = 12;
    this.thrusting     = false;
    this.invincible    = 3;
    this.shootCooldown = 0;
    this.dead          = false;
    this.speedBoost    = 0;
    this.skin          = 0; // indice del skin actual
    this.tripleShot    = 0;
    this.shield        = { duration: 0, max: 3, recharge: 3 }; // seconds
  }

  update(dt) {
    if (this.dead) return;
    if (this.invincible    > 0) this.invincible    -= dt;
    if (this.shootCooldown > 0) this.shootCooldown -= dt;
    if (this.speedBoost    > 0) this.speedBoost    -= dt;
    if (this.tripleShot    > 0) this.tripleShot    -= dt;
    // Shield naturally drains over time (3s to fully drain if active)
    // Only drains when currently above 0; player must press Shift to refill
    if (this.shield.duration > 0) {
      this.shield.duration -= dt;
      if (this.shield.duration < 0) this.shield.duration = 0;
    }
    // No automatic recharge - player presses Shift to restore shield

    const ROT   = 3.5;   // rad/s
    const THRUST = this.speedBoost > 0 ? 520 : 260; // px/s² (doble velocidad)
    const DRAG   = 0.987;

    if (keys['ArrowLeft'])  this.angle -= ROT * dt;
    if (keys['ArrowRight']) this.angle += ROT * dt;

    this.thrusting = !!keys['ArrowUp'];
    if (this.thrusting) {
      this.vx += Math.cos(this.angle) * THRUST * dt;
      this.vy += Math.sin(this.angle) * THRUST * dt;
    }

    this.vx *= DRAG;
    this.vy *= DRAG;
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
  }

  tryShoot() {
    if (this.shootCooldown > 0 || this.dead) return [];
    this.shootCooldown = 0.2;
    const NOSE = 21;
    const ox = this.x + Math.cos(this.angle) * NOSE;
    const oy = this.y + Math.sin(this.angle) * NOSE;

    if (this.tripleShot > 0) {
      const spread = 0.15; // ±7.5° en radianes
      const angles = [this.angle - spread, this.angle, this.angle + spread];
      return angles.map(a => new Bullet(ox, oy, a));
    }

    return [new Bullet(ox, oy, this.angle)];
  }

  draw() {
    if (this.dead) return;
    // Parpadeo durante invencibilidad de reaparición
    if (this.invincible > 0 && Math.floor(this.invincible * 8) % 2 === 0) return;

    // Dibujar escudo (fuerza) - circulos concentricos suaves
    if (this.shield.duration > 0) {
      ctx.save();
      ctx.translate(this.x, this.y);
      const shieldPulse = 0.5 + 0.5 * Math.sin(this.shield.duration * 6);
      const alpha = 0.2 + shieldPulse * 0.3;
      ctx.lineJoin = 'round';
      for (let i = 0; i < 5; i++) {
        const radius = 24 + i * 8;
        const innerAlpha = alpha * (1 - i * 0.15);
        ctx.strokeStyle = `rgba(0, 150, 255, ${innerAlpha.toFixed(3)})`;
        ctx.lineWidth = 3 + i;
        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.stroke();
      }
      ctx.restore();
    }

    const skin = skins[this.skin];
    if (skin && skin.drawShip) {
      skin.drawShip(ctx, this.x, this.y, this.angle, this.radius * 2, this.radius * 2.5);
    } else {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate(this.angle);
      ctx.strokeStyle = this.speedBoost > 0 ? '#ff0' : skin.color;
      ctx.lineWidth   = 1.5;
      ctx.lineJoin    = 'round';

      // Silueta clásica: triángulo con muesca trasera
      ctx.beginPath();
      ctx.moveTo( 20,  0);   // nariz
      ctx.lineTo(-12, -9);   // ala izquierda
      ctx.lineTo( -7,  0);   // muesca trasera
      ctx.lineTo(-12,  9);   // ala derecha
      ctx.closePath();
      ctx.stroke();

      // Llama del propulsor
      if (this.thrusting && Math.random() > 0.35) {
        ctx.beginPath();
        ctx.moveTo(-8, -4);
        ctx.lineTo(-8 - rand(6, 14), 0);
        ctx.lineTo(-8,  4);
        ctx.strokeStyle = 'rgba(255, 130, 0, 0.85)';
        ctx.stroke();
      }

      ctx.restore();
    }
  }
}

// ── Partículas (explosión) ────────────────────────────────────────────────────
class Particle {
  constructor(x, y) {
    this.x  = x;
    this.y  = y;
    const angle = rand(0, Math.PI * 2);
    const speed = rand(30, 130);
    this.vx   = Math.cos(angle) * speed;
    this.vy   = Math.sin(angle) * speed;
    this.life = rand(0.4, 1.1);
    this.ttl  = this.life;
    this.dead = false;
  }

  update(dt) {
    this.x  += this.vx * dt;
    this.y  += this.vy * dt;
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  draw() {
    const alpha = this.ttl / this.life;
    ctx.strokeStyle = `rgba(255,255,255,${alpha.toFixed(2)})`;
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(this.x, this.y);
    ctx.lineTo(this.x - this.vx * 0.05, this.y - this.vy * 0.05);
    ctx.stroke();
  }
}

// ── Power-up: Velocidad ───────────────────────────────────────────────────────
class PowerUp {
  constructor() {
    this.x = rand(40, W - 40);
    this.y = rand(40, H - 40);
    const angle = rand(0, Math.PI * 2);
    const speed = rand(60, 120);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.radius = 10;
    this.dead = false;
    this.ttl = 8;
  }

  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = '#ff0';
    ctx.fillStyle   = '#ff0';
    ctx.lineWidth   = 2;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fill();
    // Letra V
    ctx.fillStyle = '#000';
    ctx.font      = 'bold 12px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('V', 0, 0);
    ctx.restore();
  }
}

// Power-up: Triple Shot ───────────────────────────────────────────────────────
// Por 5 segundos, la nave dispara 3 balas en línea recta con ligero spread.
class TripleShotPowerUp {
  constructor() {
    this.x = rand(40, W - 40);
    this.y = rand(40, H - 40);
    const angle = rand(0, Math.PI * 2);
    const speed = rand(60, 120);
    this.vx = Math.cos(angle) * speed;
    this.vy = Math.sin(angle) * speed;
    this.radius = 12;
    this.dead = false;
    this.ttl = 8;
    this.type = 'tripleShot';
  }

  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  draw() {
    ctx.save();
    ctx.translate(this.x, this.y);
    ctx.strokeStyle = '#f0f';
    ctx.fillStyle = '#f0f';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fill();
    // Número 3 en el centro
    ctx.fillStyle = '#fff';
    ctx.font = 'bold 14px monospace';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('3', 0, 0);
    ctx.restore();
  }
}

// ── Estrella fugaz ────────────────────────────────────────────────────────────
// Cruza la pantalla rápido, envuelta en llamas, dura poco y se puede destruir.
class Meteor {
  constructor() {
    const side = randInt(0, 3);
    const r = 15;            // como un asteroide pequeño (RADII[1] = 16)
    let x, y, angle;
    if (side === 0) {        // sale por arriba
      x = rand(0, W); y = -r - 5;
      angle = rand(0.55 * Math.PI, 1.45 * Math.PI);
    } else if (side === 1) { // sale por abajo
      x = rand(0, W); y = H + r + 5;
      angle = rand(-0.45 * Math.PI, 0.45 * Math.PI);
    } else if (side === 2) { // sale por izquierda
      x = -r - 5; y = rand(0, H);
      angle = rand(-0.25 * Math.PI, 0.25 * Math.PI);
    } else {                 // sale por derecha
      x = W + r + 5; y = rand(0, H);
      angle = rand(0.75 * Math.PI, 1.25 * Math.PI);
    }

    this.x = x;
    this.y = y;
    this.radius = r;
    this.dead = false;
    this.ttl = rand(2.4, 3.4); // poco tiempo en pantalla
    this.life = this.ttl;
    this.rot = rand(0, Math.PI * 2);
    this.rotSpeed = rand(-2.5, 2.5);

    const SPEED = rand(300, 420); // rápido, pero queda al alcance del disparo
    this.vx = Math.cos(angle) * SPEED;
    this.vy = Math.sin(angle) * SPEED;

    // Silueta irregular, como un asteroide pequeño
    const n = randInt(7, 10);
    this.verts = [];
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const vr = this.radius * rand(0.7, 1.0);
      this.verts.push([Math.cos(a) * vr, Math.sin(a) * vr]);
    }
  }

  update(dt) {
    this.x = wrap(this.x + this.vx * dt, W);
    this.y = wrap(this.y + this.vy * dt, H);
    this.rot += this.rotSpeed * dt;
    this.ttl -= dt;
    if (this.ttl <= 0) this.dead = true;
  }

  draw() {
    const alpha = Math.max(0, this.ttl / this.life);
    const ang = Math.atan2(this.vy, this.vx);
    const tail = rand(38, 58);

    ctx.save();
    ctx.translate(this.x, this.y);

    // Resplandor de fuego
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 1.8, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 120, 20, 0.18)';
    ctx.fill();
    ctx.beginPath();
    ctx.arc(0, 0, this.radius * 1.35, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 170, 50, 0.28)';
    ctx.fill();

    // Estela llameante orientada al movimiento
    ctx.save();
    ctx.rotate(ang);
    const flames = [
      { color: 'rgba(255, 60, 0, 0.5)',    width: tail,        spread: 9 },
      { color: 'rgba(255, 140, 0, 0.65)',  width: tail * 0.75, spread: 6 },
      { color: 'rgba(255, 230, 80, 0.85)', width: tail * 0.45, spread: 3 },
    ];
    for (const f of flames) {
      ctx.beginPath();
      ctx.moveTo(-this.radius * 0.5, -f.spread);
      ctx.lineTo(-this.radius * 0.5 - f.width, rand(-3, 3));
      ctx.lineTo(-this.radius * 0.5, f.spread);
      ctx.closePath();
      ctx.fillStyle = f.color;
      ctx.fill();
    }
    ctx.restore();

    // Cuerpo rocoso incandescente
    ctx.save();
    ctx.rotate(this.rot);
    ctx.beginPath();
    ctx.moveTo(this.verts[0][0], this.verts[0][1]);
    for (let i = 1; i < this.verts.length; i++)
      ctx.lineTo(this.verts[i][0], this.verts[i][1]);
    ctx.closePath();
    ctx.fillStyle = `rgba(150, 45, 0, ${(0.55 + 0.45 * alpha).toFixed(2)})`;
    ctx.fill();
    ctx.strokeStyle = `rgba(255, 220, 90, ${(0.5 + 0.5 * alpha).toFixed(2)})`;
    ctx.lineWidth = 2;
    ctx.lineJoin = 'round';
    ctx.stroke();

    // Núcleo fundido
    ctx.beginPath();
    ctx.moveTo(this.verts[0][0] * 0.45, this.verts[0][1] * 0.45);
    for (let i = 1; i < this.verts.length; i++)
      ctx.lineTo(this.verts[i][0] * 0.45, this.verts[i][1] * 0.45);
    ctx.closePath();
    ctx.fillStyle = `rgba(255, 230, 120, ${(0.35 + 0.5 * alpha).toFixed(2)})`;
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }
}
// ── Estado del juego ──────────────────────────────────────────────────────────
let ship, bullets, asteroids, meteors, particles, powerUp;
let tripleShotPowerUp;
let powerUpSpawnTimer, meteorSpawnTimer, tripleShotSpawnTimer;
let score, lives, level;
let state;      // 'playing' | 'dead' | 'gameover'
let deadTimer;

function spawnAsteroids(count) {
  const SAFE_DIST = 130;
  for (let i = 0; i < count; i++) {
    let x, y;
    do {
      x = rand(0, W);
      y = rand(0, H);
    } while (Math.hypot(x - W / 2, y - H / 2) < SAFE_DIST);
    asteroids.push(new Asteroid(x, y, 3));
  }
}

function initGame() {
  ship              = new Ship();
  window.ship       = ship;
  bullets       = [];
  asteroids     = [];
  particles     = [];
  powerUp       = null;
  tripleShotPowerUp = null;
  meteors       = [];
  meteorSpawnTimer = rand(3, 6);
  tripleShotSpawnTimer = rand(8, 15);
  score     = 0;
  lives     = 3;
  level     = 1;
  state     = 'playing';
  powerUpSpawnTimer = rand(5, 10);
  spawnAsteroids(4);
}

function nextLevel() {
  level++;
  bullets   = [];
  particles = [];
  meteors   = [];
  meteorSpawnTimer = rand(3, 6);
  powerUp   = null;
  tripleShotPowerUp = null;
  ship.reset();
  spawnAsteroids(3 + level);
}

function explode(x, y, count = 8) {
  for (let i = 0; i < count; i++) particles.push(new Particle(x, y));
}

function killShip() {
  explode(ship.x, ship.y, 14);
  ship.dead = true;
  lives--;
  if (lives <= 0) {
    state = 'gameover';
    meteors = [];
  } else {
    state     = 'dead';
    deadTimer = 2;
  }
}

// ── Update ────────────────────────────────────────────────────────────────────
function update(dt) {
  if (state === 'gameover') {
    if (pressed('Space')) initGame();
    particles.forEach(p => p.update(dt));
    particles = particles.filter(p => !p.dead);
    return;
  }

  if (state === 'dead') {
    deadTimer -= dt;
    particles.forEach(p => p.update(dt));
    particles = particles.filter(p => !p.dead);
    asteroids.forEach(a => a.update(dt));
    meteors.forEach(m => m.update(dt));
    meteors = meteors.filter(m => !m.dead);
    if (deadTimer <= 0) { state = 'playing'; ship.reset(); }
    return;
  }

  // Disparar
  if (pressed('Space')) {
    bullets.push(...ship.tryShoot());
  }

  ship.update(dt);
  bullets.forEach(b => b.update(dt));
  asteroids.forEach(a => a.update(dt));
  particles.forEach(p => p.update(dt));

  // Power-up: spawn, movimiento y recolección
  if (powerUpSpawnTimer > 0) {
    powerUpSpawnTimer -= dt;
  } else if (!powerUp) {
    powerUp = new PowerUp();
    powerUpSpawnTimer = rand(15, 25);
  }
  if (powerUp) {
    powerUp.update(dt);
    if (dist(ship, powerUp) < ship.radius + powerUp.radius) {
      ship.speedBoost = 5;
      powerUp.dead = true;
      explode(ship.x, ship.y, 12);
    }
    if (powerUp.dead) powerUp = null;
  }

  // Power-up: Triple Shot
  if (tripleShotSpawnTimer > 0) {
    tripleShotSpawnTimer -= dt;
  } else if (!tripleShotPowerUp) {
    tripleShotPowerUp = new TripleShotPowerUp();
    tripleShotSpawnTimer = rand(8, 15);
  }
  if (tripleShotPowerUp) {
    tripleShotPowerUp.update(dt);
    if (dist(ship, tripleShotPowerUp) < ship.radius + tripleShotPowerUp.radius) {
      ship.tripleShot = 5;
      tripleShotPowerUp.dead = true;
      explode(ship.x, ship.y, 12);
    }
    if (tripleShotPowerUp.dead) tripleShotPowerUp = null;
  }

  // Estrella fugaz: aparece esporádicamente, cruza rápido y se desvanece
  if (meteorSpawnTimer > 0) {
    meteorSpawnTimer -= dt;
  } else if (meteors.length < 1) {
    meteors.push(new Meteor());
    meteorSpawnTimer = rand(7, 12);
  }
  meteors.forEach(m => m.update(dt));
  meteors = meteors.filter(m => !m.dead);

  bullets   = bullets.filter(b => !b.dead);
  particles = particles.filter(p => !p.dead);

  // Bala vs asteroide
  const newAsteroids = [];
  for (const b of bullets) {
    for (const a of asteroids) {
      if (!a.dead && !b.dead && dist(b, a) < a.radius) {
        b.dead = true;
        a.dead = true;
        score += POINTS[a.size];
        explode(a.x, a.y, a.size * 5);
        newAsteroids.push(...a.split());
      }
    }
  }
  asteroids = asteroids.filter(a => !a.dead).concat(newAsteroids);
  bullets   = bullets.filter(b => !b.dead);

  // Bala vs estrella fugaz
  for (const b of bullets) {
    for (const m of meteors) {
      if (!m.dead && !b.dead && dist(b, m) < b.radius + m.radius) {
        b.dead = true;
        m.dead = true;
        score += 150;
        explode(m.x, m.y, 10);
      }
    }
  }

  // Nave vs estrella fugaz (el escudo absorbe el impacto)
  if (ship.shield.duration > 0) {
    for (const m of meteors) {
      if (dist(ship, m) < ship.radius + m.radius) {
        ship.shield.duration -= 0.5;
        if (ship.shield.duration < 0) ship.shield.duration = 0;
        // Dar invincibilidad breve de 2s cuando el escudo se rompe por impacto
        ship.invincible = 2;
        break;
      }
    }
  }
  // Si el escudo no estaba activo, verificar invencibilidad normal
  if (ship.invincible <= 0) {
    for (const m of meteors) {
      if (dist(ship, m) < ship.radius + m.radius) {
        killShip();
        break;
      }
    }
  }

// Nave vs asteroide (el escudo absorbe el impacto)
  if (ship.shield.duration > 0) {
    for (const a of asteroids) {
      if (dist(ship, a) < ship.radius + a.radius * 0.82) {
        ship.shield.duration -= 0.5;
        if (ship.shield.duration < 0) ship.shield.duration = 0;
        // Dar invincibilidad breve de 2s cuando el escudo se rompe por impacto
        ship.invincible = 2;
        break;
      }
    }
  }
  // Si el escudo no estaba activo, verificar invencibilidad normal
  if (ship.invincible <= 0) {
    for (const a of asteroids) {
      if (dist(ship, a) < ship.radius + a.radius * 0.82) {
        killShip();
        break;
      }
    }
  }

  // Nivel completado
  if (asteroids.length === 0) nextLevel();
}

// ── Draw ──────────────────────────────────────────────────────────────────────
function drawLifeIcon(x, y) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(-Math.PI / 2);
  ctx.strokeStyle = '#fff';
  ctx.lineWidth   = 1.2;
  ctx.lineJoin    = 'round';
  ctx.beginPath();
  ctx.moveTo( 9,  0);
  ctx.lineTo(-6, -5);
  ctx.lineTo(-3,  0);
  ctx.lineTo(-6,  5);
  ctx.closePath();
  ctx.stroke();
  ctx.restore();
}

function drawHUD() {
  ctx.fillStyle = '#fff';
  ctx.font = '15px monospace';

  ctx.textAlign = 'left';
  ctx.fillText(`SCORE  ${score}`, 14, 26);

  // Indicador de skin
  const skin = skins[ship.skin];
  ctx.textAlign = 'right';
  ctx.fillStyle = skin ? skin.color : '#fff';
  ctx.fillText(`SKIN: ${skin.name}`, W - 14, 26);

  ctx.textAlign = 'center';
  ctx.fillText(`NIVEL ${level}`, W / 2, 26);

  if (ship && ship.speedBoost > 0) {
    ctx.fillStyle = '#ff0';
    ctx.fillText(`VEL x2 ${ship.speedBoost.toFixed(1)}s`, W / 2, 50);

    // Barra de tiempo restante del power-up
    const BAR_W = 200;
    const BAR_H = 8;
    const BAR_X = W / 2 - BAR_W / 2;
    const BAR_Y = 60;
    const progress = ship.speedBoost / 5;

    ctx.fillStyle = 'rgba(255,255,255,0.25)';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W, BAR_H);

    ctx.fillStyle = '#ff0';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W * progress, BAR_H);

    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.strokeRect(BAR_X, BAR_Y, BAR_W, BAR_H);

    ctx.fillStyle = '#fff';
  }

  if (ship && ship.tripleShot > 0) {
    ctx.fillStyle = '#f0f';
    ctx.fillText(`TRIPLE SHOT ${ship.tripleShot.toFixed(1)}s`, W / 2, 50);
    const BAR_W = 200;
    const BAR_H = 8;
    const BAR_X = W / 2 - BAR_W / 2;
    const BAR_Y = 70;
    const progress = ship.tripleShot / 5;
    ctx.fillStyle = 'rgba(255, 0, 255, 0.25)';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W, BAR_H);
    ctx.fillStyle = '#f0f';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W * progress, BAR_H);
    ctx.strokeStyle = '#f0f';
    ctx.lineWidth = 1;
    ctx.strokeRect(BAR_X, BAR_Y, BAR_W, BAR_H);
    ctx.fillStyle = '#fff';
  }

  // Barra de escudo
  if (ship && ship.shield.duration > 0) {
    const BAR_W = 200;
    const BAR_H = 8;
    const BAR_X = W / 2 - BAR_W / 2;
    const BAR_Y = 82;
    const progress = ship.shield.duration / ship.shield.max;
    ctx.fillStyle = 'rgba(0, 150, 255, 0.25)';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W, BAR_H);
    ctx.fillStyle = 'rgba(0, 150, 255, 0.7)';
    ctx.fillRect(BAR_X, BAR_Y, BAR_W * progress, BAR_H);
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1;
    ctx.strokeRect(BAR_X, BAR_Y, BAR_W, BAR_H);
    ctx.fillStyle = '#fff';
    ctx.font = '11px monospace';
    ctx.fillText('ESCUDO', W / 2 - 60, 92);
  }

  for (let i = 0; i < lives; i++)
    drawLifeIcon(W - 16 - i * 22, 18);

}

function drawOverlay(title, sub) {
  ctx.textAlign   = 'center';
  ctx.fillStyle   = '#fff';
  ctx.font        = 'bold 46px monospace';
  ctx.fillText(title, W / 2, H / 2 - 18);
  ctx.font        = '18px monospace';
  ctx.fillStyle   = 'rgba(255,255,255,0.65)';
  ctx.fillText(sub, W / 2, H / 2 + 22);
}

function draw() {
  ctx.fillStyle = '#000';
  ctx.fillRect(0, 0, W, H);

  particles.forEach(p => p.draw());
  asteroids.forEach(a => a.draw());
  meteors.forEach(m => m.draw());
  bullets.forEach(b => b.draw());
  if (powerUp) powerUp.draw();
  if (tripleShotPowerUp) tripleShotPowerUp.draw();
  ship.draw();

  drawHUD();

  if (state === 'gameover')
    drawOverlay('GAME OVER', `PUNTAJE: ${score}   —   ESPACIO PARA REINICIAR`);
}

// ── Loop principal ────────────────────────────────────────────────────────────
let lastTime = null;

function loop(ts) {
  const dt = lastTime === null ? 0 : Math.min((ts - lastTime) / 1000, 0.05);
  lastTime = ts;
  update(dt);
  draw();
  requestAnimationFrame(loop);
}

initGame();
requestAnimationFrame(loop);

