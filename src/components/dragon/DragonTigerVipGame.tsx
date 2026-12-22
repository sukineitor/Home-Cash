// @ts-nocheck
// Dragón vs. Tigre VIP: diseño y animaciones de la referencia integrados en Home Cash.
// La apuesta se conecta a la economía compartida (saldo, inicio y liquidación de ronda).
import * as React from 'react';
import { winRateFor } from '../../utils/odds';
import { formatCredits } from '../../utils/storage';
import { DRAGON_CSS, DRAGON_MARKUP } from './dragonAssets';

export interface DragonTigerVipGameProps {
  user: { coins: number; balance: number; excludedUntil?: number };
  onStartRound: (args: { betKind: 'coins' | 'cash'; stakeAmount: number; summary: string }) => Promise<string | null>;
  onSettleRound: (args: {
    roundId: string;
    betKind: 'coins' | 'cash';
    stakeAmount: number;
    outcome: 'won' | 'lost';
    multiplierBps: number;
    payoutAmount: number;
    coinReward: number;
    summary: string;
  }) => Promise<unknown>;
  onGoBack: () => void;
  onGoWallet: () => void;
  onToast: (message: string) => void;
}

export function DragonTigerVipGame(props: DragonTigerVipGameProps) {
  const rootRef = React.useRef(null);
  const latestRef = React.useRef(props);
  latestRef.current = props;
  const apiRef = React.useRef(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return mountDragon(root, latestRef, apiRef);
  }, []);

  React.useEffect(() => {
    if (apiRef.current) apiRef.current.refresh();
  }, [props.user.coins, props.user.balance]);

  return (
    <>
      <style>{DRAGON_CSS}</style>
      <div ref={rootRef} className="dragon-root mode-oro" dangerouslySetInnerHTML={{ __html: DRAGON_MARKUP }} />
    </>
  );
}

