import { SHAPES, ELEMENTS, TILE_SIZE } from '../data/globals.js';

const ELEMENT_COLORS = {
  fire: 0xFF6B35,
  water: 0x004E89,
  wind: 0x90EE90,
};

export class CipherRenderer {
  constructor(scene, gridRenderer) {
    this.scene = scene;
    this.gridRenderer = gridRenderer;
    this.graphics = null;
    this.glowGraphics = null;
    this.cloneGraphics = null;
    this.cipher = null;
    this.displayX = 0;
    this.displayY = 0;
    this.targetX = 0;
    this.targetY = 0;
    this.rotation = 0;
    this.pulsePhase = 0;
  }

  init(cipher) {
    this.cipher = cipher;
    this.graphics = this.scene.add.graphics();
    this.glowGraphics = this.scene.add.graphics();
    this.cloneGraphics = this.scene.add.graphics();
    const worldPos = this.gridRenderer.gridToWorld(cipher.x, cipher.y);
    this.displayX = worldPos.x;
    this.displayY = worldPos.y;
    this.targetX = worldPos.x;
    this.targetY = worldPos.y;
  }

  setCipher(cipher) {
    this.cipher = cipher;
  }

  updateTarget() {
    if (!this.cipher) return;
    const worldPos = this.gridRenderer.gridToWorld(this.cipher.x, this.cipher.y);
    this.targetX = worldPos.x;
    this.targetY = worldPos.y;
  }

  update(time, delta) {
    if (!this.cipher) return;

    const lerpFactor = Math.min(1, delta / 200);
    this.displayX += (this.targetX - this.displayX) * lerpFactor;
    this.displayY += (this.targetY - this.displayY) * lerpFactor;

    this.pulsePhase += delta * 0.003;

    this.draw();
  }

  draw() {
    this.graphics.clear();
    this.glowGraphics.clear();
    this.cloneGraphics.clear();

    if (!this.cipher) return;

    this.drawElementGlows();
    this.drawShape();
    this.drawFacingIndicator();
    this.drawClones();
  }

  drawElementGlows() {
    const x = this.displayX;
    const y = this.displayY;
    const elements = this.cipher.elements;
    const glowRadius = TILE_SIZE * 0.45;
    const pulse = Math.sin(this.pulsePhase) * 0.1 + 0.9;

    for (let i = 0; i < elements.length; i++) {
      const el = elements[i];
      const color = ELEMENT_COLORS[el] || 0xffffff;
      const angle = (i / Math.max(elements.length, 1)) * Math.PI * 2 + this.pulsePhase * 0.5;
      const ox = Math.cos(angle) * 8;
      const oy = Math.sin(angle) * 8;

      for (let r = 3; r > 0; r--) {
        this.glowGraphics.fillStyle(color, 0.08 * pulse / r);
        this.glowGraphics.fillCircle(x + ox, y + oy, glowRadius * (r / 3) * pulse);
      }

      this.glowGraphics.fillStyle(color, 0.6 * pulse);
      this.glowGraphics.fillCircle(x + ox, y + oy, 4);
    }
  }

