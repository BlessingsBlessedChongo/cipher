// ──────────────────────────────────────
// Zone 3: Negation — Chamber definitions
// Introduces NOT logic and inverse mechanics
// Grid: 0 = empty, 1 = wall
// ──────────────────────────────────────

const chambers = {
    zone3_chamber1: {
        id: 'zone3_chamber1',
        name: 'First Negation',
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
                requires: { shape: 'square', elements: [], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber2'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire'] }
    },

    zone3_chamber2: {
        id: 'zone3_chamber2',
        name: 'Logic Inverse',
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
                requires: { shape: 'square', elements: ['wind'], negation: false, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber3'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water'] }
    },

    zone3_chamber3: {
        id: 'zone3_chamber3',
        name: 'Dual Negation',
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
                requires: { shape: 'square', elements: ['wind'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber4'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone3_chamber4: {
        id: 'zone3_chamber4',
        name: 'Negated Maze',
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
            { x: 5, y: 1, type: 'element', value: 'water', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['wind'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber5'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone3_chamber5: {
        id: 'zone3_chamber5',
        name: 'Complex Inversions',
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
            { x: 5, y: 2, type: 'element', value: 'fire', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber6'
            }
        ],
        cipherStart: { x: 2, y: 6, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone3_chamber6: {
        id: 'zone3_chamber6',
        name: 'Paradoxical Logic',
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
            { x: 5, y: 1, type: 'element', value: 'water', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['wind'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber7'
            }
        ],
        cipherStart: { x: 2, y: 2, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone3_chamber7: {
        id: 'zone3_chamber7',
        name: 'Inversion Convergence',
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
            { x: 3, y: 3, type: 'element', value: 'wind', collected: false }
        ],
        doors: [
            {
                x: 6, y: 5,
                requires: { shape: 'square', elements: ['fire', 'water'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone3_chamber8'
            }
        ],
        cipherStart: { x: 1, y: 1, shape: 'square', facing: 'east', elements: ['fire', 'water', 'wind'] }
    },

    zone3_chamber8: {
        id: 'zone3_chamber8',
        name: 'Master Negation',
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
            { x: 1, y: 3, type: 'element', value: 'wind', collected: false }
        ],
        doors: [
            {
                x: 6, y: 3,
                requires: { shape: 'square', elements: ['fire', 'water', 'wind'], negation: true, sequence: false, bifurcated: false },
                opened: false,
                leadsTo: 'zone4_chamber1'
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
