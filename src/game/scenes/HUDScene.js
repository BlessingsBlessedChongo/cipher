import Phaser from 'phaser';
import { ZONES, ZONE_COLORS, SHAPES } from '../data/globals.js';

const ELEMENT_COLORS = {
  fire: '#FF6B35',
  water: '#004E89',
  wind: '#90EE90',
};

const SHAPE_SYMBOLS = {
  square: '\u25A0',
  circle: '\u25CF',
  triangle: '\u25B2',
  star: '\u2605',
  hexagon: '\u2B22',
};

export class HUDScene extends Phaser.Scene {
  constructor() {
    super({ key: 'HUDScene' });
  }

  init(data) {
    this.zoneId = data.zoneId;
    this.chamberIndex = data.chamberIndex;
    this.chamberName = data.chamberName;
    this.difficulty = data.difficulty;
    this.cipher = data.cipher;
    this.moveCount = data.moveCount || 0;
  }

  create() {
    this.graphics = this.add.graphics();
    this.textObjects = {};

    this.drawTopBar();
    this.drawBottomBar();
    this.drawSidePanel();

    this.updateHudHandler = (data) => {
      this.cipher = data.cipher;
      this.moveCount = data.moveCount;
      this.refreshDynamicElements();
    };

    this.events.on('update-hud', this.updateHudHandler);

    this.events.once('shutdown', () => {
      this.events.off('update-hud', this.updateHudHandler);
    });

    this.refreshDynamicElements();
  }

  drawTopBar() {
    const width = this.scale.width;
    const colors = ZONE_COLORS[this.zoneId];
    const zone = ZONES[this.zoneId];

    const bar = this.add.graphics();
    bar.fillStyle(0x0a0a0a, 0.7);
    bar.fillRect(0, 0, width, 50);
    bar.lineStyle(1, colors.primary, 0.3);
    bar.lineBetween(0, 50, width, 50);

    const zoneName = this.add.text(20, 15, zone.name, {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: `#${colors.light.toString(16).padStart(6, '0')}`,
      fontStyle: 'bold',
    });
    zoneName.setAlpha(0.8);

    const chamberText = this.add.text(20, 32, `Chamber ${this.chamberIndex + 1}: ${this.chamberName}`, {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: '#aaaaaa',
    });
    chamberText.setAlpha(0.6);

    const difficultyColors = {
      tutorial: '#666666',
      easy: '#88aa88',
      medium: '#cccc88',
      hard: '#cc8866',
      expert: '#cc6666',
    };
    const diffColor = difficultyColors[this.difficulty] || '#888888';
    const diffText = this.add.text(width - 20, 25, this.difficulty.toUpperCase(), {
      fontFamily: 'Georgia, serif',
      fontSize: '11px',
      color: diffColor,
      fontStyle: 'bold',
    });
    diffText.setOrigin(1, 0.5);
    diffText.setAlpha(0.7);

    this.moveCountText = this.add.text(width / 2, 25, `Moves: ${this.moveCount}`, {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#888888',
    });
    this.moveCountText.setOrigin(0.5);
    this.moveCountText.setAlpha(0.6);

    const menuHint = this.add.text(width - 20, 8, 'ESC: Pause', {
      fontFamily: 'Georgia, serif',
      fontSize: '9px',
      color: '#555555',
    });
    menuHint.setOrigin(1, 0);
    menuHint.setAlpha(0.5);
  }

  drawBottomBar() {
    const width = this.scale.width;
    const height = this.scale.height;

    const bar = this.add.graphics();
    bar.fillStyle(0x0a0a0a, 0.7);
    bar.fillRect(0, height - 40, width, 40);
    bar.lineStyle(1, 0x333333, 0.5);
    bar.lineBetween(0, height - 40, width, height - 40);

    const controls = [
      { key: 'Arrows/WASD', desc: 'Move' },
      { key: 'Q', desc: 'Rotate' },
      { key: 'E', desc: 'Bifurcate' },
      { key: 'Z', desc: 'Undo' },
      { key: 'R', desc: 'Reset' },
    ];

    let xPos = 20;
    for (const ctrl of controls) {
      const keyText = this.add.text(xPos, height - 28, ctrl.key, {
        fontFamily: 'Georgia, serif',
        fontSize: '10px',
        color: '#aaaaaa',
        fontStyle: 'bold',
      });
      keyText.setAlpha(0.6);

      const descText = this.add.text(xPos + keyText.width + 5, height - 28, ctrl.desc, {
        fontFamily: 'Georgia, serif',
        fontSize: '10px',
        color: '#666666',
      });
      descText.setAlpha(0.5);

      xPos += keyText.width + descText.width + 25;
    }
  }

