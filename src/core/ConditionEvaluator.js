// ──────────────────────────────────────
// ConditionEvaluator — Door logic
// (Currently embedded in GridController.
//  Extracted here for future unit testing.)
// ──────────────────────────────────────

export function evaluate(cipher, requires) {
    // Shape check
    if (requires.shape && cipher.shape !== requires.shape) {
        if (!requires.negation) return false;
    }

    // Element check
    if (requires.elements) {
        if (requires.sequence) {
            if (!isSubsequence(requires.elements, cipher.elements)) return false;
        } else {
            if (!requires.elements.every(e => cipher.elements.includes(e))) return false;
        }
    }

    // Negation
    if (requires.negation) {
        if (requires.shape && cipher.shape === requires.shape) return false;
        if (requires.elements && requires.elements.some(e => cipher.elements.includes(e))) return false;
    }

    return true;
}

function isSubsequence(sub, full) {
    let subIdx = 0;
    for (let item of full) {
        if (item === sub[subIdx]) subIdx++;
        if (subIdx === sub.length) return true;
    }
    return false;
}