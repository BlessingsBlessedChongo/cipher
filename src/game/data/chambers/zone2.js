// ──────────────────────────────────────
// Zone 2: Element — Chamber definitions
// Focuses on collecting and combining fire, water, wind elements
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone2_chamber1: {
        id: 'zone2_chamber1',
        name: 'First Flame',
        difficulty: 'tutorial',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 5, y: 2, type: 'element', value: 'fire', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber2'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber2: {
        id: 'zone2_chamber2',
        name: 'Twin Elements',
        difficulty: 'easy',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 2, y: 2, type: 'element', value: 'fire', collected: false },
            { x: 4, y: 2, type: 'element', value: 'water', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'water'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber3'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber3: {
        id: 'zone2_chamber3',
        name: 'Trinity Path',
        difficulty: 'easy',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 1, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 0, 1],
            [1, 0, 0, 1, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 2, y: 3, type: 'element', value: 'fire', collected: false },
            { x: 3, y: 2, type: 'element', value: 'water', collected: false },
            { x: 4, y: 3, type: 'element', value: 'wind', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber4'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber4: {
        id: 'zone2_chamber4',
        name: 'Winding Corridors',
        difficulty: 'medium',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 1],
            [1, 0, 1, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 2, y: 2, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 1, type: 'element', value: 'water', collected: false },
            { x: 4, y: 5, type: 'element', value: 'wind', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber5'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber5: {
        id: 'zone2_chamber5',
        name: 'Scattered Elements',
        difficulty: 'medium',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 1, 0, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 0, 1, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 1, y: 1, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 2, type: 'element', value: 'water', collected: false },
            { x: 4, y: 4, type: 'element', value: 'wind', collected: false },
            { x: 1, y: 5, type: 'element', value: 'fire', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber6'
            }
        ],
        cipherStart: { x: 2, y: 6, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber6: {
        id: 'zone2_chamber6',
        name: 'Elemental Maze',
        difficulty: 'hard',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 0, 1, 0, 0, 1],
            [1, 1, 1, 0, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 1, 1, 0, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 1, y: 1, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 1, type: 'element', value: 'water', collected: false },
            { x: 4, y: 3, type: 'element', value: 'wind', collected: false },
            { x: 2, y: 5, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 5, type: 'element', value: 'water', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'water', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber7'
            }
        ],
        cipherStart: { x: 2, y: 2, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber7: {
        id: 'zone2_chamber7',
        name: 'Convergence',
        difficulty: 'hard',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 1, 0, 1, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 1, 0, 1, 0, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 0, 1, 0, 1, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 2, y: 1, type: 'element', value: 'fire', collected: false },
            { x: 4, y: 1, type: 'element', value: 'water', collected: false },
            { x: 1, y: 3, type: 'element', value: 'wind', collected: false },
            { x: 3, y: 3, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 3, type: 'element', value: 'water', collected: false },
            { x: 2, y: 5, type: 'element', value: 'wind', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'water', 'wind', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber8'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone2_chamber8: {
        id: 'zone2_chamber8',
        name: 'Elemental Harmony',
        difficulty: 'expert',
        grid: [
            [1, 1, 1, 1, 1, 1, 1, 1],
            [1, 0, 0, 1, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 1, 0, 1, 1, 0, 1, 1],
            [1, 0, 0, 0, 0, 0, 0, 1],
            [1, 0, 1, 1, 1, 1, 0, 1],
            [1, 1, 1, 1, 1, 1, 1, 1]
        ],
        symbols: [
            { x: 2, y: 1, type: 'element', value: 'fire', collected: false },
            { x: 4, y: 1, type: 'element', value: 'water', collected: false },
            { x: 1, y: 3, type: 'element', value: 'wind', collected: false },
            { x: 3, y: 3, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 3, type: 'element', value: 'water', collected: false },
            { x: 2, y: 5, type: 'element', value: 'wind', collected: false },
            { x: 4, y: 5, type: 'element', value: 'fire', collected: false },
            { x: 5, y: 6, type: 'element', value: 'water', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'fire', 'fire', 'water', 'water', 'water', 'wind', 'wind'], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber1'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    }
};

export function getChamber(id) {
    return chambers[id] || null;
}

export function getAllChambers() {
    return chambers;
}
