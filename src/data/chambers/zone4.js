// ──────────────────────────────────────
// Zone 4: Sequence — Chamber definitions
// Requires elements to be collected in strict order
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone4_chamber1: {
        id: 'zone4_chamber1',
        name: 'First Sequence',
        difficulty: 'tutorial',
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
            { x: 2, y: 2, type: 'element', value: 'fire', collected: false, sequence: 1 },
            { x: 4, y: 2, type: 'element', value: 'water', collected: false, sequence: 2 }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'water'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber2'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber2: {
        id: 'zone4_chamber2',
        name: 'Order Matters',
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
            { x: 2, y: 2, type: 'element', value: 'fire', collected: false, sequence: 1 },
            { x: 4, y: 2, type: 'element', value: 'water', collected: false, sequence: 2 },
            { x: 2, y: 4, type: 'element', value: 'wind', collected: false, sequence: 3 }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber3'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber3: {
        id: 'zone4_chamber3',
        name: 'Trinity Sequence',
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
            { x: 2, y: 3, type: 'element', value: 'wind', collected: false, sequence: 1 },
            { x: 3, y: 2, type: 'element', value: 'fire', collected: false, sequence: 2 },
            { x: 4, y: 3, type: 'element', value: 'water', collected: false, sequence: 3 }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['wind', 'fire', 'water'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber4'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber4: {
        id: 'zone4_chamber4',
        name: 'Sequential Maze',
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
            { x: 2, y: 2, type: 'element', value: 'water', collected: false, sequence: 1 },
            { x: 5, y: 1, type: 'element', value: 'fire', collected: false, sequence: 2 },
            { x: 4, y: 5, type: 'element', value: 'wind', collected: false, sequence: 3 }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['water', 'fire', 'wind'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber5'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber5: {
        id: 'zone4_chamber5',
        name: 'Multi-Phase Sequence',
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
            { x: 1, y: 1, type: 'element', value: 'fire', collected: false, sequence: 1 },
            { x: 5, y: 2, type: 'element', value: 'wind', collected: false, sequence: 2 },
            { x: 4, y: 4, type: 'element', value: 'water', collected: false, sequence: 3 },
            { x: 1, y: 5, type: 'element', value: 'fire', collected: false, sequence: 4 }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'wind', 'water', 'fire'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber6'
            }
        ],
        cipherStart: { x: 2, y: 6, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber6: {
        id: 'zone4_chamber6',
        name: 'Strict Sequencing',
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
            { x: 1, y: 1, type: 'element', value: 'wind', collected: false, sequence: 1 },
            { x: 5, y: 1, type: 'element', value: 'water', collected: false, sequence: 2 },
            { x: 4, y: 3, type: 'element', value: 'fire', collected: false, sequence: 3 },
            { x: 2, y: 5, type: 'element', value: 'wind', collected: false, sequence: 4 },
            { x: 5, y: 5, type: 'element', value: 'water', collected: false, sequence: 5 }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['wind', 'water', 'fire', 'wind', 'water'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber7'
            }
        ],
        cipherStart: { x: 2, y: 2, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber7: {
        id: 'zone4_chamber7',
        name: 'Perfect Sequencing',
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
            { x: 2, y: 1, type: 'element', value: 'fire', collected: false, sequence: 1 },
            { x: 4, y: 1, type: 'element', value: 'water', collected: false, sequence: 2 },
            { x: 1, y: 3, type: 'element', value: 'wind', collected: false, sequence: 3 },
            { x: 3, y: 3, type: 'element', value: 'fire', collected: false, sequence: 4 },
            { x: 5, y: 3, type: 'element', value: 'water', collected: false, sequence: 5 },
            { x: 2, y: 5, type: 'element', value: 'wind', collected: false, sequence: 6 }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'water', 'wind', 'fire', 'water', 'wind'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber8'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone4_chamber8: {
        id: 'zone4_chamber8',
        name: 'Master Sequence',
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
            { x: 2, y: 1, type: 'element', value: 'wind', collected: false, sequence: 1 },
            { x: 4, y: 1, type: 'element', value: 'fire', collected: false, sequence: 2 },
            { x: 1, y: 3, type: 'element', value: 'water', collected: false, sequence: 3 },
            { x: 3, y: 3, type: 'element', value: 'wind', collected: false, sequence: 4 },
            { x: 5, y: 3, type: 'element', value: 'fire', collected: false, sequence: 5 },
            { x: 2, y: 5, type: 'element', value: 'water', collected: false, sequence: 6 },
            { x: 4, y: 5, type: 'element', value: 'wind', collected: false, sequence: 7 },
            { x: 5, y: 6, type: 'element', value: 'fire', collected: false, sequence: 8 }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['wind', 'fire', 'water', 'wind', 'fire', 'water', 'wind', 'fire'], sequence: true, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone5_chamber1'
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
