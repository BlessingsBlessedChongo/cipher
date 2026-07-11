// ──────────────────────────────────────
// GLOBAL CONSTANTS & CONFIGURATION
// ──────────────────────────────────────

export const TILE_SIZE = 80;
export const GRID_WIDTH = 8;
export const GRID_HEIGHT = 8;

// Game states
export const GAME_STATES = {
    MENU: 'menu',
    GAME: 'game',
    PAUSED: 'paused',
    CHAMBER_COMPLETE: 'chamber_complete',
    ZONE_COMPLETE: 'zone_complete',
    GAME_COMPLETE: 'game_complete'
};

// Cipher shapes (Form mechanic)
export const SHAPES = {
    SQUARE: 'square',
    CIRCLE: 'circle',
    TRIANGLE: 'triangle',
    STAR: 'star',
    HEXAGON: 'hexagon'
};

// Elements (Element mechanic)
export const ELEMENTS = {
    FIRE: 'fire',
    WATER: 'water',
    WIND: 'wind'
};

// Directions
export const DIRECTIONS = {
    NORTH: 'north',
    SOUTH: 'south',
    EAST: 'east',
    WEST: 'west'
};

// Door requirement schema
export const DOOR_REQUIREMENTS = {
    shape: null,           // Required shape (or null for any)
    elements: [],          // Array of required elements
    sequence: false,       // Requires sequence mechanic
    negation: false,       // Requires negation mechanic
    bifurcated: false      // Requires bifurcation mechanic
};

// ──────────────────────────────────────
// ZONE COLOR PALETTES
// ──────────────────────────────────────

export const ZONE_COLORS = {
    zone1: {
        name: 'Form',
        primary: 0xD4A574,      // Earthy amber
        secondary: 0xC19A6B,    // Sand
        accent: 0x8B7355,       // Stone
        dark: 0x3E2723,         // Deep brown
        light: 0xF5DEB3         // Wheat
    },
    zone2: {
        name: 'Element',
        primary: 0xFF6B35,      // Fiery orange
        secondary: 0x004E89,    // Deep water blue
        accent: 0xFFA500,       // Bright orange
        dark: 0x1A1A2E,         // Very dark blue
        light: 0xFFD700         // Gold
    },
    zone3: {
        name: 'Negation',
        primary: 0xC0C0C0,      // Silver
        secondary: 0x808080,    // Cool gray
        accent: 0xA9A9A9,       // Dark gray
        dark: 0x2F4F4F,         // Dark slate
        light: 0xF0F8FF         // Alice blue
    },
    zone4: {
        name: 'Sequence',
        primary: 0x8B4513,      // Saddle brown
        secondary: 0xCD853F,    // Peru
        accent: 0xDEB887,       // Burlywood
        dark: 0x3E2723,         // Deep brown
        light: 0xFFE4B5         // Moccasin
    },
    zone5: {
        name: 'Paradox',
        primary: 0x663399,      // Deep violet
        secondary: 0xFFD700,    // Radiant gold
        accent: 0x9932CC,       // Dark orchid
        dark: 0x1A0033,         // Very deep violet
        light: 0xEE82EE         // Violet
    }
};

// ──────────────────────────────────────
// DIFFICULTY PROGRESSION
// ──────────────────────────────────────

export const DIFFICULTY_LEVELS = {
    TUTORIAL: 'tutorial',
    EASY: 'easy',
    MEDIUM: 'medium',
    HARD: 'hard',
    EXPERT: 'expert'
};

// ──────────────────────────────────────
// ANIMATIONS & TIMING
// ──────────────────────────────────────

export const TIMING = {
    MOVE_DURATION: 200,           // ms for one tile movement
    ROTATION_DURATION: 150,       // ms for shape rotation
    ELEMENT_ABSORB_DURATION: 300, // ms for absorbing element
    DOOR_UNLOCK_DURATION: 500,    // ms for door opening
    TRANSITION_DURATION: 800,     // ms for scene transitions
    BIFURCATE_DURATION: 400       // ms for bifurcation split
};

// ──────────────────────────────────────
// ZONE PROGRESSION
// ──────────────────────────────────────

export const ZONES = {
    zone1: {
        id: 'zone1',
        name: 'Form',
        description: 'Master the art of Shape. Navigate grids with different forms.',
        color: ZONE_COLORS.zone1,
        mechanic: 'shape',
        chambersCount: 8
    },
    zone2: {
        id: 'zone2',
        name: 'Element',
        description: 'Harness the power of Fire, Water, and Wind.',
        color: ZONE_COLORS.zone2,
        mechanic: 'elements',
        chambersCount: 8
    },
    zone3: {
        id: 'zone3',
        name: 'Negation',
        description: 'Learn to inverse properties with Negation logic.',
        color: ZONE_COLORS.zone3,
        mechanic: 'negation',
        chambersCount: 8
    },
    zone4: {
        id: 'zone4',
        name: 'Sequence',
        description: 'Understand the order of operations through Sequence.',
        color: ZONE_COLORS.zone4,
        mechanic: 'sequence',
        chambersCount: 8
    },
    zone5: {
        id: 'zone5',
        name: 'Paradox',
        description: 'Transcend reality through Bifurcation and Paradox.',
        color: ZONE_COLORS.zone5,
        mechanic: 'bifurcation',
        chambersCount: 8
    }
};

export const TOTAL_CHAMBERS = 40;
