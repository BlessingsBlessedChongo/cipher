// ──────────────────────────────────────
// Cipher — Player entity state class
// (Currently used as a plain object in GridController.
//  This file exists for future expansion.)
// ──────────────────────────────────────

export class Cipher {
    constructor(x, y, shape, facing, elements = []) {
        this.x = x;
        this.y = y;
        this.shape = shape;
        this.facing = facing;
        this.elements = elements;
    }

    clone() {
        return new Cipher(this.x, this.y, this.shape, this.facing, [...this.elements]);
    }
}