# Cipher: A Minimalist 2D Grid Puzzle Game

**Cipher** is a textless, minimalist puzzle game built with Phaser 3 that explores abstract concepts through spatial logic. Players guide a shape-shifting cipher through 40 interconnected chambers across 5 progressive zones, each introducing new mechanical concepts through gameplay.

## Overview

Cipher is a pure puzzle experience with no dialogue, UI text, or narrative exposition. All mechanics are taught through interactive chambers with clean visual language and elegant constraint systems.

**Platform:** Web (ES6 modules, runs directly via `index.html`)  
**Engine:** Phaser 3.60+  
**Total Chambers:** 40 (8 per zone)  
**Difficulty Curve:** 5 progressive zones × 5 difficulty tiers

---

## The 5 Zones

### Zone 1: Form
**Mechanic:** Shape Identity  
**Color Palette:** Earthy ambers, sands, stones  
**Concept:** The cipher learns its form and begins simple shape-based navigation.

- **Chamber 1:** First Steps – Learn to move (8 moves)
- **Chamber 2:** Shape Doors – First locked door requiring specific shape
- **Chamber 3:** Form Recognition – Multiple shapes, selective doors
- **Chamber 4:** Constrained Paths – Limited movement corridors
- **Chamber 5:** Multi-Form Puzzles – Collect shapes to unlock
- **Chamber 6:** Spatial Reasoning – Navigate complex form requirements
- **Chamber 7:** Form Mastery – Optimize shape collection
- **Chamber 8:** Zone Complete – Final form challenge

### Zone 2: Element
**Mechanic:** Element Collection & Combination  
**Color Palette:** Fiery oranges, deep water blues, accents  
**Concept:** Introduce Fire, Water, and Wind as collectible elements; doors require specific element combinations.

- **Chamber 1:** First Flame – Collect single element
- **Chamber 2:** Twin Elements – Collect two different elements
- **Chamber 3:** Trinity Path – Three elements, optimal routing
- **Chamber 4:** Winding Corridors – Maze-like navigation with scattered elements
- **Chamber 5:** Scattered Elements – Multiple instances of same element
- **Chamber 6:** Elemental Maze – Complex pathing, 5 elements
- **Chamber 7:** Convergence – 6 elements, intricate layout
- **Chamber 8:** Elemental Harmony – Master combination: 3 fire, 3 water, 2 wind

### Zone 3: Negation
**Mechanic:** Inverse Logic & NOT Operations  
**Color Palette:** Silvers, cool grays, inverted properties  
**Concept:** Doors now use negation logic ("NOT Fire" means "open without Fire"). Player starts with all elements and must discharge them strategically.

- **Chamber 1:** First Negation – Start with fire, open door by having NO fire
- **Chamber 2:** Logic Inverse – Negation of dual elements
- **Chamber 3:** Dual Negation – Triple element negation
- **Chamber 4:** Negated Maze – Start with triple elements, navigate with negation logic
- **Chamber 5:** Complex Inversions – Selective element release required
- **Chamber 6:** Paradoxical Logic – Multiple negation constraints
- **Chamber 7:** Inversion Convergence – Precise element management
- **Chamber 8:** Master Negation – Ultimate negation puzzle

### Zone 4: Sequence
**Mechanic:** Ordered Collection (Sequence Lock)  
**Color Palette:** Tempered time-motifs, pulsing tones (browns, golds)  
**Concept:** Elements must be collected in strict sequential order. Door reads "Collect Fire → Water → Wind" (in that order, or fails).

- **Chamber 1:** First Sequence – Two elements in order
- **Chamber 2:** Order Matters – Three elements, strict sequence
- **Chamber 3:** Trinity Sequence – Different order requirement
- **Chamber 4:** Sequential Maze – Elements placed far apart, routing challenge
- **Chamber 5:** Multi-Phase Sequence – 4 elements including repeated type
- **Chamber 6:** Strict Sequencing – 5 elements, tight spacing
- **Chamber 7:** Perfect Sequencing – 6 elements, complex maze
- **Chamber 8:** Master Sequence – 8 elements, intricate sequence

### Zone 5: Paradox
**Mechanic:** Bifurcation & Mirror Realities  
**Color Palette:** Deep violets, radiant golds  
**Concept:** The ultimate challenge. Player can split into two entities that move in mirror sync. Both must cooperate to solve chambers requiring simultaneous presence or complex coordination.

- **Chamber 1:** First Split – Bifurcate and reach goal
- **Chamber 2:** Dual Paths – Two entities coordinate
- **Chamber 3:** Mirror Maze – Synchronized movement
- **Chamber 4:** Bifurcated Corridors – Complex path requiring split strategy
- **Chamber 5:** Reflected Elements – Elements collected by both entities
- **Chamber 6:** Paradox Synchrony – 5 elements across two entities
- **Chamber 7:** Twin Realities – 6 elements, deep coordination
- **Chamber 8:** Ultimate Paradox – 8 elements, final bifurcated challenge → **GAME COMPLETE**