  drawSidePanel() {
    const height = this.scale.height;
    const panelX = this.scale.width - 130;
    const panelY = 60;
    const panelWidth = 120;
    const panelHeight = 200;

    const panel = this.add.graphics();
    panel.fillStyle(0x0a0a0a, 0.5);
    panel.fillRoundedRect(panelX, panelY, panelWidth, panelHeight, 6);
    panel.lineStyle(1, 0x333333, 0.3);
    panel.strokeRoundedRect(panelX, panelY, panelWidth, panelHeight, 6);

    const title = this.add.text(panelX + panelWidth / 2, panelY + 15, 'CIPHER', {
      fontFamily: 'Georgia, serif',
      fontSize: '10px',
      color: '#888888',
      fontStyle: 'bold',
      letterSpacing: 2,
    });
    title.setOrigin(0.5);
    title.setAlpha(0.6);

    this.shapeLabel = this.add.text(panelX + 10, panelY + 35, 'Shape:', {
      fontFamily: 'Georgia, serif',
      fontSize: '9px',
      color: '#666666',
    });
    this.shapeLabel.setAlpha(0.6);

    this.shapeValue = this.add.text(panelX + 10, panelY + 48, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '14px',
      color: '#ffffff',
      fontStyle: 'bold',
    });
    this.shapeValue.setAlpha(0.8);

    this.facingLabel = this.add.text(panelX + 10, panelY + 70, 'Facing:', {
      fontFamily: 'Georgia, serif',
      fontSize: '9px',
      color: '#666666',
    });
    this.facingLabel.setAlpha(0.6);

    this.facingValue = this.add.text(panelX + 10, panelY + 83, '', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#aaaaaa',
    });
    this.facingValue.setAlpha(0.7);

    this.elementsLabel = this.add.text(panelX + 10, panelY + 105, 'Elements:', {
      fontFamily: 'Georgia, serif',
      fontSize: '9px',
      color: '#666666',
    });
    this.elementsLabel.setAlpha(0.6);

    this.elementsContainer = this.add.container(panelX + 10, panelY + 120);

    this.bifurcatedLabel = this.add.text(panelX + 10, panelY + 165, 'Bifurcated:', {
      fontFamily: 'Georgia, serif',
      fontSize: '9px',
      color: '#666666',
    });
    this.bifurcatedLabel.setAlpha(0.6);

    this.bifurcatedValue = this.add.text(panelX + 10, panelY + 178, 'No', {
      fontFamily: 'Georgia, serif',
      fontSize: '12px',
      color: '#666666',
    });
    this.bifurcatedValue.setAlpha(0.7);

    this.panelX = panelX;
    this.panelY = panelY;
    this.panelWidth = panelWidth;
  }

  refreshDynamicElements() {
    if (!this.cipher) return;

    if (this.shapeValue) {
      this.shapeValue.setText(this.cipher.shape.toUpperCase());
    }

    if (this.facingValue) {
      this.facingValue.setText(this.cipher.facing.toUpperCase());
    }

    if (this.moveCountText) {
      this.moveCountText.setText(`Moves: ${this.moveCount}`);
    }

    if (this.elementsContainer) {
      this.elementsContainer.removeAll(true);
      const elements = this.cipher.elements;
      for (let i = 0; i < elements.length; i++) {
        const el = elements[i];
        const color = ELEMENT_COLORS[el] || '#ffffff';
        const dot = this.add.text(i * 25, 0, '\u25CF', {
          fontFamily: 'Georgia, serif',
          fontSize: '16px',
          color: color,
        });
        dot.setAlpha(0.8);
        this.elementsContainer.add(dot);

        const label = this.add.text(i * 25 + 12, 2, el.charAt(0).toUpperCase(), {
          fontFamily: 'Georgia, serif',
          fontSize: '8px',
          color: '#888888',
        });
        label.setAlpha(0.6);
        this.elementsContainer.add(label);
      }

      if (elements.length === 0) {
        const empty = this.add.text(0, 0, 'None', {
          fontFamily: 'Georgia, serif',
          fontSize: '10px',
          color: '#555555',
          fontStyle: 'italic',
        });
        empty.setAlpha(0.5);
        this.elementsContainer.add(empty);
      }
    }

    if (this.bifurcatedValue) {
      if (this.cipher.bifurcated) {
        this.bifurcatedValue.setText('Yes');
        this.bifurcatedValue.setColor('#FFD700');
        this.bifurcatedValue.setAlpha(0.9);
      } else {
        this.bifurcatedValue.setText('No');
        this.bifurcatedValue.setColor('#666666');
        this.bifurcatedValue.setAlpha(0.7);
      }
    }
  }

  update() {
    // HUD is event-driven, minimal update needed
  }
}

export default HUDScene;
