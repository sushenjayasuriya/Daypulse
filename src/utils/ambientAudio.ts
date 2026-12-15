export type SoundscapeMode = 'off' | 'rain' | 'brown' | 'space';

function createNoiseBuffer(
  ctx: AudioContext,
  type: 'pink' | 'brown',
  seconds: number = 3
): AudioBuffer {
  const sampleRate = ctx.sampleRate;
  const length = sampleRate * seconds;
  const buffer = ctx.createBuffer(1, length, sampleRate);
  const data = buffer.getChannelData(0);

  if (type === 'brown') {
    let lastOut = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 2.8;
    }
  } else {
    let b0 = 0;
    let b1 = 0;
    let b2 = 0;
    let b3 = 0;
    let b4 = 0;
    let b5 = 0;
    let b6 = 0;
    for (let i = 0; i < length; i++) {
      const white = Math.random() * 2 - 1;
      b0 = 0.99886 * b0 + white * 0.0555179;
      b1 = 0.99332 * b1 + white * 0.0750759;
      b2 = 0.969 * b2 + white * 0.153852;
      b3 = 0.8665 * b3 + white * 0.3104856;
      b4 = 0.55 * b4 + white * 0.5329522;
      b5 = -0.7616 * b5 - white * 0.016898;
      data[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.08;
      b6 = white * 0.115926;
    }
  }

  return buffer;
}

export class AmbientSoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private activeCleanup: (() => void) | null = null;
  private currentMode: SoundscapeMode = 'off';
  private volume = 0.35;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return null;

    if (!this.ctx) {
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0;
      this.masterGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  setMode(mode: SoundscapeMode) {
    if (mode === this.currentMode) return;
    this.stopCurrentNodes();
    this.currentMode = mode;

    if (mode === 'off') {
      if (this.masterGain && this.ctx) {
        this.masterGain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.08);
      }
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    if (mode === 'rain') {
      const source = ctx.createBufferSource();
      source.buffer = createNoiseBuffer(ctx, 'pink', 3);
      source.loop = true;

      const bandpass = ctx.createBiquadFilter();
      bandpass.type = 'bandpass';
      bandpass.frequency.value = 1150;
      bandpass.Q.value = 0.55;

      source.connect(bandpass);
      bandpass.connect(this.masterGain);
      source.start();

      this.activeCleanup = () => {
        try {
          source.stop();
          source.disconnect();
          bandpass.disconnect();
        } catch {
          // ignore
        }
      };
    } else if (mode === 'brown') {
      const source = ctx.createBufferSource();
      source.buffer = createNoiseBuffer(ctx, 'brown', 3);
      source.loop = true;

      const lowpass = ctx.createBiquadFilter();
      lowpass.type = 'lowpass';
      lowpass.frequency.value = 340;

      source.connect(lowpass);
      lowpass.connect(this.masterGain);
      source.start();

      this.activeCleanup = () => {
        try {
          source.stop();
          source.disconnect();
          lowpass.disconnect();
        } catch {
          // ignore
        }
      };
    } else if (mode === 'space') {
      const osc1 = ctx.createOscillator();
      const osc2 = ctx.createOscillator();
      const lfo = ctx.createOscillator();
      const lfoGain = ctx.createGain();
      const droneFilter = ctx.createBiquadFilter();
      const droneGain = ctx.createGain();

      osc1.type = 'sine';
      osc1.frequency.value = 65.41; // C2
      osc2.type = 'triangle';
      osc2.frequency.value = 98.0; // G2

      droneFilter.type = 'lowpass';
      droneFilter.frequency.value = 210;

      lfo.type = 'sine';
      lfo.frequency.value = 0.12;
      lfoGain.gain.value = 65;

      droneGain.gain.value = 0.45;

      lfo.connect(lfoGain);
      lfoGain.connect(droneFilter.frequency);

      osc1.connect(droneFilter);
      osc2.connect(droneFilter);
      droneFilter.connect(droneGain);
      droneGain.connect(this.masterGain);

      osc1.start();
      osc2.start();
      lfo.start();

      this.activeCleanup = () => {
        try {
          osc1.stop();
          osc2.stop();
          lfo.stop();
          osc1.disconnect();
          osc2.disconnect();
          lfo.disconnect();
          droneFilter.disconnect();
          droneGain.disconnect();
        } catch {
          // ignore
        }
      };
    }

    this.masterGain.gain.setTargetAtTime(this.volume, ctx.currentTime, 0.25);
  }

  setVolume(vol: number) {
    this.volume = Math.max(0, Math.min(1, vol));
    if (this.masterGain && this.ctx && this.currentMode !== 'off') {
      this.masterGain.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.08);
    }
  }

  private stopCurrentNodes() {
    if (this.activeCleanup) {
      this.activeCleanup();
      this.activeCleanup = null;
    }
  }

  dispose() {
    this.stopCurrentNodes();
    this.currentMode = 'off';
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
      this.masterGain = null;
    }
  }
}

export function playFocusCompleteChime() {
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      const start = ctx.currentTime + idx * 0.14;
      gain.gain.setValueAtTime(0.001, start);
      gain.gain.exponentialRampToValueAtTime(0.14, start + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 1.1);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(start);
      osc.stop(start + 1.15);
    });
    window.setTimeout(() => {
      ctx.close().catch(() => {});
    }, 1800);
  } catch {
    // ignore audio errors
  }
}
