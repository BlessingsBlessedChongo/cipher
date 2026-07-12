import { TILE_SIZE } from '../data/globals.js';

const DOOR_COLORS = {
  locked: 0x663399,
  lockedAccent: 0x9932CC,
  opened: 0x22AA55,
  openedAccent: 0x44CC77,
  lockedDark: 0x1A0033,
  openedDark: 0x003311,
};

export class DoorRenderer {
  constructor(scene, gridRenderer) {
    this.scene = scene;
    this.gridRenderer = gridRenderer;
    this.graphics = null;
    this.glowGraphics = null;
    this.doors = [];
    this.pulsePhase = 0;
    this.openAnimations = new Map();
  }

  init(doors) {
    this.doors = doors;
    this.graphics = this.scene.add.graphics();
    this.glowGraphics = this.scene.add.graphics();
  }

  update(time, delta) {
    this.pulsePhase += delta * 0.002;

    for (const [door, anim] of this.openAnimations) {
      anim.progress = Math.min(1, anim.progress + delta / 500);
      if (anim.progress >= 1) {
        this.openAnimations.delete(door);
      }
    }

    this.draw();
  }

  draw() {
    if (!this.graphics) return;
    this.graphics.clear();
    this.glowGraphics.clear();

    for (const door of this.doors) {
      const worldPos = this.gridRenderer.gridToWorld(door.x, door.y);
      const anim = this.openAnimations.get(door);
      const animProgress = anim ? anim.progress : 0;
      this.drawDoor(worldPos.x, worldPos.y, door, animProgress);
    }
  }

  drawDoor(x, y, door, animProgress) {
    const size = TILE_SIZE * 0.35;
    const isOpen = door.opened;
    const pulse = Math.sin(this.pulsePhase + door.x * 0.3 + door.y * 0.3) * 0.1 + 0.9;

    let color, accentColor, darkColor;
    if (isOpen) {
      color = DOOR_COLORS.opened;
      accentColor = DOOR_COLORS.openedAccent;
      darkColor = DOOR_COLORS.openedDark;
    } else {
      color = DOOR_COLORS.locked;
      accentColor = DOOR_COLORS.lockedAccent;
      darkColor = DOOR_COLORS.lockedDark;
    }

    const alpha = isOpen ? 0.3 + (1 - animProgress) * 0.7 : 0.9 * pulse;
    const scale = isOpen ? 1 - animProgress * 0.3 : 1;

    if (!isOpen) {
      for (let r = 3; r > 0; r--) {
        this.glowGraphics.fillStyle(color, 0.06 * pulse / r);
        this.glowGraphics.fillRoundedRect(
          x - size * scale * 1.3, y - size * scale * 1.3,
          size * 2 * scale * 1.3, size * 2 * scale * 1.3,
          6
        );
      }
    }

    this.graphics.fillStyle(darkColor, alpha * 0.5);
    this.graphics.fillRoundedRect(
      x - size * scale, y - size * scale,
      size * 2 * scale, size * 2 * scale,
      6
    );

    this.graphics.fillStyle(color, alpha * 0.3);
    this.graphics.fillRoundedRect(
      x - size * scale + 3, y - size * scale + 3,
      size * 2 * scale - 6, size * 2 * scale - 6,
      4
    );

    this.graphics.lineStyle(2, accentColor, alpha * 0.6);
    this.graphics.strokeRoundedRect(
      x - size * scale, y - size * scale,
      size * 2 * scale, size * 2 * scale,
      6
    );

    if (!isOpen) {
      this.graphics.lineStyle(2, accentColor, alpha * 0.8);
      const lockSize = size * 0.3;
      this.graphics.strokeRoundedRect(
        x - lockSize, y - lockSize * 0.6,
        lockSize * 2, lockSize * 1.6,
        3
      );
      this.graphics.fillStyle(accentColor, alpha * 0.3);
      this.graphics.fillRoundedRect(
        x - lockSize, y - lockSize * 0.6,
        lockSize * 2, lockSize * 1.6,
        3
      );

      this.graphics.lineStyle(3, accentColor, alpha * 0.7);
      this.graphics.strokeCircle(x, y - lockSize * 0.8, lockSize * 0.5);

      this.drawRequirementIndicator(x, y + size * 0.6, door.requires, alpha);
    } else {
      this.graphics.lineStyle(2, accentColor, alpha * 0.5);
      const arrowSize = size * 0.4;
      this.graphics.beginPath();
      this.graphics.moveTo(x - arrowSize, y);
      this.graphics.lineTo(x, y - arrowSize);
      this.graphics.lineTo(x + arrowSize, y);
      this.graphics.strokePath();
    }
  }

  drawRequirementIndicator(x, y, requires, alpha) {
    if (!requires) return;
    const indicatorSize = 4;
    const spacing = 6;
    const indicators = [];

    if (requires.shape) {
      indicators.push(0xD4A574);
    }
    if (requires.elements) {
      for (const el of requires.elements) {
        const color = el === 'fire' ? 0xFF6B35 : el === 'water' ? 0x004E89 : 0x90EE90;
        indicators.push(color);
      }
    }
    if (requires.negation) {
      indicators.push(0xC0C0C0);
    }
    if (requires.sequence) {
      indicators.push(0xCD853F);
    }
    if (requires.bifurcated) {
      indicators.push(0xFFD700);
    }

    const totalWidth = indicators.length * spacing;
    const startX = x - totalWidth / 2 + indicatorSize;

    for (let i = 0; i < indicators.length; i++) {
      this.graphics.fillStyle(indicators[i], alpha * 0.8);
      this.graphics.fillCircle(startX + i * spacing, y, indicatorSize);
    }
  }

  triggerOpenAnimation(door) {
    this.openAnimations.set(door, { progress: 0 });
  }

  clear() {
    if (this.graphics) this.graphics.clear();
    if (this.glowGraphics) this.glowGraphics.clear();
  }

  destroy() {
    if (this.graphics) this.graphics.destroy();
    if (this.glowGraphics) this.glowGraphics.destroy();
  }
}

export default DoorRenderer;
