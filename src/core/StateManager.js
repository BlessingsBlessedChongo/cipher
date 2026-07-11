// ──────────────────────────────────────
// StateManager — Save/Load (stub)
// ──────────────────────────────────────

const SAVE_KEY = 'cipher_save';

export class StateManager {
    static save(gameState) {
        try {
            const json = JSON.stringify(gameState);
            localStorage.setItem(SAVE_KEY, json);
            return true;
        } catch (e) {
            console.error('Save failed:', e);
            return false;
        }
    }

    static load() {
        try {
            const json = localStorage.getItem(SAVE_KEY);
            if (!json) return null;
            return JSON.parse(json);
        } catch (e) {
            console.error('Load failed:', e);
            return null;
        }
    }

    static reset() {
        localStorage.removeItem(SAVE_KEY);
    }
}