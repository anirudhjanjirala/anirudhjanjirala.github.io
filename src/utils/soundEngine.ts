class SoundEngine {
  private ctx: AudioContext | null = null;
  private masterGain: GainNode | null = null;
  private droneOscs: OscillatorNode[] = [];
  private lfoOsc: OscillatorNode | null = null;
  private muted = true;
  private started = false;

  public start(): void {
    if (typeof window === 'undefined') return;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return;
      this.ctx = new AudioCtx();
      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0001;
      this.masterGain.connect(this.ctx.destination);
    }

    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }

    if (!this.started && this.ctx && this.masterGain) {
      this.started = true;
      const filter = this.ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.frequency.value = 340;
      filter.Q.value = 1.8;
      filter.connect(this.masterGain);

      // Warm minor-9th cosmic harmonic chord (A1, E2, B2, C3)
      const freqs = [55.0, 82.41, 123.47, 130.81];
      freqs.forEach((f, idx) => {
        if (!this.ctx) return;
        const osc = this.ctx.createOscillator();
        const oscGain = this.ctx.createGain();
        osc.type = idx % 2 === 0 ? 'sine' : 'triangle';
        osc.frequency.value = f;
        osc.detune.value = (idx - 1.5) * 4.5;
        oscGain.gain.value = idx === 0 ? 0.14 : 0.045;
        osc.connect(oscGain);
        oscGain.connect(filter);
        osc.start();
        this.droneOscs.push(osc);
      });

      // Subtle slow filter breathing
      this.lfoOsc = this.ctx.createOscillator();
      const lfoGain = this.ctx.createGain();
      this.lfoOsc.frequency.value = 0.09;
      lfoGain.gain.value = 130;
      this.lfoOsc.connect(lfoGain);
      lfoGain.connect(filter.frequency);
      this.lfoOsc.start();
    }

    this.muted = false;
    if (this.ctx && this.masterGain) {
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(0.32, this.ctx.currentTime, 0.7);
    }
  }

  public setMuted(mute: boolean): void {
    this.muted = mute;
    if (!mute && !this.started) {
      this.start();
      return;
    }
    if (this.ctx && this.masterGain) {
      if (!mute && this.ctx.state === 'suspended') {
        void this.ctx.resume();
      }
      this.masterGain.gain.cancelScheduledValues(this.ctx.currentTime);
      this.masterGain.gain.setTargetAtTime(mute ? 0.0001 : 0.32, this.ctx.currentTime, 0.35);
    }
  }

  public isMuted(): boolean {
    return this.muted;
  }

  public playSpark(pitchIndex = 0): void {
    if (this.muted || !this.ctx || !this.masterGain) return;
    if (this.ctx.state === 'suspended') return;

    const scale = [523.25, 659.25, 783.99, 987.77, 1174.66];
    const freq = scale[pitchIndex % scale.length];
    const now = this.ctx.currentTime;

    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, now);
    osc.frequency.exponentialRampToValueAtTime(freq * 1.015, now + 0.35);

    env.gain.setValueAtTime(0.0001, now);
    env.gain.linearRampToValueAtTime(0.06, now + 0.03);
    env.gain.exponentialRampToValueAtTime(0.0001, now + 0.65);

    osc.connect(env);
    env.connect(this.masterGain);
    osc.start(now);
    osc.stop(now + 0.7);
  }
}

export const soundEngine = new SoundEngine();
