// ──────────────────────────────────────
// Zone 1: Form — Chamber definitions
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone1_chamber1: {
        id: 'zone1_chamber1',
        grid: [
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
            [0, 0, 0, 0, 0, 0, 0, 0],
        ],
        symbols: [
            { x: 4, y: 3, type: 'element', value: 'fire', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { elements: ['fire'] },
                opened: false,
                leadsTo: 'zone1_chamber2'
            }
        ],
        cipherStart: {
            x: 1, y: 3,
            shape: 'square',
            facing: 'east',
            elements: []
        }
    }
};

export function getChamber(id) {
    return chambers[id] || null;
}

export function getAllChambers() {
    return chambers;
}