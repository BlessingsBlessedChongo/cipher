// ──────────────────────────────────────
// CipherRenderer — Draw the player entity
// ──────────────────────────────────────

export class CipherRenderer {
    constructor(scene, tileSize, offsetX, offsetY) {
        this.scene = scene;
        this.tileSize = tileSize;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
        this.graphics = scene.add.graphics();
    }

    draw(cipher) {
        const cx = this.offsetX + cipher.x * this.tileSize + this.tileSize / 2;
        const cy = this.offsetY + cipher.y * this.tileSize + this.tileSize / 2;

        // Draw shape
        this.graphics.fillStyle(this.getShapeColor(cipher), 1);

        if (cipher.shape === 'square') {
            this.graphics.fillRect(cx - 18, cy - 18, 36, 36);
        } else if (cipher.shape === 'triangle') {
            this.graphics.fillTriangle(cx, cy - 20, cx - 18, cy + 16, cx + 18, cy + 16);
        } else if (cipher.shape === 'circle') {
            this.graphics.fillCircle(cx, cy, 19);
        }

        // Element overlay
        if (cipher.elements.includes('fire')) {
            this.graphics.fillStyle(0xff6600, 0.4);
            if (cipher.shape === 'square') this.graphics.fillRect(cx - 10, cy - 10, 20, 20);
            else this.graphics.fillCircle(cx, cy, 10);
        }
        if (cipher.elements.includes('water')) {
            this.graphics.fillStyle(0x0066ff, 0.4);
            if (cipher.shape === 'square') this.graphics.fillRect(cx - 6, cy - 6, 12, 12);
            else this.graphics.fillCircle(cx, cy, 7);
        }

        // Direction indicator
        const dirs = { north: [0, -30], south: [0, 30], east: [30, 0], west: [-30, 0] };
        const [dx, dy] = dirs[cipher.facing] || [30, 0];
        this.graphics.fillStyle(0xffffff, 0.7);
        this.graphics.fillCircle(cx + dx, cy + dy, 5);
    }

    getShapeColor(cipher) {
        // Base color by shape
        const baseColors = {
            square: 0xffffff,
            triangle: 0xffffff,
            circle: 0xffffff,
        };
        return baseColors[cipher.shape] || 0xffffff;
    }
}