import { useEffect, useRef } from 'react';
import Phaser from 'phaser';
import { BootScene } from './game/scenes/BootScene.js';
import { MenuScene } from './game/scenes/MenuScene.js';
import { GameScene } from './game/scenes/GameScene.js';
import { HUDScene } from './game/scenes/HUDScene.js';
import { PauseScene } from './game/scenes/PauseScene.js';
import { TransitionScene } from './game/scenes/TransitionScene.js';
import { AudioEngine } from './game/audio/AudioEngine.js';

function App() {
  const containerRef = useRef<HTMLDivElement>(null);
  const gameRef = useRef<Phaser.Game | null>(null);

  useEffect(() => {
    if (!containerRef.current || gameRef.current) return;

    const audioEngine = new AudioEngine();

    const config: Phaser.Types.Core.GameConfig = {
      type: Phaser.AUTO,
      width: 800,
      height: 700,
      backgroundColor: '#0a0a0a',
      parent: containerRef.current,
      scene: [BootScene, MenuScene, GameScene, HUDScene, PauseScene, TransitionScene],
      scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH,
      },
      render: {
        antialias: true,
        pixelArt: false,
      },
      callbacks: {
        postBoot: (game) => {
          game.registry.set('audioEngine', audioEngine);
        },
      },
    };

    gameRef.current = new Phaser.Game(config);

    return () => {
      if (gameRef.current) {
        gameRef.current.destroy(true);
        gameRef.current = null;
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-black flex items-center justify-center overflow-hidden">
      <div ref={containerRef} className="w-full h-full flex items-center justify-center" />
    </div>
  );
}

export default App;