  drawShape() {
    const x = this.displayX;
    const y = this.displayY;
    const size = TILE_SIZE * 0.28;
    const shape = this.cipher.shape;

    this.graphics.fillStyle(0xffffff, 0.15);
    this.graphics.fillCircle(x, y, size * 1.6);

    this.graphics.lineStyle(2, 0xffffff, 0.2);
    this.graphics.strokeCircle(x, y, size * 1.6);

    this.graphics.fillStyle(0xffffff, 1);
    this.graphics.lineStyle(2, 0x000000, 0.3);

    switch (shape) {
      case SHAPES.SQUARE:
        this.graphics.fillRect(x - size, y - size, size * 2, size * 2);
        this.graphics.strokeRect(x - size, y - size, size * 2, size * 2);
        break;
      case SHAPES.CIRCLE:
        this.graphics.fillCircle(x, y, size);
        this.graphics.strokeCircle(x, y, size);
        break;
      case SHAPES.TRIANGLE:
        this.graphics.fillTriangle(
          x, y - size,
          x - size, y + size * 0.7,
          x + size, y + size * 0.7
        );
        this.graphics.strokeTriangle(
          x, y - size,
          x - size, y + size * 0.7,
          x + size, y + size * 0.7
        );
        break;
      case SHAPES.STAR:
        this.drawStar(x, y, size, 5);
        break;
      case SHAPES.HEXAGON:
        this.drawHexagon(x, y, size);
        break;
      default:
        this.graphics.fillRect(x - size, y - size, size * 2, size * 2);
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

  drawFacingIndicator() {
    const x = this.displayX;
    const y = this.displayY;
    const size = TILE_SIZE * 0.28;
    const facing = this.cipher.facing;
    let dx = 0, dy = 0;
    switch (facing) {
      case 'north': dy = -1; break;
      case 'south': dy = 1; break;
      case 'east': dx = 1; break;
      case 'west': dx = -1; break;
    }
    const tipX = x + dx * size * 0.5;
    const tipY = y + dy * size * 0.5;
    const baseX = x + dx * size * 0.2;
    const baseY = y + dy * size * 0.2;
    const perpX = -dy * size * 0.15;
    const perpY = dx * size * 0.15;

    this.graphics.fillStyle(0x000000, 0.4);
    this.graphics.fillTriangle(
      tipX, tipY,
      baseX + perpX, baseY + perpY,
      baseX - perpX, baseY - perpY
    );
  }

  drawClones() {
    if (!this.cipher.clonePositions || this.cipher.clonePositions.length === 0) return;

    for (const clone of this.cipher.clonePositions) {
      const worldPos = this.gridRenderer.gridToWorld(clone.x, clone.y);
      const size = TILE_SIZE * 0.22;

      this.cloneGraphics.fillStyle(0xffffff, 0.08);
      this.cloneGraphics.fillCircle(worldPos.x, worldPos.y, size * 1.5);

      this.cloneGraphics.lineStyle(2, 0xffffff, 0.35);
      this.cloneGraphics.fillStyle(0xffffff, 0.2);

      switch (clone.shape) {
        case SHAPES.SQUARE:
          this.cloneGraphics.fillRect(worldPos.x - size, worldPos.y - size, size * 2, size * 2);
          this.cloneGraphics.strokeRect(worldPos.x - size, worldPos.y - size, size * 2, size * 2);
          break;
        case SHAPES.CIRCLE:
          this.cloneGraphics.fillCircle(worldPos.x, worldPos.y, size);
          this.cloneGraphics.strokeCircle(worldPos.x, worldPos.y, size);
          break;
        case SHAPES.TRIANGLE:
          this.cloneGraphics.fillTriangle(
            worldPos.x, worldPos.y - size,
            worldPos.x - size, worldPos.y + size * 0.7,
            worldPos.x + size, worldPos.y + size * 0.7
          );
          this.cloneGraphics.strokeTriangle(
            worldPos.x, worldPos.y - size,
            worldPos.x - size, worldPos.y + size * 0.7,
            worldPos.x + size, worldPos.y + size * 0.7
          );
          break;
        default:
          this.cloneGraphics.fillCircle(worldPos.x, worldPos.y, size);
          this.cloneGraphics.strokeCircle(worldPos.x, worldPos.y, size);
          break;
      }

      this.cloneGraphics.lineStyle(1, 0xffffff, 0.15);
      this.cloneGraphics.strokeCircle(worldPos.x, worldPos.y, size * 1.8);
    }
  }

  getElementColor(element) {
    return ELEMENT_COLORS[element] || 0xffffff;
  }

  clear() {
    if (this.graphics) this.graphics.clear();
    if (this.glowGraphics) this.glowGraphics.clear();
    if (this.cloneGraphics) this.cloneGraphics.clear();
  }

  destroy() {
    if (this.graphics) this.graphics.destroy();
    if (this.glowGraphics) this.glowGraphics.destroy();
    if (this.cloneGraphics) this.cloneGraphics.destroy();
  }
}

export default CipherRenderer;
