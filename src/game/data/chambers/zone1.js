// ──────────────────────────────────────
// Zone 1: Form — Chamber definitions
// Focuses on shape-based navigation
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone1_chamber1: {
        id: 'zone1_chamber1',
        name: 'First Steps',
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
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber2'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber2: {
        id: 'zone1_chamber2',
        name: 'Navigation',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber3'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber3: {
        id: 'zone1_chamber3',
        name: 'Form Recognition',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber4'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber4: {
        id: 'zone1_chamber4',
        name: 'Constrained Paths',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber5'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber5: {
        id: 'zone1_chamber5',
        name: 'Spatial Reasoning',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber6'
            }
        ],
        cipherStart: { x: 2, y: 6, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber6: {
        id: 'zone1_chamber6',
        name: 'Complex Navigation',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber7'
            }
        ],
        cipherStart: { x: 2, y: 2, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber7: {
        id: 'zone1_chamber7',
        name: 'Form Mastery',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone1_chamber8'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: [] }
    },

    zone1_chamber8: {
        id: 'zone1_chamber8',
        name: 'Form Complete',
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
        symbols: [],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: [], sequence: false, negation: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone2_chamber1'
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
