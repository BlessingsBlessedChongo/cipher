// ──────────────────────────────────────
// GridController — Game logic
// ──────────────────────────────────────

export class GridController {
    constructor(chamberData) {
        this.grid = chamberData.grid;
        this.cipher = { ...chamberData.cipherStart, elements: [...chamberData.cipherStart.elements] };
        this.symbols = chamberData.symbols.map(s => ({ ...s }));
        this.doors = chamberData.doors.map(d => ({ ...d, opened: d.opened || false }));
        this.moveCount = 0;
        this.chamberComplete = false;
        this.width = this.grid[0].length;
        this.height = this.grid.length;
    }

    move() {
        if (this.chamberComplete) return { success: false, reason: 'complete' };

        const target = this.getTargetCell();

        // Bounds check
        if (target.x < 0 || target.x >= this.width || target.y < 0 || target.y >= this.height) {
            return { success: false, reason: 'bounds' };
        }

        // Wall check
        if (this.grid[target.y][target.x] === 1) {
            return { success: false, reason: 'wall' };
        }

        // Move cipher
        this.cipher.x = target.x;
        this.cipher.y = target.y;
        this.moveCount++;

        // Check symbol collection
        const collected = this.checkSymbolCollection();

        // Check door
        const unlocked = this.checkDoor();

        return {
            success: true,
            collected: collected,
            unlocked: unlocked
        };
    }

    getTargetCell() {
        switch (this.cipher.facing) {
            case 'north': return { x: this.cipher.x, y: this.cipher.y - 1 };
            case 'south': return { x: this.cipher.x, y: this.cipher.y + 1 };
            case 'east':  return { x: this.cipher.x + 1, y: this.cipher.y };
            case 'west':  return { x: this.cipher.x - 1, y: this.cipher.y };
            default: return { x: this.cipher.x, y: this.cipher.y };
        }
    }

    rotateCipher(degrees) {
        const dirs = ['north', 'east', 'south', 'west'];
        const currentIndex = dirs.indexOf(this.cipher.facing);
        const steps = degrees / 90;
        const newIndex = (currentIndex + steps + 4) % 4;
        this.cipher.facing = dirs[newIndex];
    }

    checkSymbolCollection() {
        let collected = false;
        for (let sym of this.symbols) {
            if (!sym.collected && sym.x === this.cipher.x && sym.y === this.cipher.y) {
                sym.collected = true;
                if (sym.type === 'shape') {
                    this.cipher.shape = sym.value;
                } else if (sym.type === 'element') {
                    this.cipher.elements.push(sym.value);
                }
                collected = true;
            }
        }
        return collected;
    }

    checkDoor() {
        for (let door of this.doors) {
            if (!door.opened && door.x === this.cipher.x && door.y === this.cipher.y) {
                if (this.evaluateCondition(door.requires)) {
                    door.opened = true;
                    this.chamberComplete = true;
                    return true;
                } else {
                    // Door is locked — should we block movement?
                    // For now, let the player step on it but nothing happens
                    // More interesting: bounce them back
                }
            }
        }
        return false;
    }

    evaluateCondition(requires) {
        // Shape check
        if (requires.shape && this.cipher.shape !== requires.shape) {
            if (!requires.negation) return false;
        }

        // Element check
        if (requires.elements) {
            if (requires.sequence) {
                // Elements must appear in cipher.elements in exact order
                if (!this.isSubsequence(requires.elements, this.cipher.elements)) return false;
            } else {
                // All required elements must be present
                if (!requires.elements.every(e => this.cipher.elements.includes(e))) return false;
            }
        }

        // Negation override
        if (requires.negation) {
            if (requires.shape && this.cipher.shape === requires.shape) return false;
            if (requires.elements && requires.elements.some(e => this.cipher.elements.includes(e))) return false;
        }

        return true;
    }

    isSubsequence(sub, full) {
        let subIdx = 0;
        for (let item of full) {
            if (item === sub[subIdx]) subIdx++;
            if (subIdx === sub.length) return true;
        }
        return false;
    }
}