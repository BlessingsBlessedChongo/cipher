import Phaser from 'phaser';
import { TILE_SIZE, DIRECTIONS, SHAPES, ZONES, ZONE_COLORS, TIMING } from '../data/globals.js';
import { Cipher } from '../core/Cipher.js';
import { GridController } from '../core/GridController.js';
import { ConditionEvaluator } from '../core/ConditionEvaluator.js';
import { StateManager } from '../core/StateManager.js';
import { GridRenderer } from '../rendering/GridRenderer.js';
import { CipherRenderer } from '../rendering/CipherRenderer.js';
import { SymbolRenderer } from '../rendering/SymbolRenderer.js';
import { DoorRenderer } from '../rendering/DoorRenderer.js';
import { ParticleManager } from '../rendering/ParticleManager.js';
import { AudioEngine } from '../audio/AudioEngine.js';

import { getChamber as getZone1Chamber } from '../data/chambers/zone1.js';
import { getChamber as getZone2Chamber } from '../data/chambers/zone2.js';
import { getChamber as getZone3Chamber } from '../data/chambers/zone3.js';
import { getChamber as getZone4Chamber } from '../data/chambers/zone4.js';
import { getChamber as getZone5Chamber } from '../data/chambers/zone5.js';

const CHAMBER_GETTERS = {
  zone1: getZone1Chamber,
  zone2: getZone2Chamber,
  zone3: getZone3Chamber,
  zone4: getZone4Chamber,
  zone5: getZone5Chamber,
};

export class GameScene extends Phaser.Scene {
  constructor() {
    super({ key: 'GameScene' });
  }

  init(data) {
    this.zoneId = data.zoneId || 'zone1';
    this.chamberIndex = data.chamberIndex || 0;
    this.fromTransition = data.fromTransition || false;
  }

  create() {
    this.stateManager = new StateManager();
    this.evaluator = new ConditionEvaluator();
    this.audioEngine = this.game.registry.get('audioEngine') || new AudioEngine();
    this.audioEngine.init();
    this.audioEngine.resume();

    this.isPaused = false;
    this.isMoving = false;
    this.isTransitioning = false;
    this.chamberComplete = false;
    this.moveTimer = null;

    this.renderers = {};

    this.loadChamber();
    this.setupInput();
    this.setupHUD();

    if (!this.fromTransition) {
      this.cameras.main.fadeIn(400, 0, 0, 0);
    }

    this.events.once('shutdown', this.onShutdown, this);
    this.events.once('resume', () => {
      this.isPaused = false;
    });
  }

  loadChamber() {
    const chamberId = `${this.zoneId}_chamber${this.chamberIndex + 1}`;
    const getter = CHAMBER_GETTERS[this.zoneId];
    this.chamberData = getter(chamberId);

    if (!this.chamberData) {
      this.scene.start('MenuScene');
      return;
    }

    this.cipher = new Cipher(this.chamberData.cipherStart);
    this.gridController = new GridController(this.chamberData);
    this.zoneColors = ZONE_COLORS[this.zoneId];

    this.gridRenderer = new GridRenderer(this);
    this.gridRenderer.init(this.zoneId);

    this.cipherRenderer = new CipherRenderer(this, this.gridRenderer);
    this.cipherRenderer.init(this.cipher);

    this.symbolRenderer = new SymbolRenderer(this, this.gridRenderer);
    this.symbolRenderer.init(this.gridController.getSymbols());

    this.doorRenderer = new DoorRenderer(this, this.gridRenderer);
    this.doorRenderer.init(this.gridController.getDoors());

    this.particleManager = new ParticleManager(this, this.gridRenderer);
    this.particleManager.init();

    this.renderers = {
      gridRenderer: this.gridRenderer,
      cipherRenderer: this.cipherRenderer,
      symbolRenderer: this.symbolRenderer,
      doorRenderer: this.doorRenderer,
      particleManager: this.particleManager,
    };

    this.gridRenderer.draw(this.gridController.getGridArray(), this.gridController.getSymbols(), this.gridController.getDoors());

    this.audioEngine.startAmbient(this.zoneId);
  }

