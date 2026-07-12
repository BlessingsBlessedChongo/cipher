import { GRID_WIDTH, GRID_HEIGHT, DIRECTIONS, SHAPES } from '../data/globals.js';

export class GridController {
  constructor(chamber) {
    this.grid = chamber.grid;
    this.width = GRID_WIDTH;
    this.height = GRID_HEIGHT;
    this.symbols = chamber.symbols.map((s) => ({ ...s }));
    this.doors = chamber.doors.map((d) => ({ ...d, opened: false }));
    this.moveCount = 0;
  }

  isWall(x, y) {
    if (x < 0 || x >= this.width || y < 0 || y >= this.height) return true;
    return this.grid[y][x] === 1;
  }

  isOpenDoor(x, y) {
    for (const door of this.doors) {
      if (door.x === x && door.y === y && door.opened) return true;
    }
    return false;
  }

  isClosedDoor(x, y) {
    for (const door of this.doors) {
      if (door.x === x && door.y === y && !door.opened) return true;
    }
    return false;
  }

  isWalkable(x, y) {
    if (this.isWall(x, y)) return false;
    if (this.isClosedDoor(x, y)) return false;
    return true;
  }

  getDirectionDelta(direction) {
    switch (direction) {
      case DIRECTIONS.NORTH:
        return { dx: 0, dy: -1 };
      case DIRECTIONS.SOUTH:
        return { dx: 0, dy: 1 };
      case DIRECTIONS.EAST:
        return { dx: 1, dy: 0 };
      case DIRECTIONS.WEST:
        return { dx: -1, dy: 0 };
      default:
        return { dx: 0, dy: 0 };
    }
  }

  attemptMove(cipher, direction) {
    const { dx, dy } = this.getDirectionDelta(direction);
    const newX = cipher.x + dx;
    const newY = cipher.y + dy;

    cipher.setFacing(direction);

    if (this.isWall(newX, newY)) {
      return { success: false, reason: 'wall', x: cipher.x, y: cipher.y };
    }

    if (this.isClosedDoor(newX, newY)) {
      return { success: false, reason: 'door', x: cipher.x, y: cipher.y };
    }

    cipher.saveUndoState();
    cipher.setPosition(newX, newY);
    this.moveCount++;

    const absorbedSymbol = this.checkSymbolAbsorption(newX, newY);
    if (absorbedSymbol) {
      cipher.absorbElement(absorbedSymbol.value);
    }

    const doorInteraction = this.checkDoorInteraction(newX, newY, cipher);
    if (doorInteraction && doorInteraction.opened) {
      return {
        success: true,
        moved: true,
        absorbed: absorbedSymbol,
        doorOpened: true,
        door: doorInteraction.door,
        x: newX,
        y: newY,
      };
    }

    return {
      success: true,
      moved: true,
      absorbed: absorbedSymbol,
      doorOpened: false,
      x: newX,
      y: newY,
    };
  }

  checkSymbolAbsorption(x, y) {
    for (const symbol of this.symbols) {
      if (symbol.x === x && symbol.y === y && !symbol.collected) {
        symbol.collected = true;
        return symbol;
      }
    }
    return null;
  }

  checkDoorInteraction(x, y, cipher) {
    for (const door of this.doors) {
      if (door.x === x && door.y === y) {
        return { door, opened: door.opened };
      }
    }
    return null;
  }

  tryOpenDoor(door, cipher, evaluator) {
    if (door.opened) return true;
    if (evaluator.evaluate(door.requires, cipher)) {
      door.opened = true;
      return true;
    }
    return false;
  }

  getDoorAt(x, y) {
    for (const door of this.doors) {
      if (door.x === x && door.y === y) return door;
    }
    return null;
  }

  getSymbolAt(x, y) {
    for (const symbol of this.symbols) {
      if (symbol.x === x && symbol.y === y) return symbol;
    }
    return null;
  }

  getCollectedSymbols() {
    return this.symbols.filter((s) => s.collected);
  }

  getUncollectedSymbols() {
    return this.symbols.filter((s) => !s.collected);
  }

  getOpenedDoors() {
    return this.doors.filter((d) => d.opened);
  }

  getClosedDoors() {
    return this.doors.filter((d) => !d.opened);
  }

  getMoveCount() {
    return this.moveCount;
  }

  reset(chamber) {
    this.grid = chamber.grid;
    this.symbols = chamber.symbols.map((s) => ({ ...s }));
    this.doors = chamber.doors.map((d) => ({ ...d, opened: false }));
    this.moveCount = 0;
  }

  getGridArray() {
    return this.grid;
  }

  getSymbols() {
    return this.symbols;
  }

  getDoors() {
    return this.doors;
  }
}

export default GridController;
