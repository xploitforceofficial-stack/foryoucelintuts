/**
 * Romantic background music (looping MP3) + gentle Web Audio API sound effects.
 * Never autoplays before user interaction. Respects GitHub Pages basePath.
 */

const BASE_PATH =
  process.env.NODE_ENV === "production" ? "/foryoucelintuts" : "";
const BGM_SRC = `${BASE_PATH}/audio/backsound.mp3`;
const TARGET_BGM_VOLUME = 0.35;

class RomanticAudioEngine {
  private bgm: HTMLAudioElement | null = null;
  private fadeTimer: number | null = null;
  private ctx: AudioContext | null = null;
  private sfxGain: GainNode | null = null;
  private isPlaying = false;
  private isMuted = false;

  private ensureBgm(): HTMLAudioElement | null {
    if (typeof window === "undefined") return null;
    if (!this.bgm) {
      const audio = new Audio(BGM_SRC);
      audio.loop = true;
      audio.preload = "auto";
      audio.volume = 0;
      audio.addEventListener("ended", () => {
        if (this.isPlaying && !this.isMuted) {
          audio.currentTime = 0;
          audio.play().catch(() => {});
        }
      });
      this.bgm = audio;
    }
    return this.bgm;
  }

  private fadeBgmTo(targetVolume: number, durationMs = 1200, onDone?: () => void) {
    const audio = this.bgm;
    if (!audio) return;
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }

    const startVol = audio.volume;
    const diff = targetVolume - startVol;
    if (Math.abs(diff) < 0.005) {
      audio.volume = targetVolume;
      onDone?.();
      return;
    }

    const steps = Math.max(1, Math.round(durationMs / 40));
    let currentStep = 0;

    this.fadeTimer = window.setInterval(() => {
      currentStep += 1;
      const progress = Math.min(1, currentStep / steps);
      audio.volume = Math.max(0, Math.min(1, startVol + diff * progress));
      if (progress >= 1) {
        if (this.fadeTimer !== null) {
          window.clearInterval(this.fadeTimer);
          this.fadeTimer = null;
        }
        onDone?.();
      }
    }, 40);
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === "undefined") return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.sfxGain = this.ctx.createGain();
      this.sfxGain.gain.value = this.isMuted ? 0 : 0.32;
      this.sfxGain.connect(this.ctx.destination);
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
    volume = 0.16,
    delay = 0
  ) {
    const ctx = this.ctx;
    if (!ctx) return;
    const start = ctx.currentTime + delay;

    const osc = ctx.createOscillator();
    const env = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, start);

    env.gain.setValueAtTime(0.0001, start);
    env.gain.exponentialRampToValueAtTime(volume, start + 0.04);
    env.gain.exponentialRampToValueAtTime(0.0001, start + duration + 0.45);

    osc.connect(env);
    env.connect(target);

    osc.start(start);
    osc.stop(start + duration + 0.5);
  }

  public startMusic() {
    const audio = this.ensureBgm();
    if (!audio || this.isPlaying) return;
    this.isPlaying = true;
    audio.volume = 0;
    audio
      .play()
      .then(() => {
        if (!this.isMuted) {
          this.fadeBgmTo(TARGET_BGM_VOLUME, 1500);
        }
      })
      .catch(() => {
        this.isPlaying = false;
      });
  }

  public toggleMute(): boolean {
    this.isMuted = !this.isMuted;
    const audio = this.ensureBgm();

    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(
        this.isMuted ? 0 : 0.32,
        this.ctx.currentTime,
        0.05
      );
    }

    if (audio) {
      if (this.isMuted) {
        this.fadeBgmTo(0, 350, () => {
          if (this.isMuted) audio.pause();
        });
      } else {
        this.isPlaying = true;
        audio
          .play()
          .then(() => {
            this.fadeBgmTo(TARGET_BGM_VOLUME, 600);
          })
          .catch(() => {});
      }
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
      this.playBellNote(freq, 0.65, this.sfxGain!, 0.14, idx * 0.09);
    });
  }

  public playSparkle() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    [783.99, 987.77, 1174.66].forEach((freq, idx) => {
      this.playBellNote(freq, 0.45, this.sfxGain!, 0.12, idx * 0.06);
    });
  }

  public playTransition() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    this.playBellNote(587.33, 0.5, this.sfxGain, 0.1, 0);
    this.playBellNote(880.0, 0.6, this.sfxGain, 0.11, 0.08);
  }

  public playCelebration() {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.isMuted) return;
    [523.25, 659.25, 783.99, 987.77, 1046.5, 1318.51].forEach((freq, idx) => {
      this.playBellNote(freq, 0.9, this.sfxGain!, 0.15, idx * 0.08);
    });
  }

  public dispose() {
    this.isPlaying = false;
    if (this.fadeTimer !== null) {
      window.clearInterval(this.fadeTimer);
      this.fadeTimer = null;
    }
    if (this.bgm) {
      this.bgm.pause();
      this.bgm.src = "";
      this.bgm = null;
    }
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}

export const audioEngine = new RomanticAudioEngine();
