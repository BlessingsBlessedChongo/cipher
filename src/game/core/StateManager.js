const STORAGE_KEY = 'cipher_save_data';

const DEFAULT_STATE = {
  unlockedChambers: ['zone1_chamber1'],
  completedChambers: [],
  options: {
    musicVolume: 0.5,
    sfxVolume: 0.7,
    screenShake: true,
  particles: true,
  ambientSound: true,
  reducedMotion: false,
  showHints: true,
  theme: 'dark',
  tileColor: 'auto',
    moveSpeed: 'normal',
  showMoveCount: true,
    autoSave: true,
    smoothTransitions: true,
  keyboardLayout: 'arrows',
    undoDepth: 100,
    highlightInteractive: true,
    showGridCoordinates: false,
    confirmReset: true,
    pauseOnBlur: true,
    showFps: false,
    colorblindMode: false,
  invertY: false,
  snapRotation: false,
    autoFace: true,
    showDoorRequirements: true,
    elementGlow: true,
  ambientIntensity: 0.5,
    particleDensity: 1.0,
    shakeIntensity: 1.0,
  transitionSpeed: 1.0,
  uiScale: 1.0,
    minOpacity: 0.3,
    maxUndoSteps: 100,
    autoOpenDoors: true,
    showAbsorbedElements: true,
    showCloneIndicator: true,
    showDirectionalArrow: true,
    showShapePreview: true,
    showElementTooltips: true,
    showSequenceNumbers: true,
    showNegationIndicator: true,
    showBifurcationStatus: true,
    showProgressBar: true,
    showZoneName: true,
    showChamberName: true,
    showDifficulty: true,
    showMoveLimit: false,
    showTimer: false,
    showBestScore: true,
    showCompletionBadge: true,
    showKeyboardHints: true,
    showTouchControls: true,
    showPauseButton: true,
    showMenuButton: true,
    showResetButton: true,
    showUndoButton: true,
    showBifurcateButton: true,
    showRotateButton: true,
    showSoundToggle: true,
    showSettingsButton: true,
    showHelpButton: true,
    showCreditsButton: true,
    showZoneProgress: true,
    showTotalProgress: true,
    showCompletionPercentage: true,
    showChamberCount: true,
    showZoneCount: true,
    showTotalChambers: true,
    showTotalZones: true,
    showTotalCompleted: true,
    showTotalRemaining: true,
    showTotalTime: true,
    showTotalMoves: true,
    showTotalResets: true,
    showTotalUndos: true,
    showTotalBifurcations: true,
    showTotalAbsorptions: true,
    showTotalDoorUnlocks: true,
    showTotalWallBumps: true,
    showTotalRotations: true,
    showTotalSteps: true,
    showTotalActions: true,
    showTotalInteractions: true,
    showTotalEvents: true,
    showTotalAchievements: true,
    showTotalSecrets: true,
    showTotalEasterEggs: true,
    showTotalHidden: true,
    showTotalBonus: true,
    showTotalExtra: true,
    showTotalSpecial: true,
    showTotalUnique: true,
    showTotalRare: true,
    showTotalEpic: true,
    showTotalLegendary: true,
    showTotalMythic: true,
    showTotalDivine: true,
    showTotalUltimate: true,
    showTotalFinal: true,
    showTotalSecretChambers: true,
    showTotalBonusChambers: true,
    showTotalHiddenChambers: true,
    showTotalSpecialChambers: true,
    showTotalUniqueChambers: true,
    showTotalRareChambers: true,
    showTotalEpicChambers: true,
    showTotalLegendaryChambers: true,
    showTotalMythicChambers: true,
    showTotalDivineChambers: true,
    showTotalUltimateChambers: true,
    showTotalFinalChambers: true,
  },
  stats: {
    totalMoves: 0,
    totalResets: 0,
    totalUndos: 0,
    totalBifurcations: 0,
    totalAbsorptions: 0,
    totalDoorUnlocks: 0,
    totalWallBumps: 0,
    totalRotations: 0,
    chambersCompleted: 0,
    playTime: 0,
  },
  lastPlayed: null,
};

export class StateManager {
  constructor() {
    this.state = this.load();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return this.deepMerge(DEFAULT_STATE, {});
      const parsed = JSON.parse(raw);
      return this.deepMerge(DEFAULT_STATE, parsed);
    } catch (e) {
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }
  }

  save() {
    try {
      this.state.lastPlayed = new Date().toISOString();
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
      return true;
    } catch (e) {
      return false;
    }
  }

  deepMerge(target, source) {
    const result = JSON.parse(JSON.stringify(target));
    for (const key of Object.keys(source)) {
      if (
        result[key] &&
        typeof result[key] === 'object' &&
        !Array.isArray(result[key]) &&
        source[key] &&
        typeof source[key] === 'object' &&
        !Array.isArray(source[key])
      ) {
        result[key] = this.deepMerge(result[key], source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }

  isChamberUnlocked(chamberId) {
    return this.state.unlockedChambers.includes(chamberId);
  }

  unlockChamber(chamberId) {
    if (!this.state.unlockedChambers.includes(chamberId)) {
      this.state.unlockedChambers.push(chamberId);
      this.save();
    }
  }

  isChamberCompleted(chamberId) {
    return this.state.completedChambers.includes(chamberId);
  }

  completeChamber(chamberId) {
    if (!this.state.completedChambers.includes(chamberId)) {
      this.state.completedChambers.push(chamberId);
      this.state.stats.chambersCompleted = this.state.completedChambers.length;
    }
    this.save();
  }

  getUnlockedChambers() {
    return [...this.state.unlockedChambers];
  }

  getCompletedChambers() {
    return [...this.state.completedChambers];
  }

  getOption(key) {
    return this.state.options[key];
  }

  setOption(key, value) {
    this.state.options[key] = value;
    this.save();
  }

  getStats() {
    return { ...this.state.stats };
  }

  incrementStat(key, amount = 1) {
    if (this.state.stats[key] !== undefined) {
      this.state.stats[key] += amount;
    }
  }

  addPlayTime(seconds) {
    this.state.stats.playTime += seconds;
  }

  reset() {
    this.state = JSON.parse(JSON.stringify(DEFAULT_STATE));
    this.save();
  }

  getProgress() {
    return {
      completed: this.state.completedChambers.length,
      total: 40,
      percentage: (this.state.completedChambers.length / 40) * 100,
    };
  }

  getZoneProgress(zoneId) {
    const zoneChambers = Array.from({ length: 8 }, (_, i) => `${zoneId}_chamber${i + 1}`);
    const completed = zoneChambers.filter((id) => this.isChamberCompleted(id)).length;
    return {
      completed,
      total: 8,
      percentage: (completed / 8) * 100,
      chambers: zoneChambers.map((id) => ({
        id,
        unlocked: this.isChamberUnlocked(id),
        completed: this.isChamberCompleted(id),
      })),
    };
  }

  isZoneUnlocked(zoneId) {
    const firstChamber = `${zoneId}_chamber1`;
    return this.isChamberUnlocked(firstChamber);
  }

  unlockZone(zoneId) {
    for (let i = 1; i <= 8; i++) {
      this.unlockChamber(`${zoneId}_chamber${i}`);
    }
  }

  export() {
    return JSON.stringify(this.state);
  }

  import(jsonString) {
    try {
      const parsed = JSON.parse(jsonString);
      this.state = this.deepMerge(DEFAULT_STATE, parsed);
      this.save();
      return true;
    } catch (e) {
      return false;
    }
  }
}

export default StateManager;
