// Web Audio API procedural sound synthesizer for UI effects & ambient study soundscapes

class SoundEngine {
  private ctx: AudioContext | null = null;
  private ambientGain: GainNode | null = null;
  private ambientSources: { [key: string]: AudioNode[] } = {};
  private currentAmbient: string = 'none';

  private getContext(): AudioContext {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      this.ctx = new AudioCtx();
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
    return this.ctx;
  }

  // Play micro UI click sound
  playClick(enabled = true) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = 'sine';
      osc.frequency.setValueAtTime(800, ctx.currentTime);
      osc.frequency.exponentialRampToValueAtTime(400, ctx.currentTime + 0.04);

      gain.gain.setValueAtTime(0.12, ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.04);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start();
      osc.stop(ctx.currentTime + 0.04);
    } catch {
      // Audio not supported or blocked by browser policy
    }
  }

  // Play task completion chime
  playComplete(enabled = true) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      const notes = [523.25, 659.25, 783.99, 1046.5]; // C5, E5, G5, C6
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.07);

        gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.07);
        gain.gain.linearRampToValueAtTime(0.18, ctx.currentTime + index * 0.07 + 0.02);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.07 + 0.35);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + index * 0.07);
        osc.stop(ctx.currentTime + index * 0.07 + 0.36);
      });
    } catch {
      // Ignore audio failure
    }
  }

  // Play Level-Up Fanfare
  playLevelUp(enabled = true) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      const chord = [440, 554.37, 659.25, 880]; // A4, C#5, E5, A5
      chord.forEach((freq) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(freq * 1.5, ctx.currentTime + 0.6);

        gain.gain.setValueAtTime(0.1, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start();
        osc.stop(ctx.currentTime + 0.8);
      });
    } catch {
      // Ignore
    }
  }

  // Play Pomodoro Timer Finish Alert
  playTimerAlert(enabled = true) {
    if (!enabled) return;
    try {
      const ctx = this.getContext();
      for (let i = 0; i < 3; i++) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(880, ctx.currentTime + i * 0.25);

        gain.gain.setValueAtTime(0.2, ctx.currentTime + i * 0.25);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.25 + 0.18);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime + i * 0.25);
        osc.stop(ctx.currentTime + i * 0.25 + 0.19);
      }
    } catch {
      // Ignore
    }
  }

  // Ambient sound synthesizer (Rain, Lo-Fi, Cafe, White Noise)
  setAmbientSound(type: 'none' | 'rain' | 'lofi' | 'cafe' | 'white_noise', volume = 0.2) {
    try {
      const ctx = this.getContext();

      // Stop previous ambient nodes
      this.stopAmbient();
      this.currentAmbient = type;

      if (type === 'none') return;

      this.ambientGain = ctx.createGain();
      this.ambientGain.gain.setValueAtTime(volume, ctx.currentTime);
      this.ambientGain.connect(ctx.destination);

      if (type === 'rain' || type === 'white_noise') {
        // Generate pink/brown noise for rain
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        let lastOut = 0.0;

        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          if (type === 'rain') {
            // Brown noise approximation
            lastOut = (lastOut + (0.02 * white)) / 1.02;
            data[i] = lastOut * 3.5;
          } else {
            // Pink noise
            data[i] = white * 0.15;
          }
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        // Filter for rain tone
        const filter = ctx.createBiquadFilter();
        filter.type = type === 'rain' ? 'lowpass' : 'bandpass';
        filter.frequency.setValueAtTime(type === 'rain' ? 800 : 1200, ctx.currentTime);

        noise.connect(filter);
        filter.connect(this.ambientGain);
        noise.start();

        this.ambientSources['noise'] = [noise, filter];
      } else if (type === 'lofi') {
        // Procedural Lo-Fi chord drone with soft flutter
        const rootFreqs = [130.81, 164.81, 196.00, 246.94]; // C3, E3, G3, B3 (Cmaj7)
        const sources: AudioNode[] = [];

        rootFreqs.forEach((freq) => {
          const osc = ctx.createOscillator();
          const oscGain = ctx.createGain();
          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();

          osc.type = 'triangle';
          osc.frequency.setValueAtTime(freq, ctx.currentTime);

          // Subtle pitch flutter (tape effect)
          lfo.frequency.setValueAtTime(0.4 + Math.random() * 0.3, ctx.currentTime);
          lfoGain.gain.setValueAtTime(1.5, ctx.currentTime);
          lfo.connect(lfoGain);
          lfoGain.connect(osc.frequency);

          oscGain.gain.setValueAtTime(0.06, ctx.currentTime);

          const filter = ctx.createBiquadFilter();
          filter.type = 'lowpass';
          filter.frequency.setValueAtTime(450, ctx.currentTime);

          osc.connect(filter);
          filter.connect(oscGain);
          if (this.ambientGain) {
            oscGain.connect(this.ambientGain);
          }

          osc.start();
          lfo.start();
          sources.push(osc, lfo, oscGain, filter);
        });

        this.ambientSources['lofi'] = sources;
      } else if (type === 'cafe') {
        // Cafe murmur simulation: multiple warm filtered modulations
        const bufferSize = ctx.sampleRate * 2;
        const buffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * 0.2;
        }

        const noise = ctx.createBufferSource();
        noise.buffer = buffer;
        noise.loop = true;

        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.setValueAtTime(500, ctx.currentTime);
        filter.Q.setValueAtTime(2.0, ctx.currentTime);

        noise.connect(filter);
        filter.connect(this.ambientGain);
        noise.start();

        this.ambientSources['cafe'] = [noise, filter];
      }
    } catch {
      // Audio autoplay policy handled
    }
  }

  stopAmbient() {
    try {
      Object.values(this.ambientSources).forEach(nodes => {
        nodes.forEach(node => {
          if ('stop' in node && typeof (node as AudioScheduledSourceNode).stop === 'function') {
            (node as AudioScheduledSourceNode).stop();
          }
          node.disconnect();
        });
      });
      this.ambientSources = {};
      if (this.ambientGain) {
        this.ambientGain.disconnect();
        this.ambientGain = null;
      }
      this.currentAmbient = 'none';
    } catch {
      // Ignore
    }
  }

  getCurrentAmbient(): string {
    return this.currentAmbient;
  }
}

export const sound = new SoundEngine();
