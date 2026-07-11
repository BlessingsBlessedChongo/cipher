// ──────────────────────────────────────
// Zone 5: Paradox — Chamber definitions
// Introduces bifurcation mechanic (split and mirror)
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone5_chamber1: {
        id: 'zone5_chamber1',
        name: 'First Split',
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
            { x: 5, y: 2, type: 'element', value: 'fire', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: [], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber2'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber2: {
        id: 'zone5_chamber2',
        name: 'Dual Paths',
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
                requires: { shape: 'square', elements: ['fire', 'water'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber3'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber3: {
        id: 'zone5_chamber3',
        name: 'Mirror Maze',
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
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber4'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber4: {
        id: 'zone5_chamber4',
        name: 'Bifurcated Corridors',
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
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber5'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber5: {
        id: 'zone5_chamber5',
        name: 'Reflected Elements',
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
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber6'
            }
        ],
        cipherStart: { x: 2, y: 6, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber6: {
        id: 'zone5_chamber6',
        name: 'Paradox Synchrony',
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
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'water', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber7'
            }
        ],
        cipherStart: { x: 2, y: 2, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber7: {
        id: 'zone5_chamber7',
        name: 'Twin Realities',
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
                requires: { shape: 'square', elements: ['fire', 'fire', 'water', 'water', 'wind', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: 'zone5_chamber8'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone5_chamber8: {
        id: 'zone5_chamber8',
        name: 'Ultimate Paradox',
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
                requires: { shape: 'square', elements: ['fire', 'fire', 'fire', 'water', 'water', 'water', 'wind', 'wind'], bifurcated: true, sequence: false, negation: false },
                opened: false,
                leadsTo: null
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    }
};

export function getChamber(id) {
    return chambers[id] || null;
}

export function getAllChambers() {
    return chambers;
}
