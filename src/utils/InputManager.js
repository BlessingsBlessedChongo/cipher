// ──────────────────────────────────────
// InputManager — Keyboard abstraction
// ──────────────────────────────────────

export class InputManager {
    constructor(scene) {
        this.scene = scene;

        // Movement: up arrow or W
        this.keyUp = scene.input.keyboard.addKey('UP');
        this.keyW = scene.input.keyboard.addKey('W');

        // Movement: down arrow or S
        this.keyDown = scene.input.keyboard.addKey('DOWN');
        this.keyS = scene.input.keyboard.addKey('S');

        // Rotate clockwise: right arrow or D
        this.keyRight = scene.input.keyboard.addKey('RIGHT');
        this.keyD = scene.input.keyboard.addKey('D');

        // Rotate counter-clockwise: left arrow or A
        this.keyLeft = scene.input.keyboard.addKey('LEFT');
        this.keyA = scene.input.keyboard.addKey('A');

        // Reset: R
        this.keyR = scene.input.keyboard.addKey('R');

        // Prevent browser scrolling
        scene.input.keyboard.addCapture([
            'UP', 'DOWN', 'LEFT', 'RIGHT',
            'W', 'A', 'S', 'D', 'R'
        ]);
    }

    getAction() {
        // Check once per frame using JustDown
        if (Phaser.Input.Keyboard.JustDown(this.keyUp) || Phaser.Input.Keyboard.JustDown(this.keyW)) {
            return 'move';
        }
        if (Phaser.Input.Keyboard.JustDown(this.keyRight) || Phaser.Input.Keyboard.JustDown(this.keyD)) {
            return 'rotate_cw';
        }
        if (Phaser.Input.Keyboard.JustDown(this.keyLeft) || Phaser.Input.Keyboard.JustDown(this.keyA)) {
            return 'rotate_ccw';
        }
        if (Phaser.Input.Keyboard.JustDown(this.keyR)) {
            return 'reset';
        }
        // Down arrow / S — we can add backward movement later
        // For now, ignore to keep controls simple
        return null;
    }
}