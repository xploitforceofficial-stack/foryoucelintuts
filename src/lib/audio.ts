/**
 * Royalty-free procedural romantic music box & sound-effect engine
 * using the browser Web Audio API. Never autoplays before user gesture.
 */

class RomanticAudioEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;
  private loopTimer: number | null = null;
  private stepIndex = 0;

  // Gentle waltz-like romantic progression in F major / D minor (frequencies in Hz)
  private readonly melody: Array<{ freq: number; bass?: number; dur: number }> = [
    { freq: 523.25, bass: 174.61, dur: 0.7 }, // C5 + F3
    { freq: 587.33, dur: 0.7 },               // D5
    { freq: 659.25, dur: 0.7 },               // E5
    { freq: 698.46, bass: 220.0, dur: 1.0 },  // F5 + A3
    { freq: 659.25, dur: 0.7 },               // E5
    { freq: 587.33, dur: 0.7 },               // D5
    { freq: 523.25, bass: 196.0, dur: 1.1 },  // C5 + G3
    { freq: 440.0, dur: 0.7 },                // A4
    { freq: 466.16, bass: 146.83, dur: 0.7 }, // Bb4 + D3
    { freq: 523.25, dur: 0.7 },               // C5
    { freq: 587.33, dur: 0.7 },               // D5
    { freq: 523.25, bass: 130.81, dur: 1.2 }, // C5 + C3
    { freq: 440.0, dur: 0.7 },                // A4
    { freq: 392.0, dur: 0.7 },                // G4
    { freq: 349.23, bass: 174.61, dur: 1.4 }, // F4 + F3
  ];

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = this.isMuted ? 0 : 0.35;
      this.masterGain.connect(this.ctx.destination);

      this.musicGain = this.ctx.createGain();
      this.musicGain.gain.value = 0.22; // Low, gentle default volume
      this.musicGain.connect(this.masterGain);

      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = 0.42;
      this.sfxGain.connect(this.masterGain);
    }

    if (this.ctx.state === "suspended") {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  private playBellNote(
    freq: number,
    duration: number,
    target: GainNode,
    volume = 0.22,
    delay = 0
  ) {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const overtone = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    overtone.type = "triangle";
    overtone.frequency.setValueAtTime(freq * 2, start);

    const overtoneGain = ctx.createGain();
    overtoneGain.gain.setValueAtTime(0.08, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(volume, start + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.5);

    osc.connect(env);
    overtone.connect(overtoneGain);
    overtoneGain.connect(env);
    env.connect(target);

    osc.start(start);
    overtone.start(start);
    osc.stop(start + duration + 0.55);
    overtone.stop(start + duration + 0.55);
  }

  private scheduleNextNote = () => {
    if (!this.isPlaying || !this.ctx || !this.musicGain) return;
    const note = this.melody[this.stepIndex % this.melody.length];
    this.playBellNote(note.freq, note.dur, this.musicGain, 0.22);
    if (note.bass) {
      this.playBellNote(note.bass, note.dur * 1.4, this.musicGain, 0.12);
    }
    this.stepIndex += 1;
    this.loopTimer = window.setTimeout(this.scheduleNextNote, note.dur * 1000);
  };

  public startMusic() {
    const ctx = this.ensureContext();
    if (!ctx || this.isPlaying) return;
    this.isPlaying = true;
    if (this.musicGain) {
      this.musicGain.gain.setValueAtTime(0.001, ctx.currentTime);
      this.musicGain.gain.linearRampToValueAtTime(0.22, ctx.currentTime + 1.5);
    }
    this.scheduleNextNote();
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    const ctx = this.ensureContext();
    if (ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(ctx.currentTime);
      this.masterGain.gain.linearRampToValueAtTime(
        this.isMuted ? 0 : 0.35,
        ctx.currentTime + 0.25
      );
    }
    if (!this.isMuted && !this.isPlaying) {
      this.startMusic();
    }
    return this.isMuted;
  }

  public getMuted(): boolean {
    return this.isMuted;
  }

  public getPlaying(): boolean {
    return this.isPlaying;
  }

  public playEnvelopeOpen() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    [523.25, 659.25, 783.99, 1046.5].forEach((freq, idx) => {
      this.playBellNote(freq, 0.65, this.sfxGain!, 0.16, idx * 0.09);
    });
  }

  public playSparkle() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    [783.99, 987.77, 1174.66].forEach((freq, idx) => {
      this.playBellNote(freq, 0.45, this.sfxGain!, 0.14, idx * 0.06);
    });
  }

  public playTransition() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    this.playBellNote(587.33, 0.5, this.sfxGain, 0.11, 0);
    this.playBellNote(880.0, 0.6, this.sfxGain, 0.12, 0.08);
  }

  public playCelebration() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((freq, idx) => {
      this.playBellNote(freq, 0.9, this.sfxGain!, 0.18, idx * 0.08);
    });
  }

  public dispose() {
    this.isPlaying = false;
    if (this.loopTimer !== null) {
      window.clearTimeout(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const audioEngine = new RomanticAudioEngine();
