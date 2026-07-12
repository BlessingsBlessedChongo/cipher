import Phaser from 'phaser';
import { ZONE_COLORS, ZONES, TIMING } from '../data/globals.js';

export class TransitionScene extends Phaser.Scene {
  constructor() {
    super({ key: 'TransitionScene' });
  }

  init(data) {
    this.fromZone = data.fromZone;
    this.toZone = data.toZone;
    this.toChamberIndex = data.toChamberIndex || 0;
    this.gameComplete = data.gameComplete || false;
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    if (this.gameComplete) {
      this.showGameComplete();
      return;
    }

    const fromColors = ZONE_COLORS[this.fromZone];
    const toColors = ZONE_COLORS[this.toZone];
    const fromZone = ZONES[this.fromZone];
    const toZone = ZONES[this.toZone];

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a0a, 1);
    bg.fillRect(0, 0, width, height);

    const phase = this.tweens.addCounter({
      from: 0,
      to: 1,
      duration: TIMING.TRANSITION_DURATION,
      ease: 'Power2',
    });

    const overlay = this.add.graphics();
    this.time.addEvent({
      delay: 16,
      repeat: -1,
      callback: () => {
        overlay.clear();
        const t = phase.getValue();
        const r = this.lerp(this.extractR(fromColors.dark), this.extractR(toColors.dark), t);
        const g = this.lerp(this.extractG(fromColors.dark), this.extractG(toColors.dark), t);
        const b = this.lerp(this.extractB(fromColors.dark), this.extractB(toColors.dark), t);
        const color = (r << 16) | (g << 8) | b;
        overlay.fillStyle(color, 0.3);
        overlay.fillRect(0, 0, width, height);
      },
    });

    const fromText = this.add.text(width / 2, height / 2 - 60, fromZone.name, {
      fontFamily: 'Georgia, serif',
      fontSize: '24px',
      color: `#${fromColors.light.toString(16).padStart(6, '0')}`,
      fontStyle: 'bold',
      letterSpacing: 4,
    });
    fromText.setOrigin(0.5);
    fromText.setAlpha(0);

    const arrow = this.add.text(width / 2, height / 2 - 20, '\u2192', {
      fontFamily: 'Georgia, serif',
      fontSize: '32px',
      color: '#888888',
    });
    arrow.setOrigin(0.5);
    arrow.setAlpha(0);

    const toText = this.add.text(width / 2, height / 2 + 20, toZone.name, {
      fontFamily: 'Georgia, serif',
      fontSize: '32px',
      color: `#${toColors.light.toString(16).padStart(6, '0')}`,
      fontStyle: 'bold',
      letterSpacing: 4,
    });
    toText.setOrigin(0.5);
    toText.setAlpha(0);

    const descText = this.add.text(width / 2, height / 2 + 70, toZone.description, {
      fontFamily: 'Georgia, serif',
      fontSize: '13px',
      color: '#aaaaaa',
      fontStyle: 'italic',
    });
    descText.setOrigin(0.5);
    descText.setAlpha(0);

    this.tweens.add({
      targets: fromText,
      alpha: 0.8,
      duration: 300,
      ease: 'Power2',
    });

    this.tweens.add({
      targets: arrow,
      alpha: 0.6,
      duration: 300,
      delay: 200,
      ease: 'Power2',
    });

    this.tweens.add({
      targets: toText,
      alpha: 1,
      duration: 400,
      delay: 400,
      ease: 'Power2',
    });

    this.tweens.add({
      targets: descText,
      alpha: 0.6,
      duration: 400,
      delay: 600,
      ease: 'Power2',
    });

    const line = this.add.graphics();
    const lineProgress = { value: 0 };
    this.tweens.add({
      targets: lineProgress,
      value: 1,
      delay: 400,
      duration: 400,
      ease: 'Power2',
      onUpdate: () => {
        const progress = lineProgress.value;
        line.clear();
        line.lineStyle(2, toColors.primary, 0.5 * progress);
        line.lineBetween(
          width / 2 - 100 * progress,
          height / 2 + 50,
          width / 2 + 100 * progress,
          height / 2 + 50
        );
      },
    });

    this.cameras.main.fadeIn(300, 0, 0, 0);

    this.time.delayedCall(TIMING.TRANSITION_DURATION, () => {
      this.cameras.main.fadeOut(300, 0, 0, 0);
    });
  }

  showGameComplete() {
    const width = this.scale.width;
    const height = this.scale.height;

    const bg = this.add.graphics();
    bg.fillStyle(0x0a0a0a, 1);
    bg.fillRect(0, 0, width, height);

    for (let i = 0; i < 60; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const size = Math.random() * 3 + 1;
      bg.fillStyle(0xffffff, Math.random() * 0.2 + 0.05);
      bg.fillCircle(x, y, size);
    }

    const title = this.add.text(width / 2, height / 2 - 40, 'CIPHER COMPLETE', {
      fontFamily: 'Georgia, serif',
      fontSize: '36px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 6,
    });
    title.setOrigin(0.5);
    title.setAlpha(0);

    const subtitle = this.add.text(width / 2, height / 2 + 10, 'You have mastered all 40 chambers', {
      fontFamily: 'Georgia, serif',
      fontSize: '16px',
      color: '#aaaaaa',
      fontStyle: 'italic',
    });
    subtitle.setOrigin(0.5);
    subtitle.setAlpha(0);

    const hint = this.add.text(width / 2, height / 2 + 60, 'Press any key to return to menu', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#666666',
    });
    hint.setOrigin(0.5);
    hint.setAlpha(0);

    this.tweens.add({
      targets: title,
      alpha: 0.9,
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

    this.tweens.add({
      targets: hint,
      alpha: 0.5,
      duration: 800,
      delay: 600,
      ease: 'Power2',
    });

    this.tweens.add({
      targets: title,
      scale: 1.05,
      duration: 2000,
      delay: 800,
      yoyo: true,
      repeat: -1,
      ease: 'Sine.inOut',
    });

    this.keyHandler = () => {
      this.cameras.main.fadeOut(500, 0, 0, 0);
      this.time.delayedCall(500, () => {
        this.scene.start('MenuScene');
      });
    };

    this.input.keyboard.on('keydown', this.keyHandler);
    this.input.on('pointerdown', this.keyHandler);

    this.events.once('shutdown', () => {
      this.input.keyboard.off('keydown', this.keyHandler);
      this.input.off('pointerdown', this.keyHandler);
    });

    this.cameras.main.fadeIn(500, 0, 0, 0);
  }

  extractR(color) { return (color >> 16) & 0xff; }
  extractG(color) { return (color >> 8) & 0xff; }
  extractB(color) { return color & 0xff; }
  lerp(a, b, t) { return Math.round(a + (b - a) * t); }
}

export default TransitionScene;