function mountDragon(root, latestRef, apiRef) {
  const $ = (id) => root.querySelector('#' + id);
  let fxRaf = 0;
  let alive = true;
    class SoundEngine {
      constructor() {
        this.ctx = null;
        this.noiseBuf = null;
        this.enabled = true;
      }
      ensure() {
        if (!this.enabled) return null;
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
        }
        if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
        if (!this.noiseBuf && this.ctx) {
          const sr = this.ctx.sampleRate;
          const len = Math.floor(sr * 2.2);
          const buf = this.ctx.createBuffer(1, len, sr);
          const d = buf.getChannelData(0);
          let b0 = 0, b1 = 0, b2 = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            b0 = 0.996 * b0 + w * 0.03;
            b1 = 0.984 * b1 + w * 0.034;
            b2 = 0.945 * b2 + w * 0.05;
            d[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2 + w * 0.36) * 0.7));
          }
          this.noiseBuf = buf;
        }
        return this.ctx;
      }
      tone(f0, f1, dur, type, vol, delay = 0, atk = 0.01) {
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime + delay;
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(f0, t);
        if (f1 !== f0) osc.frequency.exponentialRampToValueAtTime(Math.max(24, f1), t + dur);
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(atk, dur * 0.45));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        osc.connect(g); g.connect(ctx.destination);
        osc.start(t); osc.stop(t + dur + 0.02);
      }
      noise(f0, f1, dur, vol, ftype = 'bandpass', q = 1.6, delay = 0, atk = 0.015) {
        const ctx = this.ensure();
        if (!ctx || !this.noiseBuf) return;
        const t = ctx.currentTime + delay;
        const src = ctx.createBufferSource();
        src.buffer = this.noiseBuf;
        const flt = ctx.createBiquadFilter();
        flt.type = ftype;
        flt.frequency.setValueAtTime(f0, t);
        if (f1 !== f0) flt.frequency.exponentialRampToValueAtTime(Math.max(60, f1), t + dur);
        flt.Q.setValueAtTime(q, t);
        const g = ctx.createGain();
        g.gain.setValueAtTime(0.0001, t);
        g.gain.linearRampToValueAtTime(vol, t + Math.min(atk, dur * 0.4));
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        src.connect(flt); flt.connect(g); g.connect(ctx.destination);
        src.start(t, Math.random() * 0.7, dur + 0.03);
      }
      chipPlace(val = 25) {
        const p = Math.min(1.36, 0.88 + Math.log10(Math.max(10, val)) * 0.16);
        this.noise(2200, 3800, 0.04, 0.035, 'highpass', 1.2, 0, 0.006);
        this.tone(2480 * p, 1420 * p, 0.042, 'triangle', 0.13, 0.035, 0.004);
        this.tone(3620 * p, 2180 * p, 0.038, 'sine', 0.07, 0.052, 0.003);
        this.noise(650, 320, 0.035, 0.065, 'lowpass', 1.0, 0.035, 0.005);
      }
      chipRemove() {
        this.noise(1800, 900, 0.05, 0.045, 'bandpass', 1.6, 0, 0.008);
        this.tone(1040, 560, 0.06, 'triangle', 0.08, 0.01);
      }
      chipSweep() {
        this.noise(900, 2600, 0.24, 0.09, 'bandpass', 2.2, 0, 0.04);
        this.tone(1850, 1120, 0.06, 'triangle', 0.05, 0.06);
        this.tone(2200, 1400, 0.06, 'triangle', 0.045, 0.12);
      }
      uiClick() { this.tone(1180, 860, 0.036, 'sine', 0.06, 0, 0.004); }
      tick(urgent) {
        if (urgent) {
          this.tone(1100, 920, 0.075, 'triangle', 0.13);
          this.tone(180, 96, 0.11, 'sine', 0.13);
        } else {
          this.tone(780, 660, 0.042, 'sine', 0.05);
        }
      }
      gong() {
        this.tone(155, 48, 0.22, 'sine', 0.28, 0, 0.006);
        this.tone(140, 42, 0.42, 'sine', 0.34, 0.11, 0.008);
        this.noise(480, 190, 0.14, 0.14, 'lowpass', 1.2, 0.11, 0.006);
        [186, 279, 396, 558, 782].forEach((f, i) => {
          this.tone(f, f * 0.985, 1.15, i % 2 === 0 ? 'sine' : 'triangle', 0.075 / (i + 1), 0.12, 0.035);
        });
      }
      battleCharge() {
        this.tone(180, 620, 0.34, 'sawtooth', 0.055, 0, 0.08);
        this.noise(1600, 4200, 0.32, 0.075, 'bandpass', 4.5, 0, 0.06);
        this.noise(220, 1280, 0.34, 0.16, 'bandpass', 1.4, 0.02, 0.07);
        this.tone(130, 72, 0.11, 'sine', 0.18, 0.02);
        this.tone(142, 76, 0.11, 'sine', 0.22, 0.14);
        this.tone(158, 80, 0.12, 'sine', 0.26, 0.25);
      }
      battleCollision() {
        this.tone(148, 30, 0.62, 'sine', 0.4, 0, 0.005);
        this.tone(96, 26, 0.68, 'triangle', 0.24, 0, 0.006);
        [880, 1345, 2020, 2890].forEach((f, i) => {
          this.tone(f, f * 0.94, 0.38, 'sawtooth', 0.03 / (i + 1), 0.008, 0.004);
        });
        for (let k = 0; k < 4; k++) {
          this.noise(2900 + k * 650, 1400, 0.07, 0.13, 'bandpass', 5.5, 0.015 + k * 0.06, 0.004);
        }
        this.noise(920, 240, 0.56, 0.22, 'lowpass', 1.2, 0.01, 0.02);
      }
      cardDeal(delay = 0) {
        this.noise(950, 3100, 0.12, 0.15, 'bandpass', 1.9, delay, 0.018);
        this.tone(420, 280, 0.045, 'triangle', 0.055, delay + 0.09, 0.005);
      }
      cardFlip(side, rank) {
        this.noise(1100, 2400, 0.11, 0.075, 'bandpass', 2.0, 0, 0.02);
        this.noise(2200, 4800, 0.048, 0.22, 'highpass', 1.0, 0.14, 0.004);
        this.tone(240, 95, 0.065, 'sine', 0.14, 0.14, 0.004);
        const sc = 0.85 + (rank / 13) * 0.45;
        if (side === 'dragon') {
          this.tone(520 * sc, 920 * sc, 0.2, 'triangle', 0.12, 0.15, 0.01);
          if (rank >= 10) this.tone(1040 * sc, 1560 * sc, 0.24, 'sine', 0.075, 0.18, 0.01);
        } else {
          this.tone(380 * sc, 660 * sc, 0.2, 'sawtooth', 0.065, 0.15, 0.01);
          this.tone(760 * sc, 1140 * sc, 0.22, 'triangle', 0.085, 0.17, 0.01);
        }
      }
      heartbeat(intense) {
        const v = intense ? 0.26 : 0.18;
        this.tone(104, 46, 0.15, 'sine', v, 0, 0.01);
        this.tone(118, 52, 0.13, 'sine', v * 0.78, 0.18, 0.01);
      }
      battleStrike(winner) {
        const ctx = this.ensure();
        if (!ctx) return;
        const t = ctx.currentTime;
        if (winner === 'dragon') {
          this.noise(1400, 5200, 0.16, 0.14, 'bandpass', 4.0, 0, 0.015);
          this.tone(150, 36, 0.45, 'sine', 0.34, 0.12, 0.005);
          this.noise(3600, 900, 0.26, 0.2, 'highpass', 1.4, 0.12, 0.005);
          const osc = ctx.createOscillator(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(280, t + 0.05);
          osc.frequency.exponentialRampToValueAtTime(560, t + 0.2);
          osc.frequency.exponentialRampToValueAtTime(170, t + 0.62);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(1040, t + 0.05); flt.Q.setValueAtTime(3.0, t + 0.05);
          g.gain.setValueAtTime(0.0001, t + 0.05);
          g.gain.linearRampToValueAtTime(0.17, t + 0.14);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.64);
          osc.connect(flt); flt.connect(g); g.connect(ctx.destination);
          osc.start(t + 0.05); osc.stop(t + 0.66);
        } else if (winner === 'tiger') {
          this.noise(420, 1950, 0.16, 0.2, 'bandpass', 1.6, 0, 0.015);
          this.tone(132, 34, 0.46, 'sine', 0.34, 0.11, 0.006);
          this.noise(980, 260, 0.48, 0.24, 'lowpass', 1.1, 0.11, 0.015);
          const osc = ctx.createOscillator(), lfo = ctx.createOscillator(), lfoG = ctx.createGain();
          const flt = ctx.createBiquadFilter(), g = ctx.createGain();
          osc.type = 'sawtooth';
          osc.frequency.setValueAtTime(148, t + 0.04);
          osc.frequency.linearRampToValueAtTime(188, t + 0.18);
          osc.frequency.exponentialRampToValueAtTime(76, t + 0.64);
          lfo.frequency.setValueAtTime(30, t + 0.04);
          lfoG.gain.setValueAtTime(28, t + 0.04);
          lfo.connect(lfoG); lfoG.connect(osc.frequency);
          flt.type = 'lowpass'; flt.frequency.setValueAtTime(760, t + 0.04);
          g.gain.setValueAtTime(0.0001, t + 0.04);
          g.gain.linearRampToValueAtTime(0.24, t + 0.12);
          g.gain.exponentialRampToValueAtTime(0.0001, t + 0.66);
          osc.connect(flt); flt.connect(g); g.connect(ctx.destination);
          lfo.start(t + 0.04); osc.start(t + 0.04);
          lfo.stop(t + 0.68); osc.stop(t + 0.68);
        } else {
          this.tone(140, 38, 0.42, 'sine', 0.32, 0.06, 0.006);
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
            this.tone(f, f * 1.006, 0.72, 'triangle', 0.1, 0.08 + i * 0.05, 0.012);
          });
        }
      }
      playerWin(isTie) {
        const notes = isTie
          ? [523.25, 659.25, 783.99, 1046.5, 1174.66, 1318.5, 1567.98]
          : [523.25, 659.25, 783.99, 1046.5];
        notes.forEach((n, i) => {
          this.tone(n, n, 0.32, 'triangle', 0.125, i * 0.08, 0.01);
          this.tone(n * 2, n * 2, 0.2, 'sine', 0.045, i * 0.08 + 0.018, 0.008);
        });
        const cnt = isTie ? 12 : 7;
        for (let i = 0; i < cnt; i++) {
          const b = 2450 + ((i * 317) % 1350);
          this.tone(b, b * 1.1, 0.085, 'sine', 0.042, 0.16 + i * 0.052, 0.004);
        }
      }
      playerLose() {
        this.tone(295, 200, 0.22, 'triangle', 0.08, 0);
        this.tone(220, 148, 0.28, 'sine', 0.075, 0.13);
      }
    }

    const sfx = new SoundEngine();

    const RANKS = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const SUITS = ['spades', 'hearts', 'diamonds', 'clubs'];

    function suitSVG(suit, size) {
      const fill = suit === 'hearts' || suit === 'diamonds' ? '#dc2626' : '#0f172a';
      const paths = {
        spades: 'M12 2C9 6.5 4 10.2 4 14.3c0 2.6 2 4.4 4.3 4.4 1.4 0 2.4-.6 3.1-1.5L10.3 22h3.4l-1.1-4.8c.7.9 1.7 1.5 3.1 1.5 2.3 0 4.3-1.8 4.3-4.4C20 10.2 15 6.5 12 2z',
        hearts: 'M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.9 0 3.63.98 4.5 2.44C12.87 3.98 14.6 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z',
        diamonds: 'M12 2L20.5 12 12 22 3.5 12 12 2z',
        clubs: 'M12 2.5a4 4 0 0 0-3.46 6 4 4 0 1 0 .54 7.45c.85-.2 1.56-.68 2.12-1.32L10.2 21.5h3.6l-1-6.87c.56.64 1.27 1.12 2.12 1.32a4 4 0 1 0 .54-7.45A4 4 0 0 0 12 2.5z',
      };
      return `<svg viewBox="0 0 24 24" width="${size}" height="${size}" fill="${fill}" aria-hidden="true"><path d="${paths[suit]}"/></svg>`;
    }

    function renderCardFaceHTML(card) {
      const isRed = card.suit === 'hearts' || card.suit === 'diamonds';
      const color = isRed ? '#dc2626' : '#0f172a';
      const isFace = card.rank >= 11;
      let centerHTML = '';
      if (isFace) {
        const lbl = card.rank === 13 ? 'REY' : card.rank === 12 ? 'REINA' : 'JOTA';
        const crownPath = card.rank === 13
          ? 'M8 32L4 12l15 9 13-15 13 15 15-9-4 20H8z'
          : card.rank === 12
          ? 'M10 32L7 15l12 8 13-14 13 14 12-8-3 17H10z'
          : 'M16 8h32v14c0 9-7 14-16 17-9-3-16-8-16-17V8z';
        centerHTML = `
          <svg viewBox="0 0 64 42" width="42" height="28" aria-hidden="true">
            <path d="${crownPath}" fill="#eab308" stroke="${color}" stroke-width="2" stroke-linejoin="round"/>
            <circle cx="32" cy="23" r="3.2" fill="${color}"/>
          </svg>
          ${suitSVG(card.suit, 26)}
          <span style="font-size:8px;font-weight:900;letter-spacing:0.14em;color:${color};margin-top:2px;">${lbl}</span>
        `;
      } else if (card.rank === 1) {
        centerHTML = `<div style="width:48px;height:48px;border-radius:50%;border:2px solid ${color}33;display:flex;align-items:center;justify-content:center;">${suitSVG(card.suit, 38)}</div>`;
      } else {
        centerHTML = suitSVG(card.suit, 36);
      }

      return `
        <div class="corner-idx top" style="color:${color};">
          <span class="corner-rank">${card.label}</span>
          ${suitSVG(card.suit, 14)}
        </div>
        <div class="card-center-art">${centerHTML}</div>
        <div class="corner-idx bot" style="color:${color};">
          <span class="corner-rank">${card.label}</span>
          ${suitSVG(card.suit, 14)}
        </div>
      `;
    }

    function createShoe(decks = 8) {
      const s = [];
      for (let d = 0; d < decks; d++) {
        for (const suit of SUITS) {
          for (let r = 1; r <= 13; r++) s.push({ rank: r, label: RANKS[r - 1], suit });
        }
      }
      for (let i = s.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [s[i], s[j]] = [s[j], s[i]];
      }
      return s;
    }


    const fxCanvas = $('fxCanvas');
    const fxCtx = fxCanvas.getContext('2d', { alpha: true });
    let cw = 0, ch = 0, isMobile = false;
    const particles = [];
    const bolts = [];
    const shockwaves = [];
    const slashes = [];

    function resizeFX() {
      const p = fxCanvas.parentElement;
      if (!p) return;
      cw = p.clientWidth;
      ch = p.clientHeight;
      isMobile = cw <= 768;
      const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
      fxCanvas.width = Math.max(1, Math.floor(cw * dpr));
      fxCanvas.height = Math.max(1, Math.floor(ch * dpr));
      fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    resizeFX();
    window.addEventListener('resize', resizeFX);

    function jaggedLine(x1, y1, x2, y2, segs, jitter) {
      const pts = [{ x: x1, y: y1 }];
      for (let i = 1; i < segs; i++) {
        const t = i / segs;
        const f = Math.sin(t * Math.PI);
        pts.push({
          x: x1 + (x2 - x1) * t + (Math.random() - 0.5) * jitter * f,
          y: y1 + (y2 - y1) * t + (Math.random() - 0.5) * jitter * f,
        });
      }
      pts.push({ x: x2, y: y2 });
      return pts;
    }

    function spawnBurst(cx, cy, count, kind, colors, sp = 5.4) {
      const cap = isMobile ? 40 : 72;
      const n = isMobile ? Math.ceil(count * 0.65) : count;
      for (let i = 0; i < n; i++) {
        if (particles.length >= cap) break;
        const ang = Math.random() * Math.PI * 2;
        const speed = kind === 'coin' ? 2.2 + Math.random() * 4.8 : 1.4 + Math.random() * sp;
        particles.push({
          x: cx + (Math.random() - 0.5) * 24,
          y: cy + (Math.random() - 0.5) * 16,
          vx: Math.cos(ang) * speed,
          vy: Math.sin(ang) * speed - (kind === 'coin' ? 3.8 : 1.0),
          life: 0,
          maxLife: kind === 'coin' ? 54 + Math.random() * 26 : 24 + Math.random() * 20,
          size: kind === 'coin' ? 5 + Math.random() * 3 : 2 + Math.random() * 3,
          color: colors[i % colors.length],
          kind,
          rot: Math.random() * 6.28,
          vrot: (Math.random() - 0.5) * 0.24,
        });
      }
    }

    function triggerClashCollisionFX() {
      const cy = ch * 0.22;
      for (let b = 0; b < 3; b++) {
        bolts.push({ points: jaggedLine(cw * 0.08, cy + (b - 1) * 18, cw * 0.5, cy, 8, 26), alpha: 1, w: 3, outer: '#38bdf8', core: '#ffffff' });
        bolts.push({ points: jaggedLine(cw * 0.92, cy + (b - 1) * 18, cw * 0.5, cy, 8, 24), alpha: 1, w: 3, outer: '#f97316', core: '#fef08a' });
      }
      shockwaves.push({ x: cw * 0.5, y: cy, r: 12, maxR: Math.min(cw * 0.44, 230), alpha: 1, color: '#fde047', lw: 4.5 });
      spawnBurst(cw * 0.5, cy, 28, 'spark', ['#38bdf8', '#fb923c', '#fde047', '#ffffff'], 6.5);
    }

    function triggerBattleStrikeFX(winner) {
      const sy = ch * 0.23;
      if (winner === 'dragon') {
        for (let i = 0; i < 4; i++) {
          bolts.push({
            points: jaggedLine(cw * 0.14, sy + (i - 1.5) * 14, cw * 0.88, sy + (i - 1.5) * 18, 10, 30),
            alpha: 1, w: i === 0 ? 4.2 : 2.2, outer: '#38bdf8', core: '#ffffff',
          });
        }
        shockwaves.push({ x: cw * 0.8, y: sy, r: 10, maxR: Math.min(cw * 0.34, 200), alpha: 0.95, color: '#7dd3fc', lw: 4 });
        spawnBurst(cw * 0.8, sy, 26, 'spark', ['#38bdf8', '#7dd3fc', '#ffffff'], 6.4);
      } else if (winner === 'tiger') {
        for (let k = -1; k <= 1; k++) {
          slashes.push({ x0: cw * 0.84, y0: sy - 38 + k * 20, x1: cw * 0.14, y1: sy + 32 + k * 20, prog: 0, alpha: 1, offY: k * 14 });
        }
        shockwaves.push({ x: cw * 0.2, y: sy, r: 10, maxR: Math.min(cw * 0.34, 200), alpha: 0.95, color: '#fb923c', lw: 4.5 });
        spawnBurst(cw * 0.22, sy, 30, 'ember', ['#f97316', '#fb923c', '#fde047', '#ef4444'], 6.4);
      } else {
        bolts.push({ points: jaggedLine(cw * 0.1, sy, cw * 0.5, sy, 8, 22), alpha: 1, w: 3.4, outer: '#38bdf8', core: '#ffffff' });
        bolts.push({ points: jaggedLine(cw * 0.9, sy, cw * 0.5, sy, 8, 22), alpha: 1, w: 3.4, outer: '#f97316', core: '#fef08a' });
        shockwaves.push({ x: cw * 0.5, y: sy, r: 12, maxR: Math.min(cw * 0.42, 230), alpha: 1, color: '#34d399', lw: 5 });
        spawnBurst(cw * 0.5, sy, 32, 'jade', ['#34d399', '#6ee7b7', '#fde047', '#ffffff'], 6.0);
      }
    }

    function triggerWinCoinsFX() {
      const cols = state.currency === 'oro' ? ['#fde047', '#f59e0b', '#fef08a'] : ['#7dd3fc', '#38bdf8', '#bae6fd'];
      spawnBurst(cw * 0.5, ch * 0.46, 26, 'coin', cols, 5.2);
    }

    function fxLoop() {
      fxCtx.clearRect(0, 0, cw, ch);

      const ambCap = isMobile ? 10 : 20;
      if (particles.length < ambCap && Math.random() < 0.25) {
        const left = Math.random() < 0.5;
        particles.push({
          x: left ? Math.random() * cw * 0.26 : cw * (0.74 + Math.random() * 0.26),
          y: ch * (0.08 + Math.random() * 0.34),
          vx: left ? 0.25 + Math.random() * 0.4 : -0.25 - Math.random() * 0.4,
          vy: -0.35 - Math.random() * 0.5,
          life: 0, maxLife: 38 + Math.random() * 28,
          size: 1.5 + Math.random() * 1.8,
          color: left ? '#38bdf8' : '#fb923c',
          kind: left ? 'spark' : 'ember', rot: 0, vrot: 0,
        });
      }

      for (let i = shockwaves.length - 1; i >= 0; i--) {
        const sw = shockwaves[i];
        sw.r += (sw.maxR - sw.r) * 0.16 + 3;
        sw.alpha *= 0.88;
        if (sw.alpha < 0.04 || sw.r >= sw.maxR) { shockwaves.splice(i, 1); continue; }
        fxCtx.save();
        fxCtx.globalAlpha = sw.alpha;
        fxCtx.strokeStyle = sw.color;
        fxCtx.lineWidth = sw.lw;
        fxCtx.beginPath();
        fxCtx.arc(sw.x, sw.y, sw.r, 0, Math.PI * 2);
        fxCtx.stroke();
        fxCtx.restore();
      }

      for (let i = slashes.length - 1; i >= 0; i--) {
        const sl = slashes[i];
        sl.prog = Math.min(1, sl.prog + 0.14);
        if (sl.prog >= 1) sl.alpha *= 0.84;
        if (sl.alpha < 0.05) { slashes.splice(i, 1); continue; }
        const cx = sl.x0 + (sl.x1 - sl.x0) * sl.prog;
        const cy = sl.y0 + (sl.y1 - sl.y0) * sl.prog;
        fxCtx.save();
        fxCtx.lineCap = 'round';
        fxCtx.beginPath();
        fxCtx.moveTo(sl.x0, sl.y0);
        fxCtx.quadraticCurveTo((sl.x0 + cx) * 0.5, (sl.y0 + cy) * 0.5 - 24 + sl.offY * 0.4, cx, cy);
        fxCtx.globalAlpha = sl.alpha * 0.38; fxCtx.strokeStyle = '#ea580c'; fxCtx.lineWidth = 14; fxCtx.stroke();
        fxCtx.globalAlpha = sl.alpha * 0.88; fxCtx.strokeStyle = '#fb923c'; fxCtx.lineWidth = 6; fxCtx.stroke();
        fxCtx.globalAlpha = sl.alpha; fxCtx.strokeStyle = '#fef9c3'; fxCtx.lineWidth = 2.2; fxCtx.stroke();
        fxCtx.restore();
      }

      for (let i = bolts.length - 1; i >= 0; i--) {
        const b = bolts[i];
        fxCtx.save();
        fxCtx.lineCap = 'round'; fxCtx.lineJoin = 'round';
        fxCtx.beginPath();
        fxCtx.moveTo(b.points[0].x, b.points[0].y);
        for (let k = 1; k < b.points.length; k++) fxCtx.lineTo(b.points[k].x, b.points[k].y);
        fxCtx.globalAlpha = b.alpha * 0.34; fxCtx.strokeStyle = b.outer; fxCtx.lineWidth = b.w * 3.2; fxCtx.stroke();
        fxCtx.globalAlpha = b.alpha * 0.82; fxCtx.strokeStyle = b.outer; fxCtx.lineWidth = b.w * 1.45; fxCtx.stroke();
        fxCtx.globalAlpha = b.alpha; fxCtx.strokeStyle = b.core; fxCtx.lineWidth = Math.max(1, b.w * 0.6); fxCtx.stroke();
        fxCtx.restore();
        b.alpha *= 0.85;
        if (b.alpha < 0.05) bolts.splice(i, 1);
      }

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.life++;
        if (p.life >= p.maxLife) { particles.splice(i, 1); continue; }
        p.x += p.vx; p.y += p.vy;
        if (p.kind === 'coin') { p.vy += 0.18; p.rot += p.vrot; }
        else p.vx *= 0.975;
        const t = p.life / p.maxLife;
        const alpha = t < 0.2 ? t / 0.2 : 1 - (t - 0.2) / 0.8;
        fxCtx.save();
        fxCtx.globalAlpha = Math.max(0, alpha);
        if (p.kind === 'coin') {
          fxCtx.translate(p.x, p.y);
          fxCtx.scale(Math.max(0.25, Math.abs(Math.cos(p.rot))), 1);
          fxCtx.beginPath(); fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
          fxCtx.fillStyle = p.color; fxCtx.fill();
          fxCtx.lineWidth = 1.2; fxCtx.strokeStyle = '#ffffff'; fxCtx.stroke();
        } else {
          fxCtx.beginPath(); fxCtx.arc(p.x, p.y, Math.max(0.8, p.size * (1 - t * 0.45)), 0, Math.PI * 2);
          fxCtx.fillStyle = p.color; fxCtx.fill();
        }
        fxCtx.restore();
      }
      fxRaf = requestAnimationFrame(fxLoop);
    }
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      fxRaf = requestAnimationFrame(fxLoop);
    }


    const el = {
      mainArena: $('mainArena'),
      btnOro: $('btnOro'),
      btnCreditos: $('btnCreditos'),
      balDisplay: $('balDisplay'),
      btnReload: $('btnReload'),
      btnAuto: $('btnAuto'),
      btnSound: $('btnSound'),
      btnRules: $('btnRules'),
      guardianDragon: $('guardianDragon'),
      guardianTiger: $('guardianTiger'),
      cardDragon: $('cardDragon'),
      cardTiger: $('cardTiger'),
      frontDragon: $('frontDragon'),
      frontTiger: $('frontTiger'),
      tagDragon: $('tagDragon'),
      tagTiger: $('tagTiger'),
      powerDragon: $('powerDragon'),
      powerTiger: $('powerTiger'),
      centerIndicator: $('centerIndicator'),
      overlayStop: $('overlayStop'),
      overlayClash: $('overlayClash'),
      vsSlamBox: $('vsSlamBox'),
      overlayStrike: $('overlayStrike'),
      strikePill: $('strikePill'),
      beadList: $('beadList'),
      btnTrend: $('btnTrend'),
      resultStrip: $('resultStrip'),
      resTitle: $('resTitle'),
      resSub: $('resSub'),
      resPayout: $('resPayout'),
      btnNextRound: $('btnNextRound'),
      tableWrap: $('tableWrap'),
      tableFrame: $('tableFrame'),
      zoneDragon: $('zoneDragon'),
      zoneTie: $('zoneTie'),
      zoneTiger: $('zoneTiger'),
      starDragon: $('starDragon'),
      starTiger: $('starTiger'),
      totDragon: $('totDragon'),
      totTie: $('totTie'),
      totTiger: $('totTiger'),
      myDragon: $('myDragon'),
      myTie: $('myTie'),
      myTiger: $('myTiger'),
      chipsDragon: $('chipsDragon'),
      chipsTie: $('chipsTie'),
      chipsTiger: $('chipsTiger'),
      ratioDragonTxt: $('ratioDragonTxt'),
      ratioTigerTxt: $('ratioTigerTxt'),
      ratioFillD: $('ratioFillD'),
      ratioFillT: $('ratioFillT'),
      chipTray: $('chipTray'),
      totalBetTxt: $('totalBetTxt'),
      btnClear: $('btnClear'),
      btnRepeat: $('btnRepeat'),
      btnDouble: $('btnDouble'),
      btnDeal: $('btnDeal'),
      toast: $('toast'),
      trendModal: $('trendModal'),
      closeTrend: $('closeTrend'),
      rulesModal: $('rulesModal'),
      closeRules: $('closeRules'),
    };

    let toastTimer = null;
    function showToast(msg) {
      el.toast.textContent = msg;
      el.toast.classList.add('show');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => el.toast.classList.remove('show'), 2200);
    }

    function shakeArena() {
      el.mainArena.classList.remove('shake-now');
      void el.mainArena.offsetWidth;
      el.mainArena.classList.add('shake-now');
    }

    function clearTimers() {
      state.timers.forEach((id) => clearTimeout(id));
      state.timers = [];
      clearTimeout(state.countdownTimer);
      state.countdownTimer = null;
    }

    function sched(fn, ms) {
      const id = setTimeout(fn, ms);
      state.timers.push(id);
      return id;
    }


    function renderHistory() {
      const vis = state.history.slice(-18);
      el.beadList.innerHTML = vis.map((item, idx) => {
        const latest = idx === vis.length - 1 ? 'latest' : '';
        const cls = item.winner === 'dragon' ? 'd' : item.winner === 'tiger' ? 't' : 'tie';
        const txt = item.winner === 'dragon' ? 'D' : item.winner === 'tiger' ? 'T' : 'Tie';
        return `<div class="bead ${cls} ${latest}" title="Ronda #${item.round}: D ${item.dragonCard.label} vs T ${item.tigerCard.label}">${txt}</div>`;
      }).join('');

      const dCnt = state.history.filter((h) => h.winner === 'dragon').length;
      const tCnt = state.history.filter((h) => h.winner === 'tiger').length;
      const sum = Math.max(1, dCnt + tCnt);
      const dPct = Math.round((dCnt / sum) * 100);
      const tPct = 100 - dPct;
      el.ratioDragonTxt.textContent = dPct + '%';
      el.ratioTigerTxt.textContent = tPct + '%';
      el.ratioFillD.style.width = dPct + '%';
      el.ratioFillT.style.width = tPct + '%';
    }


    function updateCardsVisual(dFlipped, tFlipped) {
      const showW = state.phase === 'battle_strike' || state.phase === 'result';
      const dWin = showW && state.winner === 'dragon';
      const tWin = showW && state.winner === 'tiger';
      const tieW = showW && state.winner === 'tie';

      el.cardDragon.classList.toggle('win-dragon', dWin);
      el.cardDragon.classList.toggle('win-tie', tieW);
      el.cardTiger.classList.toggle('win-tiger', tWin);
      el.cardTiger.classList.toggle('win-tie', tieW);

      el.cardDragon.style.transform = !dFlipped
        ? 'rotateY(0deg) rotateX(6deg) rotateZ(-1.5deg)'
        : dWin ? 'rotateY(180deg) rotateX(-3deg) translateY(-7px) scale(1.09)'
        : tieW ? 'rotateY(180deg) rotateX(-2deg) translateY(-4px) scale(1.04)'
        : tWin ? 'rotateY(180deg) rotateX(8deg) translateY(3px) scale(0.93)'
        : 'rotateY(180deg) scale(1.02)';
      el.cardDragon.style.opacity = tWin ? '0.64' : '1';

      el.cardTiger.style.transform = !tFlipped
        ? 'rotateY(0deg) rotateX(6deg) rotateZ(1.5deg)'
        : tWin ? 'rotateY(180deg) rotateX(-3deg) translateY(-7px) scale(1.09)'
        : tieW ? 'rotateY(180deg) rotateX(-2deg) translateY(-4px) scale(1.04)'
        : dWin ? 'rotateY(180deg) rotateX(8deg) translateY(3px) scale(0.93)'
        : 'rotateY(180deg) scale(1.02)';
      el.cardTiger.style.opacity = dWin ? '0.64' : '1';

      el.tagDragon.innerHTML = 'Dragón' + (dWin ? '<span class="win-mark">· GANA</span>' : '');
      el.tagTiger.innerHTML = 'Tigre' + (tWin ? '<span class="win-mark">· GANA</span>' : '');
      el.powerDragon.textContent = dFlipped && state.dragonCard ? 'Poder ' + state.dragonCard.rank : 'A(1) – K(13)';
      el.powerTiger.textContent = tFlipped && state.tigerCard ? 'Poder ' + state.tigerCard.rank : 'A(1) – K(13)';
    }


    function openTrendModal() {
      const h = state.history;
      const tot = Math.max(1, h.length);
      const dW = h.filter((x) => x.winner === 'dragon').length;
      const tW = h.filter((x) => x.winner === 'tiger').length;
      const tieW = h.filter((x) => x.winner === 'tie').length;
      $('statD').textContent = dW;
      $('statDPct').textContent = Math.round((dW / tot) * 100) + '%';
      $('statTie').textContent = tieW;
      $('statTiePct').textContent = Math.round((tieW / tot) * 100) + '%';
      $('statT').textContent = tW;
      $('statTPct').textContent = Math.round((tW / tot) * 100) + '%';

      // Build Big Road
      const cols = [];
      let pendingTies = 0;
      for (const item of h) {
        if (item.winner === 'tie') {
          if (cols.length > 0) cols[cols.length - 1].cells[cols[cols.length - 1].cells.length - 1].ties++;
          else pendingTies++;
          continue;
        }
        const last = cols[cols.length - 1];
        if (last && last.side === item.winner) {
          last.cells.push({ w: item.winner, ties: 0 });
        } else {
          cols.push({ side: item.winner, cells: [{ w: item.winner, ties: pendingTies }] });
          pendingTies = 0;
        }
      }
      const visCols = cols.slice(-14);
      $('bigRoadCols').innerHTML = visCols.map((col) => {
        let html = '<div class="road-col">';
        for (let r = 0; r < 6; r++) {
          const c = col.cells[r];
          if (!c) html += '<div class="road-cell"></div>';
          else {
            const cls = c.w === 'dragon' ? 'd' : 't';
            const badge = c.ties > 0 ? `<span class="tie-dot">${c.ties}</span>` : '';
            html += `<div class="road-cell ${cls}">${c.w === 'dragon' ? 'D' : 'T'}${badge}</div>`;
          }
        }
        return html + '</div>';
      }).join('');

      const recent = [...h].reverse().slice(0, 8);
      $('recentDuelsList').innerHTML = recent.map((item) => {
        const wCol = item.winner === 'dragon' ? '#7dd3fc' : item.winner === 'tiger' ? '#fdba74' : '#6ee7b7';
        const wTxt = item.winner === 'dragon' ? 'Dragón' : item.winner === 'tiger' ? 'Tigre' : 'Empate';
        return `<div style="display:flex;justify-content:space-between;padding:8px 12px;border-bottom:1px solid rgba(255,255,255,0.06);font-size:12px;">
          <span style="font-family:var(--font-mono);color:#94a3b8;">#${item.round}</span>
          <span style="font-family:var(--font-mono);font-weight:800;">D: ${item.dragonCard.label} vs T: ${item.tigerCard.label}</span>
          <strong style="color:${wCol};">${wTxt}</strong>
        </div>`;
      }).join('');

      el.trendModal.classList.add('open');
    }


  /* ==============================================================
     ECONOMÍA HOME CASH (adaptación)
     Saldo y apuestas vienen de la cuenta. La apuesta se registra al repartir y el
     pago se liquida al terminar la ronda (o al salir de la pantalla).
     Oro: 70 % de rondas ganables sobre las zonas apostadas.
     Créditos: reparto natural del zapato (ventaja de la casa, incluida la regla de empate).
     ============================================================== */
  const CHIP_SETS = { oro: [10, 25, 50, 100, 250], creditos: [50, 100, 200, 500, 1000] };
  const CHIP_STYLE_LIST = [
    { bg: 'radial-gradient(circle at 32% 28%,#67e8f9,#0891b2 58%,#155e75)', ring: '#cffafe', text: '#ecfeff' },
    { bg: 'radial-gradient(circle at 32% 28%,#6ee7b7,#059669 58%,#065f46)', ring: '#d1fae5', text: '#ecfdf5' },
    { bg: 'radial-gradient(circle at 32% 28%,#93c5fd,#2563eb 58%,#1e3a8a)', ring: '#dbeafe', text: '#eff6ff' },
    { bg: 'radial-gradient(circle at 32% 28%,#fde047,#d97706 58%,#78350f)', ring: '#fef9c3', text: '#fffbeb' },
    { bg: 'radial-gradient(circle at 32% 28%,#f0abfc,#9333ea 58%,#581c87)', ring: '#fae8ff', text: '#fdf4ff' },
  ];
  const SOUND_KEY = 'dragon_tiger_vip_sound_v2';
  const fmt = (n) => Math.round(n).toLocaleString('es-ES');
  const fmtAmt = (cur, v) => (cur === 'creditos' ? formatCredits(Math.round(v)) : fmt(v));
  const chipLabel = (cur, v) => (cur === 'creditos' ? Math.round(v / 10) : v);
  const curName = () => (state.currency === 'oro' ? 'Oro' : 'Créditos');
  const balanceOf = (cur) => {
    const u = latestRef.current.user;
    return Math.max(0, Number(cur === 'oro' ? u.coins : u.balance) || 0);
  };
  const totalBet = () => state.bets.dragon + state.bets.tie + state.bets.tiger;
  const availableBalance = () => balanceOf(state.currency) - totalBet();

  function seedHistory() {
    const seed = ['dragon','dragon','dragon','tiger','dragon','dragon','dragon','dragon','tie','tiger','tiger','dragon','dragon','tiger','tiger','dragon','tiger'];
    return seed.map((w, idx) => {
      const dR = w === 'dragon' ? 8 + (idx % 6) : w === 'tiger' ? 1 + (idx % 5) : 6;
      const tR = w === 'tiger' ? 8 + (idx % 6) : w === 'dragon' ? 1 + (idx % 5) : 6;
      return {
        round: idx + 1,
        winner: w,
        dragonCard: { rank: dR, label: RANKS[dR - 1], suit: SUITS[idx % 4] },
        tigerCard: { rank: tR, label: RANKS[tR - 1], suit: SUITS[(idx + 1) % 4] },
      };
    });
  }

  let soundPref = true;
  try { soundPref = localStorage.getItem(SOUND_KEY) !== 'off'; } catch (_) {}
  sfx.enabled = soundPref;

  const state = {
    currency: 'oro',
    sound: soundPref,
    autoRound: false,
    countdown: 10,
    selectedTier: 1,
    phase: 'betting', // betting | starting | stop_betting | clash | dealing | reveal_dragon | reveal_tiger | battle_strike | result
    bets: { dragon: 0, tie: 0, tiger: 0 },
    lastChips: null,
    rivalTotals: { dragon: 0, tie: 0, tiger: 0 },
    chips: [],
    shoe: createShoe(8),
    dragonCard: null,
    tigerCard: null,
    winner: null,
    playerWon: false,
    history: seedHistory(),
    pending: null,
    timers: [],
    countdownTimer: null,
    ambientTimer: null,
  };

  function setSound(on) {
    state.sound = on;
    sfx.enabled = on;
    try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch (_) {}
  }

  function makeChip(zone, tier, value) {
    return { zone, tier, value, x: 20 + Math.random() * 60, y: 26 + Math.random() * 48, isRival: false };
  }

  function renderChipTray() {
    const cur = state.currency;
    const avail = availableBalance();
    el.chipTray.innerHTML = CHIP_SETS[cur].map((v, i) => {
      const s = CHIP_STYLE_LIST[i];
      const sel = state.selectedTier === i ? 'selected' : '';
      const dim = avail < v ? 'dim' : '';
      return '<button type="button" class="tray-chip ' + sel + ' ' + dim + '" data-tier="' + i + '" style="background:' + s.bg + ';border:3px dashed ' + s.ring + ';color:' + s.text + ';">' + chipLabel(cur, v) + '</button>';
    }).join('');
  }

  function renderZoneChips(zone) {
    const container = zone === 'dragon' ? el.chipsDragon : zone === 'tie' ? el.chipsTie : el.chipsTiger;
    const cur = state.currency;
    const list = state.chips.filter((c) => c.zone === zone).slice(-19);
    container.innerHTML = list.map((c) => {
      const s = CHIP_STYLE_LIST[c.tier];
      return '<div class="felt-chip" style="left:' + c.x + '%;top:' + c.y + '%;background:' + s.bg + ';border:2px dashed ' + s.ring + ';color:' + s.text + ';opacity:' + (c.isRival ? 0.72 : 1) + ';">' + chipLabel(cur, c.value) + '</div>';
    }).join('');
  }

  function renderUI() {
    const cur = state.currency;
    const tb = totalBet();
    const isBet = state.phase === 'betting';
    root.className = 'dragon-root ' + (cur === 'oro' ? 'mode-oro' : 'mode-creditos');
    el.btnOro.className = 'curr-btn' + (cur === 'oro' ? ' active-oro' : '');
    el.btnCreditos.className = 'curr-btn' + (cur === 'creditos' ? ' active-creditos' : '');
    el.balDisplay.textContent = fmtAmt(cur, availableBalance());
    el.btnSound.textContent = state.sound ? '🔊' : '🔇';
    el.btnAuto.className = 'icon-btn' + (state.autoRound ? ' active' : '');
    el.btnAuto.textContent = state.autoRound ? '⏱ Auto ON' : '⏱ Auto';

    const dTot = state.rivalTotals.dragon + state.bets.dragon;
    const tieTot = state.rivalTotals.tie + state.bets.tie;
    const tTot = state.rivalTotals.tiger + state.bets.tiger;
    el.totDragon.textContent = fmtAmt(cur, dTot);
    el.totTie.textContent = fmtAmt(cur, tieTot);
    el.totTiger.textContent = fmtAmt(cur, tTot);
    el.starDragon.textContent = dTot > tTot ? '★ Mesa' : 'Mesa';
    el.starTiger.textContent = tTot > dTot ? '★ Mesa' : 'Mesa';
    el.myDragon.textContent = state.bets.dragon > 0 ? 'Tú: ' + fmtAmt(cur, state.bets.dragon) : 'Tecla 1';
    el.myTie.textContent = state.bets.tie > 0 ? 'Tú: ' + fmtAmt(cur, state.bets.tie) : 'Tecla 2';
    el.myTiger.textContent = state.bets.tiger > 0 ? 'Tú: ' + fmtAmt(cur, state.bets.tiger) : 'Tecla 3';

    root.querySelectorAll('.undo-chip-btn').forEach((btn) => {
      const z = btn.getAttribute('data-undo');
      btn.style.display = isBet && state.bets[z] > 0 ? 'inline-block' : 'none';
    });

    el.totalBetTxt.textContent = fmtAmt(cur, tb) + ' ' + curName();
    el.btnClear.disabled = !isBet || tb === 0;
    el.btnRepeat.disabled = !isBet || !state.lastChips;
    el.btnDouble.disabled = !isBet || tb === 0;
    el.btnDeal.disabled = state.phase !== 'betting' && state.phase !== 'result';
    el.btnDeal.textContent = state.phase === 'betting'
      ? (tb > 0 ? '✨ ¡Repartir Cartas!' : '✨ Ver Duelo')
      : state.phase === 'result'
      ? '✨ Siguiente Ronda'
      : '⚡ Batalla en Curso...';

    if (state.autoRound && isBet) {
      el.centerIndicator.innerHTML = '<div class="clock-circle ' + (state.countdown <= 3 ? 'urgent' : '') + '">' + state.countdown + '</div>';
    } else {
      el.centerIndicator.innerHTML = '<div class="vs-badge">VS</div>';
    }

    el.guardianDragon.className = 'guardian-card guardian-dragon';
    el.guardianTiger.className = 'guardian-card guardian-tiger';
    if (state.phase === 'clash') {
      el.guardianDragon.classList.add('lunge-left');
      el.guardianTiger.classList.add('lunge-right');
    } else if (state.phase === 'battle_strike' || state.phase === 'result') {
      if (state.winner === 'dragon') {
        el.guardianDragon.classList.add('lunge-left');
        el.guardianTiger.classList.add('recoil');
      } else if (state.winner === 'tiger') {
        el.guardianTiger.classList.add('lunge-right');
        el.guardianDragon.classList.add('recoil');
      }
    }

    const showWin = state.phase === 'battle_strike' || state.phase === 'result';
    el.zoneDragon.classList.toggle('win-highlight-dragon', showWin && state.winner === 'dragon');
    el.zoneTie.classList.toggle('win-highlight-tie', showWin && state.winner === 'tie');
    el.zoneTiger.classList.toggle('win-highlight-tiger', showWin && state.winner === 'tiger');

    renderChipTray();
  }

  function placeChip(zone) {
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const tier = state.selectedTier;
    const v = CHIP_SETS[cur][tier];
    if (availableBalance() < v) {
      sfx.chipRemove();
      showToast('Saldo insuficiente en ' + curName() + '. Pulsa Caja para recargar.');
      return;
    }
    state.bets[zone] += v;
    state.chips.push(makeChip(zone, tier, v));
    sfx.chipPlace(v);
    renderZoneChips(zone);
    renderUI();
  }

  function undoZoneChip(zone) {
    if (state.phase !== 'betting') return;
    for (let i = state.chips.length - 1; i >= 0; i--) {
      const c = state.chips[i];
      if (c.zone === zone && !c.isRival) {
        state.chips.splice(i, 1);
        state.bets[zone] = Math.max(0, state.bets[zone] - c.value);
        sfx.chipRemove();
        renderZoneChips(zone);
        renderUI();
        return;
      }
    }
  }

  function clearBets() {
    if (state.phase !== 'betting' || totalBet() === 0) return;
    state.bets = { dragon: 0, tie: 0, tiger: 0 };
    state.chips = state.chips.filter((c) => c.isRival);
    sfx.chipRemove();
    ['dragon', 'tie', 'tiger'].forEach(renderZoneChips);
    renderUI();
  }

  function repeatBets() {
    if (state.phase !== 'betting' || !state.lastChips) return;
    const need = state.lastChips.reduce((a, c) => a + c.value, 0);
    if (availableBalance() < need) {
      showToast('Saldo insuficiente para repetir la apuesta anterior.');
      return;
    }
    state.lastChips.forEach((c) => {
      state.bets[c.zone] += c.value;
      state.chips.push(makeChip(c.zone, c.tier, c.value));
    });
    ['dragon', 'tie', 'tiger'].forEach(renderZoneChips);
    sfx.chipPlace(need);
    renderUI();
  }

  function doubleBets() {
    if (state.phase !== 'betting') return;
    const tb = totalBet();
    if (!tb) return;
    if (availableBalance() < tb) {
      showToast('Saldo insuficiente para doblar.');
      return;
    }
    const mine = state.chips.filter((c) => !c.isRival);
    mine.forEach((c) => {
      state.bets[c.zone] += c.value;
      state.chips.push(makeChip(c.zone, c.tier, c.value));
    });
    ['dragon', 'tie', 'tiger'].forEach(renderZoneChips);
    sfx.chipPlace(tb);
    renderUI();
  }

  function switchCurrency(target) {
    if (state.currency === target) return;
    if (state.phase !== 'betting') { showToast('Espera a que termine la ronda.'); return; }
    state.bets = { dragon: 0, tie: 0, tiger: 0 };
    state.chips = [];
    state.currency = target;
    sfx.uiClick();
    seedAmbientRivals();
    renderUI();
  }

  function drawCard() {
    if (state.shoe.length < 24) state.shoe = createShoe(8);
    return state.shoe.pop();
  }

  // Cartas que cumplen el resultado elegido (para la ventaja del jugador en Oro).
  function cardsFor(winner) {
    const pick = () => SUITS[Math.floor(Math.random() * 4)];
    let d, t;
    if (winner === 'tie') {
      d = t = 1 + Math.floor(Math.random() * 13);
    } else if (winner === 'dragon') {
      t = 1 + Math.floor(Math.random() * 12);
      d = t + 1 + Math.floor(Math.random() * (13 - t));
    } else {
      d = 1 + Math.floor(Math.random() * 12);
      t = d + 1 + Math.floor(Math.random() * (13 - d));
    }
    return [
      { rank: d, label: RANKS[d - 1], suit: pick() },
      { rank: t, label: RANKS[t - 1], suit: pick() },
    ];
  }

  // Oro: 70 % de rondas ganables para las zonas apostadas. Créditos: reparto natural.
  function pickForcedOutcome(cur, bets) {
    const sides = ['dragon', 'tie', 'tiger'];
    const betSides = sides.filter((s) => bets[s] > 0);
    if (cur !== 'oro' || betSides.length === 0 || betSides.length === 3) return null;
    const wantWin = Math.random() < winRateFor('coins');
    const pool = wantWin ? betSides : sides.filter((s) => !betSides.includes(s));
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function computePayout(win, bets, cur) {
    let payout = 0;
    let refund = 0;
    if (win === 'dragon') payout = bets.dragon * 2;
    else if (win === 'tiger') payout = bets.tiger * 2;
    else {
      payout = bets.tie * 14;
      refund = Math.floor((bets.dragon + bets.tiger) * 0.5);
      payout += refund;
    }
    if (cur === 'creditos') payout = Math.floor(payout / 10) * 10;
    return { payout, refund };
  }

  function settleRound() {
    const p = state.pending;
    if (!p || p.settled) return;
    p.settled = true;
    const won = p.payout > p.stake;
    const winLabel = p.win === 'tie' ? 'Empate' : p.win === 'dragon' ? 'Dragón' : 'Tigre';
    Promise.resolve(latestRef.current.onSettleRound({
      roundId: p.roundId,
      betKind: p.cur === 'oro' ? 'coins' : 'cash',
      stakeAmount: p.stake,
      outcome: won ? 'won' : 'lost',
      multiplierBps: Math.round((p.payout / p.stake) * 100),
      payoutAmount: p.payout,
      coinReward: 0,
      summary: 'Dragón vs. Tigre · ' + winLabel + ' · ' + (won ? 'ganó' : 'perdió'),
    })).catch(() => showToast('No se pudo registrar el resultado'));
  }

  function scheduleCountdown() {
    clearTimeout(state.countdownTimer);
    if (!state.autoRound || state.phase !== 'betting') return;
    state.countdownTimer = setTimeout(() => {
      state.countdown--;
      if (state.countdown <= 0) {
        if (totalBet() > 0 && totalBet() <= availableBalance()) {
          startDuel();
          return;
        }
        if (totalBet() > availableBalance()) {
          state.autoRound = false;
          showToast('Auto desactivado: saldo insuficiente.');
          renderUI();
          return;
        }
        state.countdown = 10;
      }
      sfx.tick(state.countdown <= 3);
      renderUI();
      scheduleCountdown();
    }, 1000);
  }

  async function startDuel() {
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const stake = totalBet();
    if (stake <= 0) { showToast('Coloca una ficha en Dragón, Empate o Tigre.'); return; }
    if (stake > balanceOf(cur)) { showToast('Saldo insuficiente para esta apuesta.'); return; }

    clearTimers();
    clearTimeout(state.countdownTimer);
    const bets = { ...state.bets };
    const chipsSnap = state.chips.filter((c) => !c.isRival).map((c) => ({ zone: c.zone, tier: c.tier, value: c.value }));
    state.phase = 'starting';
    renderUI();

    let roundId = null;
    try {
      roundId = await latestRef.current.onStartRound({
        betKind: cur === 'oro' ? 'coins' : 'cash',
        stakeAmount: stake,
        summary: 'Dragón vs. Tigre · ' + fmtAmt(cur, stake) + ' ' + (cur === 'oro' ? 'Oro' : 'Créditos'),
      });
    } catch (_) {
      roundId = null;
    }
    if (!roundId) {
      if (alive) {
        state.phase = 'betting';
        renderUI();
        if (state.autoRound) scheduleCountdown();
      }
      return;
    }

    state.lastChips = chipsSnap;
    const forced = pickForcedOutcome(cur, bets);
    let dCard, tCard;
    if (forced) {
      [dCard, tCard] = cardsFor(forced);
    } else {
      dCard = drawCard();
      tCard = drawCard();
    }
    const win = dCard.rank > tCard.rank ? 'dragon' : tCard.rank > dCard.rank ? 'tiger' : 'tie';
    const { payout, refund } = computePayout(win, bets, cur);
    state.pending = { roundId, cur, stake, bets, payout, refund, win, settled: false, dCard, tCard };

    // Si la pantalla se cerró durante la espera, se liquida ya.
    if (!alive) { settleRound(); return; }

    state.dragonCard = dCard;
    state.tigerCard = tCard;
    state.winner = null;
    el.frontDragon.innerHTML = renderCardFaceHTML(dCard);
    el.frontTiger.innerHTML = renderCardFaceHTML(tCard);

    // 1. Se cierran las apuestas + gong
    state.phase = 'stop_betting';
    el.overlayStop.classList.add('show');
    sfx.gong();
    renderUI();

    // 2. Carga de los guardianes (540 ms)
    sched(() => {
      el.overlayStop.classList.remove('show');
      state.phase = 'clash';
      el.vsSlamBox.style.display = 'none';
      el.overlayClash.classList.add('show');
      sfx.battleCharge();
      renderUI();
    }, 540);

    // 3. Impacto del choque (860 ms)
    sched(() => {
      el.vsSlamBox.style.display = 'block';
      shakeArena();
      triggerClashCollisionFX();
      sfx.battleCollision();
    }, 860);

    // 4. Se reparten las dos cartas boca abajo (1660 ms)
    sched(() => {
      el.overlayClash.classList.remove('show');
      state.phase = 'dealing';
      el.cardDragon.classList.remove('deal-left');
      el.cardTiger.classList.remove('deal-right');
      void el.cardDragon.offsetWidth;
      el.cardDragon.classList.add('deal-left');
      el.cardTiger.classList.add('deal-right');
      sfx.cardDeal(0);
      sfx.cardDeal(0.18);
      updateCardsVisual(false, false);
      renderUI();
    }, 1660);

    // 5. Se voltea la carta del Dragón (2200 ms)
    sched(() => {
      state.phase = 'reveal_dragon';
      sfx.cardFlip('dragon', dCard.rank);
      updateCardsVisual(true, false);
      sched(() => sfx.heartbeat(dCard.rank >= 9), 300);
    }, 2200);

    // 6. Se voltea la carta del Tigre (2960 ms)
    sched(() => {
      state.phase = 'reveal_tiger';
      sfx.cardFlip('tiger', tCard.rank);
      updateCardsVisual(true, true);
    }, 2960);

    // 7. Golpe decisivo (3560 ms)
    sched(() => {
      state.winner = win;
      state.phase = 'battle_strike';
      el.strikePill.textContent = win === 'dragon'
        ? '⚡ ¡RAYO DEL DRAGÓN!'
        : win === 'tiger'
        ? '🔥 ¡ZARPAZO DEL TIGRE!'
        : '✦ ¡CHOQUE IMPERIAL 1:13!';
      el.overlayStrike.classList.add('show');
      shakeArena();
      triggerBattleStrikeFX(win);
      sfx.battleStrike(win);
      updateCardsVisual(true, true);
      renderUI();
    }, 3560);

    // 8. Resultado y pago (4220 ms)
    sched(showResult, 4220);
  }

  function showResult() {
    const p = state.pending;
    if (!p) return;
    el.overlayStrike.classList.remove('show');
    state.phase = 'result';
    sfx.chipSweep();

    const net = p.payout - p.stake;
    state.playerWon = net > 0;
    if (p.payout > 0) {
      if (net > 0) {
        triggerWinCoinsFX();
        sched(() => sfx.playerWin(p.win === 'tie' && p.bets.tie > 0), 160);
      }
    } else {
      sched(() => sfx.playerLose(), 200);
    }

    settleRound();

    state.chips = state.chips.filter((c) => c.zone === p.win);
    ['dragon', 'tie', 'tiger'].forEach(renderZoneChips);

    state.history.push({
      round: (state.history[state.history.length - 1]?.round || 0) + 1,
      winner: p.win,
      dragonCard: p.dCard,
      tigerCard: p.tCard,
    });
    if (state.history.length > 60) state.history.shift();
    renderHistory();

    el.resTitle.textContent = p.win === 'dragon'
      ? '¡VICTORIA DEL DRAGÓN!'
      : p.win === 'tiger'
      ? '¡VICTORIA DEL TIGRE!'
      : '¡EMPATE IMPERIAL 1:13!';
    el.resSub.textContent = 'Dragón ' + p.dCard.label + ' (' + p.dCard.rank + ') vs Tigre ' + p.tCard.label + ' (' + p.tCard.rank + ')' +
      (p.refund > 0 ? ' · 50% devuelto (+' + fmtAmt(p.cur, p.refund) + ')' : '');
    el.resPayout.textContent = p.payout > 0
      ? '+' + fmtAmt(p.cur, p.payout) + ' ' + (p.cur === 'oro' ? 'Oro' : 'Créditos')
      : 'Sin premio';
    el.resultStrip.className = 'result-strip show ' + (p.win === 'dragon' ? 'win-d' : p.win === 'tiger' ? 'win-t' : 'win-tie');

    updateCardsVisual(true, true);
    renderUI();

    if (state.autoRound) {
      // Sin premio, la siguiente ronda automática arranca antes.
      sched(resetToBetting, net > 0 ? 3600 : 2200);
    }
  }

  function resetToBetting() {
    if (state.phase !== 'result') return;
    clearTimers();
    state.pending = null;
    state.phase = 'betting';
    state.dragonCard = null;
    state.tigerCard = null;
    state.winner = null;
    state.playerWon = false;
    state.bets = { dragon: 0, tie: 0, tiger: 0 };
    state.countdown = 10;
    el.resultStrip.className = 'result-strip';
    el.overlayStop.classList.remove('show');
    el.overlayClash.classList.remove('show');
    el.overlayStrike.classList.remove('show');
    updateCardsVisual(false, false);
    seedAmbientRivals();
    renderUI();
    if (state.autoRound) scheduleCountdown();
  }

  function seedAmbientRivals() {
    const cur = state.currency;
    const base = cur === 'oro' ? 60 : 600;
    const span = cur === 'oro' ? 110 : 1100;
    state.rivalTotals = {
      dragon: base + Math.floor(Math.random() * span),
      tie: Math.floor(base * 0.25 + Math.random() * span * 0.4),
      tiger: base + Math.floor(Math.random() * span),
    };
    state.chips = [];
    ['dragon', 'tie', 'tiger'].forEach((z) => {
      const cnt = z === 'tie' ? 2 : 3;
      for (let i = 0; i < cnt; i++) {
        const tier = i % 3;
        state.chips.push({
          zone: z, tier, value: CHIP_SETS[cur][tier],
          x: 18 + Math.random() * 64, y: 26 + Math.random() * 48, isRival: true,
        });
      }
      renderZoneChips(z);
    });
  }

  /* ---------------- EVENTOS ---------------- */
  const elBtnBack = $('btnBack');
  elBtnBack.addEventListener('click', () => latestRef.current.onGoBack());
  el.btnReload.addEventListener('click', () => latestRef.current.onGoWallet());
  el.btnOro.addEventListener('click', () => switchCurrency('oro'));
  el.btnCreditos.addEventListener('click', () => switchCurrency('creditos'));

  el.btnSound.addEventListener('click', () => {
    setSound(!state.sound);
    if (state.sound) sfx.uiClick();
    renderUI();
  });
  el.btnAuto.addEventListener('click', () => {
    state.autoRound = !state.autoRound;
    state.countdown = 10;
    sfx.uiClick();
    renderUI();
    if (state.autoRound && state.phase === 'betting') scheduleCountdown();
    else clearTimeout(state.countdownTimer);
  });
  el.btnRules.addEventListener('click', () => { sfx.uiClick(); el.rulesModal.classList.add('open'); });
  el.closeRules.addEventListener('click', () => el.rulesModal.classList.remove('open'));
  el.rulesModal.addEventListener('click', (e) => { if (e.target === el.rulesModal) el.rulesModal.classList.remove('open'); });

  el.btnTrend.addEventListener('click', () => { sfx.uiClick(); openTrendModal(); });
  el.closeTrend.addEventListener('click', () => el.trendModal.classList.remove('open'));
  el.trendModal.addEventListener('click', (e) => { if (e.target === el.trendModal) el.trendModal.classList.remove('open'); });

  el.chipTray.addEventListener('click', (e) => {
    const btn = e.target.closest('.tray-chip');
    if (!btn) return;
    state.selectedTier = Number(btn.getAttribute('data-tier'));
    sfx.uiClick();
    renderChipTray();
  });

  ['zoneDragon', 'zoneTie', 'zoneTiger'].forEach((id) => {
    const node = el[id];
    const zone = node.getAttribute('data-zone');
    node.addEventListener('click', (e) => {
      if (e.target.closest('.undo-chip-btn')) { undoZoneChip(zone); return; }
      placeChip(zone);
    });
    node.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      undoZoneChip(zone);
    });
  });

  el.btnClear.addEventListener('click', clearBets);
  el.btnRepeat.addEventListener('click', repeatBets);
  el.btnDouble.addEventListener('click', doubleBets);
  el.btnDeal.addEventListener('click', () => {
    if (state.phase === 'betting') startDuel();
    else if (state.phase === 'result') resetToBetting();
  });
  el.btnNextRound.addEventListener('click', resetToBetting);

  // Inclinación 3D de la mesa (solo con ratón)
  el.tableWrap.addEventListener('pointermove', (e) => {
    if (e.pointerType !== 'mouse') return;
    const r = el.tableWrap.getBoundingClientRect();
    const nx = (e.clientX - r.left) / r.width - 0.5;
    const ny = (e.clientY - r.top) / r.height - 0.5;
    el.tableFrame.style.transform = 'rotateX(' + (-ny * 3.5).toFixed(2) + 'deg) rotateY(' + (nx * 4.2).toFixed(2) + 'deg)';
  });
  el.tableWrap.addEventListener('pointerleave', () => {
    el.tableFrame.style.transform = 'rotateX(0deg) rotateY(0deg)';
  });

  function onKeyDown(e) {
    if (el.trendModal.classList.contains('open') || el.rulesModal.classList.contains('open')) {
      if (e.key === 'Escape') {
        el.trendModal.classList.remove('open');
        el.rulesModal.classList.remove('open');
      }
      return;
    }
    if (e.key === '1') placeChip('dragon');
    else if (e.key === '2') placeChip('tie');
    else if (e.key === '3') placeChip('tiger');
    else if (e.key === 'r' || e.key === 'R') repeatBets();
    else if (e.key === 'c' || e.key === 'C') clearBets();
    else if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement && ['BUTTON', 'INPUT'].includes(document.activeElement.tagName)) return;
      e.preventDefault();
      if (state.phase === 'betting') startDuel();
      else if (state.phase === 'result') resetToBetting();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  // Mesa ambiental (fichas de otros jugadores, solo visual)
  state.ambientTimer = setInterval(() => {
    if (state.phase !== 'betting' || Math.random() > 0.6) return;
    const r = Math.random();
    const z = r < 0.45 ? 'dragon' : r < 0.9 ? 'tiger' : 'tie';
    const tier = Math.floor(Math.random() * 3);
    const v = CHIP_SETS[state.currency][tier];
    state.rivalTotals[z] += v;
    if (state.chips.filter((c) => c.zone === z && c.isRival).length < 7) {
      state.chips.push({ zone: z, tier, value: v, x: 18 + Math.random() * 64, y: 26 + Math.random() * 48, isRival: true });
      renderZoneChips(z);
    }
    renderUI();
  }, 1450);

  // Arranque
  seedAmbientRivals();
  renderHistory();
  updateCardsVisual(false, false);
  renderUI();
  apiRef.current = { refresh: () => renderUI() };

  return () => {
    alive = false;
    // Si la ronda ya se pagó en el servidor pero no se liquidó, se liquida ahora.
    if (state.pending && !state.pending.settled) settleRound();
    clearTimers();
    clearTimeout(state.countdownTimer);
    clearInterval(state.ambientTimer);
    window.removeEventListener('keydown', onKeyDown);
    window.removeEventListener('resize', resizeFX);
    cancelAnimationFrame(fxRaf);
    apiRef.current = null;
  };
}