  setupInput() {
    this.keyHandlers = {};

    const moveKeys = {
      'keydown-UP': () => this.tryMove(DIRECTIONS.NORTH),
      'keydown-DOWN': () => this.tryMove(DIRECTIONS.SOUTH),
      'keydown-LEFT': () => this.tryMove(DIRECTIONS.WEST),
      'keydown-RIGHT': () => this.tryMove(DIRECTIONS.EAST),
      'keydown-W': () => this.tryMove(DIRECTIONS.NORTH),
      'keydown-S': () => this.tryMove(DIRECTIONS.SOUTH),
      'keydown-A': () => this.tryMove(DIRECTIONS.WEST),
      'keydown-D': () => this.tryMove(DIRECTIONS.EAST),
      'keydown-Q': () => this.rotateShape(),
      'keydown-E': () => this.toggleBifurcation(),
      'keydown-Z': () => this.undo(),
      'keydown-R': () => this.resetChamber(),
      'keydown-ESC': () => this.togglePause(),
    };

    for (const [event, handler] of Object.entries(moveKeys)) {
      this.keyHandlers[event] = handler;
      this.input.keyboard.on(event, handler);
    }
  }

  cleanupInput() {
    if (!this.keyHandlers) return;
    for (const [event, handler] of Object.entries(this.keyHandlers)) {
      this.input.keyboard.off(event, handler);
    }
    this.keyHandlers = {};
  }

  setupHUD() {
    if (this.scene.isActive('HUDScene')) {
      this.scene.stop('HUDScene');
    }
    this.scene.launch('HUDScene', {
      zoneId: this.zoneId,
      chamberIndex: this.chamberIndex,
      chamberName: this.chamberData.name,
      difficulty: this.chamberData.difficulty,
      cipher: this.cipher,
      moveCount: 0,
    });
    this.hudScene = this.scene.get('HUDScene');
  }

  tryMove(direction) {
    if (this.isPaused || this.isMoving || this.isTransitioning || this.chamberComplete) return;

    const result = this.gridController.attemptMove(this.cipher, direction);

    if (result.success) {
      this.isMoving = true;
      this.cipherRenderer.updateTarget();
      this.audioEngine.playMove();

      const worldPos = this.gridRenderer.gridToWorld(this.cipher.x, this.cipher.y);
      this.particleManager.dust(worldPos.x, worldPos.y, direction);

      if (result.absorbed) {
        this.audioEngine.playAbsorbElement(result.absorbed.value);
        this.particleManager.elementBurst(worldPos.x, worldPos.y, result.absorbed.value);
        this.symbolRenderer.collectSymbol(result.absorbed);
        this.stateManager.incrementStat('totalAbsorptions');
      }

      this.checkDoors();

      if (this.moveTimer) {
        this.moveTimer.remove();
      }
      this.moveTimer = this.time.delayedCall(TIMING.MOVE_DURATION, () => {
        this.isMoving = false;
        this.moveTimer = null;
      });

      this.updateHUD();
    } else {
      if (result.reason === 'wall') {
        this.audioEngine.playWallBump();
        const worldPos = this.gridRenderer.gridToWorld(this.cipher.x, this.cipher.y);
        this.particleManager.wallBump(worldPos.x, worldPos.y, direction);
        this.particleManager.shake(4, 200);
        this.stateManager.incrementStat('totalWallBumps');
      } else if (result.reason === 'door') {
        this.audioEngine.playWallBump();
        this.particleManager.shake(3, 150);
      }
    }
  }

  rotateShape() {
    if (this.isPaused || this.isMoving || this.isTransitioning || this.chamberComplete) return;
    this.cipher.saveUndoState();
    const shapeList = Object.values(SHAPES);
    this.cipher.rotateShape(shapeList);
    this.audioEngine.playRotate();
    this.stateManager.incrementStat('totalRotations');
    this.cipherRenderer.draw();
    this.checkDoors();
    this.updateHUD();
  }

