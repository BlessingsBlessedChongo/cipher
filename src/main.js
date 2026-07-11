// ──────────────────────────────────────
// CIPHER — Entry Point
// ──────────────────────────────────────

import { GameScene } from './scenes/GameScene.js';

const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 700,
    backgroundColor: '#0a0a0a',
    scene: [GameScene],
    parent: document.body
};

const game = new Phaser.Game(config);