// @ts-nocheck
// Tómbola VIP: diseño y animaciones de la referencia integrados en Home Cash.
// La lógica de apuesta se conecta a la economía compartida (saldo, inicio y liquidación de ronda).
import * as React from 'react';
import { winRateFor } from '../../utils/odds';
import { formatCredits } from '../../utils/storage';
import { TOMBOLA_CSS, TOMBOLA_MARKUP } from './tombolaAssets';

export interface TombolaVipGameProps {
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

export function TombolaVipGame(props: TombolaVipGameProps) {
  const rootRef = React.useRef(null);
  const latestRef = React.useRef(props);
  latestRef.current = props;
  const apiRef = React.useRef(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return mountTombola(root, latestRef, apiRef);
  }, []);

  React.useEffect(() => {
    if (apiRef.current) apiRef.current.refresh();
  }, [props.user.coins, props.user.balance]);

  return (
    <>
      <style>{TOMBOLA_CSS}</style>
      <div ref={rootRef} className="tombola-root mode-oro" dangerouslySetInnerHTML={{ __html: TOMBOLA_MARKUP }} />
    </>
  );
}

function mountTombola(root, latestRef, apiRef) {
  const $ = (id) => root.querySelector('#' + id);
        const COLOR_ZONES = [
          { id: 'color_verde', color: 'verde', name: 'Verde', digitsLabel: '1 · 3 · 7 · 9', numbers: [1, 3, 7, 9], multiplier: 2.4 },
          { id: 'color_morado', color: 'morado', name: 'Morado', digitsLabel: '0 · 5', numbers: [0, 5], multiplier: 4.8 },
          { id: 'color_rojo', color: 'rojo', name: 'Rojo', digitsLabel: '2 · 4 · 6 · 8', numbers: [2, 4, 6, 8], multiplier: 2.4 },
        ];

        const COLOR_NAME_ES = { verde: 'Verde', morado: 'Morado', rojo: 'Rojo' };

        const BALL_PALETTE = {
          verde: { light: '#86efac', mid: '#16a34a', dark: '#14532d', text: '#14532d' },
          morado: { light: '#d8b4fe', mid: '#7c3aed', dark: '#3b0764', text: '#3b0764' },
          rojo: { light: '#fda4af', mid: '#dc2626', dark: '#7f1d1d', text: '#7f1d1d' },
        };

        function getBallColor(num) {
          if (num === 0 || num === 5) return 'morado';
          if (num === 1 || num === 3 || num === 7 || num === 9) return 'verde';
          return 'rojo';
        }

        function getTotalBet(bets) {
          return Object.values(bets).reduce((sum, n) => sum + (n || 0), 0);
        }

        function drawWinningBall() {
          if (window.crypto && window.crypto.getRandomValues) {
            const buf = new Uint32Array(1);
            const limit = Math.floor(0xffffffff / 10) * 10;
            let r = 0;
            do {
              window.crypto.getRandomValues(buf);
              r = buf[0];
            } while (r >= limit);
            return r % 10;
          }
          return Math.floor(Math.random() * 10);
        }

        /* ---------------- SVG GENERATORS ---------------- */
        let uidCounter = 1;
        function nextId(prefix) {
          return prefix + '_' + (uidCounter++);
        }

        function currencyIconSvg(currency, size) {
          const id = nextId('cur');
          if (currency === 'oro') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="flex-shrink:0" aria-hidden="true">
              <defs>
                <radialGradient id="${id}r" cx="32%" cy="24%" r="76%">
                  <stop offset="0%" stop-color="#fff9d6"/><stop offset="42%" stop-color="#f5c342"/>
                  <stop offset="82%" stop-color="#b87314"/><stop offset="100%" stop-color="#6f3f06"/>
                </radialGradient>
                <radialGradient id="${id}c" cx="38%" cy="30%" r="72%">
                  <stop offset="0%" stop-color="#35260e"/><stop offset="100%" stop-color="#140e06"/>
                </radialGradient>
              </defs>
              <circle cx="16" cy="16" r="14.5" fill="url(#${id}r)"/>
              <circle cx="16" cy="16" r="11.2" fill="url(#${id}c)" stroke="#ffe58c" stroke-opacity="0.85" stroke-width="1"/>
              <path d="M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z" fill="#fde073" stroke="#fff7cf" stroke-width="0.6" stroke-linejoin="round"/>
              <rect x="11.2" y="20.5" width="9.6" height="1.7" rx="0.85" fill="#f5c342"/>
            </svg>`;
          }
          return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="flex-shrink:0" aria-hidden="true">
            <defs>
              <linearGradient id="${id}t" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#f0f9ff"/><stop offset="48%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1d4ed8"/>
              </linearGradient>
              <linearGradient id="${id}b" x1="15%" y1="0%" x2="85%" y2="100%">
                <stop offset="0%" stop-color="#7dd3fc"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/>
              </linearGradient>
            </defs>
            <polygon points="16,2.5 29.5,14 16,29.5 2.5,14" fill="url(#${id}b)" stroke="#bae6fd" stroke-width="1" stroke-linejoin="round"/>
            <polygon points="16,2.5 23,14 16,29.5 9,14" fill="url(#${id}t)" opacity="0.92"/>
            <polygon points="16,2.5 29.5,14 23,14" fill="#e0f2fe" opacity="0.68"/>
            <polygon points="16,2.5 2.5,14 9,14" fill="#93c5fd" opacity="0.54"/>
            <path d="M9 14H23" stroke="#e0f2fe" stroke-opacity="0.85" stroke-width="0.9"/>
          </svg>`;
        }

        function brandIconSvg(size) {
          const id = nextId('brd');
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" style="flex-shrink:0" aria-hidden="true">
            <defs>
              <radialGradient id="${id}g" cx="35%" cy="28%" r="70%">
                <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.58"/>
                <stop offset="55%" stop-color="#1e3a8a" stop-opacity="0.48"/>
                <stop offset="100%" stop-color="#0f172a" stop-opacity="0.88"/>
              </radialGradient>
              <linearGradient id="${id}d" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stop-color="#fef08a"/><stop offset="48%" stop-color="#eab308"/><stop offset="100%" stop-color="#92400e"/>
              </linearGradient>
            </defs>
            <circle cx="20" cy="16.5" r="12.5" fill="url(#${id}g)" stroke="#bae6fd" stroke-opacity="0.7" stroke-width="1.2"/>
            <circle cx="15" cy="18.5" r="3.8" fill="#16a34a"/><circle cx="15" cy="18.5" r="2.1" fill="#fff"/>
            <circle cx="24.5" cy="18" r="3.8" fill="#dc2626"/><circle cx="24.5" cy="18" r="2.1" fill="#fff"/>
            <circle cx="20" cy="12.8" r="3.7" fill="#7c3aed"/><circle cx="20" cy="12.8" r="2" fill="#fff"/>
            <ellipse cx="14.8" cy="10.2" rx="4" ry="1.8" transform="rotate(-32 14.8 10.2)" fill="#fff" fill-opacity="0.65"/>
            <path d="M9.5 27.5H30.5L33 35.5C33.3 36.4 32.6 37.2 31.6 37.2H8.4C7.4 37.2 6.7 36.4 7 35.5L9.5 27.5Z" fill="url(#${id}d)" stroke="#fef3c7" stroke-width="1"/>
            <rect x="13" y="30" width="10" height="5" rx="1.6" fill="#291202" stroke="#fde68a" stroke-width="0.9"/>
            <circle cx="27.2" cy="32.5" r="2.3" fill="#fef08a" stroke="#92400e" stroke-width="0.8"/>
          </svg>`;
        }

        function ballBadgeSvg(num, size, highlight) {
          const id = nextId('bl');
          const p = BALL_PALETTE[getBallColor(num)];
          const ringStyle = highlight
            ? 'border-radius:999px;box-shadow:0 0 0 2px #fcd34d, 0 0 14px rgba(250,204,21,0.85);'
            : 'border-radius:999px;';
          return `<span style="display:inline-flex;width:${size}px;height:${size}px;flex-shrink:0;${ringStyle}">
            <svg width="${size}" height="${size}" viewBox="0 0 36 36" fill="none">
              <defs>
                <radialGradient id="${id}" cx="32%" cy="28%" r="72%">
                  <stop offset="0%" stop-color="${p.light}"/><stop offset="45%" stop-color="${p.mid}"/><stop offset="100%" stop-color="${p.dark}"/>
                </radialGradient>
              </defs>
              <circle cx="18" cy="18" r="16.8" fill="url(#${id})"/>
              <circle cx="18" cy="18" r="10.2" fill="#fffdf9"/>
              <text x="18" y="19" text-anchor="middle" dominant-baseline="central" fill="${p.text}" font-family="Outfit, sans-serif" font-weight="900" font-size="15.5">${num}</text>
              <ellipse cx="12.5" cy="9.5" rx="5.2" ry="2.5" transform="rotate(-28 12.5 9.5)" fill="#fff" fill-opacity="0.52"/>
            </svg>
          </span>`;
        }

        /* ---------------- WEB AUDIO SYNTHESIZER ---------------- */
        const sound = {
          ctx: null,
          muted: false,
          ensure() {
            if (this.muted) return null;
            if (!this.ctx) {
              const C = window.AudioContext || window.webkitAudioContext;
              if (!C) return null;
              this.ctx = new C();
            }
            if (this.ctx.state === 'suspended') this.ctx.resume();
            return this.ctx;
          },
          chip(boost = 0) {
            const ctx = this.ensure();
            if (!ctx) return;
            const t = ctx.currentTime;
            const o1 = ctx.createOscillator();
            const o2 = ctx.createOscillator();
            const g = ctx.createGain();
            o1.type = 'triangle';
            o1.frequency.setValueAtTime(1480 + boost * 110, t);
            o1.frequency.exponentialRampToValueAtTime(620, t + 0.045);
            o2.type = 'sine';
            o2.frequency.setValueAtTime(2840 + boost * 160, t);
            o2.frequency.exponentialRampToValueAtTime(1320, t + 0.032);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.11, t + 0.004);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.055);
            o1.connect(g); o2.connect(g); g.connect(ctx.destination);
            o1.start(t); o2.start(t); o1.stop(t + 0.06); o2.stop(t + 0.06);
          },
          clear() {
            const ctx = this.ensure();
            if (!ctx) return;
            const t = ctx.currentTime;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(480, t);
            o.frequency.exponentialRampToValueAtTime(210, t + 0.11);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.07, t + 0.01);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.12);
            o.connect(g); g.connect(ctx.destination);
            o.start(t); o.stop(t + 0.13);
          },
          blower() {
            const ctx = this.ensure();
            if (!ctx) return;
            const now = ctx.currentTime;
            const m = ctx.createOscillator();
            const f = ctx.createBiquadFilter();
            const mg = ctx.createGain();
            m.type = 'sawtooth';
            m.frequency.setValueAtTime(95, now);
            m.frequency.exponentialRampToValueAtTime(210, now + 0.55);
            m.frequency.exponentialRampToValueAtTime(150, now + 1.9);
            f.type = 'lowpass';
            f.frequency.setValueAtTime(260, now);
            f.frequency.linearRampToValueAtTime(520, now + 0.6);
            mg.gain.setValueAtTime(0.0001, now);
            mg.gain.linearRampToValueAtTime(0.04, now + 0.25);
            mg.gain.setValueAtTime(0.036, now + 1.45);
            mg.gain.exponentialRampToValueAtTime(0.0001, now + 2.05);
            m.connect(f); f.connect(mg); mg.connect(ctx.destination);
            m.start(now); m.stop(now + 2.1);

            [0.16, 0.28, 0.39, 0.52, 0.63, 0.77, 0.89, 1.02, 1.15, 1.29, 1.44, 1.61, 1.79].forEach((off, idx) => {
              const t = now + off;
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.type = 'triangle';
              const base = 680 + ((idx * 173) % 420);
              o.frequency.setValueAtTime(base, t);
              o.frequency.exponentialRampToValueAtTime(base * 0.55, t + 0.035);
              g.gain.setValueAtTime(0.0001, t);
              g.gain.linearRampToValueAtTime(0.048, t + 0.004);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 0.04);
              o.connect(g); g.connect(ctx.destination);
              o.start(t); o.stop(t + 0.045);
            });
          },
          reveal() {
            const ctx = this.ensure();
            if (!ctx) return;
            const now = ctx.currentTime;
            [587.33, 880, 1174.66].forEach((freq, i) => {
              const t = now + i * 0.055;
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.type = 'sine';
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.0001, t);
              g.gain.linearRampToValueAtTime(0.11, t + 0.012);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 0.38);
              o.connect(g); g.connect(ctx.destination);
              o.start(t); o.stop(t + 0.4);
            });
          },
          win(isBig) {
            const ctx = this.ensure();
            if (!ctx) return;
            const now = ctx.currentTime;
            const notes = isBig ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98] : [523.25, 659.25, 783.99, 1046.5];
            notes.forEach((freq, i) => {
              const t = now + i * 0.075;
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.type = i % 2 === 0 ? 'triangle' : 'sine';
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.0001, t);
              g.gain.linearRampToValueAtTime(isBig ? 0.12 : 0.095, t + 0.014);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
              o.connect(g); g.connect(ctx.destination);
              o.start(t); o.stop(t + 0.48);
            });
          },
          miss() {
            const ctx = this.ensure();
            if (!ctx) return;
            const t = ctx.currentTime;
            const o = ctx.createOscillator();
            const g = ctx.createGain();
            o.type = 'sine';
            o.frequency.setValueAtTime(220, t);
            o.frequency.exponentialRampToValueAtTime(118, t + 0.24);
            g.gain.setValueAtTime(0.0001, t);
            g.gain.linearRampToValueAtTime(0.075, t + 0.014);
            g.gain.exponentialRampToValueAtTime(0.0001, t + 0.26);
            o.connect(g); g.connect(ctx.destination);
            o.start(t); o.stop(t + 0.28);
          },
          reload() {
            const ctx = this.ensure();
            if (!ctx) return;
            const now = ctx.currentTime;
            [523.25, 783.99].forEach((freq, i) => {
              const t = now + i * 0.065;
              const o = ctx.createOscillator();
              const g = ctx.createGain();
              o.type = 'sine';
              o.frequency.setValueAtTime(freq, t);
              g.gain.setValueAtTime(0.0001, t);
              g.gain.linearRampToValueAtTime(0.085, t + 0.01);
              g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
              o.connect(g); g.connect(ctx.destination);
              o.start(t); o.stop(t + 0.24);
            });
          },
        };

        /* ---------------- PARTICLE BURST CANVAS ---------------- */
        function triggerBurst(currency, intensity) {
          const canvas = el.burstCanvas;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;
          canvas.width = window.innerWidth;
          canvas.height = window.innerHeight;

          const count = intensity === 'jackpot' ? 88 : intensity === 'big' ? 52 : 26;
          const ox = window.innerWidth * 0.5;
          const oy = window.innerHeight * 0.45;
          const pieces = [];
          for (let i = 0; i < count; i++) {
            const ang = -Math.PI / 2 + (Math.random() - 0.5) * 1.75;
            const spd = 6 + Math.random() * (intensity === 'jackpot' ? 12 : 8.5);
            pieces.push({
              x: ox + (Math.random() - 0.5) * 160,
              y: oy + (Math.random() - 0.5) * 40,
              vx: Math.cos(ang) * spd,
              vy: Math.sin(ang) * spd - 2,
              size: 6 + Math.random() * 8,
              spin: Math.random() * Math.PI * 2,
              vspin: 0.15 + Math.random() * 0.16,
              tilt: (Math.random() - 0.5) * 0.7,
              alpha: 1,
              kind: Math.random() < 0.28 ? 'spark' : currency === 'oro' ? 'coin' : 'gem',
            });
          }

          const start = performance.now();
          const maxMs = intensity === 'jackpot' ? 3000 : 2000;

          function step(now) {
            const elapsed = now - start;
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            let alive = 0;
            for (const p of pieces) {
              p.vy += 0.3;
              p.x += p.vx;
              p.y += p.vy;
              p.spin += p.vspin;
              if (elapsed > maxMs - 500) p.alpha = Math.max(0, 1 - (elapsed - (maxMs - 500)) / 500);
              if (p.y < canvas.height + 30 && p.alpha > 0.02) {
                alive++;
                ctx.save();
                ctx.globalAlpha = p.alpha;
                ctx.translate(p.x, p.y);
                ctx.rotate(p.tilt);
                if (p.kind === 'spark') {
                  ctx.fillStyle = currency === 'oro' ? '#fef08a' : '#bae6fd';
                  ctx.beginPath();
                  ctx.arc(0, 0, p.size * 0.35, 0, Math.PI * 2);
                  ctx.fill();
                } else if (p.kind === 'coin') {
                  ctx.scale(Math.max(0.2, Math.abs(Math.cos(p.spin))), 1);
                  const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.size);
                  g.addColorStop(0, '#fffbeb');
                  g.addColorStop(0.45, '#facc15');
                  g.addColorStop(1, '#92400e');
                  ctx.beginPath();
                  ctx.arc(0, 0, p.size, 0, Math.PI * 2);
                  ctx.fillStyle = g;
                  ctx.fill();
                  ctx.strokeStyle = '#fef08a';
                  ctx.lineWidth = 1.2;
                  ctx.stroke();
                } else {
                  ctx.scale(Math.max(0.28, Math.abs(Math.cos(p.spin))), 1);
                  const g = ctx.createLinearGradient(-p.size, -p.size, p.size, p.size);
                  g.addColorStop(0, '#f0f9ff');
                  g.addColorStop(0.5, '#38bdf8');
                  g.addColorStop(1, '#1d4ed8');
                  ctx.beginPath();
                  ctx.moveTo(0, -p.size);
                  ctx.lineTo(p.size * 0.85, 0);
                  ctx.lineTo(0, p.size);
                  ctx.lineTo(-p.size * 0.85, 0);
                  ctx.closePath();
                  ctx.fillStyle = g;
                  ctx.fill();
                  ctx.strokeStyle = '#e0f2fe';
                  ctx.lineWidth = 1.2;
                  ctx.stroke();
                }
                ctx.restore();
              }
            }
            if (alive > 0 && elapsed < maxMs + 300) {
              requestAnimationFrame(step);
            } else {
              ctx.clearRect(0, 0, canvas.width, canvas.height);
            }
          }
          requestAnimationFrame(step);
        }

        /* ---------------- 60 FPS GOLDEN GLASS TÓMBOLA CANVAS ---------------- */
        const DOME_W = 460;
        const DOME_H = 440;
        const DOME_CX = 230;
        const DOME_CY = 166;
        const DOME_R = 132;
        const BALL_R = 23.5;

        let domeRaf = 0;
        let domeBalls = [];
        let revealStartMs = 0;

        function roundRect(ctx, x, y, w, h, r) {
          ctx.beginPath();
          ctx.moveTo(x + r, y);
          ctx.lineTo(x + w - r, y);
          ctx.quadraticCurveTo(x + w, y, x + w, y + r);
          ctx.lineTo(x + w, y + h - r);
          ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
          ctx.lineTo(x + r, y + h);
          ctx.quadraticCurveTo(x, y + h, x, y + h - r);
          ctx.lineTo(x, y + r);
          ctx.quadraticCurveTo(x, y, x + r, y);
          ctx.closePath();
        }

        function drawCanvasBall(ctx, num, x, y, r, rot, highlight) {
          const p = BALL_PALETTE[getBallColor(num)];
          ctx.save();
          ctx.translate(x, y);
          if (highlight) {
            ctx.shadowColor = 'rgba(254, 240, 138, 0.92)';
            ctx.shadowBlur = 24;
          } else {
            ctx.shadowColor = 'rgba(0, 0, 0, 0.36)';
            ctx.shadowBlur = 7;
            ctx.shadowOffsetY = 3;
          }
          const g = ctx.createRadialGradient(-r * 0.34, -r * 0.34, r * 0.08, 0, 0, r);
          g.addColorStop(0, p.light);
          g.addColorStop(0.42, p.mid);
          g.addColorStop(1, p.dark);
          ctx.beginPath();
          ctx.arc(0, 0, r, 0, Math.PI * 2);
          ctx.fillStyle = g;
          ctx.fill();
          ctx.shadowBlur = 0;
          ctx.shadowOffsetY = 0;

          ctx.rotate(rot);
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.62, 0, Math.PI * 2);
          ctx.fillStyle = '#fffdf9';
          ctx.fill();
          ctx.strokeStyle = 'rgba(255,255,255,0.8)';
          ctx.lineWidth = 1.4;
          ctx.stroke();

          ctx.fillStyle = p.text;
          ctx.font = `900 ${Math.round(r * 0.92)}px Outfit, sans-serif`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(String(num), 0, 1.5);
          ctx.rotate(-rot);

          const gloss = ctx.createRadialGradient(-r * 0.36, -r * 0.42, r * 0.05, -r * 0.25, -r * 0.3, r * 0.65);
          gloss.addColorStop(0, 'rgba(255,255,255,0.75)');
          gloss.addColorStop(0.45, 'rgba(255,255,255,0.12)');
          gloss.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.beginPath();
          ctx.arc(0, 0, r * 0.94, 0, Math.PI * 2);
          ctx.fillStyle = gloss;
          ctx.fill();
          ctx.restore();
        }

        function startDomeAnimation() {
          const canvas = el.domeCanvas;
          const ctx = canvas.getContext('2d');
          if (!ctx) return;

          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          canvas.width = DOME_W * dpr;
          canvas.height = DOME_H * dpr;

          domeBalls = Array.from({ length: 10 }, (_, idx) => {
            const ang = (idx / 10) * Math.PI * 2;
            const dist = 34 + (idx % 3) * 26;
            return {
              num: idx,
              x: DOME_CX + Math.cos(ang) * dist,
              y: DOME_CY + 24 + Math.sin(ang) * dist * 0.65,
              vx: (Math.random() - 0.5) * 9,
              vy: -5 - Math.random() * 7,
              r: BALL_R,
              rot: (Math.random() - 0.5) * 0.7,
              vrot: (Math.random() - 0.5) * 0.16,
            };
          });

          let last = performance.now();
          if (domeRaf) cancelAnimationFrame(domeRaf);

          function render(now) {
            if (phase !== 'DRAWING' && phase !== 'REVEAL') return;
            const dt = Math.min(((now - last) / 1000) * 60, 2.2);
            last = now;
            const isDrawing = phase === 'DRAWING';
            const isReveal = phase === 'REVEAL';
            const hiddenWin = isReveal ? winningBall : null;

            for (const b of domeBalls) {
              if (hiddenWin !== null && b.num === hiddenWin) continue;
              if (isDrawing) {
                const dx = b.x - DOME_CX;
                const dy = b.y - DOME_CY;
                const distC = Math.hypot(dx, dy) || 1;
                if (dy > 18 && Math.abs(dx) < 62) {
                  b.vy -= 1.55 * dt;
                  b.vx += Math.sin(now * 0.012 + b.num) * 0.62 * dt;
                }
                b.vx += (-dy / distC) * 0.52 * dt;
                b.vy += (dx / distC) * 0.42 * dt;
                b.vy += 0.34 * dt;
                b.vx *= 0.992;
                b.vy *= 0.992;
                const spd = Math.hypot(b.vx, b.vy);
                if (spd < 5.5) {
                  b.vy -= 1.2;
                  b.vx += (Math.random() - 0.5) * 2.2;
                } else if (spd > 13.5) {
                  b.vx = (b.vx / spd) * 13.5;
                  b.vy = (b.vy / spd) * 13.5;
                }
              } else {
                b.vy += 0.42 * dt;
                b.vx *= 0.955;
                b.vy *= 0.955;
              }
              b.x += b.vx * dt;
              b.y += b.vy * dt;
              b.rot += b.vrot * dt * (isDrawing ? 1.15 : 0.35);

              const dx = b.x - DOME_CX;
              const dy = b.y - DOME_CY;
              const dist = Math.hypot(dx, dy);
              const maxD = DOME_R - b.r - 5;
              if (dist > maxD) {
                const nx = dx / dist;
                const ny = dy / dist;
                b.x = DOME_CX + nx * maxD;
                b.y = DOME_CY + ny * maxD;
                const dot = b.vx * nx + b.vy * ny;
                if (dot > 0) {
                  b.vx -= 1.72 * dot * nx;
                  b.vy -= 1.72 * dot * ny;
                  b.vrot = (Math.random() - 0.5) * 0.24;
                }
              }
            }

            for (let i = 0; i < domeBalls.length; i++) {
              const a = domeBalls[i];
              if (hiddenWin !== null && a.num === hiddenWin) continue;
              for (let j = i + 1; j < domeBalls.length; j++) {
                const b = domeBalls[j];
                if (hiddenWin !== null && b.num === hiddenWin) continue;
                const dx = b.x - a.x;
                const dy = b.y - a.y;
                const dist = Math.hypot(dx, dy);
                const minD = a.r + b.r;
                if (dist > 0.001 && dist < minD) {
                  const nx = dx / dist;
                  const ny = dy / dist;
                  const ov = (minD - dist) * 0.52;
                  a.x -= nx * ov; a.y -= ny * ov;
                  b.x += nx * ov; b.y += ny * ov;
                  const vn = (b.vx - a.vx) * nx + (b.vy - a.vy) * ny;
                  if (vn < 0) {
                    const imp = -0.88 * vn;
                    a.vx -= imp * nx; a.vy -= imp * ny;
                    b.vx += imp * nx; b.vy += imp * ny;
                  }
                }
              }
            }

            ctx.save();
            ctx.scale(dpr, dpr);
            ctx.clearRect(0, 0, DOME_W, DOME_H);

            // Warm spotlight
            const aura = ctx.createRadialGradient(DOME_CX, 210, 30, DOME_CX, 210, 215);
            aura.addColorStop(0, isReveal ? 'rgba(250,204,21,0.34)' : 'rgba(245,190,72,0.2)');
            aura.addColorStop(0.55, 'rgba(56,189,248,0.08)');
            aura.addColorStop(1, 'rgba(0,0,0,0)');
            ctx.fillStyle = aura;
            ctx.fillRect(0, 0, DOME_W, DOME_H);

            // Left crystal blower pipe
            ctx.save();
            ctx.strokeStyle = 'rgba(219, 234, 254, 0.42)';
            ctx.lineWidth = 34;
            ctx.lineCap = 'round';
            ctx.lineJoin = 'round';
            ctx.beginPath();
            ctx.moveTo(78, 306); ctx.lineTo(78, 128);
            ctx.quadraticCurveTo(78, 92, 114, 92); ctx.lineTo(148, 92);
            ctx.stroke();
            ctx.strokeStyle = 'rgba(15, 36, 72, 0.35)';
            ctx.lineWidth = 22;
            ctx.stroke();
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.48)';
            ctx.lineWidth = 4;
            ctx.beginPath();
            ctx.moveTo(68, 296); ctx.lineTo(68, 126);
            ctx.quadraticCurveTo(68, 84, 112, 84); ctx.lineTo(142, 84);
            ctx.stroke();
            const cg = ctx.createLinearGradient(56, 0, 100, 0);
            cg.addColorStop(0, '#92400e'); cg.addColorStop(0.35, '#fef08a');
            cg.addColorStop(0.7, '#d97706'); cg.addColorStop(1, '#78350f');
            ctx.fillStyle = cg;
            roundRect(ctx, 56, 266, 44, 18, 6);
            ctx.fill();
            ctx.restore();

            // Glass dome interior
            const db = ctx.createRadialGradient(DOME_CX - 36, DOME_CY - 44, 16, DOME_CX, DOME_CY, DOME_R);
            db.addColorStop(0, 'rgba(224,242,254,0.24)');
            db.addColorStop(0.58, 'rgba(30,58,138,0.28)');
            db.addColorStop(1, 'rgba(15,23,42,0.56)');
            ctx.beginPath();
            ctx.arc(DOME_CX, DOME_CY, DOME_R, 0, Math.PI * 2);
            ctx.fillStyle = db;
            ctx.fill();

            if (isDrawing) {
              ctx.save();
              ctx.beginPath();
              ctx.arc(DOME_CX, DOME_CY, DOME_R - 4, 0, Math.PI * 2);
              ctx.clip();
              ctx.strokeStyle = 'rgba(255,255,255,0.16)';
              ctx.lineWidth = 2.5;
              for (let k = 0; k < 3; k++) {
                const rot = now * 0.006 + k * 2.1;
                ctx.beginPath();
                ctx.arc(DOME_CX, DOME_CY, 56 + k * 24, rot, rot + 1.45);
                ctx.stroke();
              }
              ctx.restore();
            }

            // Balls clipped inside globe
            ctx.save();
            ctx.beginPath();
            ctx.arc(DOME_CX, DOME_CY, DOME_R - 2, 0, Math.PI * 2);
            ctx.clip();
            for (const b of domeBalls) {
              if (hiddenWin !== null && b.num === hiddenWin) continue;
              drawCanvasBall(ctx, b.num, b.x, b.y, b.r, b.rot, false);
            }
            ctx.restore();

            // Glass sphere specular overlay
            ctx.beginPath();
            ctx.arc(DOME_CX, DOME_CY, DOME_R, 0, Math.PI * 2);
            ctx.strokeStyle = 'rgba(224, 242, 254, 0.62)';
            ctx.lineWidth = 3;
            ctx.stroke();
            ctx.beginPath();
            ctx.ellipse(DOME_CX - 54, DOME_CY - 66, 38, 17, -0.58, 0, Math.PI * 2);
            const sg = ctx.createLinearGradient(DOME_CX - 90, DOME_CY - 82, DOME_CX - 16, DOME_CY - 48);
            sg.addColorStop(0, 'rgba(255,255,255,0.62)');
            sg.addColorStop(1, 'rgba(255,255,255,0.02)');
            ctx.fillStyle = sg;
            ctx.fill();

            // Golden pedestal
            const baseTop = 266;
            const baseBot = 414;
            const sad = ctx.createLinearGradient(120, baseTop - 12, 340, baseTop + 18);
            sad.addColorStop(0, '#92400e'); sad.addColorStop(0.26, '#facc15');
            sad.addColorStop(0.5, '#fef08a'); sad.addColorStop(0.76, '#d97706'); sad.addColorStop(1, '#78350f');
            ctx.beginPath();
            ctx.ellipse(DOME_CX, baseTop + 8, 128, 22, 0, 0, Math.PI * 2);
            ctx.fillStyle = sad;
            ctx.fill();

            const bg = ctx.createLinearGradient(58, baseTop, 402, baseBot);
            bg.addColorStop(0, '#b45309'); bg.addColorStop(0.22, '#f59e0b');
            bg.addColorStop(0.48, '#fde68a'); bg.addColorStop(0.72, '#d97706'); bg.addColorStop(1, '#78350f');
            ctx.beginPath();
            ctx.moveTo(86, baseTop + 10); ctx.lineTo(374, baseTop + 10);
            ctx.quadraticCurveTo(392, baseTop + 10, 398, baseTop + 26);
            ctx.lineTo(416, baseBot - 14); ctx.quadraticCurveTo(420, baseBot, 402, baseBot);
            ctx.lineTo(58, baseBot); ctx.quadraticCurveTo(40, baseBot, 44, baseBot - 14);
            ctx.lineTo(62, baseTop + 26); ctx.quadraticCurveTo(68, baseTop + 10, 86, baseTop + 10);
            ctx.closePath();
            ctx.fillStyle = bg;
            ctx.fill();
            ctx.strokeStyle = 'rgba(254,243,199,0.65)';
            ctx.lineWidth = 2;
            ctx.stroke();

            const fg = ctx.createLinearGradient(44, baseBot - 16, 44, baseBot + 8);
            fg.addColorStop(0, '#92400e'); fg.addColorStop(0.5, '#f59e0b'); fg.addColorStop(1, '#451a03');
            roundRect(ctx, 42, baseBot - 14, 376, 18, 8);
            ctx.fillStyle = fg;
            ctx.fill();

            // Pressure dial gauge
            const gx = DOME_CX;
            const gy = baseTop + 24;
            ctx.beginPath();
            ctx.arc(gx, gy, 34, Math.PI, 0);
            ctx.closePath();
            ctx.fillStyle = '#451a03';
            ctx.fill();
            ctx.lineWidth = 4;
            ctx.strokeStyle = '#fde68a';
            ctx.stroke();
            const nAng = isDrawing
              ? Math.PI * 1.15 + Math.sin(now * 0.018) * 0.65 + Math.cos(now * 0.031) * 0.18
              : Math.PI * 1.5;
            ctx.beginPath();
            ctx.moveTo(gx, gy - 2);
            ctx.lineTo(gx + Math.cos(nAng) * 25, gy + Math.sin(nAng) * 25);
            ctx.strokeStyle = '#2dd4bf';
            ctx.lineWidth = 3;
            ctx.lineCap = 'round';
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(gx, gy - 2, 5, 0, Math.PI * 2);
            ctx.fillStyle = '#fef08a';
            ctx.fill();

            // Front display chute & chasing marquee bulbs
            const cx = 104, cy = 304, cw = 148, ch = 88;
            roundRect(ctx, cx - 8, cy - 8, cw + 16, ch + 16, 16);
            ctx.fillStyle = '#78350f';
            ctx.fill();
            ctx.strokeStyle = '#fde68a';
            ctx.lineWidth = 2;
            ctx.stroke();

            const ci = ctx.createRadialGradient(cx + cw / 2, cy + ch / 2, 8, cx + cw / 2, cy + ch / 2, cw * 0.65);
            ci.addColorStop(0, isReveal ? '#78350f' : '#451a03');
            ci.addColorStop(1, '#1c0a02');
            roundRect(ctx, cx, cy, cw, ch, 10);
            ctx.fillStyle = ci;
            ctx.fill();

            const bulbs = [
              [cx + 6, cy - 4], [cx + cw * 0.35, cy - 4], [cx + cw * 0.65, cy - 4], [cx + cw - 6, cy - 4],
              [cx + cw + 4, cy + ch * 0.5],
              [cx + cw - 6, cy + ch + 4], [cx + cw * 0.65, cy + ch + 4], [cx + cw * 0.35, cy + ch + 4], [cx + 6, cy + ch + 4],
              [cx - 4, cy + ch * 0.5],
            ];
            const chIdx = Math.floor(now / (isReveal ? 85 : 110)) % bulbs.length;
            bulbs.forEach(([bx, by], i) => {
              const lit = isReveal ? (i + Math.floor(now / 140)) % 2 === 0 : i === chIdx || i === (chIdx + 5) % bulbs.length;
              ctx.save();
              ctx.beginPath();
              ctx.arc(bx, by, lit ? 5.2 : 3.8, 0, Math.PI * 2);
              if (lit) {
                ctx.shadowColor = '#fef08a';
                ctx.shadowBlur = 12;
                ctx.fillStyle = '#fffbeb';
              } else {
                ctx.fillStyle = '#d97706';
              }
              ctx.fill();
              ctx.restore();
            });

            // Rotary gold knob
            const kx = 332, ky = 348;
            ctx.save();
            ctx.beginPath();
            ctx.arc(kx, ky, 40, 0, Math.PI * 2);
            ctx.fillStyle = '#451a03';
            ctx.fill();
            ctx.strokeStyle = isDrawing ? '#fef08a' : '#f59e0b';
            ctx.lineWidth = 4;
            ctx.shadowColor = 'rgba(250,204,21,0.72)';
            ctx.shadowBlur = isDrawing ? 18 : 8;
            ctx.stroke();
            ctx.shadowBlur = 0;
            const kf = ctx.createRadialGradient(kx - 10, ky - 10, 4, kx, ky, 32);
            kf.addColorStop(0, '#fef9c3'); kf.addColorStop(0.55, '#eab308'); kf.addColorStop(1, '#92400e');
            ctx.beginPath();
            ctx.arc(kx, ky, 31, 0, Math.PI * 2);
            ctx.fillStyle = kf;
            ctx.fill();
            ctx.translate(kx, ky);
            ctx.rotate(isDrawing ? now * 0.008 : 0.45);
            roundRect(ctx, -26, -7, 52, 14, 7);
            ctx.fillStyle = '#fde68a';
            ctx.fill();
            ctx.strokeStyle = '#92400e';
            ctx.lineWidth = 2;
            ctx.stroke();
            ctx.restore();

            // Reveal winning ball in front chute
            if (isReveal && winningBall !== null) {
              const elapsed = now - revealStartMs;
              const p = Math.min(1, elapsed / 380);
              const bounce = p < 0.72 ? (p / 0.72) * 1.12 : 1.12 - ((p - 0.72) / 0.28) * 0.12;
              const wx = cx + cw / 2;
              const wy = cy + ch / 2;
              const halo = ctx.createRadialGradient(wx, wy, 10, wx, wy, 52);
              halo.addColorStop(0, 'rgba(254,240,138,0.85)');
              halo.addColorStop(0.55, 'rgba(251,191,36,0.26)');
              halo.addColorStop(1, 'rgba(251,191,36,0)');
              ctx.fillStyle = halo;
              ctx.beginPath();
              ctx.arc(wx, wy, 52, 0, Math.PI * 2);
              ctx.fill();
              const dropY = wy - (1 - Math.min(1, p * 1.35)) * 34;
              drawCanvasBall(ctx, winningBall, wx, dropY, 31 * Math.max(0.35, bounce), 0, true);
            } else {
              ctx.fillStyle = 'rgba(254,240,138,0.36)';
              ctx.font = '700 13px Outfit, sans-serif';
              ctx.textAlign = 'center';
              ctx.textBaseline = 'middle';
              ctx.fillText('GIRANDO...', cx + cw / 2, cy + ch / 2);
            }

            ctx.restore();
            domeRaf = requestAnimationFrame(render);
          }
          domeRaf = requestAnimationFrame(render);
        }

  /* ---------------- ECONOMÍA HOME CASH (adaptación) ---------------- */
  const EXACT_MULTIPLIER = 9.6;
  const CHIP_SETS = { oro: [10, 25, 50, 100, 250], creditos: [50, 100, 200, 500, 1000] };
  const CHIP_DENOMS = { oro: [250, 100, 50, 25, 10], creditos: [1000, 500, 200, 100, 50] };
  const CHIP_PALETTE_LIST = [
    { rim: '#0284c7', accent: '#e0f2fe', inner: '#0c4a6e', text: '#ffffff' },
    { rim: '#16a34a', accent: '#dcfce7', inner: '#14532d', text: '#ffffff' },
    { rim: '#dc2626', accent: '#fee2e2', inner: '#7f1d1d', text: '#ffffff' },
    { rim: '#7c3aed', accent: '#f3e8ff', inner: '#3b0764', text: '#ffffff' },
    { rim: '#d97706', accent: '#fef3c7', inner: '#78350f', text: '#fef9c3' },
  ];
  const HISTORY_KEY = 'tombola_vip_history_v2';
  const MUTED_KEY = 'tombola_vip_muted_v2';
  const INITIAL_HISTORY = [2, 0, 3, 1, 5, 7, 3, 5, 9, 6, 2, 8, 1, 4];

  function chipLabel(cur, v) { return cur === 'creditos' ? v / 10 : v; }
  function fmtAmt(cur, v) {
    return cur === 'creditos' ? formatCredits(Math.round(v)) : Math.round(v).toLocaleString('es-ES');
  }
  function chipSvg(label, idx, size) {
    const p = CHIP_PALETTE_LIST[idx] || CHIP_PALETTE_LIST[0];
    const stripes = [0, 60, 120, 180, 240, 300]
      .map((deg) => `<rect x="21.5" y="2" width="5" height="6.2" rx="1.2" fill="${p.accent}" transform="rotate(${deg} 24 24)"/>`)
      .join('');
    return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" style="flex-shrink:0;display:block" aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" fill="${p.rim}" stroke="#ffffff" stroke-opacity="0.35" stroke-width="1.2"/>
      ${stripes}
      <circle cx="24" cy="24" r="16.2" fill="${p.inner}" stroke="${p.accent}" stroke-opacity="0.82" stroke-width="1.4" stroke-dasharray="3.2 2.4"/>
      <text x="24" y="24.8" text-anchor="middle" dominant-baseline="central" fill="${p.text}" font-family="Outfit, sans-serif" font-weight="900" font-size="${String(label).length >= 3 ? 12.5 : 14}">${label}</text>
    </svg>`;
  }
  function decomposeChips(amount, cur) {
    const denoms = CHIP_DENOMS[cur];
    const stack = [];
    let rem = Math.max(0, Math.round(amount));
    for (const d of denoms) {
      while (rem >= d && stack.length < 4) { stack.push(d); rem -= d; }
    }
    if (stack.length === 0 && amount > 0) stack.push(denoms[denoms.length - 1]);
    return stack;
  }
  function chipStackHtml(amount, compact, cur) {
    if (!amount || amount <= 0) return '';
    const chips = decomposeChips(amount, cur);
    const sz = compact ? 22 : 27;
    const h = sz + (chips.length - 1) * 3;
    const items = chips
      .map((d, idx) => `<div class="chip-pile-item" style="bottom:${idx * 3}px">${chipSvg(chipLabel(cur, d), CHIP_SETS[cur].indexOf(d), sz)}</div>`)
      .join('');
    return `<div class="chip-stack-wrap">
      <div class="chip-pile" style="width:${sz}px;height:${h}px">${items}</div>
      <span class="chip-amt">${fmtAmt(cur, amount)}</span>
    </div>`;
  }
  function loadState() {
    const def = { currency: 'oro', chipIdx: 1, muted: false, history: [...INITIAL_HISTORY] };
    try {
      const muted = localStorage.getItem(MUTED_KEY) === '1';
      const raw = localStorage.getItem(HISTORY_KEY);
      const hist = raw ? JSON.parse(raw) : null;
      return {
        ...def,
        muted,
        history: Array.isArray(hist) && hist.length ? hist.filter((n) => n >= 0 && n <= 9).slice(-18) : def.history,
      };
    } catch {
      return def;
    }
  }
  function saveState() {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(state.history));
      localStorage.setItem(MUTED_KEY, state.muted ? '1' : '0');
    } catch {}
  }

  const state = loadState();
  sound.muted = state.muted;
  let bets = {};
  let lastRoundBets = null;
  let phase = 'BETTING'; // BETTING | DRAWING | REVEAL | PAYOUT | GONE
  let winningBall = null;
  let starting = false;
  let toastTimer = null;

  const el = {
    brandLogo: $('brandLogo'),
    btnBack: $('btnBack'),
    btnOro: $('btnOro'),
    btnCreditos: $('btnCreditos'),
    balanceIcon: $('balanceIcon'),
    balanceVal: $('balanceVal'),
    btnCaja: $('btnCaja'),
    btnRules: $('btnRules'),
    btnMute: $('btnMute'),
    beadList: $('beadList'),
    beadEmblem: $('beadEmblem'),
    colorGrid: $('colorGrid'),
    numGrid: $('numGrid'),
    missBanner: $('missBanner'),
    missBallSlot: $('missBallSlot'),
    missTitle: $('missTitle'),
    chipsTray: $('chipsTray'),
    wagerIcon: $('wagerIcon'),
    wagerVal: $('wagerVal'),
    btnClear: $('btnClear'),
    btnRepeat: $('btnRepeat'),
    btnDraw: $('btnDraw'),
    domeOverlay: $('domeOverlay'),
    domeCanvas: $('domeCanvas'),
    domeCaption: $('domeCaption'),
    winOverlay: $('winOverlay'),
    winBallSlot: $('winBallSlot'),
    winKicker: $('winKicker'),
    winCurrIcon: $('winCurrIcon'),
    winAmountText: $('winAmountText'),
    winMeta: $('winMeta'),
    rulesOverlay: $('rulesOverlay'),
    rulesBrandIcon: $('rulesBrandIcon'),
    rulesPayoutList: $('rulesPayoutList'),
    btnCloseRules: $('btnCloseRules'),
    btnRulesOk: $('btnRulesOk'),
    toast: $('toast'),
    burstCanvas: $('burstCanvas'),
  };

  function balanceOf(cur) {
    const u = latestRef.current.user;
    return cur === 'oro' ? u.coins : u.balance;
  }
  function totalBets() { return getTotalBet(bets); }
  // El saldo del servidor se descuenta al iniciar la ronda; mientras se arma la apuesta
  // se resta lo que está en la mesa para mostrar lo que realmente queda libre.
  function availableBalance(cur) {
    const base = Math.max(0, Number(balanceOf(cur)) || 0);
    return phase === 'BETTING' ? Math.max(0, base - totalBets()) : base;
  }
  function busy() { return starting || phase === 'DRAWING' || phase === 'REVEAL'; }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2000);
  }

  function payoutForBall(b, spots) {
    const col = getBallColor(b);
    const zone = COLOR_ZONES.find((z) => z.id === 'color_' + col);
    const colorBet = spots['color_' + col] || 0;
    const numBet = spots['num_' + b] || 0;
    return (colorBet > 0 ? Math.round(colorBet * zone.multiplier) : 0) + (numBet > 0 ? Math.round(numBet * EXACT_MULTIPLIER) : 0);
  }

  // Oro: la probabilidad de ganar favorece al jugador (winRateFor). Créditos: bola uniforme;
  // con los pagos de la mesa la ventaja de la casa es fija (≈4 % en cada apuesta).
  function pickWinningBall(spots, cur) {
    if (cur !== 'oro') return drawWinningBall();
    const paying = [];
    const losing = [];
    for (let b = 0; b < 10; b++) (payoutForBall(b, spots) > 0 ? paying : losing).push(b);
    const wantWin = Math.random() < winRateFor('coins');
    const pool = wantWin ? (paying.length ? paying : losing) : (losing.length ? losing : paying);
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function renderHeader() {
    const cur = state.currency;
    const isOro = cur === 'oro';
    const spin = busy();
    root.className = 'tombola-root ' + (isOro ? 'mode-oro' : 'mode-creditos');
    el.btnOro.className = 'curr-btn' + (isOro ? ' active-oro' : '');
    el.btnOro.setAttribute('aria-selected', String(isOro));
    el.btnOro.disabled = spin;
    el.btnCreditos.className = 'curr-btn' + (!isOro ? ' active-creditos' : '');
    el.btnCreditos.setAttribute('aria-selected', String(!isOro));
    el.btnCreditos.disabled = spin;
    el.balanceIcon.innerHTML = currencyIconSvg(cur, 16);
    el.balanceVal.textContent = fmtAmt(cur, availableBalance(cur));
    el.btnMute.innerHTML = state.muted
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fda4af" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
  }

  function renderHistory(animateNewest = false) {
    const list = state.history.slice(-16);
    el.beadList.innerHTML = list
      .map((num, idx) => {
        const newest = idx === list.length - 1;
        return `<div class="${newest && animateNewest ? 'bead-pop' : ''}">${ballBadgeSvg(num, newest ? 27 : 22, newest)}</div>`;
      })
      .join('');
  }

  function renderTable() {
    const cur = state.currency;
    const spinning = busy();
    const winColorId = phase === 'PAYOUT' && winningBall !== null ? 'color_' + getBallColor(winningBall) : null;
    const winNumId = phase === 'PAYOUT' && winningBall !== null ? 'num_' + winningBall : null;

    el.colorGrid.innerHTML = COLOR_ZONES.map((z) => {
      const amt = bets[z.id] || 0;
      const winCls = winColorId === z.id ? ' win-cell-glow' : '';
      return `<button type="button" class="color-cell ${z.color}${winCls}" data-spot="${z.id}" ${spinning ? 'disabled' : ''}>
        <div class="cell-head">
          <span>${z.name}</span>
          <span class="cell-mult">×${z.multiplier.toFixed(1)}</span>
        </div>
        <div style="margin:auto 0;text-align:center">
          <div class="color-digits">${z.numbers.join('')}</div>
          <div class="color-sub">${z.digitsLabel}</div>
        </div>
        <div class="chip-slot">${amt > 0 ? chipStackHtml(amt, false, cur) : ''}</div>
      </button>`;
    }).join('');

    el.numGrid.innerHTML = Array.from({ length: 10 }, (_, num) => {
      const spotId = 'num_' + num;
      const col = getBallColor(num);
      const amt = bets[spotId] || 0;
      const winCls = winNumId === spotId ? ' win-cell-glow' : '';
      return `<button type="button" class="num-cell${winCls}" data-spot="${spotId}" ${spinning ? 'disabled' : ''}>
        <div class="cell-head">
          <span class="num-bar ${col}"></span>
          <span class="num-mult">×${EXACT_MULTIPLIER.toFixed(1)}</span>
        </div>
        <div class="num-digit">${num}</div>
        <div class="chip-slot">${amt > 0 ? chipStackHtml(amt, true, cur) : `<span class="num-color-hint">${COLOR_NAME_ES[col]}</span>`}</div>
      </button>`;
    }).join('');
  }

  function renderDock() {
    const cur = state.currency;
    const spinning = busy();
    const bal = availableBalance(cur);
    const total = totalBets();

    el.chipsTray.innerHTML = CHIP_SETS[cur]
      .map((v, idx) => {
        const sel = state.chipIdx === idx;
        const dim = !sel && bal < v;
        return `<button type="button" class="chip-btn${sel ? ' selected' : ''}${dim ? ' dimmed' : ''}" data-chip="${idx}" ${spinning ? 'disabled' : ''} aria-label="Ficha ${chipLabel(cur, v)}">
          ${chipSvg(chipLabel(cur, v), idx, 40)}
        </button>`;
      })
      .join('');

    el.wagerIcon.innerHTML = currencyIconSvg(cur, 14);
    el.wagerVal.textContent = fmtAmt(cur, total);

    el.btnClear.disabled = spinning || total === 0;
    el.btnRepeat.disabled = spinning || !lastRoundBets || getTotalBet(lastRoundBets) === 0;
    el.btnDraw.disabled = spinning || total === 0;
    el.btnDraw.textContent = spinning ? 'Sorteando...' : '¡SORTEAR!';
  }

  function renderAll(animateNewest = false) {
    renderHeader();
    renderHistory(animateNewest);
    renderTable();
    renderDock();
    saveState();
  }

  function renderStaticParts() {
    el.brandLogo.innerHTML = brandIconSvg(30);
    el.beadEmblem.innerHTML = brandIconSvg(26);
    el.rulesBrandIcon.innerHTML = brandIconSvg(28);
    el.btnOro.innerHTML = `${currencyIconSvg('oro', 14)}<span>Oro</span>`;
    el.btnCreditos.innerHTML = `${currencyIconSvg('creditos', 14)}<span>Créditos</span>`;
    el.rulesPayoutList.innerHTML =
      COLOR_ZONES.map(
        (z) => `<div class="payout-row">
          <div class="payout-left">
            <div class="payout-balls">${z.numbers.map((n) => ballBadgeSvg(n, 22, false)).join('')}</div>
            <span class="payout-name">${z.name}</span>
          </div>
          <span class="payout-mult">Paga ${z.multiplier.toFixed(1)}×</span>
        </div>`
      ).join('') +
      `<div class="payout-row">
        <div class="payout-left">
          ${ballBadgeSvg(7, 22, true)}
          <span class="payout-name">Número exacto (0–9)</span>
        </div>
        <span class="payout-mult" style="color:#6ee7b7">Paga ${EXACT_MULTIPLIER.toFixed(1)}×</span>
      </div>`;
  }

  function hideResults() {
    el.winOverlay.classList.add('hidden');
    el.missBanner.classList.add('hidden');
  }
  // Tras una ronda liquidada, la siguiente acción empieza una mesa nueva.
  function resetAfterPayout() {
    bets = {};
    phase = 'BETTING';
    winningBall = null;
    hideResults();
  }

  function switchCurrency(next) {
    if (next === state.currency || busy()) return;
    bets = {};
    phase = 'BETTING';
    winningBall = null;
    hideResults();
    state.currency = next;
    sound.chip(1);
    renderAll();
  }

  function placeChip(spotId) {
    if (busy()) return;
    if (phase === 'PAYOUT') resetAfterPayout();
    const cur = state.currency;
    const chip = CHIP_SETS[cur][state.chipIdx];
    if (availableBalance(cur) < chip) {
      showToast('Saldo insuficiente · Usa la Caja para recargar');
      return;
    }
    bets[spotId] = (bets[spotId] || 0) + chip;
    sound.chip(state.chipIdx);
    renderAll();
  }

  function removeChip(spotId) {
    if (busy() || phase === 'PAYOUT') return;
    const cur = bets[spotId] || 0;
    if (cur <= 0) return;
    const refund = Math.min(cur, CHIP_SETS[state.currency][state.chipIdx]);
    const next = cur - refund;
    if (next <= 0) delete bets[spotId];
    else bets[spotId] = next;
    sound.clear();
    renderAll();
  }

  function clearBets() {
    if (busy()) return;
    if (totalBets() === 0) return;
    if (phase === 'PAYOUT') resetAfterPayout();
    bets = {};
    sound.clear();
    renderAll();
  }

  function repeatBets() {
    if (busy() || !lastRoundBets) return;
    const needed = getTotalBet(lastRoundBets);
    if (needed <= 0) return;
    const cur = state.currency;
    if (balanceOf(cur) < needed) {
      showToast(`Necesitas ${fmtAmt(cur, needed)} para repetir`);
      return;
    }
    if (phase === 'PAYOUT') resetAfterPayout();
    bets = { ...lastRoundBets };
    sound.chip(2);
    renderAll();
  }

  async function startDraw() {
    if (busy()) return;
    if (phase === 'PAYOUT') resetAfterPayout();
    const cur = state.currency;
    const total = totalBets();
    if (total <= 0) {
      showToast('Coloca al menos una ficha en la mesa para sortear');
      return;
    }
    if (total > balanceOf(cur)) {
      showToast('Saldo insuficiente para esta apuesta');
      return;
    }

    starting = true;
    renderAll();
    let roundId = null;
    try {
      roundId = await latestRef.current.onStartRound({
        betKind: cur === 'oro' ? 'coins' : 'cash',
        stakeAmount: total,
        summary: `Tómbola VIP · ${fmtAmt(cur, total)}`,
      });
    } catch {
      roundId = null;
    }
    starting = false;
    if (!roundId) {
      renderAll();
      return;
    }

    const lockedBets = { ...bets };
    lastRoundBets = lockedBets;
    winningBall = pickWinningBall(lockedBets, cur);
    phase = 'DRAWING';
    hideResults();
    renderAll();

    el.domeCaption.innerHTML = 'Mezclando las 10 bolas...';
    el.domeOverlay.classList.remove('hidden');
    startDomeAnimation();
    sound.blower();

    setTimeout(() => {
      phase = 'REVEAL';
      revealStartMs = performance.now();
      const colName = COLOR_NAME_ES[getBallColor(winningBall)];
      el.domeCaption.innerHTML = `${ballBadgeSvg(winningBall, 26, true)}<span>¡Salió el ${winningBall} ${colName}!</span>`;
      sound.reveal();
    }, 2050);

    setTimeout(() => {
      el.domeOverlay.classList.add('hidden');
      if (domeRaf) cancelAnimationFrame(domeRaf);

      const winColor = getBallColor(winningBall);
      const colorBet = lockedBets['color_' + winColor] || 0;
      const numBet = lockedBets['num_' + winningBall] || 0;
      const zone = COLOR_ZONES.find((z) => z.id === 'color_' + winColor);
      const colorPay = colorBet > 0 ? Math.round(colorBet * zone.multiplier) : 0;
      const numPay = numBet > 0 ? Math.round(numBet * EXACT_MULTIPLIER) : 0;
      let totalPayout = colorPay + numPay;
      if (cur === 'creditos') totalPayout = Math.floor(totalPayout / 10) * 10;
      const net = totalPayout - total;

      phase = 'PAYOUT';
      state.history = [...state.history, winningBall].slice(-18);

      if (totalPayout > 0) {
        const isBig = numBet > 0 || totalPayout >= total * 3.5;
        triggerBurst(cur, numBet > 0 ? 'jackpot' : isBig ? 'big' : 'small');
        sound.win(isBig);
        el.winBallSlot.innerHTML = ballBadgeSvg(winningBall, 56, true);
        el.winKicker.textContent =
          numBet > 0 && colorBet > 0
            ? '¡Combo Color + Pleno!'
            : numBet > 0
              ? '¡Número Exacto ×9.6!'
              : `¡Ganó ${COLOR_NAME_ES[winColor]}!`;
        el.winCurrIcon.innerHTML = currencyIconSvg(cur, 34);
        el.winAmountText.textContent = '+' + fmtAmt(cur, totalPayout);
        el.winMeta.innerHTML = `Bola ${winningBall} ${COLOR_NAME_ES[winColor]} · Apuesta ${fmtAmt(cur, total)} · Ganancia neta <strong>${net >= 0 ? '+' : ''}${fmtAmt(cur, net)}</strong>`;
        el.winOverlay.classList.remove('hidden');
      } else {
        sound.miss();
        el.missBallSlot.innerHTML = ballBadgeSvg(winningBall, 34, true);
        el.missTitle.textContent = `Salió el ${winningBall} (${COLOR_NAME_ES[winColor]})`;
        el.missBanner.classList.remove('hidden');
      }

      renderAll(true);

      // Liquida la ronda en el servidor (el saldo se acredita ahí, no en el navegador).
      Promise.resolve(
        latestRef.current.onSettleRound({
          roundId,
          betKind: cur === 'oro' ? 'coins' : 'cash',
          stakeAmount: total,
          outcome: totalPayout > 0 ? 'won' : 'lost',
          multiplierBps: totalPayout > 0 ? Math.round((totalPayout / total) * 100) : 0,
          payoutAmount: totalPayout,
          coinReward: 0,
          summary: `Tómbola VIP · Bola ${winningBall} · ${totalPayout > 0 ? 'ganó' : 'perdió'}`,
        })
      ).catch(() => showToast('No se pudo registrar el resultado'));

      // Sin premio, la mesa se limpia y puedes volver a apostar sin esperar.
      setTimeout(() => {
        if (phase === 'PAYOUT') {
          bets = {};
          renderTable();
          renderDock();
        }
      }, 1500);
      setTimeout(() => {
        if (phase === 'PAYOUT') hideResults();
      }, 3100);
    }, 3250);
  }

  /* ---------------- EVENTOS ---------------- */
  el.btnBack.addEventListener('click', () => latestRef.current.onGoBack());
  el.btnCaja.addEventListener('click', () => latestRef.current.onGoWallet());
  el.btnOro.addEventListener('click', () => switchCurrency('oro'));
  el.btnCreditos.addEventListener('click', () => switchCurrency('creditos'));

  el.btnMute.addEventListener('click', () => {
    state.muted = !state.muted;
    sound.muted = state.muted;
    renderHeader();
    saveState();
  });

  el.btnRules.addEventListener('click', () => el.rulesOverlay.classList.remove('hidden'));
  el.btnCloseRules.addEventListener('click', () => el.rulesOverlay.classList.add('hidden'));
  el.btnRulesOk.addEventListener('click', () => el.rulesOverlay.classList.add('hidden'));
  el.rulesOverlay.addEventListener('click', (e) => {
    if (e.target === el.rulesOverlay) el.rulesOverlay.classList.add('hidden');
  });
  el.winOverlay.addEventListener('click', () => el.winOverlay.classList.add('hidden'));
  el.missBanner.addEventListener('click', () => el.missBanner.classList.add('hidden'));

  function bindSpotClicks(container) {
    container.addEventListener('click', (e) => {
      const btn = e.target.closest('[data-spot]');
      if (btn) placeChip(btn.getAttribute('data-spot'));
    });
    container.addEventListener('contextmenu', (e) => {
      const btn = e.target.closest('[data-spot]');
      if (btn) {
        e.preventDefault();
        removeChip(btn.getAttribute('data-spot'));
      }
    });
  }
  bindSpotClicks(el.colorGrid);
  bindSpotClicks(el.numGrid);

  el.chipsTray.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chip]');
    if (!btn || busy()) return;
    state.chipIdx = Number(btn.getAttribute('data-chip'));
    sound.chip(state.chipIdx);
    renderDock();
    saveState();
  });

  el.btnClear.addEventListener('click', clearBets);
  el.btnRepeat.addEventListener('click', repeatBets);
  el.btnDraw.addEventListener('click', () => startDraw());

  function onKeyDown(e) {
    if (!el.rulesOverlay.classList.contains('hidden')) {
      if (e.key === 'Escape') el.rulesOverlay.classList.add('hidden');
      return;
    }
    if ((e.code === 'Space' || e.key === 'Enter') && !e.repeat) {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      if (!busy() && totalBets() > 0) {
        e.preventDefault();
        startDraw();
      }
    }
  }
  window.addEventListener('keydown', onKeyDown);

  renderStaticParts();
  renderAll(false);

  apiRef.current = { refresh: () => renderAll(false) };

  return () => {
    // Si el jugador sale durante una ronda, la liquidación sigue en curso y se registra igual.
    phase = phase === 'DRAWING' || phase === 'REVEAL' ? 'GONE' : phase;
    if (domeRaf) cancelAnimationFrame(domeRaf);
    window.removeEventListener('keydown', onKeyDown);
    if (toastTimer) clearTimeout(toastTimer);
    apiRef.current = null;
  };
}
