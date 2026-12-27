class RetroSoundEngine {
  private ctx: AudioContext | null = null;
  private muted: boolean = false;

  private ensureCtx(): AudioContext | null {
    if (this.muted) return null;
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  public setMuted(mute: boolean) {
    this.muted = mute;
  }

  public isMuted(): boolean {
    return this.muted;
  }

  private tone(
    freq: number,
    duration: number,
    type: OscillatorType = 'square',
    volume: number = 0.08,
    delay: number = 0,
    freqEnd?: number
  ) {
    const ctx = this.ensureCtx();
    if (!ctx) return;

    const startTime = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);
    if (freqEnd !== undefined) {
      osc.frequency.exponentialRampToValueAtTime(
        Math.max(20, freqEnd),
        startTime + duration
      );
    }

    gain.gain.setValueAtTime(0.0001, startTime);
    gain.gain.linearRampToValueAtTime(volume, startTime + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(startTime);
    osc.stop(startTime + duration + 0.02);
  }

  public playButton() {
    this.tone(720, 0.055, 'square', 0.055, 0, 540);
  }

  public playHold(held: boolean) {
    if (held) {
      this.tone(520, 0.06, 'triangle', 0.09, 0, 880);
    } else {
      this.tone(620, 0.06, 'triangle', 0.07, 0, 380);
    }
  }

  public playSpinStart() {
    this.tone(240, 0.09, 'sawtooth', 0.07, 0, 420);
    this.tone(360, 0.09, 'square', 0.05, 0.05, 580);
  }

  public playReelStop(reelIndex: number) {
    const base = 155 - reelIndex * 18;
    this.tone(base, 0.09, 'triangle', 0.14, 0, 58);
    this.tone(base * 2.1, 0.045, 'square', 0.045, 0, 90);
  }

  public playSmallWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.12, 'square', 0.065, idx * 0.085);
    });
  }

  public playBigWin() {
    const notes = [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5, 1318.5];
    notes.forEach((n, idx) => {
      this.tone(n, 0.14, 'square', 0.07, idx * 0.08);
      this.tone(n * 0.5, 0.14, 'triangle', 0.07, idx * 0.08);
    });
  }

  public playTransferTick(step: number = 0) {
    this.tone(860 + (step % 5) * 45, 0.045, 'square', 0.05);
  }

  public playWheelTick(progressRatio: number) {
    const freq = 420 + progressRatio * 520;
    this.tone(freq, 0.05, 'square', 0.06);
  }

  public playWheelJackpot() {
    const chord = [587.33, 739.99, 880, 1174.66, 1479.98];
    chord.forEach((n, i) => {
      this.tone(n, 0.22, 'square', 0.065, i * 0.075);
      this.tone(n / 2, 0.24, 'sawtooth', 0.045, i * 0.075);
    });
  }

  public playError() {
    this.tone(190, 0.14, 'sawtooth', 0.07, 0, 130);
  }
}

export const soundEngine = new RetroSoundEngine();
