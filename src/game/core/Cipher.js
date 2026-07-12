import { SHAPES, DIRECTIONS } from '../data/globals.js';

export class Cipher {
  constructor(startConfig) {
    this.x = startConfig.x;
    this.y = startConfig.y;
    this.shape = startConfig.shape || SHAPES.SQUARE;
    this.facing = startConfig.facing || DIRECTIONS.EAST;
    this.elements = [...(startConfig.elements || [])];
    this.absorbedElements = [...(startConfig.elements || [])];
    this.undoStack = [];
    this.clonePositions = [];
    this.bifurcated = false;
    this.maxUndoDepth = 100;
  }

  clone() {
    const copy = new Cipher({
      x: this.x,
      y: this.y,
      shape: this.shape,
      facing: this.facing,
      elements: [...this.elements],
    });
    copy.absorbedElements = [...this.absorbedElements];
    copy.clonePositions = this.clonePositions.map((c) => ({ ...c }));
    copy.bifurcated = this.bifurcated;
    copy.undoStack = [];
    return copy;
  }

  saveUndoState() {
    const snapshot = {
      x: this.x,
      y: this.y,
      shape: this.shape,
      facing: this.facing,
      elements: [...this.elements],
      absorbedElements: [...this.absorbedElements],
      clonePositions: this.clonePositions.map((c) => ({ ...c })),
      bifurcated: this.bifurcated,
    };
    this.undoStack.push(snapshot);
    if (this.undoStack.length > this.maxUndoDepth) {
      this.undoStack.shift();
    }
  }

  undo() {
    if (this.undoStack.length === 0) return false;
    const snapshot = this.undoStack.pop();
    this.x = snapshot.x;
    this.y = snapshot.y;
    this.shape = snapshot.shape;
    this.facing = snapshot.facing;
    this.elements = [...snapshot.elements];
    this.absorbedElements = [...snapshot.absorbedElements];
    this.clonePositions = snapshot.clonePositions.map((c) => ({ ...c }));
    this.bifurcated = snapshot.bifurcated;
    return true;
  }

  setPosition(x, y) {
    this.x = x;
    this.y = y;
  }

  setShape(shape) {
    this.shape = shape;
  }

  setFacing(direction) {
    this.facing = direction;
  }

  rotateShape(shapeList) {
    const currentIndex = shapeList.indexOf(this.shape);
    const nextIndex = (currentIndex + 1) % shapeList.length;
    this.shape = shapeList[nextIndex];
  }

  absorbElement(element) {
    this.elements.push(element);
    this.absorbedElements.push(element);
  }

  hasElement(element) {
    return this.elements.includes(element);
  }

  hasAllElements(elementList) {
    const elementCounts = {};
    for (const el of this.elements) {
      elementCounts[el] = (elementCounts[el] || 0) + 1;
    }
    const requiredCounts = {};
    for (const el of elementList) {
      requiredCounts[el] = (requiredCounts[el] || 0) + 1;
    }
    for (const [el, count] of Object.entries(requiredCounts)) {
      if ((elementCounts[el] || 0) < count) return false;
    }
    return true;
  }

  getElementSequence() {
    return [...this.absorbedElements];
  }

  bifurcate() {
    if (this.bifurcated) return false;
    this.bifurcated = true;
    this.clonePositions.push({
      x: this.x,
      y: this.y,
      shape: this.shape,
      facing: this.facing,
      elements: [...this.elements],
    });
    return true;
  }

  mergeClones() {
    this.bifurcated = false;
    this.clonePositions = [];
  }

  moveClone(index, dx, dy) {
    if (index < 0 || index >= this.clonePositions.length) return;
    this.clonePositions[index].x += dx;
    this.clonePositions[index].y += dy;
  }

  reset(startConfig) {
    this.x = startConfig.x;
    this.y = startConfig.y;
    this.shape = startConfig.shape || SHAPES.SQUARE;
    this.facing = startConfig.facing || DIRECTIONS.EAST;
    this.elements = [...(startConfig.elements || [])];
    this.absorbedElements = [...(startConfig.elements || [])];
    this.undoStack = [];
    this.clonePositions = [];
    this.bifurcated = false;
  }

  clearUndoStack() {
    this.undoStack = [];
  }

  getUndoDepth() {
    return this.undoStack.length;
  }
}

export default Cipher;