---

## Game Mechanics

### Core Mechanics

**Movement**
- Arrow keys or WASD to move in cardinal directions
- Smooth tile-based movement (200ms per tile)

**Cipher Form**
- Player character has a Shape (Square, Circle, Triangle, Star, Hexagon)
- Shape determines which doors can be opened
- Shape remains constant throughout gameplay

**Element System**
- Three core elements: Fire, Water, Wind
- Elements are collected by moving over them
- Multiple instances of same element can be carried
- Each element occupies a "slot" in the cipher's inventory

**Doors & Requirements**
```javascript
{
  shape: 'square',              // Requires specific shape (or null for any)
  elements: ['fire', 'water'],  // Requires specific elements
  sequence: true,               // Elements must be in this order
  negation: false,              // Door opens WITHOUT these elements
  bifurcated: false             // Requires both entities present
}
```

### Progressive Mechanics

| Zone | Primary Mechanic | Complexity |
|------|------------------|-----------|
| 1    | Form            | Identity & recognition |
| 2    | Elements        | Collection & combination |
| 3    | Negation        | Inverse logic |
| 4    | Sequence        | Ordered constraints |
| 5    | Bifurcation     | Dual-entity coordination |

---

## File Structure

```
cipher/
├── index.html                    # Entry point, canvas setup, Phaser CDN
├── src/
│   ├── main.js                   # Game initialization & scene orchestration
│   ├── core/
│   │   ├── Cipher.js             # Player entity & state
│   │   ├── GridController.js     # Movement & grid collision
│   │   ├── StateManager.js       # Game state machine
│   │   └── ConditionEvaluator.js # Door requirement evaluation
│   ├── data/
│   │   ├── globals.js            # Constants, colors, configs (172 lines)
│   │   └── chambers/
│   │       ├── zone1.js          # 8 Form chambers (50 lines each)
│   │       ├── zone2.js          # 8 Element chambers (270 lines)
│   │       ├── zone3.js          # 8 Negation chambers (250 lines)
│   │       ├── zone4.js          # 8 Sequence chambers (270 lines)
│   │       └── zone5.js          # 8 Paradox chambers (270 lines)
│   ├── entities/
│   │   ├── Cipher.js             # Player sprite & state
│   │   ├── Symbol.js             # Elements/pickups
│   │   ├── Door.js               # Exit doors with requirements
│   │   └── Wall.js               # Static walls
│   ├── rendering/
│   │   ├── GridRenderer.js       # Grid & tile rendering
│   │   ├── CipherRenderer.js     # Player sprite
│   │   └── EffectsManager.js     # Animations & particles
│   ├── scenes/
│   │   ├── BootScene.js          # Asset loading
│   │   ├── MenuScene.js          # Title & zone select
│   │   ├── GameScene.js          # Main puzzle gameplay
│   │   ├── HUDScene.js           # Overlay UI
│   │   ├── TransitionScene.js    # Zone/chamber transitions
│   │   └── CreditsScene.js       # End credits
│   └── utils/
│       ├── AudioManager.js       # Music & SFX
│       └── InputManager.js       # Keyboard input handling
├── assets/
│   ├── audio/
│   │   ├── ambient/              # Zone themes
│   │   └── sfx/                  # Effect sounds
│   └── fonts/
│       └── [geometric-sans].woff2 # Geometric UI font
├── README.md                     # This file
└── package.json                  # Dependencies & scripts
```

---

## Chamber Schema

Every chamber in the database follows this exact structure:

```javascript
{
  id: 'zone1_chamber1',
  name: 'First Steps',
  difficulty: 'tutorial',
  
  grid: [                    // 8×8 grid (0=empty, 1=wall)
    [1, 1, 1, 1, 1, 1, 1, 1],
    [1, 0, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 0, 1],
    // ... 8 rows total
  ],
  
  symbols: [                 // Collectible elements
    { 
      x: 4, 
      y: 3, 
      type: 'element',       // or 'shape'
      value: 'fire',         // element type or shape
      collected: false,
      sequence: 1            // (Zone 4+) Collection order
    }
  ],
  
  doors: [                   // Chamber exits
    {
      x: 6, 
      y: 3,
      requires: {
        shape: 'square',
        elements: ['fire', 'water'],
        sequence: false,
        negation: false,
        bifurcated: false
      },
      opened: false,
      leadsTo: 'zone1_chamber2'  // Next chamber ID or null
    }
  ],
  
  cipherStart: {             // Player spawn
    x: 1, 
    y: 3,
    shape: 'square',
    facing: 'east',
    elements: []             // Pre-loaded elements (Zone 3+)
  }
}
```

### Design Principles per Chamber

