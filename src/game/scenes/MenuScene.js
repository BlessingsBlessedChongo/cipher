import Phaser from 'phaser';
import { ZONES, ZONE_COLORS, TOTAL_CHAMBERS } from '../data/globals.js';
import { StateManager } from '../core/StateManager.js';

export class MenuScene extends Phaser.Scene {
  constructor() {
    super({ key: 'MenuScene' });
  }

  create() {
    this.stateManager = new StateManager();
    this.selectedZoneIndex = 0;
    this.zoneButtons = [];
    this.graphics = this.add.graphics();

    this.cameras.main.fadeIn(500, 0, 0, 0);

    this.drawBackground();
    this.drawTitle();
    this.drawZoneSelection();
    this.drawProgress();
    this.drawFooter();

    this.keyHandlers = {
      'keydown-UP': () => this.navigateZones(-1),
      'keydown-DOWN': () => this.navigateZones(1),
      'keydown-ENTER': () => this.selectZone(),
      'keydown-SPACE': () => this.selectZone(),
    };

    for (const [event, handler] of Object.entries(this.keyHandlers)) {
      this.input.keyboard.on(event, handler);
    }

    this.events.once('shutdown', this.onShutdown, this);
  }

  onShutdown() {
    if (this.keyHandlers) {
      for (const [event, handler] of Object.entries(this.keyHandlers)) {
        this.input.keyboard.off(event, handler);
      }
      this.keyHandlers = {};
    }
    this.zoneButtons = [];
  }

  drawBackground() {
    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a0a, 1);
    bg.fillRect(0, 0, this.scale.width, this.scale.height);

