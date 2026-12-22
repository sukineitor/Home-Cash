// @ts-nocheck
// Hipódromo VIP: diseño y animaciones de la referencia integrados en Home Cash.
// La apuesta se conecta a la economía compartida (saldo, inicio y liquidación de carrera).
import * as React from 'react';
import { winRateFor } from '../../utils/odds';
import { formatCredits } from '../../utils/storage';
import { HIPODROMO_CSS, HIPODROMO_MARKUP } from './hipodromoAssets';

export interface HipodromoVipGameProps {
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

export function HipodromoVipGame(props: HipodromoVipGameProps) {
  const rootRef = React.useRef(null);
  const latestRef = React.useRef(props);
  latestRef.current = props;
  const apiRef = React.useRef(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return mountHipodromo(root, latestRef, apiRef);
  }, []);

  React.useEffect(() => {
    if (apiRef.current) apiRef.current.refresh();
  }, [props.user.coins, props.user.balance]);

  return (
    <>
      <style>{HIPODROMO_CSS}</style>
      <div ref={rootRef} className="hipodromo-root mode-oro" dangerouslySetInnerHTML={{ __html: HIPODROMO_MARKUP }} />
    </>
  );
}

function mountHipodromo(root, latestRef, apiRef) {
  const $ = (id) => root.querySelector('#' + id);
  let alive = true;
      const HORSES = [
        { id: 1, name: 'Esmeralda', color: '#22c55e', darkColor: '#15803d', lightColor: '#86efac', coatColor: '#4a3228', maneColor: '#1e1410', badgeText: '#ffffff' },
        { id: 2, name: 'Relámpago', color: '#eab308', darkColor: '#a16207', lightColor: '#fef08a', coatColor: '#9c5a2b', maneColor: '#422006', badgeText: '#1c1917' },
        { id: 3, name: 'Majestad',  color: '#a855f7', darkColor: '#6b21a8', lightColor: '#e9d5ff', coatColor: '#cbd5e1', maneColor: '#64748b', badgeText: '#ffffff' },
        { id: 4, name: 'Tornado',   color: '#f97316', darkColor: '#c2410c', lightColor: '#fed7aa', coatColor: '#5c3a21', maneColor: '#1c120a', badgeText: '#ffffff' },
        { id: 5, name: 'Centella',  color: '#0ea5e9', darkColor: '#0369a1', lightColor: '#bae6fd', coatColor: '#854d27', maneColor: '#291509', badgeText: '#ffffff' },
        { id: 6, name: 'Furia Roja',color: '#ef4444', darkColor: '#991b1b', lightColor: '#fecaca', coatColor: '#7c341d', maneColor: '#2a0f07', badgeText: '#ffffff' }
      ];

      let uidCounter = 0;
      function horsePortraitSVG(h, cls) {
        const u = ++uidCounter;
        return '<svg viewBox="0 0 96 96" class="' + (cls || '') + '" style="width:100%;height:100%;display:block" aria-hidden="true">' +
          '<defs><linearGradient id="ct' + u + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="' + h.coatColor + '"/><stop offset="100%" stop-color="' + h.maneColor + '"/></linearGradient>' +
          '<linearGradient id="hd' + u + '" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="' + h.lightColor + '"/><stop offset="42%" stop-color="' + h.color + '"/><stop offset="100%" stop-color="' + h.darkColor + '"/></linearGradient></defs>' +
          '<path d="M12 88 C16 58 26 38 42 26 L68 38 C64 56 62 72 68 88 Z" fill="url(#ct' + u + ')" stroke="#1c120a" stroke-width="2"/>' +
          '<path d="M40 24 C28 32 18 46 12 66 C18 62 24 58 28 52 C24 62 22 72 19 82 C28 74 34 62 38 48 Z" fill="' + h.maneColor + '"/>' +
          '<path d="M40 24 L60 20 L84 48 C87 53 84 61 77 63 L64 62 L52 54 L38 46 Z" fill="url(#ct' + u + ')" stroke="#1c120a" stroke-width="2" stroke-linejoin="round"/>' +
          '<path d="M39 24 L61 20 L74 37 L58 49 L40 42 Z" fill="url(#hd' + u + ')" stroke="#ffffff" stroke-opacity="0.45" stroke-width="1.4" stroke-linejoin="round"/>' +
          '<path d="M46 23 L49 8 L58 20 Z" fill="url(#hd' + u + ')" stroke="#1c120a" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<path d="M55 21 L61 9 L66 23 Z" fill="url(#hd' + u + ')" stroke="#1c120a" stroke-width="1.8" stroke-linejoin="round"/>' +
          '<ellipse cx="59" cy="34" rx="6.2" ry="5.2" fill="#1e1b18" stroke="#fef08a" stroke-width="1.3"/>' +
          '<circle cx="60.5" cy="33.5" r="2.2" fill="#ffffff"/><circle cx="61.2" cy="33.5" r="1.1" fill="#09090b"/>' +
          '<path d="M52 46 L76 53" stroke="#f59e0b" stroke-width="2.2" stroke-linecap="round"/>' +
          '<circle cx="72" cy="54" r="3.4" fill="none" stroke="#fde047" stroke-width="2"/>' +
          '<ellipse cx="79" cy="54" rx="2.2" ry="1.5" fill="#1c120a"/></svg>';
      }

      function horseshoeCrestHTML(h) {
        return '<div class="horseshoe-wrap">' +
          '<svg viewBox="0 0 120 120" style="position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 6px 14px rgba(0,0,0,0.65))" aria-hidden="true">' +
          '<defs><linearGradient id="sg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#fef9c3"/><stop offset="32%" stop-color="#facc15"/><stop offset="72%" stop-color="#ca8a04"/><stop offset="100%" stop-color="#713f12"/></linearGradient></defs>' +
          '<circle cx="60" cy="60" r="42" fill="#1c1209"/>' +
          '<path d="M24 22 C14 42 14 78 32 96 C46 110 74 110 88 96 C106 78 106 42 96 22 L82 28 C90 44 90 70 77 84 C67 94 53 94 43 84 C30 70 30 44 38 28 Z" fill="url(#sg)" stroke="#fef08a" stroke-width="2" stroke-linejoin="round"/>' +
          '<circle cx="24" cy="48" r="2.5" fill="#78350f"/><circle cx="26" cy="68" r="2.5" fill="#78350f"/><circle cx="38" cy="88" r="2.5" fill="#78350f"/>' +
          '<circle cx="96" cy="48" r="2.5" fill="#78350f"/><circle cx="94" cy="68" r="2.5" fill="#78350f"/><circle cx="82" cy="88" r="2.5" fill="#78350f"/></svg>' +
          '<div class="horseshoe-portrait">' + horsePortraitSVG(h) + '</div>' +
          '<div class="horseshoe-num" style="background:' + h.color + ';color:' + h.badgeText + '">' + h.id + '</div>' +
        '</div>';
      }

      const sound = {
        ctx: null,
        noiseBuf: null,
        muted: false,
        gallopTimer: null,
        crowd: null,
        getCtx() {
          if (this.muted) return null;
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
          }
          if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
          return this.ctx;
        },
        getNoise(ctx) {
          if (this.noiseBuf && this.noiseBuf.sampleRate === ctx.sampleRate) return this.noiseBuf;
          const len = ctx.sampleRate * 3;
          const buf = ctx.createBuffer(1, len, ctx.sampleRate);
          const d = buf.getChannelData(0);
          let b0 = 0, b1 = 0, b2 = 0;
          for (let i = 0; i < len; i++) {
            const w = Math.random() * 2 - 1;
            b0 = 0.997 * b0 + w * 0.029;
            b1 = 0.985 * b1 + w * 0.032;
            b2 = 0.95 * b2 + w * 0.048;
            d[i] = Math.max(-1, Math.min(1, (b0 + b1 + b2) * 1.35 + w * 0.25));
          }
          this.noiseBuf = buf;
          return buf;
        },
        chip(boost = 0) {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(1420 + boost * 95, now);
          o.frequency.exponentialRampToValueAtTime(520, now + 0.045);
          g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(0.13, now + 0.005);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.06);
        },
        clear() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(460, now); o.frequency.exponentialRampToValueAtTime(190, now + 0.11);
          g.gain.setValueAtTime(0.08, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.12);
          o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.13);
        },
        bugle() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [
            { f: 523.25, t: 0, d: 0.11 }, { f: 659.25, t: 0.12, d: 0.11 },
            { f: 783.99, t: 0.24, d: 0.11 }, { f: 1046.5, t: 0.36, d: 0.24 },
            { f: 783.99, t: 0.62, d: 0.1 }, { f: 1046.5, t: 0.74, d: 0.34 }
          ].forEach(n => {
            const o1 = ctx.createOscillator(), o2 = ctx.createOscillator();
            const f = ctx.createBiquadFilter(), g = ctx.createGain();
            o1.type = 'sawtooth'; o2.type = 'triangle';
            o1.frequency.setValueAtTime(n.f, now + n.t);
            o2.frequency.setValueAtTime(n.f * 1.003, now + n.t);
            f.type = 'lowpass'; f.frequency.setValueAtTime(2400, now + n.t); f.Q.value = 1.8;
            g.gain.setValueAtTime(0.001, now + n.t);
            g.gain.linearRampToValueAtTime(0.085, now + n.t + 0.02);
            g.gain.exponentialRampToValueAtTime(0.001, now + n.t + n.d);
            o1.connect(f); o2.connect(f); f.connect(g); g.connect(ctx.destination);
            o1.start(now + n.t); o2.start(now + n.t);
            o1.stop(now + n.t + n.d + 0.03); o2.stop(now + n.t + n.d + 0.03);
          });
        },
        gunshot() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime, noise = this.getNoise(ctx);
          // 1. Sharp gunpowder crack
          const cSrc = ctx.createBufferSource(); cSrc.buffer = noise;
          const cF = ctx.createBiquadFilter(); cF.type = 'highpass'; cF.frequency.setValueAtTime(1100, now);
          const cG = ctx.createGain(); cG.gain.setValueAtTime(0.65, now); cG.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
          cSrc.connect(cF); cF.connect(cG); cG.connect(ctx.destination); cSrc.start(now); cSrc.stop(now + 0.11);
          // 2. Pistol low punch boom
          const bO = ctx.createOscillator(), bG = ctx.createGain();
          bO.type = 'sine'; bO.frequency.setValueAtTime(185, now); bO.frequency.exponentialRampToValueAtTime(34, now + 0.18);
          bG.gain.setValueAtTime(0.52, now); bG.gain.exponentialRampToValueAtTime(0.001, now + 0.22);
          bO.connect(bG); bG.connect(ctx.destination); bO.start(now); bO.stop(now + 0.24);
          // 3. Open-air stadium reverb echo tail
          const eSrc = ctx.createBufferSource(); eSrc.buffer = noise;
          const eF = ctx.createBiquadFilter(); eF.type = 'bandpass'; eF.frequency.setValueAtTime(620, now); eF.frequency.exponentialRampToValueAtTime(240, now + 0.72); eF.Q.value = 0.8;
          const eG = ctx.createGain(); eG.gain.setValueAtTime(0.001, now); eG.gain.linearRampToValueAtTime(0.32, now + 0.015); eG.gain.exponentialRampToValueAtTime(0.001, now + 0.78);
          eSrc.connect(eF); eF.connect(eG); eG.connect(ctx.destination); eSrc.start(now); eSrc.stop(now + 0.82);
          // 4. Metal starting gate clang + bell
          const gO = ctx.createOscillator(), gG = ctx.createGain();
          gO.type = 'square'; gO.frequency.setValueAtTime(1480, now + 0.02); gO.frequency.exponentialRampToValueAtTime(640, now + 0.16);
          gG.gain.setValueAtTime(0.08, now + 0.02); gG.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
          gO.connect(gG); gG.connect(ctx.destination); gO.start(now + 0.02); gO.stop(now + 0.2);
          for (let i = 0; i < 3; i++) {
            const t = now + 0.03 + i * 0.075;
            const bo = ctx.createOscillator(), bg = ctx.createGain();
            bo.type = 'triangle'; bo.frequency.setValueAtTime(2180, t);
            bg.gain.setValueAtTime(0.09, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
            bo.connect(bg); bg.connect(ctx.destination); bo.start(t); bo.stop(t + 0.11);
          }
        },
        startCrowd() {
          this.stopCrowd(0.1);
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime, noise = this.getNoise(ctx);
          const src = ctx.createBufferSource(); src.buffer = noise; src.loop = true;
          const fL = ctx.createBiquadFilter(); fL.type = 'bandpass'; fL.frequency.setValueAtTime(480, now); fL.Q.value = 1.6;
          const fM = ctx.createBiquadFilter(); fM.type = 'bandpass'; fM.frequency.setValueAtTime(980, now); fM.Q.value = 2.1;
          const fH = ctx.createBiquadFilter(); fH.type = 'bandpass'; fH.frequency.setValueAtTime(2150, now); fH.Q.value = 2.4;
          const gL = ctx.createGain(); gL.gain.value = 0.55;
          const gM = ctx.createGain(); gM.gain.value = 0.72;
          const gH = ctx.createGain(); gH.gain.value = 0.38;
          const mG = ctx.createGain();
          mG.gain.setValueAtTime(0.001, now);
          mG.gain.linearRampToValueAtTime(0.24, now + 0.35);
          mG.gain.linearRampToValueAtTime(0.18, now + 1.2);
          src.connect(fL); src.connect(fM); src.connect(fH);
          fL.connect(gL); fM.connect(gM); fH.connect(gH);
          gL.connect(mG); gM.connect(mG); gH.connect(mG); mG.connect(ctx.destination);
          src.start(now);
          this.crowd = { src, mG, fM, fH };
        },
        setCrowdExcitement(v) {
          const ctx = this.getCtx(); if (!ctx || !this.crowd) return;
          const now = ctx.currentTime, c = Math.max(0, Math.min(1, v));
          this.crowd.mG.gain.setTargetAtTime(0.16 + c * 0.28, now, 0.18);
          this.crowd.fM.frequency.setTargetAtTime(980 + c * 520, now, 0.22);
          this.crowd.fH.frequency.setTargetAtTime(2150 + c * 700, now, 0.22);
        },
        stopCrowd(fade = 0.9) {
          if (!this.crowd) return;
          const c = this.crowd; this.crowd = null;
          try {
            if (this.ctx) {
              const now = this.ctx.currentTime;
              c.mG.gain.cancelScheduledValues(now);
              c.mG.gain.setValueAtTime(Math.max(0.001, c.mG.gain.value), now);
              c.mG.gain.exponentialRampToValueAtTime(0.0008, now + fade);
              c.src.stop(now + fade + 0.05);
            } else c.src.stop();
          } catch (_) {}
        },
        startGallop() {
          this.stopGallop();
          if (this.muted) return;
          let step = 0;
          const beat = () => {
            const ctx = this.getCtx(); if (!ctx) return;
            const now = ctx.currentTime, noise = this.getNoise(ctx);
            const w = [1.0, 0.72, 0.9, 0.22][step % 4];
            step++;
            const thud = (off, vol, freq) => {
              const t = now + off;
              const s = ctx.createBufferSource(); s.buffer = noise;
              const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.setValueAtTime(freq, t); f.Q.value = 2.4;
              const g = ctx.createGain(); g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(vol, t + 0.006); g.gain.exponentialRampToValueAtTime(0.001, t + 0.068);
              s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(t, Math.random() * 1.6, 0.08);
              const sub = ctx.createOscillator(), sg = ctx.createGain();
              sub.type = 'sine'; sub.frequency.setValueAtTime(98 + Math.random() * 24, t); sub.frequency.exponentialRampToValueAtTime(38, t + 0.055);
              sg.gain.setValueAtTime(vol * 0.55, t); sg.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
              sub.connect(sg); sg.connect(ctx.destination); sub.start(t); sub.stop(t + 0.065);
            };
            thud(0, 0.14 * w, 360 + Math.random() * 120);
            if (w > 0.3) thud(0.032 + Math.random() * 0.02, 0.08 * w, 480 + Math.random() * 160);
          };
          beat();
          this.gallopTimer = setInterval(beat, 92);
        },
        stopGallop() {
          if (this.gallopTimer) { clearInterval(this.gallopTimer); this.gallopTimer = null; }
        },
        crowdCelebrate(bigWin) {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime, noise = this.getNoise(ctx);
          const s = ctx.createBufferSource(); s.buffer = noise;
          const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.setValueAtTime(1150, now); f.frequency.linearRampToValueAtTime(1650, now + 0.45); f.frequency.linearRampToValueAtTime(980, now + 2.2); f.Q.value = 1.7;
          const g = ctx.createGain(); g.gain.setValueAtTime(0.001, now); g.gain.linearRampToValueAtTime(bigWin ? 0.42 : 0.25, now + 0.14); g.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
          s.connect(f); f.connect(g); g.connect(ctx.destination); s.start(now); s.stop(now + 2.55);

          const claps = bigWin ? 24 : 12;
          for (let i = 0; i < claps; i++) {
            const t = now + 0.05 + Math.random() * 1.85;
            const cs = ctx.createBufferSource(); cs.buffer = noise;
            const cf = ctx.createBiquadFilter(); cf.type = 'bandpass'; cf.frequency.setValueAtTime(1350 + Math.random() * 900, t); cf.Q.value = 2.6;
            const cg = ctx.createGain(); cg.gain.setValueAtTime(0.09 + Math.random() * 0.06, t); cg.gain.exponentialRampToValueAtTime(0.001, t + 0.045);
            cs.connect(cf); cf.connect(cg); cg.connect(ctx.destination); cs.start(t, Math.random() * 1.5, 0.055);
          }

          if (bigWin) {
            [0.12, 0.44, 0.82].forEach((off, idx) => {
              const t = now + off;
              const w = ctx.createOscillator(), wg = ctx.createGain();
              const bf = idx === 1 ? 1620 : 1380 + idx * 140;
              w.type = 'sine'; w.frequency.setValueAtTime(bf, t); w.frequency.exponentialRampToValueAtTime(bf * 1.32, t + 0.16); w.frequency.exponentialRampToValueAtTime(bf * 0.96, t + 0.36);
              wg.gain.setValueAtTime(0.001, t); wg.gain.linearRampToValueAtTime(0.048, t + 0.04); wg.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
              w.connect(wg); wg.connect(ctx.destination); w.start(t); w.stop(t + 0.4);
            });
          }
        },
        finishLine() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine'; o.frequency.setValueAtTime(1600, now); o.frequency.exponentialRampToValueAtTime(920, now + 0.14);
          g.gain.setValueAtTime(0.11, now); g.gain.exponentialRampToValueAtTime(0.001, now + 0.16);
          o.connect(g); g.connect(ctx.destination); o.start(now); o.stop(now + 0.18);
        },
        win() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [523.25, 659.25, 783.99, 1046.5, 1318.5].forEach((f, i) => {
            const t = now + i * 0.08;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = i >= 3 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(0.001, t); g.gain.linearRampToValueAtTime(0.13, t + 0.015);
            g.gain.exponentialRampToValueAtTime(0.001, t + (i === 4 ? 0.58 : 0.26));
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.62);
          });
          for (let i = 0; i < 7; i++) {
            const t = now + 0.24 + i * 0.065;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(2150 + i * 220, t);
            g.gain.setValueAtTime(0.055, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.15);
          }
        },
        loss() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [330, 261.63].forEach((f, i) => {
            const t = now + i * 0.11;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(0.07, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.21);
          });
        },
        reload() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [660, 880, 1174.66].forEach((f, i) => {
            const t = now + i * 0.06;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.18);
          });
        }
      };

      function burstCelebration(currency) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth, h = window.innerHeight;
        fxCanvas.width = Math.floor(w * dpr); fxCanvas.height = Math.floor(h * dpr);
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const cx = w * 0.5, cy = h * 0.36;
        const cols = currency === 'oro' ? ['#fde047', '#f59e0b', '#fb7185', '#ffffff', '#34d399'] : ['#7dd3fc', '#38bdf8', '#a78bfa', '#ffffff', '#fde047'];

        for (let i = 0; i < 36; i++) {
          const a = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.45;
          const sp = 4.5 + Math.random() * 8.5;
          fxParts.push({
            x: cx + (Math.random() - 0.5) * 32, y: cy + (Math.random() - 0.5) * 16,
            vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 2.2,
            size: 6 + Math.random() * 5, rot: Math.random() * Math.PI * 2, vRot: (Math.random() - 0.5) * 0.28,
            alpha: 1, decay: 0.011 + Math.random() * 0.008,
            kind: currency === 'oro' ? 'coin' : 'gem', color: currency === 'oro' ? '#fbbf24' : '#38bdf8'
          });
        }
        [{ x: w * 0.22, y: h * 0.22 }, { x: w * 0.78, y: h * 0.22 }].forEach(o => {
          for (let i = 0; i < 20; i++) {
            const a = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.2;
            const sp = 2.4 + Math.random() * 4.8;
            fxParts.push({ x: o.x, y: o.y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp, size: 2.5 + Math.random() * 2.5, rot: 0, vRot: 0, alpha: 1, decay: 0.018 + Math.random() * 0.01, kind: 'spark', color: cols[i % cols.length] });
          }
        });

        if (!fxRaf) {
          const tick = () => {
            fxCtx.clearRect(0, 0, w, h);
            for (let i = fxParts.length - 1; i >= 0; i--) {
              const p = fxParts[i];
              p.x += p.vx; p.y += p.vy; p.vy += p.kind === 'spark' ? 0.07 : 0.24;
              p.vx *= 0.992; p.rot += p.vRot; p.alpha -= p.decay;
              if (p.alpha <= 0 || p.y > h + 40) { fxParts.splice(i, 1); continue; }
              fxCtx.save(); fxCtx.globalAlpha = Math.max(0, p.alpha); fxCtx.translate(p.x, p.y); fxCtx.rotate(p.rot);
              if (p.kind === 'coin') {
                fxCtx.scale(Math.max(0.28, Math.abs(Math.cos(p.rot * 1.4))), 1);
                fxCtx.beginPath(); fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
                fxCtx.fillStyle = '#fbbf24'; fxCtx.fill(); fxCtx.lineWidth = 1.6; fxCtx.strokeStyle = '#fef3c7'; fxCtx.stroke();
              } else if (p.kind === 'gem') {
                fxCtx.beginPath(); fxCtx.moveTo(0, -p.size); fxCtx.lineTo(p.size * 0.78, 0); fxCtx.lineTo(0, p.size); fxCtx.lineTo(-p.size * 0.78, 0); fxCtx.closePath();
                fxCtx.fillStyle = '#38bdf8'; fxCtx.fill(); fxCtx.lineWidth = 1.4; fxCtx.strokeStyle = '#e0f2fe'; fxCtx.stroke();
              } else {
                fxCtx.beginPath(); fxCtx.arc(0, 0, p.size, 0, Math.PI * 2); fxCtx.fillStyle = p.color; fxCtx.fill();
              }
              fxCtx.restore();
            }
            if (fxParts.length > 0) fxRaf = requestAnimationFrame(tick);
            else { fxRaf = null; fxCtx.clearRect(0, 0, w, h); }
          };
          fxRaf = requestAnimationFrame(tick);
        }
      }

      function generateOdds() {
        const tiers = [42 + Math.random() * 14, 19 + Math.random() * 7, 12 + Math.random() * 5, 9 + Math.random() * 4, 6.5 + Math.random() * 3, 2.4 + Math.random() * 2.2];
        for (let i = tiers.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [tiers[i], tiers[j]] = [tiers[j], tiers[i]];
        }
        const sum = tiers.reduce((a, b) => a + b, 0);
        const map = {};
        HORSES.forEach((h, i) => {
          const prob = tiers[i] / sum;
          const odds = Math.round(Math.min(40, Math.max(1.8, 0.965 / prob)) * 10) / 10;
          map[h.id] = { id: h.id, odds, prob };
        });
        return map;
      }

      const SPECTATOR_COLORS = ['#f8fafc', '#ef4444', '#f59e0b', '#38bdf8', '#22c55e', '#a855f7', '#fb7185', '#fde047'];
      const spectators = [];
      for (let row = 0; row < 2; row++) {
        for (let i = 0; i < 46; i++) {
          spectators.push({
            xFrac: (i + row * 0.5 + Math.random() * 0.4) / 46,
            row,
            shirt: SPECTATOR_COLORS[Math.floor(Math.random() * SPECTATOR_COLORS.length)],
            phase: Math.random() * Math.PI * 2,
            hasFlag: Math.random() < 0.14,
            flagColor: HORSES[Math.floor(Math.random() * 6)].color
          });
        }
      }

      const sim = {
        horses: HORSES.map(h => ({ id: h.id, progress: 0, prevProgress: 0, surgeSpeed: 0, freq1: 2, phase1: 0, freq2: 4, phase2: 0, finishGap: 0, earlyBias: 0, stridePhase: h.id * 1.1 })),
        particles: [],
        cameraScroll: 0,
        cloudOffset: 0,
        flashAlpha: 0,
        gunFlashAlpha: 0,
        shakeTime: 0,
        gateOpen: 0,
        tapeBroken: false,
        raceStartMs: 0,
        finishTriggered: false,
        lastReportMs: 0
      };

      function drawArticulatedHorse(ctx, horse, x, y, sc, stride, isRacing, isSurging, isBacked) {
        ctx.save();
        ctx.translate(x, y);
        ctx.scale(sc, sc);

        const susp = isRacing ? Math.sin(stride * 2 - 0.5) : Math.sin(stride) * 0.25;
        const bob = isRacing ? -Math.abs(Math.sin(stride)) * 4.2 + 1.5 : Math.sin(stride) * 0.8;
        const pitch = isRacing ? Math.cos(stride) * 0.11 : Math.sin(stride * 0.8) * 0.015;
        const shStr = isRacing ? 1 - Math.abs(Math.sin(stride)) * 0.14 : 1;

        ctx.fillStyle = 'rgba(38, 18, 4, 0.36)';
        ctx.beginPath(); ctx.ellipse(-2, 18, 25 * shStr, 5.5, 0, 0, Math.PI * 2); ctx.fill();

        if (isBacked) {
          ctx.strokeStyle = isSurging ? '#fef08a' : 'rgba(253, 224, 71, 0.9)';
          ctx.lineWidth = isSurging ? 2.6 : 2;
          ctx.beginPath(); ctx.ellipse(-2, 18, 28, 7.5, 0, 0, Math.PI * 2); ctx.stroke();
        }

        if (isRacing && isSurging) {
          ctx.strokeStyle = 'rgba(255, 250, 210, 0.55)';
          ctx.lineWidth = 1.6; ctx.lineCap = 'round';
          ctx.beginPath(); ctx.moveTo(-28, -9); ctx.lineTo(-46, -9); ctx.moveTo(-24, 1); ctx.lineTo(-40, 1); ctx.stroke();
        }

        ctx.translate(0, bob);
        ctx.rotate(pitch);

        const drawLeg = (hx, hy, lPhase, isFront, col) => {
          const uA = isRacing ? Math.sin(lPhase) * (isFront ? 0.78 : 0.72) + (isFront ? 0.08 : -0.1) : Math.sin(lPhase) * 0.08;
          const bC = Math.max(0, Math.cos(lPhase));
          const lB = isRacing ? (isFront ? bC * 1.18 : -bC * 0.85) : 0.06;
          const kx = hx + Math.sin(uA) * 9.8, ky = hy + Math.cos(uA) * 9.8;
          const fx = kx + Math.sin(uA + lB) * 9.4, fy = ky + Math.cos(uA + lB) * 9.4;

          ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 4.6;
          ctx.beginPath(); ctx.moveTo(hx, hy); ctx.lineTo(kx, ky); ctx.stroke();
          ctx.lineWidth = 2.9;
          ctx.beginPath(); ctx.moveTo(kx, ky); ctx.lineTo(fx, fy); ctx.stroke();
          ctx.fillStyle = '#f8fafc'; ctx.beginPath(); ctx.arc(fx, fy - 1, 1.5, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#18110c'; ctx.beginPath(); ctx.ellipse(fx + 1, fy + 1, 2.8, 1.8, 0.1, 0, Math.PI * 2); ctx.fill();
        };

        // Far legs
        drawLeg(-14, 2, stride + 2.85, false, horse.maneColor);
        drawLeg(12, 2, stride + 0.55, true, horse.maneColor);

        // Multi-strand flowing tail
        const tw1 = isRacing ? Math.sin(stride * 2.2) * 4.5 : Math.sin(stride) * 1.2;
        const tw2 = isRacing ? Math.cos(stride * 2.2) * 3.5 : 1.5;
        ctx.strokeStyle = horse.maneColor; ctx.lineWidth = 4.5; ctx.lineCap = 'round';
        ctx.beginPath(); ctx.moveTo(-18, -4); ctx.bezierCurveTo(-26, -8 + tw1 * 0.5, -31, -2 + tw1, -36, 2 + tw2); ctx.stroke();
        ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-18, -2); ctx.quadraticCurveTo(-28, 1 + tw2 * 0.6, -34, 6 + tw1 * 0.4); ctx.stroke();

        // Sculpted muscular body
        ctx.fillStyle = horse.coatColor;
        ctx.beginPath();
        ctx.ellipse(-11, -1, 10.5, 8.6, -0.1, 0, Math.PI * 2);
        ctx.ellipse(1, -0.5, 13.5, 7.6, 0.04, 0, Math.PI * 2);
        ctx.ellipse(12, -1.5, 8.2, 7.8, 0.15, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = 'rgba(255,255,255,0.12)';
        ctx.beginPath(); ctx.ellipse(0, -5.5, 14, 2.8, 0, 0, Math.PI * 2); ctx.fill();

        // Near legs
        drawLeg(-12, 3, stride + 3.55, false, horse.coatColor);
        drawLeg(13, 3, stride, true, horse.coatColor);

        // Flexing neck & head
        const nr = isRacing ? Math.sin(stride - 0.6) * 2.8 + (isSurging ? 2.4 : 0) : 0;
        const hb = isRacing ? Math.cos(stride - 0.6) * 1.8 : Math.sin(stride) * 0.8;
        ctx.fillStyle = horse.coatColor;
        ctx.beginPath();
        ctx.moveTo(10, -5); ctx.quadraticCurveTo(17 + nr * 0.4, -14 + hb * 0.4, 22 + nr, -17 + hb);
        ctx.lineTo(31 + nr, -12 + hb); ctx.lineTo(28 + nr, -7.5 + hb); ctx.lineTo(20 + nr * 0.5, -7 + hb * 0.3); ctx.lineTo(15, 3);
        ctx.closePath(); ctx.fill();

        ctx.strokeStyle = horse.maneColor; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(10, -6); ctx.quadraticCurveTo(15 + nr * 0.3, -13 + hb * 0.4, 21 + nr, -17.5 + hb); ctx.stroke();

        // Colored racing hood & perked ear
        ctx.fillStyle = horse.color;
        ctx.beginPath(); ctx.moveTo(19 + nr, -17.2 + hb); ctx.lineTo(27.5 + nr, -14.2 + hb); ctx.lineTo(25 + nr, -9.8 + hb); ctx.lineTo(18.5 + nr, -11.5 + hb); ctx.closePath(); ctx.fill();
        ctx.beginPath(); ctx.moveTo(20 + nr, -17 + hb); ctx.lineTo(22.5 + nr, -22 + hb); ctx.lineTo(24.5 + nr, -16 + hb); ctx.closePath(); ctx.fill();

        // Reins
        ctx.strokeStyle = '#fde68a'; ctx.lineWidth = 1.1;
        ctx.beginPath(); ctx.moveTo(27 + nr, -9.5 + hb); ctx.lineTo(12, -13 + susp * 0.8); ctx.stroke();

        // Saddle cloth & number
        ctx.fillStyle = horse.color;
        ctx.beginPath(); ctx.roundRect(-8.5, -9.5, 13.5, 10.5, 2.2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1; ctx.stroke();
        ctx.fillStyle = horse.badgeText; ctx.font = '900 8.5px Outfit, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(horse.id), -1.8, -4);

        // Jockey
        const jb = isRacing ? Math.sin(stride - 0.3) * 1.4 : 0;
        ctx.strokeStyle = '#f8fafc'; ctx.lineWidth = 3.2; ctx.beginPath(); ctx.moveTo(-2, -10 + jb); ctx.lineTo(3, -5 + jb); ctx.stroke();
        ctx.strokeStyle = '#18181b'; ctx.lineWidth = 2.6; ctx.beginPath(); ctx.moveTo(3, -5 + jb); ctx.lineTo(-0.5, -0.5 + jb); ctx.stroke();
        ctx.fillStyle = horse.color; ctx.beginPath(); ctx.ellipse(2.5, -14 + jb, 7.6, 4.4, -0.28, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.8; ctx.beginPath(); ctx.moveTo(-1, -16.5 + jb); ctx.lineTo(6, -11.5 + jb); ctx.stroke();
        ctx.strokeStyle = horse.lightColor; ctx.lineWidth = 2.4; ctx.beginPath(); ctx.moveTo(6, -14 + jb); ctx.lineTo(12 + nr * 0.35, -12.5 + jb); ctx.stroke();
        ctx.fillStyle = horse.lightColor; ctx.beginPath(); ctx.arc(10.5, -17.5 + jb, 3.8, 0, Math.PI * 2); ctx.fill();
        ctx.strokeStyle = horse.darkColor; ctx.lineWidth = 1.2; ctx.stroke();
        ctx.fillStyle = '#0f172a'; ctx.fillRect(11.5, -18.2 + jb, 3, 1.8);

        ctx.restore();
      }

      let lastFrameMs = performance.now();
      const RACE_DUR = 6200;

      function animateTrack(now) {
        const dt = Math.min(0.05, (now - lastFrameMs) / 1000);
        lastFrameMs = now;

        const rect = trackCanvas.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = Math.max(300, rect.width), h = Math.max(130, rect.height);
        if (trackCanvas.width !== Math.floor(w * dpr) || trackCanvas.height !== Math.floor(h * dpr)) {
          trackCanvas.width = Math.floor(w * dpr);
          trackCanvas.height = Math.floor(h * dpr);
        }

        let shX = 0, shY = 0;
        if (sim.shakeTime > 0) {
          sim.shakeTime = Math.max(0, sim.shakeTime - dt);
          const mag = sim.shakeTime * 16;
          shX = (Math.random() - 0.5) * mag;
          shY = (Math.random() - 0.5) * mag;
        }
        tCtx.setTransform(dpr, 0, 0, dpr, shX * dpr, shY * dpr);
        sim.cloudOffset += dt * (state.phase === 'racing' ? 30 : 8);

        let raceT = 0;
        if (state.phase === 'racing') {
          const el = now - sim.raceStartMs;
          raceT = Math.min(1, el / RACE_DUR);
          sim.gateOpen = Math.min(1, el / 260);
          sim.cameraScroll += dt * (390 + Math.sin(raceT * Math.PI) * 115 + (raceT > 0.72 ? 60 : 0));
          sound.setCrowdExcitement(Math.min(1, raceT * 1.15));

          const env = Math.sin(raceT * Math.PI);
          const fBlend = Math.pow(raceT, 2.35);
          sim.horses.forEach(hs => {
            hs.prevProgress = hs.progress;
            const wave = (Math.sin(raceT * Math.PI * hs.freq1 + hs.phase1) * 0.052 + Math.sin(raceT * Math.PI * hs.freq2 + hs.phase2) * 0.026 + hs.earlyBias) * env;
            hs.progress = Math.max(0, raceT + wave + hs.finishGap * fBlend);
            hs.surgeSpeed = (hs.progress - hs.prevProgress) / Math.max(0.008, dt);
            hs.stridePhase += dt * (15.5 + (hs.surgeSpeed > 0.19 ? 4.5 : 0) + (raceT > 0.72 ? 2.2 : 0));
          });

          if (now - sim.lastReportMs > 180) {
            sim.lastReportMs = now;
            const sorted = [...sim.horses].sort((a, b) => b.progress - a.progress);
            state.liveOrder = sorted.map(x => x.id);
            const lh = getHorse(state.liveOrder[0]);
            const gap12 = sorted[0].progress - sorted[1].progress;
            let callout = '¡Partida limpia! #' + lh.id + ' ' + lh.name + ' pica en punta';
            if (raceT > 0.84) callout = gap12 < 0.025 ? '¡FOTO FINISH! ¡Duelo infartante por la meta!' : ('¡RECTA FINAL! ¡#' + lh.id + ' ' + lh.name + ' se escapa!');
            else if (raceT > 0.58) callout = '¡Última curva! #' + lh.id + ' ' + lh.name + ' lidera el pelotón';
            else if (raceT > 0.28) callout = '#' + lh.id + ' ' + lh.name + ' toma la delantera';
            state.commentary = callout;
            elStatusText.textContent = callout;
            if (!elOverlayBang.classList.contains('show')) {
              elCommentaryTicker.textContent = callout;
              elCommentaryTicker.classList.add('show');
            }
            renderStalls();
          }

          if (raceT >= 1 && !sim.finishTriggered) {
            sim.finishTriggered = true;
            sim.tapeBroken = true;
            sim.flashAlpha = 0.88;
            sim.shakeTime = 0.22;
            sound.stopGallop();
            sound.finishLine();
            state.liveOrder = [...sim.horses].sort((a, b) => b.progress - a.progress).map(x => x.id);
            finishRace();
          }
        } else if (state.phase === 'result') {
          raceT = 1; sim.cameraScroll += dt * 42;
          sim.horses.forEach(hs => { hs.stridePhase += dt * 4.5; });
        } else if (state.phase === 'starting') {
          sim.horses.forEach(hs => { hs.stridePhase += dt * 6.5; });
        } else {
          sim.horses.forEach(hs => { hs.stridePhase += dt * 2.4; });
        }

        if (sim.flashAlpha > 0) sim.flashAlpha = Math.max(0, sim.flashAlpha - dt * 2.5);
        if (sim.gunFlashAlpha > 0) sim.gunFlashAlpha = Math.max(0, sim.gunFlashAlpha - dt * 3.8);

        const skyH = h * 0.22, standH = h * 0.13, trackTop = skyH + standH, trackBottom = h * 0.93, trackH = trackBottom - trackTop;

        // Sky
        const sG = tCtx.createLinearGradient(0, 0, 0, skyH);
        sG.addColorStop(0, '#2c8ae0'); sG.addColorStop(0.65, '#7cc8fb'); sG.addColorStop(1, '#d8f1ff');
        tCtx.fillStyle = sG; tCtx.fillRect(0, 0, w, skyH);

        // Clouds
        tCtx.fillStyle = 'rgba(255,255,255,0.8)';
        for (let i = 0; i < 5; i++) {
          const cx = (((i * 230 - sim.cloudOffset * 0.45) % (w + 180)) + (w + 180)) % (w + 180) - 90;
          const cy = skyH * (0.34 + (i % 2) * 0.24);
          tCtx.beginPath(); tCtx.arc(cx, cy, 13, 0, Math.PI * 2); tCtx.arc(cx + 13, cy - 4, 16, 0, Math.PI * 2); tCtx.arc(cx + 28, cy, 12, 0, Math.PI * 2); tCtx.fill();
        }

        // Hills
        const drawHills = (sf, bh, amp, col) => {
          const off = (sim.cameraScroll * sf) % 240;
          tCtx.fillStyle = col; tCtx.beginPath(); tCtx.moveTo(0, skyH);
          for (let x = -240; x <= w + 240; x += 120) tCtx.quadraticCurveTo(x - off + 60, skyH - bh - amp, x - off + 120, skyH - bh * 0.45);
          tCtx.lineTo(w, skyH); tCtx.closePath(); tCtx.fill();
        };
        drawHills(0.12, skyH * 0.35, skyH * 0.35, '#46866a');
        drawHills(0.24, skyH * 0.2, skyH * 0.22, '#2f7342');

        // Stadium Grandstand & Cheering Crowd
        const stG = tCtx.createLinearGradient(0, skyH, 0, trackTop);
        stG.addColorStop(0, '#1e293b'); stG.addColorStop(0.68, '#0f172a'); stG.addColorStop(0.7, '#16a34a'); stG.addColorStop(1, '#15803d');
        tCtx.fillStyle = stG; tCtx.fillRect(0, skyH, w, standH);
        tCtx.fillStyle = '#b91c1c'; tCtx.fillRect(0, skyH, w, 3);
        tCtx.fillStyle = '#fde047'; tCtx.fillRect(0, skyH + 3, w, 1.5);

        const cEnergy = state.phase === 'result' ? 1.35 : state.phase === 'racing' ? 0.55 + raceT * 0.8 : state.phase === 'starting' ? 0.5 : 0.14;
        const cTime = now * 0.009, cScroll = (sim.cameraScroll * 0.38) % w;
        spectators.forEach(sp => {
          const sx = ((sp.xFrac * w - cScroll) % w + w) % w;
          const jump = Math.abs(Math.sin(cTime * (1.2 + cEnergy * 1.4) + sp.phase)) * (2.2 + cEnergy * 4.2);
          const sy = skyH + 8 + sp.row * 6.5 - jump;
          tCtx.fillStyle = sp.shirt; tCtx.fillRect(sx - 2.5, sy + 2.5, 5, 5.5);
          tCtx.fillStyle = '#fde68a'; tCtx.beginPath(); tCtx.arc(sx, sy + 1, 2.2, 0, Math.PI * 2); tCtx.fill();
          if (cEnergy > 0.45 && sp.hasFlag) {
            const wv = Math.sin(cTime * 3 + sp.phase) * 3;
            tCtx.strokeStyle = '#f8fafc'; tCtx.lineWidth = 1;
            tCtx.beginPath(); tCtx.moveTo(sx + 2.5, sy + 3); tCtx.lineTo(sx + 4 + wv * 0.4, sy - 6); tCtx.stroke();
            tCtx.fillStyle = sp.flagColor;
            tCtx.beginPath(); tCtx.moveTo(sx + 4 + wv * 0.4, sy - 6); tCtx.lineTo(sx + 10 + wv, sy - 4.5); tCtx.lineTo(sx + 4 + wv * 0.4, sy - 2.5); tCtx.closePath(); tCtx.fill();
          }
        });

        if ((state.phase === 'racing' && raceT > 0.6) || state.phase === 'result') {
          if (Math.random() < (state.phase === 'result' ? 0.38 : 0.16)) {
            tCtx.fillStyle = 'rgba(255,255,255,0.92)';
            tCtx.beginPath(); tCtx.arc(Math.random() * w, skyH + 6 + Math.random() * (standH * 0.55), 3.2, 0, Math.PI * 2); tCtx.fill();
          }
        }

        // Dirt Track
        const dG = tCtx.createLinearGradient(0, trackTop, 0, trackBottom);
        dG.addColorStop(0, '#dc9e3d'); dG.addColorStop(0.5, '#cf8d2e'); dG.addColorStop(1, '#b6741f');
        tCtx.fillStyle = dG; tCtx.fillRect(0, trackTop, w, trackH);
        const laneH = trackH / 6;
        for (let i = 0; i < 6; i++) if (i % 2 === 1) { tCtx.fillStyle = 'rgba(110,56,8,0.085)'; tCtx.fillRect(0, trackTop + i * laneH, w, laneH); }
        tCtx.fillStyle = '#15803d'; tCtx.fillRect(0, trackBottom, w, h - trackBottom);

        const drawFence = (fy, ph) => {
          const sp = 64, off = sim.cameraScroll % sp;
          tCtx.fillStyle = '#f8fafc'; tCtx.fillRect(0, fy - ph, w, 3);
          tCtx.fillStyle = '#cbd5e1'; tCtx.fillRect(0, fy - ph + 3, w, 1.2);
          for (let px = -sp; px <= w + sp; px += sp) {
            const sx = px - off;
            tCtx.fillStyle = '#e2e8f0'; tCtx.fillRect(sx, fy - ph, 3.8, ph);
            tCtx.fillStyle = 'rgba(0,0,0,0.22)'; tCtx.fillRect(sx + 3.8, fy - ph + 2, 1.4, ph - 2);
          }
        };
        drawFence(trackTop + 2, 9);

        // Starting Gate
        const gateX = w * 0.175 - (state.phase === 'racing' ? sim.cameraScroll : 0);
        if (gateX > -40) {
          tCtx.fillStyle = 'rgba(255,255,255,0.78)'; tCtx.fillRect(gateX, trackTop, 3.5, trackH);
          for (let i = 0; i < 6; i++) {
            const ly = trackTop + i * laneH, sw = sim.gateOpen * 12;
            tCtx.strokeStyle = '#f1f5f9'; tCtx.lineWidth = 1.8;
            tCtx.beginPath();
            tCtx.moveTo(gateX + 2, ly + 2); tCtx.lineTo(gateX + 2 + sw, ly + laneH * 0.45);
            tCtx.moveTo(gateX + 2, ly + laneH - 2); tCtx.lineTo(gateX + 2 + sw, ly + laneH * 0.55);
            tCtx.stroke();
          }
        }

        // Finish Line + Tape
        const finishX = state.phase === 'racing' ? w * 0.82 + (1 - raceT) * w * 1.48 : (state.phase === 'result' ? w * 0.82 : w + 240);
        if (finishX < w + 30) {
          tCtx.fillStyle = '#dc2626'; tCtx.fillRect(finishX - 2, trackTop, 6, trackH);
          tCtx.fillStyle = '#facc15';
          for (let fy = trackTop; fy < trackBottom; fy += 14) tCtx.fillRect(finishX - 2, fy, 6, 7);
          tCtx.fillStyle = '#facc15'; tCtx.fillRect(finishX - 1, trackTop - 16, 4, 18);
          tCtx.fillStyle = '#dc2626'; tCtx.beginPath(); tCtx.arc(finishX + 1, trackTop - 16, 5.2, 0, Math.PI * 2); tCtx.fill();
          if (!sim.tapeBroken) {
            tCtx.strokeStyle = '#ffffff'; tCtx.lineWidth = 2;
            tCtx.beginPath(); tCtx.moveTo(finishX + 1, trackTop); tCtx.lineTo(finishX + 1, trackBottom); tCtx.stroke();
          }
        }

        // Particles
        for (let i = sim.particles.length - 1; i >= 0; i--) {
          const p = sim.particles[i];
          p.x += p.vx * dt; p.y += p.vy * dt;
          if (p.kind === 'clod') { p.vy += 240 * dt; p.alpha -= dt * 1.8; }
          else if (p.kind === 'smoke') { p.r += dt * 16; p.vx *= 0.96; p.alpha -= dt * 1.1; }
          else if (p.kind === 'spark') { p.alpha -= dt * 3.2; }
          else { p.r += dt * 11; p.alpha -= dt * 1.65; }
          if (p.alpha <= 0) { sim.particles.splice(i, 1); continue; }
          tCtx.save(); tCtx.globalAlpha = Math.max(0, p.alpha); tCtx.fillStyle = p.color;
          tCtx.beginPath(); tCtx.arc(p.x, p.y, p.r, 0, Math.PI * 2); tCtx.fill(); tCtx.restore();
        }

        // 6 Articulated Horses
        const { backed } = getBetsSummary();
        const hScale = Math.max(0.66, Math.min(1.06, (laneH / 28) * 0.94));
        const minX = w * 0.13, maxX = w * 0.82;
        let leadX = -1, leadH = HORSES[0];

        sim.horses.forEach((hs, i) => {
          const horse = HORSES[i];
          const ly = trackTop + laneH * (i + 0.5);
          const surging = state.phase === 'racing' && (hs.surgeSpeed > 0.185 || (raceT > 0.72 && hs.id === state.winnerId));
          let hx = minX;
          if (state.phase === 'racing') {
            hx = Math.max(minX * 0.78, Math.min(w * 0.92, minX + (maxX - minX) * Math.min(1, hs.progress)));
            if (Math.random() < (surging ? 0.65 : 0.4)) {
              sim.particles.push({ x: hx - 16 * hScale, y: ly + 13 * hScale, vx: -105 - Math.random() * 65, vy: -12 - Math.random() * 24, r: 2.5 + Math.random() * 2.8, alpha: 0.58, kind: 'dust', color: '#f2ce94' });
            }
            if (Math.random() < (surging ? 0.42 : 0.18)) {
              sim.particles.push({ x: hx - 14 * hScale, y: ly + 14 * hScale, vx: -115 - Math.random() * 85, vy: -55 - Math.random() * 55, r: 1.4 + Math.random() * 1.4, alpha: 0.85, kind: 'clod', color: '#713f12' });
            }
          } else if (state.phase === 'result') {
            hx = Math.max(minX, Math.min(w * 0.92, minX + (maxX - minX) * (1 + hs.finishGap)));
          }
          if (hx > leadX) { leadX = hx; leadH = horse; }
          drawArticulatedHorse(tCtx, horse, hx, ly, hScale, hs.stridePhase, state.phase === 'racing', surging, backed.includes(horse.id));
        });

        drawFence(trackBottom + 2, 10);

        // Live Leader Tag
        if (state.phase === 'racing' && leadX > 0) {
          const tx = Math.min(w - 28, Math.max(28, leadX + 20)), ty = trackTop - 8;
          tCtx.save(); tCtx.fillStyle = leadH.color; tCtx.strokeStyle = '#fef9c3'; tCtx.lineWidth = 2;
          tCtx.beginPath(); tCtx.roundRect(tx - 13, ty - 12, 26, 22, 6); tCtx.fill(); tCtx.stroke();
          tCtx.fillStyle = leadH.badgeText; tCtx.font = '900 12px Outfit, sans-serif';
          tCtx.textAlign = 'center'; tCtx.textBaseline = 'middle'; tCtx.fillText(String(leadH.id), tx, ty - 0.5);
          tCtx.restore();
        }

        // Gunshot muzzle flash
        if (sim.gunFlashAlpha > 0) {
          const gR = tCtx.createRadialGradient(w * 0.16, trackTop + 10, 4, w * 0.16, trackTop + 10, w * 0.35);
          gR.addColorStop(0, 'rgba(255,250,200,' + sim.gunFlashAlpha.toFixed(2) + ')');
          gR.addColorStop(0.45, 'rgba(251,146,60,' + (sim.gunFlashAlpha * 0.45).toFixed(2) + ')');
          gR.addColorStop(1, 'rgba(251,146,60,0)');
          tCtx.fillStyle = gR; tCtx.fillRect(0, 0, w, h);
        }

        // Photo finish flash
        if (sim.flashAlpha > 0) {
          tCtx.fillStyle = 'rgba(255,250,230,' + sim.flashAlpha.toFixed(2) + ')';
          tCtx.fillRect(0, 0, w, h);
        }

        rafId = requestAnimationFrame(animateTrack);
      }

      function openTrend() {
        const sample = state.history.slice(-30);
        const total = sample.length;
        const cnts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
        sample.forEach(id => { cnts[id]++; });
        let hotId = 1, maxC = -1;
        HORSES.forEach(h => { if (cnts[h.id] > maxC) { maxC = cnts[h.id]; hotId = h.id; } });
        const hotH = getHorse(hotId);

        $('trend-title').textContent = 'Tendencia · Últimas ' + total + ' Carreras';
        $('trend-hot').innerHTML = '🔥 Caballo en racha: <strong style="color:' + hotH.lightColor + '">#' + hotH.id + ' ' + hotH.name + '</strong>';
        $('trend-hot-cnt').textContent = maxC + ' victorias';

        $('trend-bars').innerHTML = HORSES.map(h => {
          const c = cnts[h.id], pct = total ? Math.round((c / total) * 100) : 0;
          return '<div class="freq-row">' +
            '<div class="freq-badge" style="background:' + h.color + ';color:' + h.badgeText + '">' + h.id + '</div>' +
            '<div style="flex:1">' +
              '<div style="display:flex;justify-content:space-between;font-size:12px;margin-bottom:3px"><span>' + h.name + '</span><span class="tabular" style="font-family:var(--font-mono);color:#cbd5e1">' + c + ' · ' + pct + '%</span></div>' +
              '<div class="freq-bar-bg"><div class="freq-bar-fill" style="width:' + Math.max(pct, c > 0 ? 6 : 0) + '%;background:' + h.color + '"></div></div>' +
            '</div></div>';
        }).join('');

        const seq = sample.slice(-20);
        $('trend-seq').innerHTML = seq.map((id, idx) => {
          const h = getHorse(id);
          return '<div class="seq-dot' + (idx === seq.length - 1 ? ' latest' : '') + '" style="background:' + h.color + ';color:' + h.badgeText + '">' + h.id + '</div>';
        }).join('');

        elModalTrend.classList.add('open');
      }

      function renderBeads() {
        const vis = state.history.slice(-14);
        elBeadList.innerHTML = vis.map((id, i) => {
          const h = getHorse(id);
          return '<div class="hist-bead' + (i === vis.length - 1 ? ' newest' : '') + '" style="background:' + h.color + ';color:' + h.badgeText + '" title="#' + h.id + ' ' + h.name + '">' + h.id + '</div>';
        }).join('');
      }

  /* ==============================================================
     ECONOMÍA HOME CASH (adaptación)
     Saldo y apuestas vienen de la cuenta. Inicio y liquidación de cada carrera
     se registran con el servidor. Oro: 70 % de carreras ganables para el jugador.
     Créditos: cuotas de la referencia (retorno ~96,5 %), a favor de la casa.
     ============================================================== */
  const CHIP_SETS = { oro: [10, 25, 50, 100, 250], creditos: [50, 100, 200, 500, 1000] };
  const CHIP_CLASS = [10, 25, 50, 100, 250];
  const chipCls = (cur, v) => CHIP_CLASS[CHIP_SETS[cur].indexOf(v)] || 10;
  const chipLabel = (cur, v) => (cur === 'creditos' ? v / 10 : v);
  const fmtAmt = (cur, v) => (cur === 'creditos' ? formatCredits(Math.round(v)) : fmt(v));
  const curLabel = () => (state.currency === 'oro' ? 'Oro' : 'Créditos');
  const STORAGE_KEY = 'hipodromo_vip_v2';
  const MUTED_KEY = 'hipodromo_vip_muted_v2';

  function getHorse(id) { return HORSES[id - 1] || HORSES[0]; }
  function fmt(n) { return Math.round(n).toLocaleString('es-ES'); }

  function seedHistory() {
    return Array.from({ length: 16 }, () => Math.floor(Math.random() * 6) + 1);
  }
  function loadSaved() {
    const base = { currency: 'oro', history: seedHistory(), bestWin: 0 };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      const p = raw ? JSON.parse(raw) : null;
      if (p && typeof p === 'object') {
        return {
          currency: p.currency === 'creditos' ? 'creditos' : 'oro',
          history: Array.isArray(p.history) && p.history.length ? p.history.filter((n) => n >= 1 && n <= 6).slice(-50) : base.history,
          bestWin: typeof p.bestWin === 'number' ? p.bestWin : 0,
        };
      }
    } catch (_) {}
    return base;
  }
  const saved = loadSaved();
  const state = {
    currency: saved.currency,
    history: saved.history,
    bestWin: saved.bestWin,
    oddsMap: generateOdds(),
    selectedChip: 1,
    chips: [],
    lastBets: null,
    phase: 'betting', // betting | starting | racing | result
    winnerId: 1,
    liveOrder: [1, 2, 3, 4, 5, 6],
    commentary: '',
    raceSnap: null,
    timers: { start: null, reset: null, toast: null, bang: null },
  };
  sound.muted = (() => { try { return localStorage.getItem(MUTED_KEY) === '1'; } catch (_) { return false; } })();

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        currency: state.currency,
        history: state.history.slice(-50),
        bestWin: state.bestWin,
      }));
      localStorage.setItem(MUTED_KEY, sound.muted ? '1' : '0');
    } catch (_) {}
  }

  function balanceOf(cur) {
    const u = latestRef.current.user;
    return Math.max(0, Number(cur === 'oro' ? u.coins : u.balance) || 0);
  }
  function shownBalance(cur) {
    const tableBets = cur === state.currency && state.phase === 'betting' ? getBetsSummary().total : 0;
    return Math.max(0, balanceOf(cur) - tableBets);
  }
  function busy() { return state.phase === 'starting' || state.phase === 'racing'; }

  /* ---------------- DOM ---------------- */
  const trackCanvas = $('track-canvas');
  const tCtx = trackCanvas.getContext('2d');
  const fxCanvas = $('fx-canvas');
  const fxCtx = fxCanvas.getContext('2d');
  let fxParts = [], fxRaf = null;
  let rafId = 0;

  const elBalOro = $('bal-oro');
  const elBalCred = $('bal-cred');
  const elBtnOro = $('btn-oro');
  const elBtnCred = $('btn-cred');
  const elBtnBack = $('btn-back');
  const elBtnCaja = $('btn-caja');
  const elBeadList = $('bead-list');
  const elStallsGrid = $('stalls-grid');
  const elChipRack = $('chip-rack');
  const elStatusText = $('table-status-text');
  const elTotalBet = $('table-total-bet');
  const elToastWrap = $('toast-wrap');
  const elOverlayStarting = $('overlay-starting');
  const elOverlayBang = $('overlay-bang');
  const elCommentaryTicker = $('commentary-ticker');
  const elResultOverlay = $('result-overlay');
  const elBtnClear = $('btn-clear');
  const elBtnRepeat = $('btn-repeat');
  const elBtnDouble = $('btn-double');
  const elBtnLaunch = $('btn-launch');
  const elModalTrend = $('modal-trend');
  const elModalRules = $('modal-rules');

  $('rules-horses').innerHTML = HORSES.map((h) =>
    '<div style="display:flex;flex-direction:column;align-items:center;gap:4px">' +
      '<div style="width:40px;height:40px">' + horsePortraitSVG(h) + '</div>' +
      '<span style="width:20px;height:20px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-family:var(--font-display);font-weight:900;font-size:11px;background:' + h.color + ';color:' + h.badgeText + '">' + h.id + '</span>' +
    '</div>'
  ).join('');

  function showToast(msg) {
    if (state.timers.toast) clearTimeout(state.timers.toast);
    elToastWrap.innerHTML = '<div class="toast">' + msg + '</div>';
    state.timers.toast = setTimeout(() => { elToastWrap.innerHTML = ''; }, 2200);
  }

  function getBetsSummary() {
    const map = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0, 6: 0 };
    let total = 0;
    for (const ch of state.chips) { map[ch.horseId] += ch.value; total += ch.value; }
    const backed = HORSES.map((h) => h.id).filter((id) => map[id] > 0);
    return { map, total, backed };
  }

  function renderChipRack() {
    const cur = state.currency;
    const bal = shownBalance(cur);
    const dis = state.phase !== 'betting';
    elChipRack.innerHTML = CHIP_SETS[cur].map((v, idx) => {
      const sel = state.selectedChip === idx ? ' selected' : '';
      const cant = dis || bal < v ? ' cant-afford' : '';
      return '<button type="button" class="chip-btn' + sel + cant + '" data-chip="' + idx + '"' + (dis ? ' disabled' : '') + '>' +
        '<div class="chip-visual chip-md chip-' + chipCls(cur, v) + '"><span>' + chipLabel(cur, v) + '</span></div></button>';
    }).join('');
  }

  function renderStalls() {
    const cur = state.currency;
    const { map } = getBetsSummary();
    const dis = state.phase !== 'betting';
    elStallsGrid.innerHTML = HORSES.map((h) => {
      const entry = state.oddsMap[h.id];
      const bet = map[h.id];
      const isWin = state.phase === 'result' && state.winnerId === h.id;
      const isBackedRace = bet > 0 && state.phase === 'racing';
      const rank = state.liveOrder.indexOf(h.id) + 1;
      const oddsCls = entry.odds >= 18 ? ' longshot' : (entry.odds <= 2.9 ? ' fav' : '');
      const rightTop = (state.phase === 'racing' || state.phase === 'result')
        ? '<span class="stall-rank' + (rank === 1 ? ' first' : '') + '">' + rank + 'º</span>'
        : '<span class="stall-name">' + h.name + '</span>';
      const chipsHtml = state.chips.filter((c) => c.horseId === h.id).slice(-10).map((ch) =>
        '<div class="placed-chip" style="left:' + ch.x + '%;top:' + ch.y + '%;transform:translate(-50%,-50%) rotate(' + ch.rot + 'deg)">' +
          '<div class="chip-visual chip-xs chip-' + chipCls(cur, ch.value) + '"><span>' + chipLabel(cur, ch.value) + '</span></div></div>'
      ).join('');
      const wagerHtml = bet > 0
        ? '<span class="wager-pill tabular">' + fmtAmt(cur, bet) + '</span><span class="wager-pot tabular">→ ' + fmtAmt(cur, Math.floor(bet * entry.odds)) + '</span>'
        : '<span style="font-family:var(--font-mono);font-size:10px;color:rgba(209,250,229,0.4)">0</span>';
      return '<button type="button" class="stall-btn' + (isWin ? ' winner' : '') + (isBackedRace ? ' backed-racing' : '') + '" data-horse="' + h.id + '"' + (dis ? ' disabled' : '') + '>' +
        '<div class="stall-top">' +
          '<div class="stall-id-odds">' +
            '<span class="stall-num" style="background:' + h.color + ';color:' + h.badgeText + '">' + h.id + '</span>' +
            '<span class="stall-odds tabular' + oddsCls + '">' + entry.odds.toFixed(1) + '×</span>' +
          '</div>' + rightTop +
        '</div>' +
        '<div class="stall-bottom">' +
          '<div class="stall-horse-art">' + horsePortraitSVG(h) + '</div>' +
          '<div class="stall-chips">' + chipsHtml + '</div>' +
          '<div class="stall-wager">' + wagerHtml + '</div>' +
        '</div></button>';
    }).join('');
  }

  function renderUI() {
    const { total } = getBetsSummary();
    const cur = state.currency;
    const isBet = state.phase === 'betting';
    root.className = 'hipodromo-root ' + (cur === 'oro' ? 'mode-oro' : 'mode-creditos');
    elBalOro.textContent = fmtAmt('oro', shownBalance('oro'));
    elBalCred.textContent = fmtAmt('creditos', shownBalance('creditos'));
    elBtnOro.classList.toggle('active', cur === 'oro');
    elBtnCred.classList.toggle('active', cur === 'creditos');
    elBtnOro.disabled = !isBet;
    elBtnCred.disabled = !isBet;

    elTotalBet.textContent = 'Total: ' + fmtAmt(cur, total) + ' ' + curLabel();
    elStatusText.textContent = isBet
      ? 'Toca cualquier caballo para apostar (clic derecho quita ficha)'
      : (state.commentary || 'Carrera en vivo · Posiciones en tiempo real');

    elBtnClear.disabled = !isBet || total === 0;
    elBtnRepeat.disabled = !isBet || !state.lastBets;
    elBtnDouble.disabled = !isBet || total === 0 || shownBalance(cur) < total;

    elBtnLaunch.className = 'btn-launch ' + cur;
    elBtnLaunch.disabled = busy();
    elBtnLaunch.textContent = busy() ? 'Corriendo...' : (state.phase === 'result' ? 'Nueva Carrera' : '¡Iniciar Carrera!');

    renderChipRack();
    renderStalls();
  }

  /* ---------------- APUESTAS ---------------- */
  function placeChip(horseId) {
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const v = CHIP_SETS[cur][state.selectedChip];
    if (shownBalance(cur) < v) {
      showToast('Saldo insuficiente de ' + curLabel() + '. Usa la Caja para recargar.');
      return;
    }
    const cnt = state.chips.filter((c) => c.horseId === horseId).length;
    const p = scatterPos(cnt);
    state.chips.push({ horseId, value: v, x: p.x, y: p.y, rot: p.rot });
    sound.chip(horseId % 3);
    renderUI();
  }

  function removeTopChip(horseId) {
    if (state.phase !== 'betting') return;
    for (let i = state.chips.length - 1; i >= 0; i--) {
      if (state.chips[i].horseId === horseId) {
        state.chips.splice(i, 1);
        sound.clear();
        renderUI();
        return;
      }
    }
  }

  function scatterPos(cnt) {
    const a = cnt * 2.4 + (Math.random() - 0.5) * 0.4;
    const r = Math.min(20, 4 + Math.sqrt(cnt) * 4.2);
    return {
      x: Math.max(46, Math.min(86, 68 + Math.cos(a) * r)),
      y: Math.max(28, Math.min(72, 54 + Math.sin(a) * (r * 0.7))),
      rot: Math.round((Math.random() - 0.5) * 26),
    };
  }

  function decompose(horseId, amount, baseCnt, cur) {
    const out = [];
    let rem = amount, cnt = baseCnt;
    for (const d of CHIP_SETS[cur].slice().reverse()) {
      while (rem >= d && out.length < 14) {
        const p = scatterPos(cnt++);
        out.push({ horseId, value: d, x: p.x, y: p.y, rot: p.rot });
        rem -= d;
      }
    }
    return out;
  }

  function switchCurrency(next) {
    if (state.currency === next || state.phase !== 'betting') return;
    state.chips = [];
    state.currency = next;
    sound.chip(next === 'oro' ? 0 : 2);
    saveState();
    renderUI();
  }

  /* ---------------- CARRERA ---------------- */
  // Oro: 70 % de carreras ganables (gana uno de los caballos apostados).
  // Créditos: ganador según las cuotas de la referencia (a favor de la casa).
  function weightedHorse(ids, oddsMap) {
    const sum = ids.reduce((a, id) => a + oddsMap[id].prob, 0);
    let r = Math.random() * sum;
    for (const id of ids) {
      r -= oddsMap[id].prob;
      if (r <= 0) return id;
    }
    return ids[ids.length - 1];
  }
  function pickWinner(oddsMap, betted, cur) {
    const all = HORSES.map((h) => h.id);
    if (cur === 'oro' && betted.length > 0 && betted.length < all.length) {
      const wantWin = Math.random() < winRateFor('coins');
      const pool = wantWin ? betted : all.filter((id) => !betted.includes(id));
      return weightedHorse(pool, oddsMap);
    }
    return weightedHorse(all, oddsMap);
  }

  function prepareNextRace() {
    if (state.timers.reset) { clearTimeout(state.timers.reset); state.timers.reset = null; }
    sound.stopCrowd(0.5);
    elResultOverlay.classList.remove('show');
    elResultOverlay.innerHTML = '';
    elCommentaryTicker.classList.remove('show');
    state.chips = [];
    state.oddsMap = generateOdds();
    state.liveOrder = [1, 2, 3, 4, 5, 6];
    state.commentary = '';
    state.phase = 'betting';

    sim.particles = []; sim.flashAlpha = 0; sim.gunFlashAlpha = 0; sim.shakeTime = 0;
    sim.gateOpen = 0; sim.tapeBroken = false; sim.finishTriggered = false; sim.cameraScroll = 0;
    sim.horses.forEach((h) => { h.progress = 0; h.prevProgress = 0; h.surgeSpeed = 0; });
    renderUI();
  }

  // Liquida una carrera ya iniciada (si la pantalla se cerró antes de terminar).
  function settleSnap() {
    const snap = state.raceSnap;
    if (!snap || snap.settled) return;
    snap.settled = true;
    const totalBet = Object.values(snap.bets).reduce((a, b) => a + b, 0);
    const winStake = snap.bets[snap.winnerId] || 0;
    let payout = Math.floor(winStake * snap.oddsMap[snap.winnerId].odds);
    if (snap.currency === 'creditos') payout = Math.floor(payout / 10) * 10;
    const won = winStake > 0 && payout > 0;
    Promise.resolve(latestRef.current.onSettleRound({
      roundId: snap.roundId,
      betKind: snap.currency === 'oro' ? 'coins' : 'cash',
      stakeAmount: totalBet,
      outcome: won ? 'won' : 'lost',
      multiplierBps: totalBet > 0 ? Math.round((payout / totalBet) * 100) : 0,
      payoutAmount: payout,
      coinReward: 0,
      summary: 'Hipódromo VIP · #' + snap.winnerId + ' ' + getHorse(snap.winnerId).name + ' · ' + (won ? 'ganó' : 'perdió'),
    })).catch(() => {});
  }

  function finishRace() {
    const snap = state.raceSnap; if (!snap || snap.settled) return;
    snap.settled = true;
    const winId = snap.winnerId;
    const winOdds = snap.oddsMap[winId].odds;
    const cur = snap.currency;
    const totalBet = Object.values(snap.bets).reduce((a, b) => a + b, 0);
    const winStake = snap.bets[winId] || 0;
    let payout = Math.floor(winStake * winOdds);
    if (cur === 'creditos') payout = Math.floor(payout / 10) * 10;
    const net = payout - totalBet;
    const won = winStake > 0 && payout > 0;

    state.history.push(winId);
    if (state.history.length > 50) state.history = state.history.slice(-50);

    sound.stopCrowd(1.8);
    sound.crowdCelebrate(won);
    if (won) {
      sound.win();
      burstCelebration(cur);
      if (payout > state.bestWin) state.bestWin = payout;
    } else {
      sound.loss();
    }

    state.phase = 'result';
    elCommentaryTicker.classList.remove('show');
    saveState();
    renderBeads();
    renderUI();

    // Liquidación en el servidor
    Promise.resolve(latestRef.current.onSettleRound({
      roundId: snap.roundId,
      betKind: cur === 'oro' ? 'coins' : 'cash',
      stakeAmount: totalBet,
      outcome: won ? 'won' : 'lost',
      multiplierBps: totalBet > 0 ? Math.round((payout / totalBet) * 100) : 0,
      payoutAmount: payout,
      coinReward: 0,
      summary: 'Hipódromo VIP · #' + winId + ' ' + getHorse(winId).name + ' · ' + (won ? 'ganó' : 'perdió'),
    })).catch(() => showToast('No se pudo registrar el resultado'));

    const wh = getHorse(winId);
    elResultOverlay.innerHTML =
      '<div class="win-banner">' +
        '<div class="win-rays" aria-hidden="true"></div>' +
        horseshoeCrestHTML(wh) +
        '<div class="win-info">' +
          '<span class="win-kicker">Ganador · #' + wh.id + ' ' + wh.name + '</span>' +
          '<div class="win-mult">WIN ' + winOdds.toFixed(1) + '×</div>' +
          (won
            ? '<div class="win-payout tabular">+<span id="roll-win">0</span> <span style="font-size:13px;color:#fcd34d">' + curLabel() + '</span> <span style="font-size:11px;font-family:var(--font-mono);color:#6ee7b7">(Neto ' + (net >= 0 ? '+' : '') + fmtAmt(cur, net) + ')</span></div>'
            : '<span style="font-size:12px;color:rgba(254,243,199,0.82);margin-top:2px">Toca para nueva carrera con nuevas cuotas</span>') +
        '</div></div>';
    elResultOverlay.classList.add('show');

    if (won) {
      const rEl = $('roll-win');
      const cStart = performance.now();
      const roll = (now) => {
        const p = Math.min(1, (now - cStart) / 680);
        if (rEl) rEl.textContent = fmtAmt(cur, payout * (1 - Math.pow(1 - p, 3)));
        if (p < 1) requestAnimationFrame(roll);
      };
      requestAnimationFrame(roll);
    }

    // Sin premio la pista se reinicia pronto, sin esperar la animación completa.
    state.timers.reset = setTimeout(prepareNextRace, won ? 3500 : 2200);
  }

  async function startRace() {
    if (state.phase === 'result') { prepareNextRace(); return; }
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const { map, total, backed } = getBetsSummary();
    if (total <= 0) {
      showToast('Toca uno o más caballos abajo para colocar tus fichas.');
      return;
    }
    if (total > balanceOf(cur)) {
      showToast('Saldo insuficiente para esta apuesta.');
      return;
    }

    state.phase = 'starting';
    state.commentary = '¡En sus marcas! Los caballos entran al partidor...';
    elOverlayStarting.classList.add('show');
    renderUI();

    let roundId = null;
    try {
      roundId = await latestRef.current.onStartRound({
        betKind: cur === 'oro' ? 'coins' : 'cash',
        stakeAmount: total,
        summary: 'Hipódromo VIP · ' + fmtAmt(cur, total),
      });
    } catch (_) {
      roundId = null;
    }
    if (!roundId) {
      state.phase = 'betting';
      state.commentary = '';
      elOverlayStarting.classList.remove('show');
      renderUI();
      return;
    }
    sound.bugle();

    const winId = pickWinner(state.oddsMap, backed, cur);
    state.lastBets = { ...map };
    state.winnerId = winId;
    state.raceSnap = { bets: { ...map }, oddsMap: { ...state.oddsMap }, winnerId: winId, currency: cur, roundId, settled: false };
    // Si la pantalla se cerró durante la espera, se liquida ya.
    if (!alive) { settleSnap(); return; }

    state.timers.start = setTimeout(() => {
      elOverlayStarting.classList.remove('show');
      elOverlayBang.classList.add('show');
      state.timers.bang = setTimeout(() => elOverlayBang.classList.remove('show'), 560);

      sound.gunshot();
      sound.startCrowd();
      sound.startGallop();

      const nonW = HORSES.map((h) => h.id).filter((id) => id !== winId);
      for (let i = nonW.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [nonW[i], nonW[j]] = [nonW[j], nonW[i]];
      }
      const gapMap = {}; gapMap[winId] = 0;
      nonW.forEach((id, rIdx) => { gapMap[id] = -(0.016 + rIdx * 0.028 + Math.random() * 0.022); });

      sim.horses = HORSES.map((h) => ({
        id: h.id, progress: 0, prevProgress: 0, surgeSpeed: 0,
        freq1: 1.9 + Math.random() * 1.8, phase1: Math.random() * Math.PI * 2,
        freq2: 3.8 + Math.random() * 2.4, phase2: Math.random() * Math.PI * 2,
        finishGap: gapMap[h.id],
        earlyBias: h.id === winId ? (Math.random() - 0.42) * 0.095 : (Math.random() - 0.38) * 0.125,
        stridePhase: Math.random() * Math.PI * 2,
      }));
      sim.particles = []; sim.flashAlpha = 0; sim.gunFlashAlpha = 0.78; sim.shakeTime = 0.28;
      sim.gateOpen = 0; sim.tapeBroken = false; sim.finishTriggered = false;
      sim.raceStartMs = performance.now(); sim.lastReportMs = 0;

      for (let i = 0; i < 18; i++) {
        sim.particles.push({
          x: 90 + Math.random() * 35, y: 45 + Math.random() * 40,
          vx: 35 + Math.random() * 75, vy: -35 - Math.random() * 55,
          r: 6 + Math.random() * 9, alpha: 0.72,
          kind: i < 5 ? 'spark' : 'smoke', color: i < 5 ? '#fef08a' : '#e2e8f0',
        });
      }

      state.phase = 'racing';
      renderUI();
    }, 1050);
  }

  /* ---------------- EVENTOS ---------------- */
  elBtnBack.addEventListener('click', () => latestRef.current.onGoBack());
  elBtnCaja.addEventListener('click', () => latestRef.current.onGoWallet());
  elBtnOro.addEventListener('click', () => switchCurrency('oro'));
  elBtnCred.addEventListener('click', () => switchCurrency('creditos'));

  elStallsGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-horse]');
    if (btn) placeChip(Number(btn.getAttribute('data-horse')));
  });
  elStallsGrid.addEventListener('contextmenu', (e) => {
    const btn = e.target.closest('button[data-horse]');
    if (btn) { e.preventDefault(); removeTopChip(Number(btn.getAttribute('data-horse'))); }
  });

  elChipRack.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-chip]');
    if (!btn || state.phase !== 'betting') return;
    state.selectedChip = Number(btn.getAttribute('data-chip'));
    sound.chip(0);
    renderChipRack();
  });

  elBtnClear.addEventListener('click', () => {
    if (state.phase !== 'betting') return;
    if (!getBetsSummary().total) return;
    state.chips = [];
    sound.clear();
    renderUI();
  });

  elBtnRepeat.addEventListener('click', () => {
    if (state.phase !== 'betting' || !state.lastBets) return;
    const cur = state.currency;
    const needed = Object.values(state.lastBets).reduce((a, b) => a + b, 0);
    if (balanceOf(cur) < needed) { showToast('Necesitas ' + fmtAmt(cur, needed) + ' ' + curLabel() + ' para repetir.'); return; }
    state.chips = [];
    HORSES.forEach((h) => { if (state.lastBets[h.id] > 0) state.chips.push(...decompose(h.id, state.lastBets[h.id], 0, cur)); });
    sound.chip(2);
    renderUI();
  });

  elBtnDouble.addEventListener('click', () => {
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const { map, total } = getBetsSummary();
    if (!total) return;
    if (shownBalance(cur) < total) { showToast('No tienes suficiente ' + curLabel() + ' para duplicar.'); return; }
    HORSES.forEach((h) => {
      if (map[h.id] > 0) {
        const cnt = state.chips.filter((c) => c.horseId === h.id).length;
        state.chips.push(...decompose(h.id, map[h.id], cnt, cur));
      }
    });
    sound.chip(3);
    renderUI();
  });

  elBtnLaunch.addEventListener('click', () => startRace());
  elResultOverlay.addEventListener('click', prepareNextRace);

  $('btn-trend-top').addEventListener('click', openTrend);
  $('btn-trend-mini').addEventListener('click', openTrend);
  $('close-trend').addEventListener('click', () => elModalTrend.classList.remove('open'));
  elModalTrend.addEventListener('click', (e) => { if (e.target === elModalTrend) elModalTrend.classList.remove('open'); });

  $('btn-rules').addEventListener('click', () => {
    const bw = $('rules-best-win');
    if (state.bestWin > 0) { bw.style.display = 'block'; bw.textContent = 'Tu mayor premio ganado: ' + fmt(state.bestWin); }
    else bw.style.display = 'none';
    elModalRules.classList.add('open');
  });
  $('close-rules').addEventListener('click', () => elModalRules.classList.remove('open'));
  elModalRules.addEventListener('click', (e) => { if (e.target === elModalRules) elModalRules.classList.remove('open'); });

  $('btn-mute').addEventListener('click', () => {
    sound.muted = !sound.muted;
    if (sound.muted) { sound.stopGallop(); sound.stopCrowd(0.1); }
    $('vol-on').style.display = sound.muted ? 'none' : 'block';
    $('vol-off').style.display = sound.muted ? 'block' : 'none';
    saveState();
  });
  $('vol-on').style.display = sound.muted ? 'none' : 'block';
  $('vol-off').style.display = sound.muted ? 'block' : 'none';

  function onKeyDown(e) {
    if (e.key === 'Escape') { elModalTrend.classList.remove('open'); elModalRules.classList.remove('open'); return; }
    if (elModalTrend.classList.contains('open') || elModalRules.classList.contains('open')) return;
    if (e.code === 'Space' || e.key === 'Enter') {
      if (document.activeElement && ['BUTTON', 'INPUT'].includes(document.activeElement.tagName)) return;
      e.preventDefault();
      startRace();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  renderBeads();
  renderUI();
  rafId = requestAnimationFrame(animateTrack);
  apiRef.current = { refresh: () => renderUI() };

  return () => {
    alive = false;
    // Ronda en curso: se liquida antes de cerrar para no perder la apuesta.
    settleSnap();
    if (state.timers.start) clearTimeout(state.timers.start);
    if (state.timers.reset) clearTimeout(state.timers.reset);
    if (state.timers.toast) clearTimeout(state.timers.toast);
    if (state.timers.bang) clearTimeout(state.timers.bang);
    sound.stopGallop();
    sound.stopCrowd(0.1);
    cancelAnimationFrame(rafId);
    if (fxRaf) cancelAnimationFrame(fxRaf);
    window.removeEventListener('keydown', onKeyDown);
    apiRef.current = null;
  };
}
