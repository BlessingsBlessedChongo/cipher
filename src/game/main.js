import Phaser from 'phaser';
import { BootScene } from './scenes/BootScene.js';
import { MenuScene } from './scenes/MenuScene.js';
import { GameScene } from './scenes/GameScene.js';
import { HUDScene } from './scenes/HUDScene.js';
import { PauseScene } from './scenes/PauseScene.js';
import { TransitionScene } from './scenes/TransitionScene.js';
import { AudioEngine } from './audio/AudioEngine.js';

export function createGame(parent) {
  const audioEngine = new AudioEngine();

  const config = {
    type: Phaser.AUTO,
    width: 800,
    height: 700,
    backgroundColor: '#0a0a0a',
    parent: parent || document.body,
    scene: [BootScene, MenuScene, GameScene, HUDScene, PauseScene, TransitionScene],
    physics: {
      default: 'arcade',
    },
    scale: {
      mode: Phaser.Scale.FIT,
      autoCenter: Phaser.Scale.CENTER_BOTH,
    },
    render: {
      antialias: true,
      pixelArt: false,
      roundPixels: false,
    },
    callbacks: {
      postBoot: (game) => {
        game.registry.set('audioEngine', audioEngine);
      },
    },
  };

  const game = new Phaser.Game(config);
  return game;
}

export default createGame;
