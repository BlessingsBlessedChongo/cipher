import { TILE_SIZE } from '../data/globals.js';

const ELEMENT_COLORS = {
  fire: 0xFF6B35,
  water: 0x004E89,
  wind: 0x90EE90,
};

export class ParticleManager {
  constructor(scene, gridRenderer) {
    this.scene = scene;
    this.gridRenderer = gridRenderer;
    this.graphics = null;
    this.particles = [];
    this.shakeIntensity = 0;
    this.shakeDuration = 0;
    this.shakeOffsetX = 0;
    this.shakeOffsetY = 0;
    this.enabled = true;
  }

  init() {
    this.graphics = this.scene.add.graphics();
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (!enabled) this.particles = [];
  }

  update(time, delta) {
    if (this.shakeDuration > 0) {
      this.shakeDuration -= delta;
      const factor = Math.max(0, this.shakeDuration / 300);
      this.shakeOffsetX = (Math.random() - 0.5) * this.shakeIntensity * factor * 2;
      this.shakeOffsetY = (Math.random() - 0.5) * this.shakeIntensity * factor * 2;
      this.scene.cameras.main.setScroll(this.shakeOffsetX, this.shakeOffsetY);
    } else {
      this.shakeOffsetX = 0;
      this.shakeOffsetY = 0;
      this.scene.cameras.main.setScroll(0, 0);
    }

    this.updateParticles(delta);
    this.draw();
  }

  updateParticles(delta) {
    const dt = delta / 1000;
    this.particles = this.particles.filter((p) => {
      p.life -= dt;
      if (p.life <= 0) return false;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.vx *= p.friction || 0.95;
      p.vy *= p.friction || 0.95;
      p.vy += (p.gravity || 0) * dt;
      p.size *= 0.98;
      return true;
    });
  }

  draw() {
    if (!this.graphics) return;
    this.graphics.clear();

    for (const p of this.particles) {
      const alpha = Math.max(0, p.life / p.maxLife) * (p.alpha || 1);
      this.graphics.fillStyle(p.color, alpha);
      this.graphics.fillCircle(p.x, p.y, Math.max(0.1, p.size));
    }
  }

  shake(intensity = 8, duration = 300) {
    if (!this.enabled) return;
    this.shakeIntensity = Math.max(this.shakeIntensity, intensity);
    this.shakeDuration = Math.max(this.shakeDuration, duration);
  }

  burst(x, y, color, count = 15, speed = 200) {
    if (!this.enabled) return;
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + Math.random() * 0.5;
      const v = speed * (0.5 + Math.random() * 0.5);
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0.6 + Math.random() * 0.4,
        maxLife: 1.0,
        size: 3 + Math.random() * 4,
        color,
        friction: 0.92,
        gravity: 0,
        alpha: 1,
      });
    }
  }

  elementBurst(x, y, element) {
    const color = ELEMENT_COLORS[element] || 0xffffff;
    this.burst(x, y, color, 20, 250);
    for (let i = 0; i < 8; i++) {
      const angle = Math.random() * Math.PI * 2;
      const v = 50 + Math.random() * 100;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v - 50,
        life: 0.8 + Math.random() * 0.5,
        maxLife: 1.3,
        size: 5 + Math.random() * 5,
        color: 0xffffff,
        friction: 0.95,
        gravity: 200,
        alpha: 0.6,
      });
    }
  }

  dust(x, y, direction) {
    if (!this.enabled) return;
    let dx = 0, dy = 0;
    switch (direction) {
      case 'north': dy = 1; break;
      case 'south': dy = -1; break;
      case 'east': dx = -1; break;
      case 'west': dx = 1; break;
    }
    for (let i = 0; i < 5; i++) {
      this.particles.push({
        x: x + dx * TILE_SIZE * 0.3,
        y: y + dy * TILE_SIZE * 0.3,
        vx: dx * 30 + (Math.random() - 0.5) * 60,
        vy: dy * 30 + (Math.random() - 0.5) * 60,
        life: 0.3 + Math.random() * 0.2,
        maxLife: 0.5,
        size: 2 + Math.random() * 3,
        color: 0x888888,
        friction: 0.90,
        gravity: 50,
        alpha: 0.4,
      });
    }
  }

  wallBump(x, y, direction) {
    if (!this.enabled) return;
    let dx = 0, dy = 0;
    switch (direction) {
      case 'north': dy = -1; break;
      case 'south': dy = 1; break;
      case 'east': dx = 1; break;
      case 'west': dx = -1; break;
    }
    for (let i = 0; i < 8; i++) {
      const spread = (Math.random() - 0.5) * 0.8;
      const v = 80 + Math.random() * 80;
      this.particles.push({
        x: x + dx * TILE_SIZE * 0.35,
        y: y + dy * TILE_SIZE * 0.35,
        vx: dx * v * 0.3 + (dy !== 0 ? spread * v : 0),
        vy: dy * v * 0.3 + (dx !== 0 ? spread * v : 0),
        life: 0.3 + Math.random() * 0.3,
        maxLife: 0.6,
        size: 2 + Math.random() * 3,
        color: 0xaaaaaa,
        friction: 0.88,
        gravity: 100,
        alpha: 0.5,
      });
    }
  }

  doorUnlock(x, y) {
    if (!this.enabled) return;
    this.burst(x, y, 0x44CC77, 25, 180);
    for (let i = 0; i < 15; i++) {
      const angle = (i / 15) * Math.PI * 2;
      const v = 100 + Math.random() * 80;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0.7 + Math.random() * 0.5,
        maxLife: 1.2,
        size: 4 + Math.random() * 4,
        color: 0x22AA55,
        friction: 0.93,
        gravity: 0,
        alpha: 0.7,
      });
    }
  }

  bifurcationEffect(x, y) {
    if (!this.enabled) return;
    for (let i = 0; i < 30; i++) {
      const angle = (i / 30) * Math.PI * 2;
      const v = 120 + Math.random() * 100;
      this.particles.push({
        x, y,
        vx: Math.cos(angle) * v,
        vy: Math.sin(angle) * v,
        life: 0.6 + Math.random() * 0.4,
        maxLife: 1.0,
        size: 3 + Math.random() * 4,
        color: 0xFFD700,
        friction: 0.94,
        gravity: 0,
        alpha: 0.6,
      });
    }
  }

  trail(x, y, color = 0xffffff) {
    if (!this.enabled) return;
    this.particles.push({
      x: x + (Math.random() - 0.5) * 10,
      y: y + (Math.random() - 0.5) * 10,
      vx: (Math.random() - 0.5) * 20,
      vy: (Math.random() - 0.5) * 20,
      life: 0.3,
      maxLife: 0.3,
      size: 2 + Math.random() * 2,
      color,
      friction: 0.95,
      gravity: 0,
      alpha: 0.3,
    });
  }

  clear() {
    this.particles = [];
    if (this.graphics) this.graphics.clear();
  }

  destroy() {
    this.particles = [];
    if (this.graphics) this.graphics.destroy();
  }

  getParticleCount() {
    return this.particles.length;
  }
}

export default ParticleManager;