  toggleBifurcation() {
    if (this.isPaused || this.isMoving || this.isTransitioning || this.chamberComplete) return;
    if (this.cipher.bifurcated) {
      this.cipher.saveUndoState();
      this.cipher.mergeClones();
      this.audioEngine.playBifurcate();
    } else {
      this.cipher.saveUndoState();
      this.cipher.bifurcate();
      this.audioEngine.playBifurcate();
      const worldPos = this.gridRenderer.gridToWorld(this.cipher.x, this.cipher.y);
      this.particleManager.bifurcationEffect(worldPos.x, worldPos.y);
      this.stateManager.incrementStat('totalBifurcations');
    }
    this.cipherRenderer.draw();
    this.checkDoors();
    this.updateHUD();
  }

  undo() {
    if (this.isPaused || this.isMoving || this.isTransitioning || this.chamberComplete) return;
    const undone = this.cipher.undo();
    if (undone) {
      this.audioEngine.playUndo();
      this.cipherRenderer.updateTarget();
      this.cipherRenderer.draw();
      this.checkDoors();
      this.updateHUD();
      this.stateManager.incrementStat('totalUndos');
    }
  }

  resetChamber() {
    if (this.isTransitioning || this.chamberComplete) return;

    this.isMoving = false;
    if (this.moveTimer) {
      this.moveTimer.remove();
      this.moveTimer = null;
    }

    this.cipher.reset(this.chamberData.cipherStart);
    this.gridController.reset(this.chamberData);

    this.symbolRenderer.destroy();
    this.symbolRenderer = new SymbolRenderer(this, this.gridRenderer);
    this.symbolRenderer.init(this.gridController.getSymbols());

    this.doorRenderer.destroy();
    this.doorRenderer = new DoorRenderer(this, this.gridRenderer);
    this.doorRenderer.init(this.gridController.getDoors());

    this.cipherRenderer.destroy();
    this.cipherRenderer = new CipherRenderer(this, this.gridRenderer);
    this.cipherRenderer.init(this.cipher);

    this.particleManager.clear();

    this.gridRenderer.redraw(this.gridController.getGridArray());

    this.renderers = {
      gridRenderer: this.gridRenderer,
      cipherRenderer: this.cipherRenderer,
      symbolRenderer: this.symbolRenderer,
      doorRenderer: this.doorRenderer,
      particleManager: this.particleManager,
    };

    this.audioEngine.playReset();
    this.stateManager.incrementStat('totalResets');
    this.updateHUD();
  }

  checkDoors() {
    for (const door of this.gridController.getDoors()) {
      if (door.opened) continue;
      const isAdjacent = this.isAdjacentToDoor(door);
      const onDoor = this.cipher.x === door.x && this.cipher.y === door.y;
      if (isAdjacent || onDoor) {
        const opened = this.gridController.tryOpenDoor(door, this.cipher, this.evaluator);
        if (opened) {
          this.audioEngine.playDoorUnlock(this.chamberData);
          this.doorRenderer.triggerOpenAnimation(door);
          const worldPos = this.gridRenderer.gridToWorld(door.x, door.y);
          this.particleManager.doorUnlock(worldPos.x, worldPos.y);
          this.stateManager.incrementStat('totalDoorUnlocks');
        }
      }
    }
  }

  isAdjacentToDoor(door) {
    const dx = Math.abs(this.cipher.x - door.x);
    const dy = Math.abs(this.cipher.y - door.y);
    return (dx + dy) === 1;
  }

  checkChamberComplete() {
    const openedDoors = this.gridController.getOpenedDoors();
    if (openedDoors.length === 0) return;

    for (const door of openedDoors) {
      if (this.cipher.x === door.x && this.cipher.y === door.y) {
        this.onChamberComplete(door);
        return;
      }
    }
  }

