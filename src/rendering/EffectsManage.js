// ──────────────────────────────────────
// EffectsManager — Screen shake, flash, particles
// ──────────────────────────────────────

export class EffectsManager {
    constructor(scene) {
        this.scene = scene;
    }

    moveFeedback() {
        this.scene.cameras.main.shake(50, 0.002);
    }

    bumpFeedback() {
        this.scene.cameras.main.shake(80, 0.005);
    }

    rotateFeedback() {
        // Subtle pulse — no shake, just a visual tick
        // Will add sound hook here later
    }

    collectFeedback() {
        this.scene.cameras.main.shake(100, 0.005);
        this.scene.cameras.main.flash(200, 255, 220, 120);
    }

    unlockFeedback() {
        this.scene.cameras.main.shake(150, 0.008);
        this.scene.cameras.main.flash(300, 120, 100, 255);
    }

    transitionFeedback() {
        this.scene.cameras.main.fade(500, 0, 0, 0);
    }
}