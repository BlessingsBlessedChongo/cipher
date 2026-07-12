import { SHAPES } from '../data/globals.js';

export class ConditionEvaluator {
  evaluate(requirement, cipher) {
    if (!requirement) return true;

    const results = [];

    if (requirement.shape) {
      results.push(this.checkShape(requirement.shape, cipher));
    }

    if (requirement.elements && requirement.elements.length > 0) {
      if (requirement.negation) {
        results.push(this.checkNegation(requirement.elements, cipher));
      } else if (requirement.sequence) {
        results.push(this.checkSequence(requirement.elements, cipher));
      } else {
        results.push(this.checkElements(requirement.elements, cipher));
      }
    } else if (requirement.negation) {
      results.push(this.checkShapeNegation(requirement, cipher));
    }

    if (requirement.bifurcated) {
      results.push(this.checkBifurcation(cipher));
    }

    return results.every((r) => r === true);
  }

  checkShape(requiredShape, cipher) {
    return cipher.shape === requiredShape;
  }

  checkElements(requiredElements, cipher) {
    const cipherCounts = this.countElements(cipher.elements);
    const requiredCounts = this.countElements(requiredElements);

    for (const [element, count] of Object.entries(requiredCounts)) {
      if ((cipherCounts[element] || 0) < count) return false;
    }
    return true;
  }

  checkSequence(requiredElements, cipher) {
    const absorbed = cipher.getElementSequence();
    if (absorbed.length < requiredElements.length) return false;

    const lastN = absorbed.slice(-requiredElements.length);
    for (let i = 0; i < requiredElements.length; i++) {
      if (lastN[i] !== requiredElements[i]) return false;
    }
    return true;
  }

  checkNegation(requiredElements, cipher) {
    const cipherCounts = this.countElements(cipher.elements);
    const requiredCounts = this.countElements(requiredElements);

    for (const [element, count] of Object.entries(requiredCounts)) {
      if ((cipherCounts[element] || 0) >= count) return false;
    }
    return true;
  }

  checkShapeNegation(requirement, cipher) {
    if (requirement.shape && cipher.shape === requirement.shape) return false;
    return true;
  }

  checkBifurcation(cipher) {
    return cipher.bifurcated && cipher.clonePositions.length > 0;
  }

  countElements(elementArray) {
    const counts = {};
    for (const el of elementArray) {
      counts[el] = (counts[el] || 0) + 1;
    }
    return counts;
  }

  evaluateDetailed(requirement, cipher) {
    const details = {
      shape: null,
      elements: null,
      sequence: null,
      negation: null,
      bifurcated: null,
      passed: true,
    };

    if (requirement.shape) {
      details.shape = this.checkShape(requirement.shape, cipher);
      if (!details.shape) details.passed = false;
    }

    if (requirement.elements && requirement.elements.length > 0) {
      if (requirement.negation) {
        details.negation = this.checkNegation(requirement.elements, cipher);
        if (!details.negation) details.passed = false;
      } else if (requirement.sequence) {
        details.sequence = this.checkSequence(requirement.elements, cipher);
        if (!details.sequence) details.passed = false;
      } else {
        details.elements = this.checkElements(requirement.elements, cipher);
        if (!details.elements) details.passed = false;
      }
    } else if (requirement.negation) {
      details.negation = this.checkShapeNegation(requirement, cipher);
      if (!details.negation) details.passed = false;
    }

    if (requirement.bifurcated) {
      details.bifurcated = this.checkBifurcation(cipher);
      if (!details.bifurcated) details.passed = false;
    }

    return details;
  }

  getRequirementDescription(requirement) {
    const parts = [];

    if (requirement.shape) {
      parts.push(`Shape: ${requirement.shape}`);
    }

    if (requirement.elements && requirement.elements.length > 0) {
      if (requirement.sequence) {
        parts.push(`Sequence: [${requirement.elements.join(' -> ')}]`);
      } else if (requirement.negation) {
        parts.push(`NOT: [${requirement.elements.join(', ')}]`);
      } else {
        parts.push(`Elements: [${requirement.elements.join(', ')}]`);
      }
    } else if (requirement.negation && requirement.shape) {
      parts.push(`NOT shape: ${requirement.shape}`);
    }

    if (requirement.bifurcated) {
      parts.push('Bifurcated');
    }

    return parts.join(' | ');
  }
}

export default ConditionEvaluator;
