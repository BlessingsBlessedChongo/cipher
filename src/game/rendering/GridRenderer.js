import { TILE_SIZE, GRID_WIDTH, GRID_HEIGHT, ZONE_COLORS } from '../data/globals.js';

export class GridRenderer {
  constructor(scene) {
    this.scene = scene;
    this.graphics = null;
    this.backgroundGraphics = null;
    this.zoneColors = null;
    this.offsetX = 0;
    this.offsetY = 0;
    this.tileSize = TILE_SIZE;
  }

  init(zoneId) {
    this.zoneColors = ZONE_COLORS[zoneId] || ZONE_COLORS.zone1;
    this.calculateOffset();
    this.backgroundGraphics = this.scene.add.graphics();
    this.graphics = this.scene.add.graphics();
  }

  calculateOffset() {
    const gridPixelWidth = GRID_WIDTH * this.tileSize;
    const gridPixelHeight = GRID_HEIGHT * this.tileSize;
    this.offsetX = (this.scene.scale.width - gridPixelWidth) / 2;
    this.offsetY = (this.scene.scale.height - gridPixelHeight) / 2 + 30;
  }

  worldToGrid(worldX, worldY) {
    return {
      x: Math.floor((worldX - this.offsetX) / this.tileSize),
      y: Math.floor((worldY - this.offsetY) / this.tileSize),
    };
  }

  gridToWorld(gridX, gridY) {
    return {
      x: this.offsetX + gridX * this.tileSize + this.tileSize / 2,
      y: this.offsetY + gridY * this.tileSize + this.tileSize / 2,
    };
  }

  draw(grid, symbols, doors) {
    this.drawBackground();
    this.drawFloor(grid);
    this.drawWalls(grid);
  }

  drawBackground() {
    this.backgroundGraphics.clear();
    const colors = this.zoneColors;

    this.backgroundGraphics.fillStyle(colors.dark, 1);
    this.backgroundGraphics.fillRect(0, 0, this.scene.scale.width, this.scene.scale.height);

    const gradientSteps = 30;
    for (let i = 0; i < gradientSteps; i++) {
      const t = i / gradientSteps;
      const r = this.lerpColor(this.extractR(colors.dark), this.extractR(colors.primary), t * 0.15);
      const g = this.lerpColor(this.extractG(colors.dark), this.extractG(colors.primary), t * 0.15);
      const b = this.lerpColor(this.extractB(colors.dark), this.extractB(colors.primary), t * 0.15);
      const color = (r << 16) | (g << 8) | b;
      this.backgroundGraphics.fillStyle(color, 0.04);
      this.backgroundGraphics.fillRect(
        0,
        (this.scene.scale.height / gradientSteps) * i,
        this.scene.scale.width,
        this.scene.scale.height / gradientSteps + 1
      );
    }

    const gridPixelWidth = GRID_WIDTH * this.tileSize;
    const gridPixelHeight = GRID_HEIGHT * this.tileSize;

    this.backgroundGraphics.fillStyle(colors.dark, 0.8);
    this.backgroundGraphics.fillRoundedRect(
      this.offsetX - 12,
      this.offsetY - 12,
      gridPixelWidth + 24,
      gridPixelHeight + 24,
      8
    );

    this.backgroundGraphics.lineStyle(2, colors.primary, 0.3);
    this.backgroundGraphics.strokeRoundedRect(
      this.offsetX - 12,
      this.offsetY - 12,
      gridPixelWidth + 24,
      gridPixelHeight + 24,
      8
    );
  }

  drawFloor(grid) {
    this.graphics.clear();
    const colors = this.zoneColors;

    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        if (grid[y][x] === 0) {
          const px = this.offsetX + x * this.tileSize;
          const py = this.offsetY + y * this.tileSize;

          const checker = (x + y) % 2 === 0;
          const floorColor = checker ? colors.secondary : colors.accent;
          this.graphics.fillStyle(floorColor, 0.08);
          this.graphics.fillRect(px, py, this.tileSize, this.tileSize);

          this.graphics.lineStyle(1, colors.primary, 0.06);
          this.graphics.strokeRect(px, py, this.tileSize, this.tileSize);
        }
      }
    }
  }

  drawWalls(grid) {
    const colors = this.zoneColors;

    for (let y = 0; y < GRID_HEIGHT; y++) {
      for (let x = 0; x < GRID_WIDTH; x++) {
        if (grid[y][x] === 1) {
          const px = this.offsetX + x * this.tileSize;
          const py = this.offsetY + y * this.tileSize;

          this.graphics.fillStyle(colors.accent, 0.25);
          this.graphics.fillRect(px, py, this.tileSize, this.tileSize);

          this.graphics.lineStyle(2, colors.primary, 0.4);
          this.graphics.strokeRect(px + 1, py + 1, this.tileSize - 2, this.tileSize - 2);

          this.graphics.fillStyle(colors.light, 0.05);
          this.graphics.fillRect(px + 3, py + 3, this.tileSize - 6, this.tileSize - 6);
        }
      }
    }
  }

  redraw(grid) {
    this.drawBackground();
    this.drawFloor(grid);
    this.drawWalls(grid);
  }

  clear() {
    if (this.graphics) this.graphics.clear();
    if (this.backgroundGraphics) this.backgroundGraphics.clear();
  }

  destroy() {
    if (this.graphics) this.graphics.destroy();
    if (this.backgroundGraphics) this.backgroundGraphics.destroy();
  }

  extractR(color) { return (color >> 16) & 0xff; }
  extractG(color) { return (color >> 8) & 0xff; }
  extractB(color) { return color & 0xff; }
  lerpColor(a, b, t) { return Math.round(a + (b - a) * t); }

  getOffset() {
    return { x: this.offsetX, y: this.offsetY };
  }

  getTileSize() {
    return this.tileSize;
  }
}

export default GridRenderer;
