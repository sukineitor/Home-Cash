// Sonidos sintetizados de Diamond Spin VIP (diseño original).
import { sound as appSound } from '../../utils/sound';

export type WinTier = 'small' | 'big' | 'mega' | 'jackpot';

export class DiamondSound {
  enabled = true;
  private ctx: AudioContext | null = null;
  private noiseBuf: AudioBuffer | null = null;

  private ensure(): AudioContext | null {
    if (!this.enabled || appSound.isMuted()) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      const len = Math.floor(this.ctx.sampleRate * 1.2);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    return this.ctx;
  }

  close() {
    this.ctx?.close().catch(() => {});
    this.ctx = null;
  }

  private tone(f0: number, f1: number, dur: number, type: OscillatorType, vol: number, delay = 0, attack = 0.008) {
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime + delay;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f0, t);
    if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(24, f1), t + dur);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + Math.min(attack, dur * 0.45));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(g).connect(ctx.destination);
    osc.start(t);
    osc.stop(t + dur + 0.02);
  }

  private noise(f0: number, f1: number, dur: number, vol: number, delay = 0) {
    const ctx = this.ensure();
    if (!ctx || !this.noiseBuf) return;
    const t = ctx.currentTime + delay;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const flt = ctx.createBiquadFilter();
    flt.type = 'bandpass';
    flt.frequency.setValueAtTime(f0, t);
    flt.frequency.exponentialRampToValueAtTime(Math.max(80, f1), t + dur);
    flt.Q.setValueAtTime(1.8, t);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(vol, t + 0.01);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt).connect(g).connect(ctx.destination);
    src.start(t, Math.random() * 0.4, dur + 0.02);
  }

  click() { this.tone(1120, 820, 0.04, 'sine', 0.06, 0, 0.004); }
  bet(up: boolean) { this.tone(up ? 640 : 520, up ? 960 : 390, 0.065, 'triangle', 0.08, 0, 0.005); }
  spinStart() {
    this.tone(240, 520, 0.14, 'triangle', 0.14, 0, 0.006);
    this.tone(520, 1040, 0.16, 'sine', 0.09, 0.05);
    this.noise(800, 2600, 0.18, 0.08, 0.01);
  }
  tick(step: number) {
    const f = 920 + (step % 4) * 90;
    this.tone(f, f * 0.82, 0.022, 'triangle', 0.028, 0, 0.003);
  }
  reelStop(reel: number, diamonds: number, landed: boolean) {
    this.tone(138 + reel * 14, 54, 0.085, 'sine', 0.18, 0, 0.004);
    this.noise(680, 320, 0.045, 0.07);
    if (!landed) return;
    const scale = [1046.5, 1174.66, 1318.5, 1567.98, 2093];
    const f = scale[Math.min(4, Math.max(0, diamonds - 1))];
    this.tone(f, f * 1.01, 0.36, 'sine', 0.14, 0.01, 0.005);
    this.tone(f * 2, f * 2.01, 0.24, 'triangle', 0.055, 0.025, 0.005);
  }
  anticipation() {
    this.tone(220, 440, 0.38, 'sawtooth', 0.045, 0, 0.05);
    this.tone(440, 880, 0.38, 'triangle', 0.065, 0.04, 0.05);
    this.tone(110, 62, 0.14, 'sine', 0.18, 0, 0.006);
    this.tone(125, 68, 0.14, 'sine', 0.18, 0.18, 0.006);
  }
  socket(idx: number) {
    const f = [587.33, 739.99, 880, 1174.66, 1479.98][Math.min(4, Math.max(0, idx))];
    this.tone(f, f * 1.02, 0.38, 'triangle', 0.14, 0, 0.006);
    this.tone(f * 1.5, f * 1.52, 0.3, 'sine', 0.08, 0.05, 0.006);
    this.tone(f * 2, f * 2.02, 0.24, 'sine', 0.06, 0.1, 0.006);
  }
  win(tier: WinTier) {
    if (tier === 'small') {
      [523.25, 659.25, 783.99, 1046.5].forEach((n, i) => this.tone(n, n, 0.24, 'triangle', 0.11, i * 0.065));
      for (let c = 0; c < 4; c++) this.tone(2500 + c * 280, 2900 + c * 280, 0.07, 'sine', 0.035, 0.12 + c * 0.05);
      return;
    }
    if (tier === 'big') {
      [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((n, i) => {
        this.tone(n, n, 0.36, 'triangle', 0.13, i * 0.075);
        this.tone(n * 0.5, n * 0.5, 0.32, 'sawtooth', 0.035, i * 0.075);
      });
      for (let c = 0; c < 10; c++) {
        const b = 2300 + ((c * 347) % 1400);
        this.tone(b, b * 1.12, 0.085, 'sine', 0.045, 0.16 + c * 0.055);
      }
      return;
    }
    [523.25, 659.25, 783.99, 1046.5, 987.77, 1046.5, 1318.5, 1567.98, 2093].forEach((n, i) => {
      this.tone(n, n * 1.004, 0.45, 'triangle', 0.14, i * 0.085);
      this.tone(n * 0.5, n * 0.5, 0.42, 'sawtooth', 0.04, i * 0.085);
      this.tone(n * 2, n * 2, 0.26, 'sine', 0.05, i * 0.085 + 0.02);
    });
    this.tone(130, 38, 0.55, 'sine', 0.28);
    for (let c = 0; c < (tier === 'jackpot' ? 22 : 15); c++) {
      const b = 2200 + ((c * 389) % 1750);
      this.tone(b, b * 1.14, 0.095, 'sine', 0.048, 0.14 + c * 0.052);
    }
  }
}
