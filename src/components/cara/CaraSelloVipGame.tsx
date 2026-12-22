// @ts-nocheck
// Cara y Sello VIP: diseño y animaciones de la referencia integrados en Home Cash.
// La apuesta se conecta a la economía compartida (saldo, inicio y liquidación de ronda).
import * as React from 'react';
import { winRateFor } from '../../utils/odds';
import { formatCredits } from '../../utils/storage';
import { CARA_CSS, CARA_MARKUP } from './caraAssets';

export interface CaraSelloVipGameProps {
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

export function CaraSelloVipGame(props: CaraSelloVipGameProps) {
  const rootRef = React.useRef(null);
  const latestRef = React.useRef(props);
  latestRef.current = props;
  const apiRef = React.useRef(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return mountCara(root, latestRef, apiRef);
  }, []);

  React.useEffect(() => {
    if (apiRef.current) apiRef.current.refresh();
  }, [props.user.coins, props.user.balance]);

  return (
    <>
      <style>{CARA_CSS}</style>
      <div ref={rootRef} className="cara-root mode-oro" dangerouslySetInnerHTML={{ __html: CARA_MARKUP }} />
    </>
  );
}

function mountCara(root, latestRef, apiRef) {
  const $ = (id) => root.querySelector('#' + id);
      function getFeltReliefSVG(side) {
        if (side === 'cara') {
          return '<svg viewBox="0 0 180 180" aria-hidden="true"><defs><radialGradient id="fcG" cx="38%" cy="32%" r="68%"><stop offset="0%" stop-color="#f9cfc5" stop-opacity="0.82"/><stop offset="58%" stop-color="#e5a496" stop-opacity="0.62"/><stop offset="100%" stop-color="#a34937" stop-opacity="0.72"/></radialGradient></defs><circle cx="90" cy="90" r="82" fill="url(#fcG)"/><circle cx="90" cy="90" r="76" fill="none" stroke="#fff5f2" stroke-opacity="0.45" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="90" cy="90" r="66" fill="none" stroke="#7d2c1e" stroke-opacity="0.34" stroke-width="2"/><g fill="#7a2a1d" fill-opacity="0.42" stroke="#fff3ef" stroke-opacity="0.42" stroke-width="1.2"><path d="M58 64 L66 44 L78 56 L90 38 L102 56 L114 44 L122 64 Z"/><rect x="60" y="66" width="60" height="8" rx="3"/><path d="M64 78 L116 78 L113 108 C111 122 98 131 90 135 C82 131 69 122 67 108 Z"/><path d="M90 86 L95 98 L108 99 L98 107 L101 120 L90 113 L79 120 L82 107 L72 99 L85 98 Z" fill="#fce6df" fill-opacity="0.5" stroke="none"/></g><text x="90" y="153" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="800" font-size="13" letter-spacing="3" fill="#6d2217" fill-opacity="0.58">CARA</text></svg>';
        }
        return '<svg viewBox="0 0 180 180" aria-hidden="true"><defs><radialGradient id="fsG" cx="38%" cy="32%" r="68%"><stop offset="0%" stop-color="#d8d1fa" stop-opacity="0.82"/><stop offset="58%" stop-color="#a798de" stop-opacity="0.62"/><stop offset="100%" stop-color="#4f3d96" stop-opacity="0.72"/></radialGradient></defs><circle cx="90" cy="90" r="82" fill="url(#fsG)"/><circle cx="90" cy="90" r="76" fill="none" stroke="#f5f3ff" stroke-opacity="0.46" stroke-width="2.5" stroke-dasharray="4 4"/><circle cx="90" cy="90" r="66" fill="none" stroke="#2f2166" stroke-opacity="0.34" stroke-width="2"/><g fill="none" stroke="#31226b" stroke-opacity="0.46" stroke-width="4" stroke-linecap="round"><path d="M58 122 C44 104 44 74 62 56"/><path d="M122 122 C136 104 136 74 118 56"/></g><g fill="#32236b" fill-opacity="0.42" stroke="#f5f3ff" stroke-opacity="0.46" stroke-width="1.4"><polygon points="90,46 114,90 90,130 66,90"/><circle cx="90" cy="89" r="13" fill="#ede9fe" fill-opacity="0.52" stroke="none"/></g><text x="90" y="153" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="800" font-size="13" letter-spacing="3" fill="#2b1d61" fill-opacity="0.62">SELLO</text></svg>';
      }

      let svgUid = 0;
      function getCoinFaceSVG(side) {
        const uid = ++svgUid;
        const isCara = side === 'cara';
        const mStop2 = isCara ? '#f6ebe6' : '#eceaf9';
        const mStop3 = isCara ? '#c9b3aa' : '#b7b3d1';
        const mStop4 = isCara ? '#7d6158' : '#5e587d';
        const aStop1 = isCara ? '#fb923c' : '#a78bfa';
        const aStop2 = isCara ? '#be123c' : '#4c1d95';
        const dashCol = isCara ? '#9a3412' : '#3730a3';

        const inner = isCara
          ? '<path d="M48 63 L57 42 L69 54 L80 35 L91 54 L103 42 L112 63 Z" fill="url(#ca' + uid + ')" stroke="#fff7ed" stroke-width="1.8" stroke-linejoin="round"/><rect x="51" y="65" width="58" height="7" rx="3.5" fill="#9a3412" stroke="#fed7aa" stroke-width="1.2"/><path d="M55 76 L105 76 L102 102 C100 114 89 122 80 126 C71 122 60 114 58 102 Z" fill="url(#ca' + uid + ')" stroke="#fff7ed" stroke-width="1.8"/><path d="M80 83 L84.5 94 L96 95 L87 102.5 L89.5 114 L80 107.8 L70.5 114 L73 102.5 L64 95 L75.5 94 Z" fill="#fef3c7"/><text x="80" y="144" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="900" font-size="14" letter-spacing="2.4" fill="#7c2d12">CARA</text>'
          : '<path d="M52 114 C37 96 38 66 56 48" fill="none" stroke="#4c1d95" stroke-width="4.2" stroke-linecap="round"/><path d="M108 114 C123 96 122 66 104 48" fill="none" stroke="#4c1d95" stroke-width="4.2" stroke-linecap="round"/><polygon points="80,38 106,80 80,122 54,80" fill="url(#ca' + uid + ')" stroke="#f5f3ff" stroke-width="2" stroke-linejoin="round"/><polygon points="80,54 94,80 80,106 66,80" fill="#ede9fe" fill-opacity="0.9"/><circle cx="80" cy="80" r="7" fill="#5b21b6"/><text x="80" y="144" text-anchor="middle" font-family="Outfit, sans-serif" font-weight="900" font-size="14" letter-spacing="2.2" fill="#3b0764">SELLO</text>';

        return '<svg viewBox="0 0 160 160" style="width:100%;height:100%;display:block" aria-hidden="true">' +
          '<defs>' +
          '<radialGradient id="cm' + uid + '" cx="32%" cy="26%" r="74%"><stop offset="0%" stop-color="#ffffff"/><stop offset="28%" stop-color="' + mStop2 + '"/><stop offset="68%" stop-color="' + mStop3 + '"/><stop offset="100%" stop-color="' + mStop4 + '"/></radialGradient>' +
          '<linearGradient id="cr' + uid + '" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#ffffff"/><stop offset="45%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>' +
          '<linearGradient id="ca' + uid + '" x1="0%" y1="0%" x2="0%" y2="100%"><stop offset="0%" stop-color="' + aStop1 + '"/><stop offset="100%" stop-color="' + aStop2 + '"/></linearGradient>' +
          '</defs>' +
          '<circle cx="80" cy="80" r="78" fill="url(#cr' + uid + ')"/>' +
          '<circle cx="80" cy="80" r="72" fill="url(#cm' + uid + ')"/>' +
          '<circle cx="80" cy="80" r="68" fill="none" stroke="' + dashCol + '" stroke-opacity="0.28" stroke-width="2.5" stroke-dasharray="3.5 3.5"/>' +
          '<circle cx="80" cy="80" r="60" fill="none" stroke="#ffffff" stroke-opacity="0.65" stroke-width="1.5"/>' +
          '<circle cx="80" cy="80" r="55" fill="url(#ca' + uid + ')" fill-opacity="0.16"/>' +
          inner +
          '<ellipse cx="58" cy="48" rx="34" ry="15" transform="rotate(-28 58 48)" fill="#ffffff" fill-opacity="0.24"/>' +
          '</svg>';
      }

      function fmt(n) {
        return Math.round(n).toLocaleString('es-ES');
      }

      const sound = {
        ctx: null,
        muted: false,
        getCtx() {
          if (this.muted) return null;
          if (!this.ctx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) this.ctx = new AC();
          }
          if (this.ctx && this.ctx.state === 'suspended') {
            this.ctx.resume().catch(() => {});
          }
          return this.ctx;
        },
        chip(boost = 0) {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'triangle';
          o.frequency.setValueAtTime(1450 + boost * 110, now);
          o.frequency.exponentialRampToValueAtTime(520, now + 0.045);
          g.gain.setValueAtTime(0.001, now);
          g.gain.linearRampToValueAtTime(0.14, now + 0.005);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.055);
          o.connect(g); g.connect(ctx.destination);
          o.start(now); o.stop(now + 0.06);
        },
        clear() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(480, now);
          o.frequency.exponentialRampToValueAtTime(200, now + 0.12);
          g.gain.setValueAtTime(0.09, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.13);
          o.connect(g); g.connect(ctx.destination);
          o.start(now); o.stop(now + 0.14);
        },
        launch() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [2650, 3980, 5290].forEach((f, idx) => {
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(f, now);
            o.frequency.exponentialRampToValueAtTime(f * 1.03, now + 0.12);
            const amp = idx === 0 ? 0.14 : idx === 1 ? 0.075 : 0.04;
            g.gain.setValueAtTime(0.001, now);
            g.gain.linearRampToValueAtTime(amp, now + 0.008);
            g.gain.exponentialRampToValueAtTime(0.0008, now + 0.54 - idx * 0.1);
            o.connect(g); g.connect(ctx.destination);
            o.start(now); o.stop(now + 0.56);
          });
        },
        whir(step) {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          const o = ctx.createOscillator(), g = ctx.createGain();
          o.type = 'sine';
          o.frequency.setValueAtTime(760 + (step % 2) * 140, now);
          o.frequency.exponentialRampToValueAtTime(420, now + 0.035);
          g.gain.setValueAtTime(0.025, now);
          g.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
          o.connect(g); g.connect(ctx.destination);
          o.start(now); o.stop(now + 0.045);
        },
        land() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [
            { d: 0, a: 0.18, f: 1850, t: 130 },
            { d: 0.11, a: 0.09, f: 2150, t: 165 },
            { d: 0.18, a: 0.045, f: 2400, t: 195 }
          ].forEach(h => {
            const t = now + h.d;
            const b = ctx.createOscillator(), bg = ctx.createGain();
            b.type = 'sine'; b.frequency.setValueAtTime(h.t, t); b.frequency.exponentialRampToValueAtTime(48, t + 0.08);
            bg.gain.setValueAtTime(h.a, t); bg.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
            b.connect(bg); bg.connect(ctx.destination); b.start(t); b.stop(t + 0.1);

            const m = ctx.createOscillator(), mg = ctx.createGain();
            m.type = 'triangle'; m.frequency.setValueAtTime(h.f, t); m.frequency.exponentialRampToValueAtTime(h.f * 0.92, t + 0.12);
            mg.gain.setValueAtTime(h.a * 0.55, t); mg.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
            m.connect(mg); mg.connect(ctx.destination); m.start(t); m.stop(t + 0.15);
          });
        },
        win() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [523.25, 659.25, 783.99, 1046.5].forEach((freq, i) => {
            const t = now + i * 0.085;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = i === 3 ? 'triangle' : 'sine';
            o.frequency.setValueAtTime(freq, t);
            g.gain.setValueAtTime(0.001, t);
            g.gain.linearRampToValueAtTime(0.14, t + 0.015);
            g.gain.exponentialRampToValueAtTime(0.001, t + (i === 3 ? 0.58 : 0.28));
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.62);
          });
          for (let i = 0; i < 5; i++) {
            const t = now + 0.28 + i * 0.07;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(2200 + i * 280, t);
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
            g.gain.setValueAtTime(0.08, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.22);
          });
        },
        reload() {
          const ctx = this.getCtx(); if (!ctx) return;
          const now = ctx.currentTime;
          [660, 880, 1174.66].forEach((f, i) => {
            const t = now + i * 0.06;
            const o = ctx.createOscillator(), g = ctx.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(f, t);
            g.gain.setValueAtTime(0.09, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
            o.connect(g); g.connect(ctx.destination); o.start(t); o.stop(t + 0.2);
          });
        }
      };

      const fxCanvas = $('fx-canvas');
      const fxCtx = fxCanvas.getContext('2d');
      let fxParticles = [];
      let fxRaf = null;

      function triggerCelebrationBurst(currency) {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        const w = window.innerWidth, h = window.innerHeight;
        fxCanvas.width = Math.floor(w * dpr);
        fxCanvas.height = Math.floor(h * dpr);
        fxCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const cx = w * 0.5, cy = h * 0.46;
        const colors = currency === 'oro'
          ? ['#fde047', '#f59e0b', '#fb7185', '#ffffff', '#34d399']
          : ['#7dd3fc', '#38bdf8', '#a78bfa', '#ffffff', '#fde047'];

        for (let i = 0; i < 34; i++) {
          const a = -Math.PI * 0.5 + (Math.random() - 0.5) * Math.PI * 1.45;
          const sp = 4.5 + Math.random() * 8.5;
          fxParticles.push({
            x: cx + (Math.random() - 0.5) * 30,
            y: cy + (Math.random() - 0.5) * 18,
            vx: Math.cos(a) * sp,
            vy: Math.sin(a) * sp - 2.2,
            size: 6 + Math.random() * 5,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.28,
            alpha: 1,
            decay: 0.011 + Math.random() * 0.008,
            kind: currency === 'oro' ? 'coin' : 'gem',
            color: currency === 'oro' ? '#fbbf24' : '#38bdf8'
          });
        }

        [{ x: w * 0.24, y: h * 0.24 }, { x: w * 0.76, y: h * 0.24 }].forEach(orig => {
          for (let i = 0; i < 20; i++) {
            const a = (Math.PI * 2 * i) / 20 + (Math.random() - 0.5) * 0.2;
            const sp = 2.4 + Math.random() * 4.8;
            fxParticles.push({
              x: orig.x, y: orig.y,
              vx: Math.cos(a) * sp, vy: Math.sin(a) * sp,
              size: 2.5 + Math.random() * 2.5,
              rot: 0, vRot: 0, alpha: 1,
              decay: 0.018 + Math.random() * 0.01,
              kind: 'spark', color: colors[i % colors.length]
            });
          }
        });

        if (!fxRaf) {
          const step = () => {
            fxCtx.clearRect(0, 0, w, h);
            for (let i = fxParticles.length - 1; i >= 0; i--) {
              const p = fxParticles[i];
              p.x += p.vx; p.y += p.vy;
              p.vy += p.kind === 'spark' ? 0.07 : 0.24;
              p.vx *= 0.992; p.rot += p.vRot; p.alpha -= p.decay;
              if (p.alpha <= 0 || p.y > h + 40) { fxParticles.splice(i, 1); continue; }
              fxCtx.save();
              fxCtx.globalAlpha = Math.max(0, p.alpha);
              fxCtx.translate(p.x, p.y);
              fxCtx.rotate(p.rot);
              if (p.kind === 'coin') {
                fxCtx.scale(Math.max(0.28, Math.abs(Math.cos(p.rot * 1.4))), 1);
                fxCtx.beginPath(); fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
                fxCtx.fillStyle = '#fbbf24'; fxCtx.fill();
                fxCtx.lineWidth = 1.6; fxCtx.strokeStyle = '#fef3c7'; fxCtx.stroke();
              } else if (p.kind === 'gem') {
                fxCtx.beginPath();
                fxCtx.moveTo(0, -p.size); fxCtx.lineTo(p.size * 0.78, 0);
                fxCtx.lineTo(0, p.size); fxCtx.lineTo(-p.size * 0.78, 0); fxCtx.closePath();
                fxCtx.fillStyle = '#38bdf8'; fxCtx.fill();
                fxCtx.lineWidth = 1.4; fxCtx.strokeStyle = '#e0f2fe'; fxCtx.stroke();
              } else {
                fxCtx.beginPath(); fxCtx.arc(0, 0, p.size, 0, Math.PI * 2);
                fxCtx.fillStyle = p.color; fxCtx.fill();
              }
              fxCtx.restore();
            }
            if (fxParticles.length > 0) fxRaf = requestAnimationFrame(step);
            else { fxRaf = null; fxCtx.clearRect(0, 0, w, h); }
          };
          fxRaf = requestAnimationFrame(step);
        }
      }

      function makeScatter(side, count) {
        const angle = count * 2.39996 + (Math.random() - 0.5) * 0.45;
        const radius = Math.min(24, 5 + Math.sqrt(count) * 4.8);
        const cx = side === 'sello' ? 46 : 54;
        const x = Math.max(18, Math.min(82, cx + Math.cos(angle) * radius));
        const y = Math.max(24, Math.min(72, 50 + Math.sin(angle) * (radius * 0.85)));
        const rot = Math.round((Math.random() - 0.5) * 28);
        return { x, y, rot };
      }

      function renderBeads() {
        const vis = state.history.slice(-14);
        elBeadRail.innerHTML = vis.map((side, idx) => {
          const newest = idx === vis.length - 1;
          return '<div class="bead ' + side + (newest ? ' newest' : '') + '" title="' + (side === 'cara' ? 'Cara' : 'Sello') + '">' +
            (side === 'cara' ? 'C' : 'S') +
            (newest ? '<span class="bead-new-tag">NEW</span>' : '') +
          '</div>';
        }).join('');
      }

      function runCoinFlip(snap) {
        state.phase = 'flipping';
        elLockRibbon.classList.remove('show');
        elCoinStage.classList.add('visible');
        elCoinShock.classList.remove('fire');
        renderUI();

        const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const endRest = snap.outcome === 'cara' ? 0 : 180;

        if (prefersReduced) {
          elCoinRig.style.transform = 'translate3d(0,0,0) scale(1) rotateX(' + endRest + 'deg)';
          sound.land();
          setTimeout(() => finishRound(snap), 300);
          return;
        }

        sound.launch();
        const duration = 1720;
        const endAngle = 7 * 360 + endRest;
        let start = 0, impactFired = false, lastWhir = -1;

        const frame = (now) => {
          if (!start) start = now;
          const t = Math.min(1, (now - start) / duration);
          let sc = 1, yOff = 0, rX = 0, rY = 0, rZ = 0, shSc = 1, shOp = 0.52;

          if (t < 0.08) {
            const p = t / 0.08;
            sc = 1 - 0.1 * Math.sin(p * Math.PI);
            rX = p * 25;
            shSc = 1.05; shOp = 0.62;
          } else if (t < 0.82) {
            const p = (t - 0.08) / 0.74;
            const arc = Math.sin(p * Math.PI);
            const eased = 1 - Math.pow(1 - p, 1.55);
            sc = 1 + arc * 1.48;
            yOff = -arc * 36;
            rX = 25 + eased * (endAngle - 25);
            rY = Math.sin(p * Math.PI * 3) * 14 * arc;
            rZ = Math.sin(p * Math.PI * 2) * 8 * arc;
            shSc = 1 + arc * 0.65;
            shOp = 0.5 - arc * 0.34;
            const wIdx = Math.floor(eased * 9);
            if (wIdx > lastWhir && wIdx < 8) { lastWhir = wIdx; sound.whir(wIdx); }
          } else {
            if (!impactFired) {
              impactFired = true;
              sound.land();
              elCoinShock.classList.remove('fire');
              void elCoinShock.offsetWidth;
              elCoinShock.classList.add('fire');
              elTableWrap.classList.remove('shaking');
              void elTableWrap.offsetWidth;
              elTableWrap.classList.add('shaking');
            }
            const p = (t - 0.82) / 0.18;
            const bounce = Math.abs(Math.sin(p * Math.PI * 2)) * (1 - p);
            sc = 1 + bounce * 0.24;
            yOff = -bounce * 10;
            rX = endAngle + Math.sin(p * Math.PI * 2) * 9 * (1 - p);
            shSc = 1 + bounce * 0.18;
            shOp = 0.56 - bounce * 0.14;
          }

          elCoinRig.style.transform = 'translate3d(0,' + yOff.toFixed(1) + 'px,0) scale(' + sc.toFixed(3) + ') rotateX(' + rX.toFixed(1) + 'deg) rotateY(' + rY.toFixed(1) + 'deg) rotateZ(' + rZ.toFixed(1) + 'deg)';
          elCoinShadow.style.transform = 'scale(' + shSc.toFixed(3) + ')';
          elCoinShadow.style.opacity = shOp.toFixed(2);

          if (t < 1) {
            state.coinRaf = requestAnimationFrame(frame);
          } else {
            elCoinRig.style.transform = 'translate3d(0,0,0) scale(1) rotateX(' + endRest + 'deg)';
            elCoinShadow.style.transform = 'scale(1)';
            elCoinShadow.style.opacity = '0.52';
            finishRound(snap);
          }
        };

        state.coinRaf = requestAnimationFrame(frame);
      }

      function openTrendModal() {
        const sample = state.history.slice(-40);
        const total = sample.length;
        const caraCnt = sample.filter(s => s === 'cara').length;
        const selloCnt = total - caraCnt;
        const caraPct = total ? Math.round((caraCnt / total) * 100) : 50;
        const selloPct = total ? 100 - caraPct : 50;

        $('trend-title').textContent = 'Tendencia de Mesa · Últimas ' + total + ' Rondas';
        $('trend-sello-label').textContent = 'SELLO · ' + selloCnt + ' (' + selloPct + '%)';
        $('trend-cara-label').textContent = '(' + caraPct + '%) ' + caraCnt + ' · CARA';
        $('trend-sello-bar').style.width = selloPct + '%';
        $('trend-cara-bar').style.width = caraPct + '%';

        const cols = [];
        sample.forEach(side => {
          const last = cols[cols.length - 1];
          if (last && last.side === side) last.count++;
          else cols.push({ side, count: 1 });
        });
        const latestCol = cols[cols.length - 1];
        const maxStreak = cols.reduce((m, c) => Math.max(m, c.count), 0);

        $('trend-cur-streak').innerHTML =
          '🔥 Racha actual: <strong style="color:' + (latestCol && latestCol.side === 'cara' ? '#fdba74' : '#c4b5fd') + '">' +
          (latestCol ? latestCol.count + '× ' + (latestCol.side === 'cara' ? 'CARA' : 'SELLO') : '—') + '</strong>';
        $('trend-max-streak').textContent = 'Máx. racha: ' + maxStreak;

        const visCols = cols.slice(-14);
        $('trend-road').innerHTML = visCols.map((c, ci) => {
          const isLastCol = ci === visCols.length - 1;
          const rows = Math.min(c.count, 6);
          let dots = '';
          for (let r = 0; r < rows; r++) {
            const isNewest = isLastCol && r === rows - 1;
            dots += '<span class="road-dot ' + c.side + (isNewest ? ' latest' : '') + '">' + (c.side === 'cara' ? 'C' : 'S') + '</span>';
          }
          if (c.count > 6) dots += '<span style="font-size:10px;font-family:var(--font-mono);color:#fcd34d;font-weight:800">+' + (c.count - 6) + '</span>';
          return '<div class="road-col">' + dots + '</div>';
        }).join('');

        const seq = sample.slice(-20);
        $('trend-seq').innerHTML = seq.map((s, idx) =>
          '<div class="seq-cell ' + s + (idx === seq.length - 1 ? ' latest' : '') + '">' + (s === 'cara' ? 'C' : 'S') + '</div>'
        ).join('');

        elModalTrend.classList.add('open');
      }

      function openRulesModal() {
        const bestEl = $('rules-best-streak');
        if (state.bestStreak > 0) {
          bestEl.style.display = 'block';
          bestEl.textContent = 'Tu mejor racha registrada: ' + state.bestStreak + ' victorias seguidas';
        } else {
          bestEl.style.display = 'none';
        }
        elModalRules.classList.add('open');
      }

  /* ==============================================================
     ECONOMÍA HOME CASH (adaptación)
     El saldo viene de la cuenta; el inicio y la liquidación de cada ronda
     se registran con el servidor. Oro: 70 % de rondas ganables.
     Créditos: 40 %, así la casa conserva la ventaja.
     ============================================================== */
  const CHIP_SETS = { oro: [10, 25, 50, 100, 250], creditos: [50, 100, 200, 500, 1000] };
  const CHIP_CLASS = [10, 25, 50, 100, 250];
  const chipCls = (cur, v) => CHIP_CLASS[CHIP_SETS[cur].indexOf(v)] || 10;
  const chipLabel = (cur, v) => (cur === 'creditos' ? v / 10 : v);
  const fmtAmt = (cur, v) => (cur === 'creditos' ? formatCredits(Math.round(v)) : fmt(v));
  const curLabel = () => (state.currency === 'oro' ? 'Oro' : 'Créditos');
  const HISTORY_KEY = 'cara_sello_vip_history_v2';
  const MUTED_KEY = 'cara_sello_vip_muted_v2';

  function seedHistory(count) {
    const arr = [];
    for (let i = 0; i < count; i++) arr.push(Math.random() < 0.5 ? 'cara' : 'sello');
    return arr;
  }
  function loadSaved() {
    const base = { currency: 'oro', history: seedHistory(16), winStreak: 0, bestStreak: 0 };
    try {
      const raw = localStorage.getItem(HISTORY_KEY);
      const p = raw ? JSON.parse(raw) : null;
      if (p && typeof p === 'object') {
        return {
          currency: p.currency === 'creditos' ? 'creditos' : 'oro',
          history: Array.isArray(p.history) && p.history.length ? p.history.filter((x) => x === 'cara' || x === 'sello').slice(-60) : base.history,
          winStreak: typeof p.winStreak === 'number' ? p.winStreak : 0,
          bestStreak: typeof p.bestStreak === 'number' ? p.bestStreak : 0,
        };
      }
    } catch (_) {}
    return base;
  }
  const saved = loadSaved();
  const state = {
    currency: saved.currency,
    history: saved.history,
    winStreak: saved.winStreak,
    bestStreak: saved.bestStreak,
    selectedChip: 1,
    chips: [],
    lastRoundBets: null,
    phase: 'betting', // betting | locked | flipping | result
    targetSide: 'cara',
    timers: { toast: null, lock: null, reset: null },
    coinRaf: null,
  };
  sound.muted = (() => { try { return localStorage.getItem(MUTED_KEY) === '1'; } catch (_) { return false; } })();

  function saveState() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify({
        currency: state.currency,
        history: state.history.slice(-60),
        winStreak: state.winStreak,
        bestStreak: state.bestStreak,
      }));
      localStorage.setItem(MUTED_KEY, sound.muted ? '1' : '0');
    } catch (_) {}
  }

  function balanceOf(cur) {
    const u = latestRef.current.user;
    return Math.max(0, Number(cur === 'oro' ? u.coins : u.balance) || 0);
  }
  // Saldo mostrado: se descuentan las fichas de la mesa mientras se apuesta (el servidor aún no las cobra).
  function shownBalance(cur) {
    const tableBets = cur === state.currency && state.phase === 'betting' ? getTotals().total : 0;
    return Math.max(0, balanceOf(cur) - tableBets);
  }

  /* ---------------- DOM ---------------- */
  const elBalOro = $('bal-oro');
  const elBalCred = $('bal-creditos');
  const elBtnOro = $('btn-mode-oro');
  const elBtnCred = $('btn-mode-creditos');
  const elBtnBack = $('btn-back');
  const elBtnCaja = $('btn-caja');
  const elMetaBet = $('meta-total-bet');
  const elMetaStreakWrap = $('meta-streak-wrap');
  const elMetaStreak = $('meta-streak');
  const elStatusMedallion = $('status-medallion');
  const elTableWrap = $('table-wrap');
  const elZoneSello = $('zone-sello');
  const elZoneCara = $('zone-cara');
  const elChipsSello = $('chips-sello');
  const elChipsCara = $('chips-cara');
  const elTotalSello = $('total-sello');
  const elTotalCara = $('total-cara');
  const elStarSello = $('star-sello');
  const elStarCara = $('star-cara');
  const elCoinStage = $('coin-stage');
  const elCoinShadow = $('coin-shadow');
  const elCoinShock = $('coin-shockwave');
  const elCoinRig = $('coin-rig');
  const elLockRibbon = $('lock-ribbon');
  const elResultOverlay = $('result-overlay');
  const elBeadRail = $('bead-rail');
  const elChipRack = $('chip-rack');
  const elToastWrap = $('toast-wrap');
  const elBtnClear = $('btn-clear');
  const elBtnRepeat = $('btn-repeat');
  const elBtnDouble = $('btn-double');
  const elBtnLaunch = $('btn-launch');
  const elModalTrend = $('modal-trend');
  const elModalRules = $('modal-rules');

  // Balustrada y decoraciones
  const balGroup = $('balustrade-posts');
  for (let i = 0; i < 30; i++) {
    const r = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
    r.setAttribute('x', String(i * 42 + 12));
    r.setAttribute('y', '100');
    r.setAttribute('width', '8');
    r.setAttribute('height', '20');
    r.setAttribute('rx', '2');
    balGroup.appendChild(r);
  }
  $('relief-sello').innerHTML = getFeltReliefSVG('sello');
  $('relief-cara').innerHTML = getFeltReliefSVG('cara');
  $('rules-coin-sello').innerHTML = getCoinFaceSVG('sello');
  $('rules-coin-cara').innerHTML = getCoinFaceSVG('cara');
  [-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5].forEach((z) => {
    const slice = document.createElement('div');
    slice.className = 'coin-edge-slice';
    slice.style.transform = 'translateZ(' + z + 'px)';
    slice.style.background = z % 2 === 0
      ? 'linear-gradient(90deg, #64748b 0%, #f8fafc 32%, #94a3b8 65%, #e2e8f0 100%)'
      : 'linear-gradient(90deg, #475569 0%, #e2e8f0 38%, #64748b 72%, #cbd5e1 100%)';
    elCoinRig.appendChild(slice);
  });
  const faceFront = document.createElement('div');
  faceFront.className = 'coin-face front';
  faceFront.innerHTML = getCoinFaceSVG('cara');
  const faceBack = document.createElement('div');
  faceBack.className = 'coin-face back';
  faceBack.innerHTML = getCoinFaceSVG('sello');
  elCoinRig.appendChild(faceFront);
  elCoinRig.appendChild(faceBack);

  /* ---------------- HELPERS ---------------- */
  function getTotals() {
    let s = 0, c = 0;
    for (const ch of state.chips) {
      if (ch.side === 'sello') s += ch.value;
      else c += ch.value;
    }
    return { sello: s, cara: c, total: s + c };
  }

  function showToast(msg) {
    if (state.timers.toast) clearTimeout(state.timers.toast);
    elToastWrap.innerHTML = '<div class="toast">' + msg + '</div>';
    state.timers.toast = setTimeout(() => { elToastWrap.innerHTML = ''; }, 2200);
  }

  function renderChipsOnTable() {
    const drawSide = (container, side) => {
      const list = state.chips.filter((c) => c.side === side).slice(-24);
      container.innerHTML = list.map((ch) =>
        '<div class="placed-chip" style="left:' + ch.x + '%;top:' + ch.y + '%;transform:translate(-50%,-50%) rotate(' + ch.rot + 'deg)">' +
          '<div class="chip-visual chip-sm chip-' + chipCls(state.currency, ch.value) + '"><span>' + chipLabel(state.currency, ch.value) + '</span></div>' +
        '</div>'
      ).join('');
    };
    drawSide(elChipsSello, 'sello');
    drawSide(elChipsCara, 'cara');
  }

  function renderChipRack() {
    const cur = state.currency;
    const bal = shownBalance(cur);
    const disabled = state.phase !== 'betting';
    elChipRack.innerHTML = CHIP_SETS[cur].map((v, idx) => {
      const sel = state.selectedChip === idx ? ' selected' : '';
      const cant = disabled || bal < v ? ' cant-afford' : '';
      return '<button type="button" class="chip-btn' + sel + cant + '" data-chip="' + idx + '"' + (disabled ? ' disabled' : '') + ' aria-label="Ficha de ' + chipLabel(cur, v) + '">' +
        '<div class="chip-visual chip-md chip-' + chipCls(cur, v) + '"><span>' + chipLabel(cur, v) + '</span></div>' +
      '</button>';
    }).join('');
  }

  function renderUI() {
    const totals = getTotals();
    const cur = state.currency;
    const isBetting = state.phase === 'betting';
    const isBusy = state.phase === 'locked' || state.phase === 'flipping';

    root.className = 'cara-root ' + (cur === 'oro' ? 'mode-oro' : 'mode-creditos');
    elBalOro.textContent = fmtAmt('oro', shownBalance('oro'));
    elBalCred.textContent = fmtAmt('creditos', shownBalance('creditos'));
    elBtnOro.classList.toggle('active', cur === 'oro');
    elBtnCred.classList.toggle('active', cur === 'creditos');
    elBtnOro.disabled = !isBetting;
    elBtnCred.disabled = !isBetting;

    elMetaBet.textContent = 'Apuesta actual: ' + fmtAmt(cur, totals.total) + ' ' + curLabel();
    if (state.winStreak > 0) {
      elMetaStreakWrap.style.display = 'inline';
      elMetaStreak.textContent = '🔥 Racha ×' + state.winStreak;
    } else {
      elMetaStreakWrap.style.display = 'none';
    }

    elStatusMedallion.textContent =
      state.phase === 'betting' ? '✦ ELIGE SELLO O CARA' :
      state.phase === 'locked' ? '✦ ¡APUESTAS CERRADAS!' :
      state.phase === 'flipping' ? '✦ MONEDA EN EL AIRE...' :
      (state.targetSide === 'cara' ? '✦ ¡SALIÓ CARA!' : '✦ ¡SALIÓ SELLO!');

    elTotalSello.textContent = fmtAmt(cur, totals.sello);
    elTotalCara.textContent = fmtAmt(cur, totals.cara);
    elStarSello.style.display = (totals.sello > 0 && totals.sello >= totals.cara) ? 'inline' : 'none';
    elStarCara.style.display = (totals.cara > 0 && totals.cara >= totals.sello) ? 'inline' : 'none';

    elZoneSello.disabled = !isBetting;
    elZoneCara.disabled = !isBetting;
    elZoneSello.classList.toggle('winner', state.phase === 'result' && state.targetSide === 'sello');
    elZoneSello.classList.toggle('loser', state.phase === 'result' && state.targetSide === 'cara');
    elZoneCara.classList.toggle('winner', state.phase === 'result' && state.targetSide === 'cara');
    elZoneCara.classList.toggle('loser', state.phase === 'result' && state.targetSide === 'sello');

    elBtnClear.disabled = !isBetting || totals.total === 0;
    elBtnRepeat.disabled = !isBetting || !state.lastRoundBets;
    elBtnDouble.disabled = !isBetting || totals.total === 0 || shownBalance(cur) < totals.total;

    elBtnLaunch.className = 'btn-launch ' + cur;
    elBtnLaunch.disabled = isBusy;
    elBtnLaunch.textContent = isBusy ? 'Lanzando...' : (state.phase === 'result' ? 'Nueva Ronda' : '¡Lanzar Moneda!');

    renderChipRack();
  }

  /* ---------------- ACCIONES DE APUESTA ---------------- */
  function placeChip(side) {
    if (state.phase !== 'betting') return;
    const cur = state.currency;
    const val = CHIP_SETS[cur][state.selectedChip];
    if (shownBalance(cur) < val) {
      showToast('Saldo insuficiente de ' + curLabel() + '. Usa la Caja para recargar.');
      return;
    }
    const sideCount = state.chips.filter((c) => c.side === side).length;
    const pos = makeScatter(side, sideCount);
    state.chips.push({ side, value: val, x: pos.x, y: pos.y, rot: pos.rot });
    sound.chip(side === 'cara' ? 1 : 0);
    renderChipsOnTable();
    renderUI();
  }

  function removeTopChip(e, side) {
    e.preventDefault();
    if (state.phase !== 'betting') return;
    for (let i = state.chips.length - 1; i >= 0; i--) {
      if (state.chips[i].side === side) {
        state.chips.splice(i, 1);
        sound.clear();
        renderChipsOnTable();
        renderUI();
        return;
      }
    }
  }

  function decompose(amount, side, baseCount, cur) {
    const out = [];
    let rem = amount, cnt = baseCount;
    const denoms = CHIP_SETS[cur].slice().reverse();
    for (const d of denoms) {
      while (rem >= d && out.length < 24) {
        const pos = makeScatter(side, cnt++);
        out.push({ side, value: d, x: pos.x, y: pos.y, rot: pos.rot });
        rem -= d;
      }
    }
    return out;
  }

  function clearBets() {
    if (state.phase !== 'betting') return;
    if (getTotals().total === 0) return;
    state.chips = [];
    sound.clear();
    renderChipsOnTable();
    renderUI();
  }

  function repeatBet() {
    if (state.phase !== 'betting') return;
    const last = state.lastRoundBets;
    if (!last || last.sello + last.cara === 0) {
      showToast('Aún no hay una apuesta anterior para repetir.');
      return;
    }
    const needed = last.sello + last.cara;
    const cur = state.currency;
    if (balanceOf(cur) < needed) {
      showToast('Necesitas ' + fmtAmt(cur, needed) + ' ' + curLabel() + ' para repetir.');
      return;
    }
    state.chips = [
      ...decompose(last.sello, 'sello', 0, cur),
      ...decompose(last.cara, 'cara', 0, cur),
    ];
    sound.chip(2);
    renderChipsOnTable();
    renderUI();
  }

  function doubleBets() {
    if (state.phase !== 'betting') return;
    const totals = getTotals();
    if (totals.total === 0) return;
    const cur = state.currency;
    if (shownBalance(cur) < totals.total) {
      showToast('No tienes suficiente ' + curLabel() + ' para duplicar.');
      return;
    }
    const sCount = state.chips.filter((c) => c.side === 'sello').length;
    const cCount = state.chips.filter((c) => c.side === 'cara').length;
    state.chips.push(...decompose(totals.sello, 'sello', sCount, cur), ...decompose(totals.cara, 'cara', cCount, cur));
    sound.chip(3);
    renderChipsOnTable();
    renderUI();
  }

  function switchCurrency(next) {
    if (next === state.currency || state.phase !== 'betting') return;
    state.chips = [];
    state.currency = next;
    sound.chip(next === 'creditos' ? 2 : 0);
    renderChipsOnTable();
    saveState();
    renderUI();
  }

  /* ---------------- RESOLUCIÓN ---------------- */
  function resetToBetting() {
    if (state.timers.reset) { clearTimeout(state.timers.reset); state.timers.reset = null; }
    elResultOverlay.classList.remove('show');
    elResultOverlay.innerHTML = '';
    elCoinStage.classList.remove('visible');
    state.chips = [];
    state.phase = 'betting';
    renderChipsOnTable();
    renderUI();
  }

  // Oro favorece al jugador (≈70 %). Créditos favorece a la casa (≈40 %).
  // Si solo hay apuesta en un lado, el resultado sigue esa probabilidad; con apuestas en ambos lados sale al azar.
  function pickOutcome(totals, cur) {
    const sides = ['sello', 'cara'].filter((s) => totals[s] > 0);
    if (sides.length === 1) {
      const betSide = sides[0];
      const other = betSide === 'sello' ? 'cara' : 'sello';
      return Math.random() < winRateFor(cur === 'oro' ? 'coins' : 'cash') ? betSide : other;
    }
    return Math.random() < 0.5 ? 'cara' : 'sello';
  }

  function finishRound(snap) {
    const totalBet = snap.sello + snap.cara;
    const winStake = snap.outcome === 'cara' ? snap.cara : snap.sello;
    const payout = winStake * 2;
    const net = payout - totalBet;
    const won = winStake > 0 && net > 0;
    const cur = snap.currency;

    state.history.push(snap.outcome);
    if (state.history.length > 60) state.history = state.history.slice(-60);

    if (won) {
      sound.win();
      triggerCelebrationBurst(cur);
      state.winStreak += 1;
      if (state.winStreak > state.bestStreak) state.bestStreak = state.winStreak;
    } else if (net === 0 && payout > 0) {
      sound.chip(1);
    } else {
      sound.loss();
      state.winStreak = 0;
    }

    state.phase = 'result';
    saveState();
    renderBeads();
    renderUI();

    // Liquidación en el servidor: se acredita el pago si hubo premio.
    const settle = latestRef.current.onSettleRound({
      roundId: snap.roundId,
      betKind: cur === 'oro' ? 'coins' : 'cash',
      stakeAmount: totalBet,
      outcome: payout > 0 ? 'won' : 'lost',
      multiplierBps: totalBet > 0 ? Math.round((payout / totalBet) * 100) : 0,
      payoutAmount: payout,
      coinReward: 0,
      summary: 'Cara y Sello · ' + (snap.outcome === 'cara' ? 'CARA' : 'SELLO') + ' · ' + (payout > 0 ? 'ganó' : 'perdió'),
    });
    Promise.resolve(settle).catch(() => showToast('No se pudo registrar el resultado'));

    const sideName = snap.outcome === 'cara' ? 'CARA' : 'SELLO';
    if (won) {
      elResultOverlay.innerHTML =
        '<div class="win-card">' +
          '<div class="win-rays" aria-hidden="true"></div>' +
          '<div class="win-card-coin">' + getCoinFaceSVG(snap.outcome) + '</div>' +
          '<div class="win-card-info">' +
            '<span class="win-card-kicker">¡Ganaste con ' + sideName + '!</span>' +
            '<div class="win-card-amount tabular">+<span id="roll-payout">0</span> <span class="win-card-currency">' + curLabel() + '</span></div>' +
            '<span class="win-card-net tabular">Ganancia neta: +' + fmtAmt(cur, net) + '</span>' +
          '</div>' +
        '</div>';
      elResultOverlay.classList.add('show');
      const rollEl = $('roll-payout');
      const cStart = performance.now();
      const rollStep = (now) => {
        const p = Math.min(1, (now - cStart) / 620);
        const eased = 1 - Math.pow(1 - p, 3);
        if (rollEl) rollEl.textContent = fmtAmt(cur, payout * eased);
        if (p < 1) requestAnimationFrame(rollStep);
      };
      requestAnimationFrame(rollStep);
    } else {
      elResultOverlay.innerHTML =
        '<div class="loss-card">' +
          '<div class="loss-card-coin">' + getCoinFaceSVG(snap.outcome) + '</div>' +
          '<div>' +
            '<div style="font-family:var(--font-display);font-weight:800;font-size:17px;color:#fff">Salió ' + sideName + '</div>' +
            '<div style="font-family:var(--font-mono);font-size:12px;color:#cbd5e1">' +
              (payout > 0 ? ('Recuperaste ' + fmtAmt(cur, payout)) : 'Toca para una nueva ronda') +
            '</div>' +
          '</div>' +
        '</div>';
      elResultOverlay.classList.add('show');
    }

    // Sin premio se vuelve a apostar pronto; con premio se da tiempo a ver la celebración.
    state.timers.reset = setTimeout(resetToBetting, won ? 2500 : 1500);
  }

  async function launchFlip() {
    if (state.phase === 'result') { resetToBetting(); return; }
    if (state.phase !== 'betting') return;
    const totals = getTotals();
    if (totals.total <= 0) {
      showToast('Toca SELLO o CARA en la mesa para apostar tus fichas.');
      return;
    }
    const cur = state.currency;
    if (totals.total > balanceOf(cur)) {
      showToast('Saldo insuficiente para esta apuesta.');
      return;
    }
    state.phase = 'locked';
    elLockRibbon.classList.add('show');
    renderUI();

    let roundId = null;
    try {
      roundId = await latestRef.current.onStartRound({
        betKind: cur === 'oro' ? 'coins' : 'cash',
        stakeAmount: totals.total,
        summary: 'Cara y Sello · ' + fmtAmt(cur, totals.total),
      });
    } catch (_) {
      roundId = null;
    }
    if (!roundId) {
      state.phase = 'betting';
      elLockRibbon.classList.remove('show');
      renderUI();
      return;
    }

    const outcome = pickOutcome(totals, cur);
    state.lastRoundBets = { sello: totals.sello, cara: totals.cara };
    state.targetSide = outcome;
    const snap = { sello: totals.sello, cara: totals.cara, outcome, currency: cur, roundId };
    state.timers.lock = setTimeout(() => runCoinFlip(snap), 520);
  }

  /* ---------------- BEADS / TENDENCIA / REGLAS ---------------- */

  /* ---------------- EVENTOS ---------------- */
  elBtnBack.addEventListener('click', () => latestRef.current.onGoBack());
  elBtnCaja.addEventListener('click', () => latestRef.current.onGoWallet());
  elBtnOro.addEventListener('click', () => switchCurrency('oro'));
  elBtnCred.addEventListener('click', () => switchCurrency('creditos'));

  elZoneSello.addEventListener('click', () => placeChip('sello'));
  elZoneCara.addEventListener('click', () => placeChip('cara'));
  elZoneSello.addEventListener('contextmenu', (e) => removeTopChip(e, 'sello'));
  elZoneCara.addEventListener('contextmenu', (e) => removeTopChip(e, 'cara'));

  elChipRack.addEventListener('click', (e) => {
    const btn = e.target.closest('button[data-chip]');
    if (!btn || state.phase !== 'betting') return;
    state.selectedChip = Number(btn.getAttribute('data-chip'));
    sound.chip(0);
    renderChipRack();
  });

  elBtnClear.addEventListener('click', clearBets);
  elBtnRepeat.addEventListener('click', repeatBet);
  elBtnDouble.addEventListener('click', doubleBets);
  elBtnLaunch.addEventListener('click', () => launchFlip());
  elResultOverlay.addEventListener('click', resetToBetting);

  $('btn-trend-top').addEventListener('click', openTrendModal);
  $('btn-trend-rail').addEventListener('click', openTrendModal);
  $('close-trend').addEventListener('click', () => elModalTrend.classList.remove('open'));
  elModalTrend.addEventListener('click', (e) => { if (e.target === elModalTrend) elModalTrend.classList.remove('open'); });

  $('btn-rules').addEventListener('click', openRulesModal);
  $('close-rules').addEventListener('click', () => elModalRules.classList.remove('open'));
  elModalRules.addEventListener('click', (e) => { if (e.target === elModalRules) elModalRules.classList.remove('open'); });

  $('btn-mute').addEventListener('click', () => {
    sound.muted = !sound.muted;
    $('icon-vol-on').style.display = sound.muted ? 'none' : 'block';
    $('icon-vol-off').style.display = sound.muted ? 'block' : 'none';
    saveState();
  });
  $('icon-vol-off').style.display = sound.muted ? 'block' : 'none';
  $('icon-vol-on').style.display = sound.muted ? 'none' : 'block';

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      elModalTrend.classList.remove('open');
      elModalRules.classList.remove('open');
      return;
    }
    if (elModalTrend.classList.contains('open') || elModalRules.classList.contains('open')) return;
    if (e.code === 'Space' || e.key === 'Enter') {
      if (document.activeElement && ['BUTTON', 'INPUT'].includes(document.activeElement.tagName)) return;
      e.preventDefault();
      launchFlip();
    }
  }
  window.addEventListener('keydown', onKeyDown);

  /* Render inicial */
  renderBeads();
  renderChipsOnTable();
  renderUI();

  apiRef.current = { refresh: () => renderUI() };

  return () => {
    if (state.timers.toast) clearTimeout(state.timers.toast);
    window.removeEventListener('keydown', onKeyDown);
    apiRef.current = null;
  };
}
