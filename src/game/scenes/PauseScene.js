import Phaser from 'phaser';
import { ZONE_COLORS, ZONES, TIMING } from '../data/globals.js';

export class PauseScene extends Phaser.Scene {
  constructor() {
    super({ key: 'PauseScene' });
  }

  create() {
    const width = this.scale.width;
    const height = this.scale.height;

    const overlay = this.add.graphics();
    overlay.fillStyle(0x000000, 0.7);
    overlay.fillRect(0, 0, width, height);

    const panelWidth = 300;
    const panelHeight = 280;
    const panelX = (width - panelWidth) / 2;
    const panelY = (height - panelHeight) / 2;

    const panel = this.add.graphics();
    panel.fillStyle(0x111111, 0.95);
    panel.fillRoundedRect(panelX, panelY, panelWidth, panelHeight, 12);
    panel.lineStyle(2, 0x444444, 0.5);
    panel.strokeRoundedRect(panelX, panelY, panelWidth, panelHeight, 12);

    const title = this.add.text(width / 2, panelY + 40, 'PAUSED', {
      fontFamily: 'Georgia, serif',
      fontSize: '28px',
      color: '#ffffff',
      fontStyle: 'bold',
      letterSpacing: 4,
    });
    title.setOrigin(0.5);
    title.setAlpha(0.9);

    const buttons = [
      { label: 'Resume', action: 'resume' },
      { label: 'Reset Chamber', action: 'reset' },
      { label: 'Zone Selection', action: 'menu' },
    ];

    const buttonSpacing = 50;
    const buttonStartY = panelY + 90;

    this.pauseButtons = [];

    buttons.forEach((btn, index) => {
      const y = buttonStartY + index * buttonSpacing;
      const buttonWidth = 200;
      const buttonHeight = 36;
      const buttonX = (width - buttonWidth) / 2;

      const bg = this.add.graphics();
      bg.fillStyle(0x222222, 0.6);
      bg.fillRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);
      bg.lineStyle(1, 0x444444, 0.4);
      bg.strokeRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);

      const text = this.add.text(width / 2, y + buttonHeight / 2, btn.label, {
        fontFamily: 'Georgia, serif',
        fontSize: '14px',
        color: '#cccccc',
      });
      text.setOrigin(0.5);

      const zone = this.add.zone(buttonX + buttonWidth / 2, y + buttonHeight / 2, buttonWidth, buttonHeight);
      zone.setInteractive({ useHandCursor: true });

      zone.on('pointerover', () => {
        bg.clear();
        bg.fillStyle(0x333333, 0.8);
        bg.fillRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);
        bg.lineStyle(1, 0x666666, 0.6);
        bg.strokeRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);
        text.setColor('#ffffff');
      });

      zone.on('pointerout', () => {
        bg.clear();
        bg.fillStyle(0x222222, 0.6);
        bg.fillRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);
        bg.lineStyle(1, 0x444444, 0.4);
        bg.strokeRoundedRect(buttonX, y, buttonWidth, buttonHeight, 6);
        text.setColor('#cccccc');
      });

      zone.on('pointerdown', () => {
        this.handleButton(btn.action);
      });

      this.pauseButtons.push({ zone, bg, text });
    });

    this.keyHandlers = {
      'keydown-ESC': () => this.handleButton('resume'),
      'keydown-R': () => this.handleButton('reset'),
    };

    for (const [event, handler] of Object.entries(this.keyHandlers)) {
      this.input.keyboard.on(event, handler);
    }

    this.events.once('shutdown', this.onShutdown, this);

    this.cameras.main.fadeIn(200, 0, 0, 0);
  }

  handleButton(action) {
    switch (action) {
      case 'resume':
        this.cameras.main.fadeOut(200, 0, 0, 0);
        this.time.delayedCall(200, () => {
          this.scene.resume('GameScene');
          this.scene.stop();
        });
        break;
      case 'reset': {
        const gameScene = this.scene.get('GameScene');
        const zoneId = gameScene ? gameScene.zoneId : 'zone1';
        const chamberIndex = gameScene ? gameScene.chamberIndex : 0;
        this.scene.stop('GameScene');
        this.scene.stop('HUDScene');
        this.scene.stop();
        this.time.delayedCall(100, () => {
          this.scene.start('GameScene', {
            zoneId,
            chamberIndex,
            fromTransition: false,
          });
        });
        break;
      }
      case 'menu':
        this.scene.stop('GameScene');
        this.scene.stop('HUDScene');
        this.scene.stop();
        this.cameras.main.fadeOut(300, 0, 0, 0);
        this.time.delayedCall(300, () => {
          this.scene.start('MenuScene');
        });
        break;
    }
  }

  onShutdown() {
    if (this.keyHandlers) {
      for (const [event, handler] of Object.entries(this.keyHandlers)) {
        this.input.keyboard.off(event, handler);
      }
      this.keyHandlers = {};
    }
  }
}

export default PauseScene;
