import Phaser from 'phaser';
import { ZONE_COLORS, ZONES } from '../data/globals.js';

export class BootScene extends Phaser.Scene {
  constructor() {
    super({ key: 'BootScene' });
  }

  preload() {
    this.createLoadingGraphics();
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a0a, 1);
    bg.fillRect(0, 0, width, height);

    const titleText = this.add.text(width / 2, height / 2 - 60, 'CIPHER', {
      fontFamily: 'Georgia, serif',
      fontSize: '48px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 8,
    });
    titleText.setAlpha(0);
    titleText.setOrigin(0.5);

    const subtitle = this.add.text(width / 2, height / 2 - 15, 'A puzzle of form and logic', {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: '#888888',
      fontStyle: 'italic',
    });
    subtitle.setAlpha(0);
    subtitle.setOrigin(0.5);

    const loadingBar = this.add.graphics();
    const loadingBarBg = this.add.graphics();
    loadingBarBg.fillStyle(0x333333, 1);
    loadingBarBg.fillRoundedRect(width / 2 - 100, height / 2 + 30, 200, 6, 3);

    this.tweens.add({
      targets: titleText,
      alpha: 1,
      duration: 800,
      ease: 'Power2',
    });

    this.tweens.add({
      targets: subtitle,
      alpha: 0.7,
      duration: 800,
      delay: 300,
      ease: 'Power2',
    });

    let progress = 0;
    this.time.addEvent({
      delay: 20,
      repeat: 50,
      callback: () => {
        progress += 0.02;
        loadingBar.clear();
        loadingBar.fillStyle(0xffffff, 1);
        loadingBar.fillRoundedRect(width / 2 - 100, height / 2 + 30, 200 * progress, 6, 3);
      },
    });

    this.time.delayedCall(1500, () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.time.delayedCall(500, () => {
        this.scene.start('MenuScene');
      });
    });
  }

  createLoadingGraphics() {
    // No external assets to load - all graphics are procedurally generated
  }
}

export default BootScene;
