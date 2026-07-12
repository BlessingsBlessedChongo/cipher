export class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambientGain = null;
    this.ambientNodes = [];
    this.ambientPlaying = false;
    this.currentZone = null;
    this.enabled = true;
    this.musicVolume = 0.5;
    this.sfxVolume = 0.7;
    this.ambientEnabled = true;
    this.initialized = false;
    this.activeSfx = new Map();
    this.maxConcurrentSfx = 8;
  }

  init() {
    if (this.initialized) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      this.ctx = new AC();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.8;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = this.musicVolume;
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.sfxVolume;
      this.sfxGain.connect(this.masterGain);

      this.ambientGain = this.ctx.createGain();
      this.ambientGain.gain.value = 0.3;
      this.ambientGain.connect(this.musicGain);

      this.initialized = true;
    } catch (e) {
      this.enabled = false;
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  setMusicVolume(vol) {
    this.musicVolume = vol;
    if (this.musicGain) this.musicGain.gain.value = vol;
  }

  setSfxVolume(vol) {
    this.sfxVolume = vol;
    if (this.sfxGain) this.sfxGain.gain.value = vol;
  }

  setEnabled(enabled) {
    this.enabled = enabled;
    if (this.masterGain) {
      this.masterGain.gain.value = enabled ? 0.8 : 0;
    }
  }

  trackSfx(key, osc, stopTime) {
    if (!this.activeSfx.has(key)) {
      this.activeSfx.set(key, []);
    }
    const arr = this.activeSfx.get(key);
    arr.push(osc);

    if (arr.length > this.maxConcurrentSfx) {
      const old = arr.shift();
      try { if (old.stop) old.stop(); } catch (e) { /* already stopped */ }
    }

    osc.onended = () => {
      const list = this.activeSfx.get(key);
      if (list) {
        const idx = list.indexOf(osc);
        if (idx !== -1) list.splice(idx, 1);
        if (list.length === 0) this.activeSfx.delete(key);
      }
    };
  }

  playMove() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'square';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(180, now + 0.05);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.15, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
    this.trackSfx('move', osc, now + 0.1);
  }

  playRotate() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(440, now);
    osc.frequency.exponentialRampToValueAtTime(550, now + 0.03);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.08);
    this.trackSfx('rotate', osc, now + 0.08);
  }

  playAbsorbElement(element) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const baseFreqs = {
      fire: 330,
      water: 392,
      wind: 494,
    };
    const baseFreq = baseFreqs[element] || 440;

    for (let i = 0; i < 3; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      const freq = baseFreq * (1 + i * 0.25);
      osc.frequency.setValueAtTime(freq, now + i * 0.04);
      gain.gain.setValueAtTime(0, now + i * 0.04);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.04 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.04 + 0.3);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.04);
      osc.stop(now + i * 0.04 + 0.35);
      this.trackSfx('absorb', osc, now + i * 0.04 + 0.35);
    }
  }

  playAbsorbShape() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(80, now);
    osc.frequency.exponentialRampToValueAtTime(60, now + 0.4);

    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(400, now);
    filter.frequency.exponentialRampToValueAtTime(200, now + 0.4);
    filter.Q.value = 5;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.25, now + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.5);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.6);
    this.trackSfx('absorbShape', osc, now + 0.6);

    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'sine';
    osc2.frequency.setValueAtTime(120, now);
    osc2.frequency.exponentialRampToValueAtTime(90, now + 0.4);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.15, now + 0.02);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
    osc2.connect(gain2);
    gain2.connect(this.sfxGain);
    osc2.start(now);
    osc2.stop(now + 0.5);
    this.trackSfx('absorbShape', osc2, now + 0.5);
  }

  playWallBump() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    const filter = this.ctx.createBiquadFilter();

    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(100, now);
    osc.frequency.exponentialRampToValueAtTime(40, now + 0.15);

    filter.type = 'lowpass';
    filter.frequency.value = 200;
    filter.Q.value = 2;

    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.3, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);

    osc.connect(filter);
    filter.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.25);
    this.trackSfx('wallBump', osc, now + 0.25);

    const bufferSize = this.ctx.sampleRate * 0.1;
    const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 2);
    }
    const noise = this.ctx.createBufferSource();
    const noiseGain = this.ctx.createGain();
    const noiseFilter = this.ctx.createBiquadFilter();
    noise.buffer = buffer;
    noiseFilter.type = 'lowpass';
    noiseFilter.frequency.value = 150;
    noiseGain.gain.value = 0.15;
    noise.connect(noiseFilter);
    noiseFilter.connect(noiseGain);
    noiseGain.connect(this.sfxGain);
    noise.start(now);
    this.trackSfx('wallBump', noise, now + 0.1);
  }

  playDoorUnlock(chamber) {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const chord = [261.63, 329.63, 392.00, 523.25];

    for (let i = 0; i < chord.length; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(chord[i], now + i * 0.06);
      gain.gain.setValueAtTime(0, now + i * 0.06);
      gain.gain.linearRampToValueAtTime(0.1, now + i * 0.06 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.06 + 0.8);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.06);
      osc.stop(now + i * 0.06 + 1.0);
      this.trackSfx('doorUnlock', osc, now + i * 0.06 + 1.0);
    }

    const osc2 = this.ctx.createOscillator();
    const gain2 = this.ctx.createGain();
    osc2.type = 'triangle';
    osc2.frequency.setValueAtTime(130.81, now);
    osc2.frequency.linearRampToValueAtTime(261.63, now + 0.3);
    gain2.gain.setValueAtTime(0, now);
    gain2.gain.linearRampToValueAtTime(0.08, now + 0.05);
    gain2.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
    osc2.connect(gain2);
    gain2.connect(this.sfxGain);
    osc2.start(now);
    osc2.stop(now + 0.7);
    this.trackSfx('doorUnlock', osc2, now + 0.7);
  }

  playBifurcate() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    for (let i = 0; i < 2; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(440 * (i === 0 ? 1 : 1.5), now);
      osc.frequency.exponentialRampToValueAtTime(880 * (i === 0 ? 1 : 1.5), now + 0.3);
      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(0.1, now + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now);
      osc.stop(now + 0.5);
      this.trackSfx('bifurcate', osc, now + 0.5);
    }
  }

  playUndo() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(330, now);
    osc.frequency.exponentialRampToValueAtTime(220, now + 0.1);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
    this.trackSfx('undo', osc, now + 0.2);
  }

  playReset() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const notes = [440, 392, 349, 294];
    for (let i = 0; i < notes.length; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[i], now + i * 0.05);
      gain.gain.setValueAtTime(0, now + i * 0.05);
      gain.gain.linearRampToValueAtTime(0.08, now + i * 0.05 + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.05 + 0.15);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.05);
      osc.stop(now + i * 0.05 + 0.2);
      this.trackSfx('reset', osc, now + i * 0.05 + 0.2);
    }
  }

  playChamberComplete() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const melody = [523.25, 659.25, 783.99, 1046.50];
    for (let i = 0; i < melody.length; i++) {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(melody[i], now + i * 0.1);
      gain.gain.setValueAtTime(0, now + i * 0.1);
      gain.gain.linearRampToValueAtTime(0.12, now + i * 0.1 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + i * 0.1 + 0.5);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(now + i * 0.1);
      osc.stop(now + i * 0.1 + 0.6);
      this.trackSfx('chamberComplete', osc, now + i * 0.1 + 0.6);
    }
  }

  playMenuSelect() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(523, now);
    osc.frequency.exponentialRampToValueAtTime(659, now + 0.05);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.1, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.2);
    this.trackSfx('menuSelect', osc, now + 0.2);
  }

  playMenuHover() {
    if (!this.enabled || !this.ctx) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, now);
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.08);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start(now);
    osc.stop(now + 0.1);
    this.trackSfx('menuHover', osc, now + 0.1);
  }

  startAmbient(zoneId) {
    if (!this.enabled || !this.ctx) return;
    if (this.currentZone === zoneId && this.ambientPlaying) return;
    this.stopAmbient();
    this.currentZone = zoneId;

    const zoneParams = this.getZoneAmbientParams(zoneId);
    const now = this.ctx.currentTime;

    for (let i = 0; i < zoneParams.oscillators.length; i++) {
      const params = zoneParams.oscillators[i];
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const filter = this.ctx.createBiquadFilter();
      const lfo = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();

      osc.type = params.type;
      osc.frequency.value = params.frequency;

      filter.type = 'lowpass';
      filter.frequency.value = params.filterFreq || 800;
      filter.Q.value = params.filterQ || 1;

      lfo.type = 'sine';
      lfo.frequency.value = params.lfoFreq || 0.1;
      lfoGain.gain.value = params.lfoDepth || 10;
      lfo.connect(lfoGain);
      lfoGain.connect(osc.frequency);

      gain.gain.setValueAtTime(0, now);
      gain.gain.linearRampToValueAtTime(params.volume, now + 2);

      osc.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambientGain);

      osc.start(now);
      lfo.start(now);

      this.ambientNodes.push(osc, lfo, gain, filter, lfoGain);
    }

    if (zoneParams.noise) {
      const bufferSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufferSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufferSize; i++) {
        data[i] = (Math.random() * 2 - 1) * 0.3;
      }
      const noise = this.ctx.createBufferSource();
      const noiseGain = this.ctx.createGain();
      const noiseFilter = this.ctx.createBiquadFilter();
      noise.buffer = buffer;
      noise.loop = true;
      noiseFilter.type = 'bandpass';
      noiseFilter.frequency.value = zoneParams.noiseFreq || 200;
      noiseFilter.Q.value = 2;
      noiseGain.gain.setValueAtTime(0, now);
      noiseGain.gain.linearRampToValueAtTime(zoneParams.noiseVolume || 0.02, now + 2);
      noise.connect(noiseFilter);
      noiseFilter.connect(noiseGain);
      noiseGain.connect(this.ambientGain);
      noise.start(now);
      this.ambientNodes.push(noise, noiseGain, noiseFilter);
    }

    this.ambientPlaying = true;
  }

  getZoneAmbientParams(zoneId) {
    const params = {
      zone1: {
        oscillators: [
          { type: 'sine', frequency: 55, volume: 0.04, filterFreq: 400, lfoFreq: 0.08, lfoDepth: 5 },
          { type: 'triangle', frequency: 110, volume: 0.02, filterFreq: 300, lfoFreq: 0.12, lfoDepth: 3 },
          { type: 'sine', frequency: 165, volume: 0.015, filterFreq: 500, lfoFreq: 0.06, lfoDepth: 8 },
        ],
        noise: true,
        noiseFreq: 120,
        noiseVolume: 0.015,
      },
      zone2: {
        oscillators: [
          { type: 'sawtooth', frequency: 65, volume: 0.03, filterFreq: 300, lfoFreq: 0.15, lfoDepth: 8 },
          { type: 'sine', frequency: 130, volume: 0.025, filterFreq: 600, lfoFreq: 0.1, lfoDepth: 12 },
          { type: 'triangle', frequency: 195, volume: 0.015, filterFreq: 800, lfoFreq: 0.2, lfoDepth: 6 },
        ],
        noise: true,
        noiseFreq: 300,
        noiseVolume: 0.02,
      },
      zone3: {
        oscillators: [
          { type: 'sine', frequency: 73, volume: 0.03, filterFreq: 500, lfoFreq: 0.05, lfoDepth: 3 },
          { type: 'sine', frequency: 146, volume: 0.02, filterFreq: 400, lfoFreq: 0.07, lfoDepth: 4 },
          { type: 'triangle', frequency: 220, volume: 0.015, filterFreq: 600, lfoFreq: 0.03, lfoDepth: 2 },
        ],
        noise: true,
        noiseFreq: 500,
        noiseVolume: 0.01,
      },
      zone4: {
        oscillators: [
          { type: 'triangle', frequency: 49, volume: 0.035, filterFreq: 350, lfoFreq: 0.1, lfoDepth: 6 },
          { type: 'sine', frequency: 98, volume: 0.025, filterFreq: 450, lfoFreq: 0.08, lfoDepth: 4 },
          { type: 'sine', frequency: 147, volume: 0.02, filterFreq: 550, lfoFreq: 0.15, lfoDepth: 10 },
          { type: 'triangle', frequency: 196, volume: 0.012, filterFreq: 700, lfoFreq: 0.12, lfoDepth: 5 },
        ],
        noise: true,
        noiseFreq: 250,
        noiseVolume: 0.015,
      },
      zone5: {
        oscillators: [
          { type: 'sawtooth', frequency: 41, volume: 0.04, filterFreq: 200, lfoFreq: 0.2, lfoDepth: 15 },
          { type: 'sine', frequency: 82, volume: 0.03, filterFreq: 300, lfoFreq: 0.25, lfoDepth: 20 },
          { type: 'sawtooth', frequency: 123, volume: 0.02, filterFreq: 400, lfoFreq: 0.3, lfoDepth: 25 },
          { type: 'sine', frequency: 164, volume: 0.015, filterFreq: 500, lfoFreq: 0.15, lfoDepth: 10 },
        ],
        noise: true,
        noiseFreq: 150,
        noiseVolume: 0.025,
      },
    };
    return params[zoneId] || params.zone1;
  }

  stopAmbient() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    for (const node of this.ambientNodes) {
      try {
        if (node.gain) {
          node.gain.cancelScheduledValues(now);
          node.gain.setValueAtTime(node.gain.value, now);
          node.gain.linearRampToValueAtTime(0, now + 0.5);
        }
        if (node.stop) {
          node.stop(now + 0.6);
        }
      } catch (e) {
        // node already stopped
      }
    }
    this.ambientNodes = [];
    this.ambientPlaying = false;
    this.currentZone = null;
  }

  setAmbientEnabled(enabled) {
    this.ambientEnabled = enabled;
    if (this.ambientGain) {
      this.ambientGain.gain.value = enabled ? 0.3 : 0;
    }
  }

  stopAllSfx() {
    for (const [key, arr] of this.activeSfx) {
      for (const osc of arr) {
        try { if (osc.stop) osc.stop(); } catch (e) { /* already stopped */ }
      }
    }
    this.activeSfx.clear();
  }

  destroy() {
    this.stopAmbient();
    this.stopAllSfx();
    if (this.ctx) {
      this.ctx.close();
      this.ctx = null;
    }
    this.initialized = false;
  }
}

export default AudioEngine;