1. **Solvability:** Every chamber has at least one valid solution path
2. **Clarity:** Walls, elements, and doors are always visually distinct
3. **Progression:** Difficulty increases smoothly within each zone
4. **Teaching:** Mechanics introduce via interactive discovery, never text
5. **Elegance:** Minimal visual noise, maximum clarity

---

## Design Progression by Difficulty

### Tutorial (1-2 chambers per zone)
- Single mechanic focus
- Generous space & few walls
- Straightforward pathing
- Clear goal visibility

### Easy (Chambers 2-3)
- Two mechanics combined
- Some maze elements
- Still relatively open

### Medium (Chambers 4-5)
- Full mechanic complexity
- Maze-like layouts
- Requires planning

### Hard (Chambers 6-7)
- Multiple constraint layers
- Tight spaces
- Optimization required

### Expert (Chamber 8)
- All mechanics combined
- Complex spatial reasoning
- Multiple solution paths possible

---

## Game States

```
MENU
  → zone select
GAME
  → active gameplay in chamber
PAUSED
  → pause menu overlay
CHAMBER_COMPLETE
  → celebration → next chamber or zone select
ZONE_COMPLETE
  → zone completion screen → next zone
GAME_COMPLETE
  → end credits → menu
```

---

## Color System

Each zone uses a distinct, limited 5-color palette for instant visual identity:

| Zone | Primary | Secondary | Accent | Dark | Light |
|------|---------|-----------|--------|------|-------|
| 1 (Form) | #D4A574 (amber) | #C19A6B (sand) | #8B7355 (stone) | #3E2723 (brown) | #F5DEB3 (wheat) |
| 2 (Element) | #FF6B35 (orange) | #004E89 (blue) | #FFA500 (bright) | #1A1A2E (navy) | #FFD700 (gold) |
| 3 (Negation) | #C0C0C0 (silver) | #808080 (gray) | #A9A9A9 (dark) | #2F4F4F (slate) | #F0F8FF (alice) |
| 4 (Sequence) | #8B4513 (brown) | #CD853F (peru) | #DEB887 (burlywood) | #3E2723 (dark) | #FFE4B5 (moccasin) |
| 5 (Paradox) | #663399 (violet) | #FFD700 (gold) | #9932CC (orchid) | #1A0033 (deep) | #EE82EE (violet) |

---

## Audio Design

### Ambient Music (Per Zone)
- `zone1_form.ogg` – Minimalist, geometric tones
- `zone2_element.ogg` – Elemental, rhythmic layer
- `zone3_negation.ogg` – Inverted/reversed tones
- `zone4_sequence.ogg` – Pulsing, time-based motif
- `zone5_paradox.ogg` – Twin simultaneous voices

### Sound Effects
- `move.wav` – Footstep/movement tile
- `rotate.wav` – Shape rotation (future mechanic)
- `absorb_element.wav` – Element collection
- `absorb_shape.wav` – Shape collection
- `wall_bump.wav` – Collision with wall
- `unlock_easy.wav` – Door unlocks (simple)
- `unlock_hard.wav` – Door unlocks (complex)
- `bifurcate.wav` – Split into two entities
- `zone_complete.wav` – Zone finale

---

## Performance Notes

- **Canvas Size:** 800×700 (fits 8×8 grid at 80px tiles)
- **Tile Size:** 80×80 pixels
- **Grid Dimensions:** 8×8 (64 tiles per chamber)
- **Total Chambers:** 40
- **Memory:** ~2MB (all chamber data + sprites)
- **FPS Target:** 60fps, smooth animations

---

## Getting Started

### Running Locally

```bash
# Clone the repository
git clone https://github.com/BlessingsBlessedChongo/cipher.git
cd cipher

# Open in browser
open index.html
# or
python -m http.server 8000
# then visit http://localhost:8000
```

### Development

All game code uses ES6 modules and runs directly in the browser—no build step required. Phaser 3 is loaded via CDN.

**File Changes Auto-Reload:**
- Use a live server for hot-reload (VS Code Live Server, `python -m http.server`, etc.)
- Refresh manually to reset game state

---

## Roadmap & Future Enhancements

- [ ] Mobile touch controls
- [ ] Shape rotation mechanic (Zone 1 extension)
- [ ] Timed challenges (optional speedrun mode)
- [ ] Custom chamber editor
- [ ] Replay recording system
- [ ] Online leaderboards
- [ ] Accessibility: colorblind modes, high-contrast themes
- [ ] Additional zones (6-10) with new mechanics

---

## Credits

**Design & Implementation:** v0  
**Engine:** Phaser 3.60+  
**Inspirations:** Infinifactory, Baba Is You, Spacetime, Portal 2

---

## License

All code and design in this project are provided as-is for educational and creative purposes.

---

## Feedback

For issues, feature requests, or suggestions, please file an issue in the repository.

**Play Cipher. Solve. Transcend.**
