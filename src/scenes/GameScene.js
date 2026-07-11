// ──────────────────────────────────────
// GameScene — Main gameplay
// ──────────────────────────────────────

import { GridController } from '../core/GridController.js';
import { GridRenderer } from '../rendering/GridRenderer.js';
import { CipherRenderer } from '../rendering/CipherRenderer.js';
import { EffectsManager } from '../rendering/EffectsManager.js';
import { InputManager } from '../utils/InputManager.js';
import { getChamber } from '../data/chambers/zone1.js';

const TILE_SIZE = 80;
const GRID_OFFSET_X = 80;
const GRID_OFFSET_Y = 60;

export class GameScene extends Phaser.Scene {
    constructor() {
        super({ key: 'GameScene' });
    }

    create() {
        // Load first chamber
        this.currentChamberId = 'zone1_chamber1';
        this.gridController = new GridController(getChamber(this.currentChamberId));
        this.gridRenderer = new GridRenderer(this, TILE_SIZE, GRID_OFFSET_X, GRID_OFFSET_Y);
        this.cipherRenderer = new CipherRenderer(this, TILE_SIZE, GRID_OFFSET_X, GRID_OFFSET_Y);
        this.effects = new EffectsManager(this);
        this.inputManager = new InputManager(this);

        // Status text
        this.statusText = this.add.text(GRID_OFFSET_X, GRID_OFFSET_Y - 30, '', {
            fontFamily: 'monospace',
            fontSize: '14px',
            color: '#777777'
        });

        this.drawAll();
        this.updateStatus();
    }

    update() {
        const action = this.inputManager.getAction();

        if (action === 'move') {
            const result = this.gridController.move();
            this.handleMoveResult(result);
        } else if (action === 'rotate_cw') {
            this.gridController.rotateCipher(90);
            this.effects.rotateFeedback();
            this.drawAll();
        } else if (action === 'rotate_ccw') {
            this.gridController.rotateCipher(-90);
            this.effects.rotateFeedback();
            this.drawAll();
        } else if (action === 'reset') {
            this.resetChamber();
        }
    }

    handleMoveResult(result) {
        this.drawAll();
        this.updateStatus();

        if (result.success) {
            this.effects.moveFeedback();
            if (result.collected) {
                this.effects.collectFeedback();
            }
            if (result.unlocked) {
                this.effects.unlockFeedback();
                this.showCompleteMessage();
            }
        } else if (result.reason === 'wall' || result.reason === 'bounds') {
            this.effects.bumpFeedback();
        } else if (result.reason === 'locked') {
            this.effects.bumpFeedback();
            // Could add a "locked" sound here
        }
    }

    resetChamber() {
        this.gridController = new GridController(getChamber(this.currentChamberId));
        this.drawAll();
        this.updateStatus();
    }

    showCompleteMessage() {
        const cx = GRID_OFFSET_X + (this.gridController.grid[0].length * TILE_SIZE) / 2;
        const cy = GRID_OFFSET_Y + (this.gridController.grid.length * TILE_SIZE) / 2;
        this.add.text(cx, cy, 'CHAMBER COMPLETE', {
            fontFamily: 'monospace',
            fontSize: '28px',
            color: '#ffffff',
            backgroundColor: '#000000',
            padding: { x: 20, y: 10 }
        }).setOrigin(0.5);
    }

    drawAll() {
        this.gridRenderer.draw(this.gridController.grid);
        this.gridRenderer.drawSymbols(this.gridController.symbols);
        this.gridRenderer.drawDoors(this.gridController.doors);
        this.cipherRenderer.draw(this.gridController.cipher);
    }

    updateStatus() {
        const c = this.gridController;
        const totalSymbols = c.symbols.length;
        const collected = c.symbols.filter(s => s.collected).length;
        this.statusText.setText(
            `Moves: ${c.moveCount}  |  Form: ${c.cipher.shape}  |  Elements: [${c.cipher.elements.join(', ') || 'none'}]  |  Facing: ${c.cipher.facing}  |  Symbols: ${collected}/${totalSymbols}  |  [R] Reset`
        );
    }
}