  onChamberComplete(door) {
    if (this.chamberComplete) return;
    this.chamberComplete = true;
    this.isTransitioning = true;

    if (this.moveTimer) {
      this.moveTimer.remove();
      this.moveTimer = null;
    }
    this.isMoving = false;

    const chamberId = this.chamberData.id;
    this.stateManager.completeChamber(chamberId);
    this.stateManager.incrementStat('totalMoves', this.gridController.getMoveCount());

    this.audioEngine.playChamberComplete();

    const worldPos = this.gridRenderer.gridToWorld(this.cipher.x, this.cipher.y);
    this.particleManager.burst(worldPos.x, worldPos.y, 0xffffff, 30, 300);

    this.time.delayedCall(800, () => {
      if (!this.scene.isActive()) return;

      if (door.leadsTo) {
        const leadsToZone = door.leadsTo.split('_')[0];
        const leadsToIndex = parseInt(door.leadsTo.split('_chamber')[1]) - 1;

        this.stateManager.unlockChamber(door.leadsTo);

        if (leadsToZone !== this.zoneId) {
          this.transitionToZone(leadsToZone, leadsToIndex);
        } else {
          const getter = CHAMBER_GETTERS[this.zoneId];
          const nextChamber = getter(door.leadsTo);
          if (nextChamber) {
            this.transitionToChamber(leadsToIndex);
          } else {
            this.onGameComplete();
          }
        }
      } else {
        this.onGameComplete();
      }
    });
  }

  transitionToChamber(chamberIndex) {
    this.cameras.main.fadeOut(TIMING.TRANSITION_DURATION / 2, 0, 0, 0);
    this.time.delayedCall(TIMING.TRANSITION_DURATION / 2, () => {
      if (!this.scene.isActive()) return;
      this.scene.stop('HUDScene');
      this.scene.restart({
        zoneId: this.zoneId,
        chamberIndex: chamberIndex,
        fromTransition: true,
      });
    });
  }

  transitionToZone(toZone, toChamberIndex) {
    this.scene.launch('TransitionScene', {
      fromZone: this.zoneId,
      toZone: toZone,
      toChamberIndex: toChamberIndex,
    });

    this.time.delayedCall(TIMING.TRANSITION_DURATION, () => {
      if (!this.scene.isActive()) return;
      this.scene.stop('HUDScene');
      this.scene.stop('TransitionScene');
      this.scene.start('GameScene', {
        zoneId: toZone,
        chamberIndex: toChamberIndex,
        fromTransition: true,
      });
    });
  }

  onGameComplete() {
    this.scene.stop('HUDScene');
    this.scene.stop();
    this.scene.start('TransitionScene', {
      gameComplete: true,
      fromZone: this.zoneId,
    });
  }

  togglePause() {
    if (this.isTransitioning || this.chamberComplete) return;
    this.isPaused = !this.isPaused;
    if (this.isPaused) {
      this.scene.launch('PauseScene');
      this.scene.pause();
    }
  }

  updateHUD() {
    if (this.hudScene && this.hudScene.scene.isActive()) {
      this.hudScene.events.emit('update-hud', {
        cipher: this.cipher,
        moveCount: this.gridController.getMoveCount(),
      });
    }
  }

  update(time, delta) {
    if (this.isPaused || this.isTransitioning) return;

    if (this.gridRenderer) this.gridRenderer.redraw(this.gridController.getGridArray());
    if (this.cipherRenderer) this.cipherRenderer.update(time, delta);
    if (this.symbolRenderer) this.symbolRenderer.update(time, delta);
    if (this.doorRenderer) this.doorRenderer.update(time, delta);
    if (this.particleManager) this.particleManager.update(time, delta);

    if (!this.chamberComplete) {
      this.checkChamberComplete();
    }
  }

  onShutdown() {
    this.cleanupInput();

    if (this.moveTimer) {
      this.moveTimer.remove();
      this.moveTimer = null;
    }

    if (this.audioEngine) this.audioEngine.stopAmbient();

    if (this.gridRenderer) this.gridRenderer.destroy();
    if (this.cipherRenderer) this.cipherRenderer.destroy();
    if (this.symbolRenderer) this.symbolRenderer.destroy();
    if (this.doorRenderer) this.doorRenderer.destroy();
    if (this.particleManager) this.particleManager.destroy();

    this.renderers = {};
  }
}

export default GameScene;
