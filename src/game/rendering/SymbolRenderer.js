import { TILE_SIZE, ELEMENTS } from '../data/globals.js';

const ELEMENT_COLORS = {
  fire: 0xFF6B35,
  water: 0x004E89,
  wind: 0x90EE90,
};

const SHAPE_COLORS = {
  square: 0xD4A574,
  circle: 0xC19A6B,
  triangle: 0x8B7355,
  star: 0xF5DEB3,
  hexagon: 0x3E2723,
};

export class SymbolRenderer {
  constructor(scene, gridRenderer) {
    this.scene = scene;
    this.gridRenderer = gridRenderer;
    this.graphics = null;
    this.symbols = [];
    this.pulsePhase = 0;
  }

  init(symbols) {
    this.symbols = symbols;
    this.graphics = this.scene.add.graphics();
  }

  update(time, delta) {
    this.pulsePhase += delta * 0.002;
    this.draw();
  }

  draw() {
    if (!this.graphics) return;
    this.graphics.clear();

    for (const symbol of this.symbols) {
      if (symbol.collected) continue;
      const worldPos = this.gridRenderer.gridToWorld(symbol.x, symbol.y);
      this.drawSymbol(worldPos.x, worldPos.y, symbol);
    }
  }

  drawSymbol(x, y, symbol) {
    const size = TILE_SIZE * 0.22;
    const pulse = Math.sin(this.pulsePhase + symbol.x * 0.5 + symbol.y * 0.5) * 0.15 + 0.85;

    if (symbol.type === 'element') {
      this.drawElement(x, y, size, symbol.value, pulse);
    } else if (symbol.type === 'shape') {
      this.drawShapeSymbol(x, y, size, symbol.value, pulse);
    }
  }

  drawElement(x, y, size, element, pulse) {
    const color = ELEMENT_COLORS[element] || 0xffffff;

    for (let r = 3; r > 0; r--) {
      this.graphics.fillStyle(color, 0.05 * pulse / r);
      this.graphics.fillCircle(x, y, size * (r / 2) * pulse * 1.5);
    }

    this.graphics.lineStyle(2, color, 0.4 * pulse);
    this.graphics.strokeCircle(x, y, size * 1.3 * pulse);

    this.graphics.fillStyle(color, 0.8);
    this.graphics.lineStyle(1, 0xffffff, 0.3);

    switch (element) {
      case 'fire':
        this.drawFlame(x, y, size, color);
        break;
      case 'water':
        this.drawDrop(x, y, size, color);
        break;
      case 'wind':
        this.drawWind(x, y, size, color);
        break;
      default:
        this.graphics.fillCircle(x, y, size * 0.6);
        this.graphics.strokeCircle(x, y, size * 0.6);
        break;
    }
  }

  drawFlame(x, y, size, color) {
    const flicker = Math.sin(this.pulsePhase * 3) * 2;
    const verts = [
      x, y - size * 0.8 + flicker,
      x - size * 0.5, y + size * 0.3,
      x - size * 0.2, y + size * 0.1,
      x, y + size * 0.5,
      x + size * 0.2, y + size * 0.1,
      x + size * 0.5, y + size * 0.3,
    ];
    this.graphics.fillPoints(verts, true);
    this.graphics.strokePoints(verts, true);
  }

  drawDrop(x, y, size, color) {
    const verts = [
      x, y - size * 0.7,
      x + size * 0.5, y,
      x + size * 0.35, y + size * 0.5,
      x - size * 0.35, y + size * 0.5,
      x - size * 0.5, y,
    ];
    this.graphics.fillPoints(verts, true);
    this.graphics.strokePoints(verts, true);
  }

  drawWind(x, y, size, color) {
    const offset = Math.sin(this.pulsePhase * 2) * 3;
    for (let i = 0; i < 3; i++) {
      const yo = (i - 1) * size * 0.3;
      this.graphics.lineStyle(2, color, 0.7);
      this.graphics.beginPath();
      this.graphics.moveTo(x - size * 0.5, y + yo + offset);
      this.graphics.lineTo(x + size * 0.3, y + yo + offset);
      this.graphics.lineTo(x + size * 0.5, y + yo - size * 0.15 + offset);
      this.graphics.strokePath();
    }
  }

  drawShapeSymbol(x, y, size, shape, pulse) {
    const color = SHAPE_COLORS[shape] || 0xffffff;

    this.graphics.fillStyle(color, 0.06 * pulse);
    this.graphics.fillCircle(x, y, size * 1.4 * pulse);

    this.graphics.lineStyle(2, color, 0.5 * pulse);
    this.graphics.fillStyle(color, 0.4);

    switch (shape) {
      case 'square':
        this.graphics.fillRect(x - size * 0.7, y - size * 0.7, size * 1.4, size * 1.4);
        this.graphics.strokeRect(x - size * 0.7, y - size * 0.7, size * 1.4, size * 1.4);
        break;
      case 'circle':
        this.graphics.fillCircle(x, y, size * 0.7);
        this.graphics.strokeCircle(x, y, size * 0.7);
        break;
      case 'triangle':
        this.graphics.fillTriangle(
          x, y - size * 0.7,
          x - size * 0.6, y + size * 0.5,
          x + size * 0.6, y + size * 0.5
        );
        this.graphics.strokeTriangle(
          x, y - size * 0.7,
          x - size * 0.6, y + size * 0.5,
          x + size * 0.6, y + size * 0.5
        );
        break;
      case 'star':
        this.drawStar(x, y, size * 0.7, 5);
        break;
      case 'hexagon':
        this.drawHexagon(x, y, size * 0.7);
        break;
    }
  }

  drawStar(x, y, size, points) {
    const outerRadius = size;
    const innerRadius = size * 0.45;
    const verts = [];
    for (let i = 0; i < points * 2; i++) {
      const angle = (i / (points * 2)) * Math.PI * 2 - Math.PI / 2;
      const r = i % 2 === 0 ? outerRadius : innerRadius;
      verts.push(x + Math.cos(angle) * r);
      verts.push(y + Math.sin(angle) * r);
    }
    this.graphics.fillPoints(verts, true);
    this.graphics.strokePoints(verts, true);
  }

  drawHexagon(x, y, size) {
    const verts = [];
    for (let i = 0; i < 6; i++) {
      const angle = (i / 6) * Math.PI * 2;
      verts.push(x + Math.cos(angle) * size);
      verts.push(y + Math.sin(angle) * size);
    }
    this.graphics.fillPoints(verts, true);
    this.graphics.strokePoints(verts, true);
  }

  collectSymbol(symbol) {
    symbol.collected = true;
    this.draw();
  }

  clear() {
    if (this.graphics) this.graphics.clear();
  }

  destroy() {
    if (this.graphics) this.graphics.destroy();
  }
}

export default SymbolRenderer;