    for (let i = 0; i < 40; i++) {
      const x = Math.random() * this.scale.width;
      const y = Math.random() * this.scale.height;
      const size = Math.random() * 2 + 0.5;
      const alpha = Math.random() * 0.15 + 0.05;
      bg.fillStyle(0xffffff, alpha);
      bg.fillCircle(x, y, size);
    }
  }

  drawTitle() {
    const title = this.add.text(this.scale.width / 2, 60, 'CIPHER', {
      fontFamily: 'Georgia, serif',
      fontSize: '42px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 6,
    });
    title.setOrigin(0.5);
    title.setAlpha(0.9);

    const subtitle = this.add.text(this.scale.width / 2, 100, 'Select a Zone', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#888888',
      fontStyle: 'italic',
    });
    subtitle.setOrigin(0.5);
  }

  drawZoneSelection() {
    const zoneKeys = Object.keys(ZONES);
    const startY = 150;
    const spacing = 85;

    zoneKeys.forEach((zoneKey, index) => {
      const zone = ZONES[zoneKey];
      const colors = ZONE_COLORS[zoneKey];
      const y = startY + index * spacing;
      const isUnlocked = this.stateManager.isZoneUnlocked(zoneKey);
      const progress = this.stateManager.getZoneProgress(zoneKey);

      const containerY = y;
      const containerWidth = 500;
      const containerHeight = 70;
      const containerX = (this.scale.width - containerWidth) / 2;

      const container = this.add.container(containerX + containerWidth / 2, containerY + containerHeight / 2);

      const bg = this.add.graphics();
      const isSelected = index === this.selectedZoneIndex;

      if (isSelected && isUnlocked) {
        bg.fillStyle(colors.primary, 0.15);
        bg.fillRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
        bg.lineStyle(2, colors.primary, 0.6);
        bg.strokeRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
      } else if (isUnlocked) {
        bg.fillStyle(colors.primary, 0.05);
        bg.fillRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
        bg.lineStyle(1, colors.primary, 0.2);
        bg.strokeRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
      } else {
        bg.fillStyle(0x222222, 0.5);
        bg.fillRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
        bg.lineStyle(1, 0x444444, 0.3);
        bg.strokeRoundedRect(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight, 8);
      }
      container.add(bg);

      const zoneNum = this.add.text(-containerWidth / 2 + 20, 0, `${index + 1}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '28px',
        color: isUnlocked ? `#${colors.primary.toString(16).padStart(6, '0')}` : '#444444',
        fontStyle: 'bold',
      });
      zoneNum.setAlpha(isUnlocked ? 0.8 : 0.3);
      zoneNum.setOrigin(0, 0.5);
      container.add(zoneNum);

      const zoneName = this.add.text(-containerWidth / 2 + 70, -12, zone.name, {
        fontFamily: 'Georgia, serif',
        fontSize: '20px',
        color: isUnlocked ? '#ffffff' : '#666666',
        fontStyle: 'bold',
      });
      zoneName.setAlpha(isUnlocked ? 0.9 : 0.4);
      container.add(zoneName);

      const zoneDesc = this.add.text(-containerWidth / 2 + 70, 10, zone.description, {
        fontFamily: 'Georgia, serif',
        fontSize: '11px',
        color: isUnlocked ? '#aaaaaa' : '#555555',
      });
      zoneDesc.setAlpha(isUnlocked ? 0.6 : 0.3);
      container.add(zoneDesc);

      const progressText = this.add.text(containerWidth / 2 - 20, 0, `${progress.completed}/${progress.total}`, {
        fontFamily: 'Georgia, serif',
        fontSize: '14px',
        color: isUnlocked ? `#${colors.light.toString(16).padStart(6, '0')}` : '#444444',
        fontStyle: 'bold',
      });
      progressText.setOrigin(1, 0.5);
      progressText.setAlpha(isUnlocked ? 0.7 : 0.3);
      container.add(progressText);

      if (isSelected && isUnlocked) {
        const indicator = this.add.text(-containerWidth / 2 - 20, 0, '>', {
          fontFamily: 'Georgia, serif',
          fontSize: '20px',
          color: `#${colors.light.toString(16).padStart(6, '0')}`,
          fontStyle: 'bold',
        });
        indicator.setOrigin(0.5);
        this.tweens.add({
          targets: indicator,
          x: -containerWidth / 2 - 15,
          duration: 600,
          yoyo: true,
          repeat: -1,
          ease: 'Sine.inOut',
        });
        container.add(indicator);
      }

      if (!isUnlocked) {
        const lock = this.add.text(containerWidth / 2 - 60, 0, 'LOCKED', {
          fontFamily: 'Georgia, serif',
          fontSize: '10px',
          color: '#555555',
          fontStyle: 'bold',
        });
        lock.setOrigin(0.5);
        lock.setAlpha(0.5);
        container.add(lock);
      }

      container.setSize(containerWidth, containerHeight);
      container.setInteractive({
        hitArea: new Phaser.Geom.Rectangle(-containerWidth / 2, -containerHeight / 2, containerWidth, containerHeight),
        hitAreaCallback: Phaser.Geom.Rectangle.Contains,
        useHandCursor: true,
      });

      container.on('pointerover', () => {
        if (isUnlocked) {
          this.selectedZoneIndex = index;
          this.refreshZoneDisplay();
        }
      });

      container.on('pointerdown', () => {
        if (isUnlocked) {
          this.selectedZoneIndex = index;
          this.selectZone();
        }
      });

      this.zoneButtons.push({ container, index, isUnlocked, zoneKey });
    });
  }

  refreshZoneDisplay() {
    this.zoneButtons.forEach((btn) => {
      btn.container.destroy();
    });
    this.zoneButtons = [];
    this.drawZoneSelection();
  }

  navigateZones(direction) {
    const zoneKeys = Object.keys(ZONES);
    let newIndex = this.selectedZoneIndex + direction;
    newIndex = Phaser.Math.Clamp(newIndex, 0, zoneKeys.length - 1);

    const zoneKey = zoneKeys[newIndex];
    if (this.stateManager.isZoneUnlocked(zoneKey)) {
      this.selectedZoneIndex = newIndex;
      this.refreshZoneDisplay();
    }
  }

  selectZone() {
    const zoneKeys = Object.keys(ZONES);
    const zoneKey = zoneKeys[this.selectedZoneIndex];
    if (!this.stateManager.isZoneUnlocked(zoneKey)) return;

    this.cameras.main.fadeOut(400, 0, 0, 0);
    this.time.delayedCall(400, () => {
      this.scene.start('GameScene', { zoneId: zoneKey, chamberIndex: 0 });
    });
  }

  drawProgress() {
    const progress = this.stateManager.getProgress();
    const progressText = this.add.text(
      this.scale.width / 2,
      this.scale.height - 80,
      `Progress: ${progress.completed} / ${TOTAL_CHAMBERS} Chambers`,
      {
        fontFamily: 'Georgia, serif',
        fontSize: '14px',
        color: '#888888',
      }
    );
    progressText.setOrigin(0.5);

    const barWidth = 300;
    const barHeight = 4;
    const barX = (this.scale.width - barWidth) / 2;
    const barY = this.scale.height - 60;

    const barBg = this.add.graphics();
    barBg.fillStyle(0x333333, 1);
    barBg.fillRoundedRect(barX, barY, barWidth, barHeight, 2);

    const barFill = this.add.graphics();
    barFill.fillStyle(0xffffff, 0.6);
    barFill.fillRoundedRect(barX, barY, barWidth * (progress.percentage / 100), barHeight, 2);
  }

  drawFooter() {
    const footer = this.add.text(
      this.scale.width / 2,
      this.scale.height - 25,
      'Arrow Keys to navigate  |  Enter to select',
      {
        fontFamily: 'Georgia, serif',
        fontSize: '11px',
        color: '#555555',
        fontStyle: 'italic',
      }
    );
    footer.setOrigin(0.5);
  }
}

export default MenuScene;
