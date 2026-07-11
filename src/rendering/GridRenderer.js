// ──────────────────────────────────────
// GridRenderer — Draw grid, walls, symbols, doors
// ──────────────────────────────────────

export class GridRenderer {
    constructor(scene, tileSize, offsetX, offsetY) {
        this.scene = scene;
        this.tileSize = tileSize;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
        this.graphics = scene.add.graphics();
    }

    draw(grid) {
        this.graphics.clear();

        const rows = grid.length;
        const cols = grid[0].length;

        for (let row = 0; row < rows; row++) {
            for (let col = 0; col < cols; col++) {
                const x = this.offsetX + col * this.tileSize;
                const y = this.offsetY + row * this.tileSize;
                const padding = 2;

                if (grid[row][col] === 1) {
                    // Wall
                    this.graphics.fillStyle(0x333344, 1);
                    this.graphics.fillRect(x + padding, y + padding, this.tileSize - padding * 2, this.tileSize - padding * 2);
                } else {
                    // Empty floor
                    this.graphics.fillStyle(0x1a1a1a, 1);
                    this.graphics.fillRect(x + padding, y + padding, this.tileSize - padding * 2, this.tileSize - padding * 2);
                }

                // Grid lines
                this.graphics.lineStyle(1, 0x2a2a2a, 0.3);
                this.graphics.strokeRect(x, y, this.tileSize, this.tileSize);
            }
        }
    }

    drawSymbols(symbols) {
        for (let sym of symbols) {
            if (sym.collected) continue;
            const cx = this.offsetX + sym.x * this.tileSize + this.tileSize / 2;
            const cy = this.offsetY + sym.y * this.tileSize + this.tileSize / 2;

            if (sym.type === 'element') {
                this.drawElementSymbol(sym.value, cx, cy);
            } else if (sym.type === 'shape') {
                this.drawShapeSymbol(sym.value, cx, cy);
            }
        }
    }

    drawElementSymbol(value, cx, cy) {
        const colors = {
            fire: { outer: 0xff4400, inner: 0xffaa00 },
            water: { outer: 0x0066ff, inner: 0x00ccff },
            wind:  { outer: 0xaaaaaa, inner: 0xffffff },
        };
        const c = colors[value] || colors.fire;

        this.graphics.fillStyle(c.outer, 1);
        this.graphics.fillCircle(cx, cy, 20);
        this.graphics.fillStyle(c.inner, 0.6);
        this.graphics.fillCircle(cx, cy, 12);
    }

    drawShapeSymbol(value, cx, cy) {
        this.graphics.fillStyle(0x888888, 0.8);
        if (value === 'triangle') {
            this.graphics.fillTriangle(cx, cy - 18, cx - 16, cy + 14, cx + 16, cy + 14);
        } else if (value === 'square') {
            this.graphics.fillRect(cx - 16, cy - 16, 32, 32);
        } else if (value === 'circle') {
            this.graphics.fillCircle(cx, cy, 17);
        }
    }

    drawDoors(doors) {
        for (let door of doors) {
            const x = this.offsetX + door.x * this.tileSize;
            const y = this.offsetY + door.y * this.tileSize;
            const padding = 10;

            if (door.opened) {
                this.graphics.fillStyle(0x44ff88, 0.3);
                this.graphics.fillRect(x + padding, y + padding, this.tileSize - padding * 2, this.tileSize - padding * 2);
            } else {
                this.graphics.fillStyle(0x8844aa, 0.8);
                this.graphics.fillRect(x + padding, y + padding, this.tileSize - padding * 2, this.tileSize - padding * 2);
                // Lock dot
                this.graphics.fillStyle(0xffffff, 0.7);
                this.graphics.fillCircle(x + this.tileSize / 2, y + this.tileSize / 2, 6);
            }
        }
    }
}