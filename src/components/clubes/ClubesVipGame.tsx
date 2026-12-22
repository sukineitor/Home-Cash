// @ts-nocheck
// Clubes VIP: diseño y animaciones de la referencia integrados en Home Cash.
// La apuesta se conecta a la economía compartida (saldo, inicio y liquidación de ronda).
import * as React from 'react';
import { winRateFor } from '../../utils/odds';
import { formatCredits } from '../../utils/storage';
import { CLUBES_CSS, CLUBES_MARKUP } from './clubesAssets';

export interface ClubesVipGameProps {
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

export function ClubesVipGame(props: ClubesVipGameProps) {
  const rootRef = React.useRef(null);
  const latestRef = React.useRef(props);
  latestRef.current = props;
  const apiRef = React.useRef(null);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    return mountClubes(root, latestRef, apiRef);
  }, []);

  React.useEffect(() => {
    if (apiRef.current) apiRef.current.refresh();
  }, [props.user.coins, props.user.balance]);

  return (
    <>
      <style>{CLUBES_CSS}</style>
      <div ref={rootRef} className="clubes-root mode-oro" dangerouslySetInnerHTML={{ __html: CLUBES_MARKUP }} />
    </>
  );
}

function mountClubes(root, latestRef, apiRef) {
  const $ = (id) => root.querySelector('#' + id);
        const CLUBS = [
          { id: 'madrid', name: 'Real Madrid', shortName: 'Madrid', multiplier: 40, glow: 'rgba(250,204,21,0.72)', row: 0 },
          { id: 'united', name: 'Man. United', shortName: 'United', multiplier: 30, glow: 'rgba(249,115,22,0.72)', row: 0 },
          { id: 'barca', name: 'Barcelona', shortName: 'Barça', multiplier: 25, glow: 'rgba(234,179,8,0.7)', row: 0 },
          { id: 'liverpool', name: 'Liverpool', shortName: 'Liverpool', multiplier: 20, glow: 'rgba(239,68,68,0.72)', row: 0 },
          { id: 'city', name: 'Man. City', shortName: 'City', multiplier: 15, glow: 'rgba(56,189,248,0.72)', row: 1 },
          { id: 'bayern', name: 'Bayern Múnich', shortName: 'Bayern', multiplier: 10, glow: 'rgba(244,63,94,0.72)', row: 1 },
          { id: 'psg', name: 'París SG', shortName: 'PSG', multiplier: 5, glow: 'rgba(59,130,246,0.75)', row: 1 },
          { id: 'arsenal', name: 'Arsenal', shortName: 'Arsenal', multiplier: 2, glow: 'rgba(220,38,38,0.75)', row: 1 },
        ];

        const CLUB_MAP = Object.fromEntries(CLUBS.map((c) => [c.id, c]));

        const TRACK_TILES = [
          { clubId: 'barca', c: 1, r: 1 }, { clubId: 'bayern', c: 2, r: 1 }, { clubId: 'psg', c: 3, r: 1 },
          { clubId: 'arsenal', c: 4, r: 1 }, { clubId: 'madrid', c: 5, r: 1 }, { clubId: 'arsenal', c: 6, r: 1 },
          { clubId: 'psg', c: 7, r: 1 }, { clubId: 'bayern', c: 8, r: 1 }, { clubId: 'liverpool', c: 9, r: 1 },
          { clubId: 'arsenal', c: 9, r: 2 }, { clubId: 'city', c: 9, r: 3 }, { clubId: 'psg', c: 9, r: 4 },
          { clubId: 'barca', c: 9, r: 5 }, { clubId: 'bayern', c: 8, r: 5 }, { clubId: 'psg', c: 7, r: 5 },
          { clubId: 'arsenal', c: 6, r: 5 }, { clubId: 'united', c: 5, r: 5 }, { clubId: 'arsenal', c: 4, r: 5 },
          { clubId: 'psg', c: 3, r: 5 }, { clubId: 'bayern', c: 2, r: 5 }, { clubId: 'liverpool', c: 1, r: 5 },
          { clubId: 'arsenal', c: 1, r: 4 }, { clubId: 'city', c: 1, r: 3 }, { clubId: 'psg', c: 1, r: 2 },
        ];
        const TRACK_LEN = TRACK_TILES.length;

        let uidN = 1;
        const uid = (p) => p + '_' + (uidN++);
        const fmt = (n) => Math.round(n).toLocaleString('es-ES');
        const totalBetOf = (map) => Object.values(map).reduce((s, v) => s + (v || 0), 0);

        function cryptoRand() {
          if (window.crypto && window.crypto.getRandomValues) {
            const b = new Uint32Array(1);
            window.crypto.getRandomValues(b);
            return b[0] / 0x100000000;
          }
          return Math.random();
        }

        function currencySvg(curr, size) {
          const id = uid('c');
          if (curr === 'oro') {
            return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="flex-shrink:0"><defs>
              <radialGradient id="${id}r" cx="32%" cy="24%" r="76%"><stop offset="0%" stop-color="#fff9d6"/><stop offset="42%" stop-color="#f5c342"/><stop offset="82%" stop-color="#b87314"/><stop offset="100%" stop-color="#6f3f06"/></radialGradient>
              <radialGradient id="${id}i" cx="38%" cy="30%" r="72%"><stop offset="0%" stop-color="#35260e"/><stop offset="100%" stop-color="#140e06"/></radialGradient>
            </defs><circle cx="16" cy="16" r="14.5" fill="url(#${id}r)"/><circle cx="16" cy="16" r="11.2" fill="url(#${id}i)" stroke="#ffe58c" stroke-opacity="0.85" stroke-width="1"/>
            <path d="M11 19.6L10.3 13.1L13.6 15.2L16 11.4L18.4 15.2L21.7 13.1L21 19.6H11Z" fill="#fde073" stroke="#fff7cf" stroke-width="0.6" stroke-linejoin="round"/>
            <rect x="11.2" y="20.5" width="9.6" height="1.7" rx="0.85" fill="#f5c342"/></svg>`;
          }
          return `<svg width="${size}" height="${size}" viewBox="0 0 32 32" fill="none" style="flex-shrink:0"><defs>
            <linearGradient id="${id}t" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#f0f9ff"/><stop offset="48%" stop-color="#60a5fa"/><stop offset="100%" stop-color="#1d4ed8"/></linearGradient>
            <linearGradient id="${id}b" x1="15%" y1="0%" x2="85%" y2="100%"><stop offset="0%" stop-color="#7dd3fc"/><stop offset="50%" stop-color="#2563eb"/><stop offset="100%" stop-color="#1e3a8a"/></linearGradient>
          </defs><polygon points="16,2.5 29.5,14 16,29.5 2.5,14" fill="url(#${id}b)" stroke="#bae6fd" stroke-width="1" stroke-linejoin="round"/>
          <polygon points="16,2.5 23,14 16,29.5 9,14" fill="url(#${id}t)" opacity="0.92"/><polygon points="16,2.5 29.5,14 23,14" fill="#e0f2fe" opacity="0.68"/>
          <polygon points="16,2.5 2.5,14 9,14" fill="#93c5fd" opacity="0.54"/><path d="M9 14H23" stroke="#e0f2fe" stroke-opacity="0.85" stroke-width="0.9"/></svg>`;
        }

        function brandSvg(size) {
          return `<svg width="${size}" height="${size}" viewBox="0 0 40 40" fill="none" style="flex-shrink:0">
            <path d="M20 3.5L34 8.5V21C34 29.8 27.8 35.2 20 38C12.2 35.2 6 29.8 6 21V8.5L20 3.5Z" fill="#065f46" stroke="#facc15" stroke-width="2.2" stroke-linejoin="round"/>
            <circle cx="20" cy="20" r="9.2" fill="#f8fafc" stroke="#1e293b" stroke-width="1.4"/>
            <polygon points="20,14.2 24.4,17.4 22.8,22.6 17.2,22.6 15.6,17.4" fill="#0f172a"/>
            <path d="M20 14.2V10.8M24.4 17.4L28.5 16M22.8 22.6L25.5 26.8M17.2 22.6L14.5 26.8M15.6 17.4L11.5 16" stroke="#0f172a" stroke-width="1.2"/>
          </svg>`;
        }

        function crestSvg(clubId, size) {
          const id = uid('cr');
          const s = size ? `width="${size}" height="${size}"` : '';
          switch (clubId) {
            case 'madrid':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <path d="M15 13L13.5 7.5L18.5 10L24 5.5L29.5 10L34.5 7.5L33 13H15Z" fill="#facc15" stroke="#fff7cc" stroke-width="1" stroke-linejoin="round"/>
                <circle cx="24" cy="4.4" r="1.4" fill="#fef08a"/>
                <rect x="15.5" y="12.5" width="17" height="2.6" rx="1.2" fill="#dc2626" stroke="#fde047" stroke-width="0.9"/>
                <circle cx="24" cy="29.5" r="14.2" fill="#ffffff" stroke="#eab308" stroke-width="2.8"/>
                <circle cx="24" cy="29.5" r="11" fill="#f8fafc" stroke="#ca8a04" stroke-width="1"/>
                <clipPath id="${id}"><circle cx="24" cy="29.5" r="10.8"/></clipPath>
                <g clip-path="url(#${id})"><path d="M10 18L36 42L40 37L14 13Z" fill="#2563eb"/></g>
                <text x="24" y="30.5" text-anchor="middle" dominant-baseline="central" fill="#854d0e" stroke="#fef9c3" stroke-width="0.6" font-family="Outfit,sans-serif" font-weight="900" font-size="11.5">RM</text>
              </svg>`;
            case 'united':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <path d="M24 4L38 9.5V25.5C38 35.5 31.5 41.5 24 44.5C16.5 41.5 10 35.5 10 25.5V9.5L24 4Z" fill="#dc2626" stroke="#facc15" stroke-width="2.4" stroke-linejoin="round"/>
                <path d="M24 10.5L32.5 14V25C32.5 31.5 28.5 35.8 24 38C19.5 35.8 15.5 31.5 15.5 25V14L24 10.5Z" fill="#facc15" stroke="#991b1b" stroke-width="1.2"/>
                <path d="M24 16V33M19.5 18.5V23.5C19.5 25.5 21.5 26.5 24 26.5C26.5 26.5 28.5 25.5 28.5 23.5V18.5" stroke="#b91c1c" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>
                <polygon points="24,13.5 21.8,17.2 26.2,17.2" fill="#b91c1c"/>
                <circle cx="13.5" cy="24" r="2.2" fill="#fef08a"/><circle cx="34.5" cy="24" r="2.2" fill="#fef08a"/>
              </svg>`;
            case 'barca':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <clipPath id="${id}"><path d="M9 10H39V25C39 34.5 32.5 40.5 24 44C15.5 40.5 9 34.5 9 25V10Z"/></clipPath>
                <g clip-path="url(#${id})">
                  <rect x="9" y="10" width="15" height="14" fill="#fff"/><rect x="15" y="10" width="3.2" height="14" fill="#dc2626"/><rect x="9" y="15.5" width="15" height="3" fill="#dc2626"/>
                  <rect x="24" y="10" width="15" height="14" fill="#facc15"/><rect x="26.5" y="10" width="2.4" height="14" fill="#dc2626"/><rect x="31.3" y="10" width="2.4" height="14" fill="#dc2626"/><rect x="36" y="10" width="2.4" height="14" fill="#dc2626"/>
                  <rect x="9" y="23.5" width="30" height="5.5" fill="#facc15"/>
                  <rect x="9" y="29" width="30" height="16" fill="#1d4ed8"/><rect x="14.5" y="29" width="4.5" height="16" fill="#be123c"/><rect x="24" y="29" width="4.5" height="16" fill="#be123c"/><rect x="33.5" y="29" width="4.5" height="16" fill="#be123c"/>
                </g>
                <path d="M9 10C15 11.8 19 11.5 24 8.5C29 11.5 33 11.8 39 10V25C39 34.5 32.5 40.5 24 44C15.5 40.5 9 34.5 9 25V10Z" fill="none" stroke="#facc15" stroke-width="2.6" stroke-linejoin="round"/>
                <text x="24" y="26.5" text-anchor="middle" dominant-baseline="central" fill="#1e1b4b" font-family="Outfit,sans-serif" font-weight="900" font-size="6.4">FCB</text>
                <circle cx="24" cy="36" r="4" fill="#fde047" stroke="#78350f" stroke-width="1.2"/>
              </svg>`;
            case 'liverpool':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <path d="M12 13C15 6.5 33 6.5 36 13" stroke="#10b981" stroke-width="3.5" stroke-linecap="round"/>
                <path d="M12 13H36V26C36 35 30.5 40.5 24 44C17.5 40.5 12 35 12 26V13Z" fill="#dc2626" stroke="#10b981" stroke-width="2.4" stroke-linejoin="round"/>
                <path d="M8.5 24C7 20.5 9 17.5 10.5 16C11.5 18.5 11.5 21.5 9.8 24Z" fill="#facc15"/>
                <path d="M39.5 24C41 20.5 39 17.5 37.5 16C36.5 18.5 36.5 21.5 38.2 24Z" fill="#facc15"/>
                <path d="M20 34C20 29 21 24 23.5 20.5C22.5 19.5 22.8 17.5 24.5 17.5C26 17.5 26.8 18.8 26.2 20.2C28.8 21.5 31 24 31.5 26.5C29 26 27.5 27.2 27.2 29.5L29 34H20Z" fill="#fef08a"/>
                <rect x="15" y="13.5" width="18" height="3.2" rx="1" fill="#047857"/>
              </svg>`;
            case 'city':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <circle cx="24" cy="24" r="20" fill="#fff" stroke="#38bdf8" stroke-width="2.4"/>
                <circle cx="24" cy="24" r="14.5" fill="#7dd3fc" stroke="#0284c7" stroke-width="1.2"/>
                <path d="M16 15.5H32V26.5C32 31.8 28.5 35.2 24 37.2C19.5 35.2 16 31.8 16 26.5V15.5Z" fill="#0284c7" stroke="#fff" stroke-width="1.6"/>
                <path d="M18.5 22.5H29.5L28 25.5H20L18.5 22.5Z" fill="#facc15"/>
                <path d="M24 17V22.5M20.5 19.5H27.5" stroke="#fef08a" stroke-width="1.5" stroke-linecap="round"/>
                <circle cx="24" cy="30.5" r="3.2" fill="#e11d48" stroke="#fef08a" stroke-width="1"/>
              </svg>`;
            case 'bayern':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <circle cx="24" cy="24" r="20" fill="#dc2626" stroke="#fff" stroke-width="2"/>
                <circle cx="24" cy="24" r="14" fill="#fff" stroke="#1e40af" stroke-width="1.2"/>
                <clipPath id="${id}"><circle cx="24" cy="24" r="13.4"/></clipPath>
                <g clip-path="url(#${id})" transform="rotate(-26 24 24)">
                  <rect x="8" y="8" width="8" height="8" fill="#0284c7"/><rect x="24" y="8" width="8" height="8" fill="#0284c7"/>
                  <rect x="16" y="16" width="8" height="8" fill="#0284c7"/><rect x="32" y="16" width="8" height="8" fill="#0284c7"/>
                  <rect x="8" y="24" width="8" height="8" fill="#0284c7"/><rect x="24" y="24" width="8" height="8" fill="#0284c7"/>
                  <rect x="16" y="32" width="8" height="8" fill="#0284c7"/>
                </g>
              </svg>`;
            case 'psg':
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <circle cx="24" cy="24" r="20" fill="#1e3a8a" stroke="#fff" stroke-width="2.2"/>
                <circle cx="24" cy="24" r="14.5" fill="#172554" stroke="#60a5fa" stroke-opacity="0.55" stroke-width="1"/>
                <path d="M24 11.5L26.5 23.5L32.5 34H27.8C27.2 30.8 25.8 29.4 24 29.4C22.2 29.4 20.8 30.8 20.2 34H15.5L21.5 23.5L24 11.5Z" fill="#e11d48" stroke="#fff" stroke-width="1" stroke-linejoin="round"/>
                <circle cx="24" cy="34.5" r="2.3" fill="#facc15"/>
                <text x="24" y="8.6" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="Outfit,sans-serif" font-weight="800" font-size="5.4" letter-spacing="1">PARIS</text>
              </svg>`;
            default:
              return `<svg ${s} viewBox="0 0 48 48" fill="none" style="flex-shrink:0">
                <path d="M10 9.5C14.5 7 33.5 7 38 9.5V25.5C38 35 31.5 41 24 44.5C16.5 41 10 35 10 25.5V9.5Z" fill="#dc2626" stroke="#facc15" stroke-width="2.5" stroke-linejoin="round"/>
                <text x="24" y="16.5" text-anchor="middle" dominant-baseline="central" fill="#fff" font-family="Outfit,sans-serif" font-weight="900" font-size="7.4">ARS</text>
                <rect x="14.5" y="23.5" width="18.5" height="4.8" rx="2.4" fill="#fde047" stroke="#78350f" stroke-width="1"/>
                <circle cx="21" cy="30.5" r="4.6" fill="none" stroke="#fde047" stroke-width="2.2"/>
                <circle cx="21" cy="30.5" r="1.4" fill="#fef08a"/>
                <path d="M25.5 28.5L32.5 33.5" stroke="#fde047" stroke-width="2.4" stroke-linecap="round"/>
              </svg>`;
          }
        }

        /* ---------------- WEB AUDIO ---------------- */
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
          chip(b = 0) {
            const c = this.ensure(); if (!c) return;
            const t = c.currentTime, o1 = c.createOscillator(), o2 = c.createOscillator(), g = c.createGain();
            o1.type = 'triangle'; o1.frequency.setValueAtTime(1420 + b * 115, t); o1.frequency.exponentialRampToValueAtTime(610, t + 0.045);
            o2.type = 'sine'; o2.frequency.setValueAtTime(2720 + b * 150, t); o2.frequency.exponentialRampToValueAtTime(1280, t + 0.03);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.1, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.052);
            o1.connect(g); o2.connect(g); g.connect(c.destination);
            o1.start(t); o2.start(t); o1.stop(t + 0.058); o2.stop(t + 0.058);
          },
          clear() {
            const c = this.ensure(); if (!c) return;
            const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(440, t); o.frequency.exponentialRampToValueAtTime(195, t + 0.1);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.07, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
            o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.12);
          },
          stopBet() {
            const c = this.ensure(); if (!c) return;
            [660, 880].forEach((f, i) => {
              const t = c.currentTime + i * 0.075, o = c.createOscillator(), g = c.createGain();
              o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
              g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.085, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
              o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.18);
            });
          },
          step(idx, prog) {
            const c = this.ensure(); if (!c) return;
            const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
            const f = 540 + (idx % 6) * 42 + prog * 240;
            o.type = 'triangle'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.65, t + 0.032);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.065, t + 0.004); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.038);
            o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.042);
          },
          reveal() {
            const c = this.ensure(); if (!c) return;
            [523.25, 659.25, 1046.5].forEach((f, i) => {
              const t = c.currentTime + i * 0.045, o = c.createOscillator(), g = c.createGain();
              o.type = 'triangle'; o.frequency.setValueAtTime(f, t);
              g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.11, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.42);
              o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.45);
            });
          },
          win(big) {
            const c = this.ensure(); if (!c) return;
            (big ? [523.25, 659.25, 783.99, 1046.5, 1318.5, 1567.98] : [523.25, 659.25, 783.99, 1046.5]).forEach((f, i) => {
              const t = c.currentTime + i * 0.07, o = c.createOscillator(), g = c.createGain();
              o.type = i % 2 === 0 ? 'triangle' : 'sine'; o.frequency.setValueAtTime(f, t);
              g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(big ? 0.12 : 0.095, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.45);
              o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.48);
            });
          },
          miss() {
            const c = this.ensure(); if (!c) return;
            const t = c.currentTime, o = c.createOscillator(), g = c.createGain();
            o.type = 'sine'; o.frequency.setValueAtTime(210, t); o.frequency.exponentialRampToValueAtTime(115, t + 0.22);
            g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.075, t + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.24);
            o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.26);
          },
          reload() {
            const c = this.ensure(); if (!c) return;
            [523.25, 783.99].forEach((f, i) => {
              const t = c.currentTime + i * 0.065, o = c.createOscillator(), g = c.createGain();
              o.type = 'sine'; o.frequency.setValueAtTime(f, t);
              g.gain.setValueAtTime(0.0001, t); g.gain.linearRampToValueAtTime(0.085, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.22);
              o.connect(g); g.connect(c.destination); o.start(t); o.stop(t + 0.24);
            });
          },
        };

        /* ---------------- PARTICLE BURST ---------------- */
        const burstCanvas = $('burstCanvas');
        function triggerBurst(currency, intensity) {
          const ctx = burstCanvas.getContext('2d');
          if (!ctx) return;
          burstCanvas.width = window.innerWidth;
          burstCanvas.height = window.innerHeight;
          const count = intensity === 'jackpot' ? 88 : intensity === 'big' ? 52 : 26;
          const ox = window.innerWidth * 0.5, oy = window.innerHeight * 0.44;
          const pieces = Array.from({ length: count }, () => {
            const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.75;
            const s = 6 + Math.random() * (intensity === 'jackpot' ? 12 : 8.5);
            return {
              x: ox + (Math.random() - 0.5) * 160, y: oy + (Math.random() - 0.5) * 40,
              vx: Math.cos(a) * s, vy: Math.sin(a) * s - 2,
              sz: 6 + Math.random() * 8, sp: Math.random() * 6.28, vsp: 0.15 + Math.random() * 0.16,
              tilt: (Math.random() - 0.5) * 0.7, alpha: 1,
              kind: Math.random() < 0.28 ? 'spark' : currency === 'oro' ? 'coin' : 'gem',
            };
          });
          const start = performance.now(), maxMs = intensity === 'jackpot' ? 3000 : 2000;
          function tick(now) {
            const elp = now - start;
            ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
            let alive = 0;
            for (const p of pieces) {
              p.vy += 0.3; p.x += p.vx; p.y += p.vy; p.sp += p.vsp;
              if (elp > maxMs - 500) p.alpha = Math.max(0, 1 - (elp - (maxMs - 500)) / 500);
              if (p.y < burstCanvas.height + 30 && p.alpha > 0.02) {
                alive++;
                ctx.save(); ctx.globalAlpha = p.alpha; ctx.translate(p.x, p.y); ctx.rotate(p.tilt);
                if (p.kind === 'spark') {
                  ctx.fillStyle = currency === 'oro' ? '#fef08a' : '#bae6fd';
                  ctx.beginPath(); ctx.arc(0, 0, p.sz * 0.35, 0, Math.PI * 2); ctx.fill();
                } else if (p.kind === 'coin') {
                  ctx.scale(Math.max(0.2, Math.abs(Math.cos(p.sp))), 1);
                  const g = ctx.createRadialGradient(-2, -2, 1, 0, 0, p.sz);
                  g.addColorStop(0, '#fffbeb'); g.addColorStop(0.45, '#facc15'); g.addColorStop(1, '#92400e');
                  ctx.beginPath(); ctx.arc(0, 0, p.sz, 0, Math.PI * 2); ctx.fillStyle = g; ctx.fill();
                  ctx.strokeStyle = '#fef08a'; ctx.lineWidth = 1.2; ctx.stroke();
                } else {
                  ctx.scale(Math.max(0.28, Math.abs(Math.cos(p.sp))), 1);
                  const g = ctx.createLinearGradient(-p.sz, -p.sz, p.sz, p.sz);
                  g.addColorStop(0, '#f0f9ff'); g.addColorStop(0.5, '#38bdf8'); g.addColorStop(1, '#1d4ed8');
                  ctx.beginPath(); ctx.moveTo(0, -p.sz); ctx.lineTo(p.sz * 0.85, 0); ctx.lineTo(0, p.sz); ctx.lineTo(-p.sz * 0.85, 0); ctx.closePath();
                  ctx.fillStyle = g; ctx.fill(); ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 1.2; ctx.stroke();
                }
                ctx.restore();
              }
            }
            if (alive > 0 && elp < maxMs + 300) requestAnimationFrame(tick);
            else ctx.clearRect(0, 0, burstCanvas.width, burstCanvas.height);
          }
          requestAnimationFrame(tick);
        }

        function initBoardDom() {
          el.brandIcon.innerHTML = brandSvg(28);
          el.btnOro.innerHTML = `${currencySvg('oro', 14)}<span>Oro</span>`;
          el.btnCreditos.innerHTML = `${currencySvg('creditos', 14)}<span>Créditos</span>`;

          // Insert 24 track tiles before pitchGrid
          TRACK_TILES.forEach((tile, idx) => {
            const d = document.createElement('div');
            d.className = 'track-tile';
            d.style.gridColumn = String(tile.c);
            d.style.gridRow = String(tile.r);
            d.innerHTML = crestSvg(tile.clubId);
            el.boardWell.insertBefore(d, el.pitchGrid);
            trackDom.push(d);
          });

          // Insert 8 betting pockets inside pitchGrid before stopRibbonWrap
          CLUBS.forEach((club) => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'bet-pocket' + (club.row === 1 ? ' row-bot' : '');
            btn.setAttribute('data-club', club.id);
            btn.innerHTML = `
              <div class="pocket-head">
                <span class="pocket-name">${club.shortName}</span>
                <span class="pocket-mult">×${club.multiplier}</span>
              </div>
              <div class="pocket-crest">${crestSvg(club.id)}</div>
              <div class="chip-slot" id="slot_${club.id}"></div>
            `;
            el.pitchGrid.insertBefore(btn, el.stopRibbonWrap);
            pocketDom[club.id] = btn;
          });

          // Build Rules Grid
          el.rulesGrid.innerHTML = CLUBS.map(
            (c) => `<div class="rules-item">
              <div style="display:flex;align-items:center;gap:6px;">
                ${crestSvg(c.id, 22)}<span style="font-size:12px;font-weight:700;color:#fff;">${c.shortName}</span>
              </div>
              <span style="font-family:var(--font-mono);font-size:12px;font-weight:800;color:#fcd34d;">×${c.multiplier}</span>
            </div>`
          ).join('');
        }

        function renderTrackHighlight() {
          const lock = phase === 'REVEAL' || phase === 'PAYOUT';
          for (let i = 0; i < TRACK_LEN; i++) {
            const d = trackDom[i];
            d.classList.remove('track-head', 'track-tail-1', 'track-tail-2', 'win-cell-glow');
            if (i === activeTile) {
              d.classList.add('track-head');
              if (lock) d.classList.add('win-cell-glow');
            } else if (phase === 'SPINNING' && trailTiles[0] === i) {
              d.classList.add('track-tail-1');
            } else if (phase === 'SPINNING' && trailTiles[1] === i) {
              d.classList.add('track-tail-2');
            }
          }
        }

        function renderHistory() {
          const list = state.history.slice(-16);
          el.histList.innerHTML = list
            .map((cid, i) => {
              const newest = i === list.length - 1;
              return `<div class="${newest ? 'hist-newest' : ''}">${crestSvg(cid, newest ? 24 : 20)}</div>`;
            })
            .join('');
        }

        function renderTrendModal() {
          const recent = state.history.slice(-20);
          const cols = Math.max(recent.length, 1);
          el.trendSubtitle.textContent = `Registro de las últimas ${recent.length} rondas`;
          el.trendStrip.innerHTML = recent
            .map((cid, i) => {
              const isNew = i === recent.length - 1;
              return `<div style="display:flex;flex-direction:column;align-items:center;flex-shrink:0;${isNew ? 'padding:2px;border-radius:8px;background:rgba(251,191,36,0.16);box-shadow:0 0 0 1px #fcd34d;' : ''}">
                ${crestSvg(cid, 24)}
                ${isNew ? '<span style="font-size:8px;font-weight:900;color:#6ee7b7;margin-top:2px;">NUEVO</span>' : ''}
              </div>`;
            })
            .join('');

          el.trendLabels.innerHTML = CLUBS.map(
            (c) => `<div class="trend-lbl-row">
              <div style="display:flex;align-items:center;gap:4px;min-width:0;">${crestSvg(c.id, 18)}<span style="overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">${c.shortName}</span></div>
              <span style="font-family:var(--font-mono);font-size:10px;color:#fcd34d;">×${c.multiplier}</span>
            </div>`
          ).join('');

          const pts = recent
            .map((cid, colIdx) => {
              const rowIdx = CLUBS.findIndex((c) => c.id === cid);
              return `${(((colIdx + 0.5) / cols) * 100).toFixed(2)},${(((rowIdx + 0.5) / CLUBS.length) * 100).toFixed(2)}`;
            })
            .join(' ');

          const gridRows = CLUBS.map(
            () => `<div class="trend-grid-row" style="grid-template-columns:repeat(${cols},minmax(0,1fr));">${recent.map(() => '<div class="trend-grid-cell"></div>').join('')}</div>`
          ).join('');

          const dots = recent
            .map((cid, colIdx) => {
              const rowIdx = CLUBS.findIndex((c) => c.id === cid);
              const l = ((colIdx + 0.5) / cols) * 100;
              const t = ((rowIdx + 0.5) / CLUBS.length) * 100;
              const isLast = colIdx === recent.length - 1;
              return `<div class="trend-dot" style="left:${l}%;top:${t}%;${isLast ? 'filter:drop-shadow(0 0 8px rgba(250,204,21,0.9));transform:translate(-50%,-50%) scale(1.15);' : ''}">${crestSvg(cid, 20)}</div>`;
            })
            .join('');

          el.trendPlot.innerHTML = `${gridRows}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" style="pointer-events:none;position:absolute;inset:0;width:100%;height:100%;">
              <polyline fill="none" stroke="rgba(244,63,94,0.75)" stroke-width="0.65" points="${pts}"/>
            </svg>${dots}`;
        }

        function rollWinCounter(target) {
          if (winRollRaf) cancelAnimationFrame(winRollRaf);
          const start = performance.now(), dur = 560;
          function step(now) {
            const t = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - t, 3);
            el.winAmountText.textContent = '+' + fmt(Math.round(target * eased));
            if (t < 1) winRollRaf = requestAnimationFrame(step);
            else el.winAmountText.textContent = '+' + fmt(target);
          }
          winRollRaf = requestAnimationFrame(step);
        }

  /* ---------------- ECONOMÍA HOME CASH (adaptación) ---------------- */
  const CHIP_SETS = { oro: [10, 25, 50, 100, 250], creditos: [50, 100, 200, 500, 1000] };
  const CHIP_DENOMS = { oro: [250, 100, 50, 25, 10], creditos: [1000, 500, 200, 100, 50] };
  const CHIP_PALETTE_LIST = [
    { rim: '#0284c7', accent: '#e0f2fe', inner: '#0c4a6e', text: '#ffffff' },
    { rim: '#16a34a', accent: '#dcfce7', inner: '#14532d', text: '#ffffff' },
    { rim: '#dc2626', accent: '#fee2e2', inner: '#7f1d1d', text: '#ffffff' },
    { rim: '#7c3aed', accent: '#f3e8ff', inner: '#3b0764', text: '#ffffff' },
    { rim: '#d97706', accent: '#fef3c7', inner: '#78350f', text: '#fef9c3' },
  ];
  const HISTORY_KEY = 'clubes_vip_history_v2';
  const MUTED_KEY = 'clubes_vip_muted_v2';

  function chipLabel(cur, v) { return cur === 'creditos' ? v / 10 : v; }
  function fmtAmt(cur, v) {
    return cur === 'creditos' ? formatCredits(Math.round(v)) : Math.round(v).toLocaleString('es-ES');
  }
  function chipSvg(label, idx, size) {
    const p = CHIP_PALETTE_LIST[idx] || CHIP_PALETTE_LIST[0];
    const stripes = [0, 60, 120, 180, 240, 300]
      .map((d) => `<rect x="21.5" y="2" width="5" height="6.2" rx="1.2" fill="${p.accent}" transform="rotate(${d} 24 24)"/>`)
      .join('');
    return `<svg width="${size}" height="${size}" viewBox="0 0 48 48" fill="none" style="display:block;flex-shrink:0">
      <circle cx="24" cy="24" r="22.5" fill="${p.rim}" stroke="#fff" stroke-opacity="0.35" stroke-width="1.2"/>
      ${stripes}
      <circle cx="24" cy="24" r="16.2" fill="${p.inner}" stroke="${p.accent}" stroke-opacity="0.82" stroke-width="1.4" stroke-dasharray="3.2 2.4"/>
      <text x="24" y="24.8" text-anchor="middle" dominant-baseline="central" fill="${p.text}" font-family="Outfit,sans-serif" font-weight="900" font-size="${String(label).length >= 3 ? 12.5 : 14}">${label}</text>
    </svg>`;
  }
  function decomposeChips(amount, cur) {
    const denoms = CHIP_DENOMS[cur];
    const out = [];
    let rem = Math.max(0, Math.round(amount));
    for (const d of denoms) {
      while (rem >= d && out.length < 4) { out.push(d); rem -= d; }
    }
    if (!out.length && amount > 0) out.push(denoms[denoms.length - 1]);
    return out;
  }
  function chipStackHtml(amount, cur) {
    if (!amount || amount <= 0) return '';
    const chips = decomposeChips(amount, cur);
    const sz = 20;
    const h = sz + (chips.length - 1) * 3;
    return `<div class="chip-stack-wrap">
      <div class="chip-pile" style="width:${sz}px;height:${h}px">
        ${chips.map((d, i) => `<div class="chip-pile-item" style="bottom:${i * 3}px">${chipSvg(chipLabel(cur, d), CHIP_SETS[cur].indexOf(d), sz)}</div>`).join('')}
      </div>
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
        history: Array.isArray(hist) && hist.length ? hist.filter((c) => CLUB_MAP[c]).slice(-20) : def.history,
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

  const INITIAL_HISTORY = [
    'bayern', 'arsenal', 'arsenal', 'arsenal', 'arsenal', 'united', 'city',
    'arsenal', 'bayern', 'united', 'arsenal', 'united', 'arsenal', 'psg',
    'arsenal', 'arsenal', 'arsenal', 'psg', 'psg',
  ];
  const state = loadState();
  sound.muted = state.muted;
  let bets = {};
  let lastRoundBets = null;
  let phase = 'BETTING'; // BETTING | CLOSING | SPINNING | REVEAL | PAYOUT
  let activeTile = 2;
  let trailTiles = [];
  let winningClub = null;
  let timers = [];
  let toastTimer = null;
  let winRollRaf = 0;
  const trackDom = [];
  const pocketDom = {};

  const el = {
    brandIcon: $('brandIcon'), btnBack: $('btnBack'), btnOro: $('btnOro'), btnCreditos: $('btnCreditos'),
    balanceIcon: $('balanceIcon'), balanceVal: $('balanceVal'), btnCaja: $('btnCaja'),
    btnRules: $('btnRules'), btnMute: $('btnMute'), histList: $('histList'), btnTrend: $('btnTrend'),
    boardWell: $('boardWell'), floodlights: $('floodlights'), pitchGrid: $('pitchGrid'),
    stopRibbonWrap: $('stopRibbonWrap'), missBanner: $('missBanner'), missIconBox: $('missIconBox'), missClubName: $('missClubName'),
    chipsTray: $('chipsTray'), wagerIcon: $('wagerIcon'), wagerVal: $('wagerVal'),
    btnClear: $('btnClear'), btnRepeat: $('btnRepeat'), btnSpin: $('btnSpin'),
    revealOverlay: $('revealOverlay'), revealShield: $('revealShield'), revealName: $('revealName'), revealMult: $('revealMult'),
    winOverlay: $('winOverlay'), winMedallion: $('winMedallion'), winClubText: $('winClubText'), winMultPill: $('winMultPill'),
    winCurrIcon: $('winCurrIcon'), winAmountText: $('winAmountText'), winBetVal: $('winBetVal'), winNetVal: $('winNetVal'),
    trendOverlay: $('trendOverlay'), trendSubtitle: $('trendSubtitle'), trendStrip: $('trendStrip'), trendLabels: $('trendLabels'), trendPlot: $('trendPlot'), btnCloseTrend: $('btnCloseTrend'),
    rulesOverlay: $('rulesOverlay'), rulesGrid: $('rulesGrid'), btnCloseRules: $('btnCloseRules'), btnRulesOk: $('btnRulesOk'),
    toast: $('toast'),
  };

  function balanceOf(cur) {
    const u = latestRef.current.user;
    return cur === 'oro' ? u.coins : u.balance;
  }
  function availableBalance(cur) {
    const base = Math.max(0, Number(balanceOf(cur)) || 0);
    return phase === 'BETTING' ? Math.max(0, base - totalBetOf(bets)) : base;
  }
  function busy() { return phase === 'CLOSING' || phase === 'SPINNING' || phase === 'REVEAL'; }
  function clearTimers() { timers.forEach((id) => clearTimeout(id)); timers = []; }

  function showToast(msg) {
    el.toast.textContent = msg;
    el.toast.classList.remove('hidden');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.toast.classList.add('hidden'), 2000);
  }

  function renderPockets() {
    const cur = state.currency;
    CLUBS.forEach((c) => {
      const btn = pocketDom[c.id];
      btn.disabled = busy();
      const isWin = (phase === 'REVEAL' || phase === 'PAYOUT') && winningClub === c.id;
      btn.classList.toggle('win-cell-glow', isWin);
      $('slot_' + c.id).innerHTML = chipStackHtml(bets[c.id] || 0, cur);
    });
  }

  function renderHeader() {
    const cur = state.currency;
    const isOro = cur === 'oro';
    root.className = 'clubes-root ' + (isOro ? 'mode-oro' : 'mode-creditos');
    el.btnOro.className = 'curr-btn' + (isOro ? ' active-oro' : '');
    el.btnCreditos.className = 'curr-btn' + (!isOro ? ' active-creditos' : '');
    el.btnOro.disabled = busy();
    el.btnCreditos.disabled = busy();
    el.balanceIcon.innerHTML = currencySvg(cur, 15);
    el.balanceVal.textContent = fmtAmt(cur, availableBalance(cur));
    el.btnMute.innerHTML = state.muted
      ? `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#fda4af" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><line x1="23" y1="9" x2="17" y2="15"></line><line x1="17" y1="9" x2="23" y2="15"></line></svg>`
      : `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon><path d="M19.07 4.93a10 10 0 0 1 0 14.14"></path><path d="M15.54 8.46a5 5 0 0 1 0 7.07"></path></svg>`;
  }

  function renderDock() {
    const cur = state.currency;
    const spinning = busy();
    const bal = availableBalance(cur);
    const tot = totalBetOf(bets);
    el.chipsTray.innerHTML = CHIP_SETS[cur].map((v, idx) => {
      const sel = state.chipIdx === idx;
      const dim = !sel && bal < v;
      return `<button type="button" class="chip-btn${sel ? ' selected' : ''}${dim ? ' dimmed' : ''}" data-chip="${idx}" ${spinning ? 'disabled' : ''} aria-label="Ficha ${chipLabel(cur, v)}">${chipSvg(chipLabel(cur, v), idx, 38)}</button>`;
    }).join('');
    el.wagerIcon.innerHTML = currencySvg(cur, 14);
    el.wagerVal.textContent = fmtAmt(cur, tot);
    el.btnClear.disabled = spinning || tot === 0;
    el.btnRepeat.disabled = spinning || !lastRoundBets || totalBetOf(lastRoundBets) === 0;
    el.btnSpin.disabled = spinning || tot === 0;
    el.btnSpin.textContent = spinning ? 'Girando...' : '¡GIRAR!';
  }

  function renderAll() {
    renderHeader();
    renderHistory();
    renderTrackHighlight();
    renderPockets();
    renderDock();
    saveState();
  }

  function leavePayout() {
    phase = 'BETTING';
    winningClub = null;
    el.winOverlay.classList.add('hidden');
    el.missBanner.classList.add('hidden');
  }

  function switchCurrency(next) {
    if (next === state.currency || busy()) return;
    bets = {};
    phase = 'BETTING';
    winningClub = null;
    el.winOverlay.classList.add('hidden');
    el.missBanner.classList.add('hidden');
    state.currency = next;
    sound.chip(1);
    renderAll();
  }

  function placeChip(clubId) {
    if (busy()) return;
    if (phase === 'PAYOUT') leavePayout();
    const cur = state.currency;
    const chip = CHIP_SETS[cur][state.chipIdx];
    if (availableBalance(cur) < chip) {
      showToast('Saldo insuficiente · Usa la Caja para recargar');
      return;
    }
    bets[clubId] = (bets[clubId] || 0) + chip;
    sound.chip(state.chipIdx);
    renderAll();
  }

  function removeChip(clubId) {
    if (busy() || phase === 'PAYOUT') return;
    const cur = bets[clubId] || 0;
    if (cur <= 0) return;
    const ref = Math.min(cur, CHIP_SETS[state.currency][state.chipIdx]);
    if (cur - ref <= 0) delete bets[clubId];
    else bets[clubId] = cur - ref;
    sound.clear();
    renderAll();
  }

  function repeatBets() {
    if (busy() || !lastRoundBets) return;
    const need = totalBetOf(lastRoundBets);
    const cur = state.currency;
    if (balanceOf(cur) < need) { showToast(`Necesitas ${fmtAmt(cur, need)} para repetir`); return; }
    if (phase === 'PAYOUT') leavePayout();
    bets = { ...lastRoundBets };
    sound.chip(2);
    renderAll();
  }

  // Oro: 70 % de rondas ganables (la mesa paga a quien apostó). Créditos: pesos del tablero original,
  // que dejan una ventaja fija para la casa (≈1.5 % en cada club).
  function weightedClub(ids) {
    const weights = ids.map((id) => 1 / CLUB_MAP[id].multiplier);
    const sum = weights.reduce((a, b) => a + b, 0);
    let r = cryptoRand() * sum;
    for (let i = 0; i < ids.length; i++) {
      r -= weights[i];
      if (r <= 0) return ids[i];
    }
    return ids[ids.length - 1];
  }
  const CREDIT_HOUSE_DIVERT = 0.1;
  function pickStop(spots, cur) {
    let clubId;
    if (cur === 'oro') {
      const betIds = CLUBS.filter((c) => (spots[c.id] || 0) > 0).map((c) => c.id);
      const otherIds = CLUBS.filter((c) => !((spots[c.id] || 0) > 0)).map((c) => c.id);
      const wantWin = Math.random() < winRateFor('coins');
      const pool = wantWin ? (betIds.length ? betIds : otherIds) : (otherIds.length ? otherIds : betIds);
      clubId = weightedClub(pool);
    } else {
      // Créditos: el tablero paga por multiplicador; un 10 % de los aciertos se desvía
      // a un club sin apuesta (si existe), así la casa conserva ventaja en cada club.
      clubId = weightedClub(CLUBS.map((c) => c.id));
      const bettedIds = CLUBS.filter((c) => (spots[c.id] || 0) > 0).map((c) => c.id);
      const freeIds = CLUBS.filter((c) => !((spots[c.id] || 0) > 0)).map((c) => c.id);
      if (bettedIds.includes(clubId) && freeIds.length && Math.random() < CREDIT_HOUSE_DIVERT) {
        clubId = freeIds[Math.floor(cryptoRand() * freeIds.length)];
      }
    }
    const matches = TRACK_TILES.map((t, idx) => ({ ...t, idx })).filter((t) => t.clubId === clubId);
    const pick = matches[Math.min(Math.floor(cryptoRand() * matches.length), matches.length - 1)];
    return { clubId, tileIndex: pick.idx };
  }

  async function startSpin() {
    if (busy()) return;
    if (phase === 'PAYOUT') leavePayout();
    const cur = state.currency;
    const tot = totalBetOf(bets);
    if (tot <= 0) { showToast('Coloca al menos una ficha en un club para girar'); return; }
    if (tot > balanceOf(cur)) { showToast('Saldo insuficiente para esta apuesta'); return; }

    clearTimers();
    phase = 'CLOSING';
    renderAll();
    let roundId = null;
    try {
      roundId = await latestRef.current.onStartRound({
        betKind: cur === 'oro' ? 'coins' : 'cash',
        stakeAmount: tot,
        summary: `Clubes VIP · ${fmtAmt(cur, tot)}`,
      });
    } catch {
      roundId = null;
    }
    if (!roundId) {
      phase = 'BETTING';
      renderAll();
      return;
    }

    const lockedBets = { ...bets };
    lastRoundBets = lockedBets;
    const { clubId, tileIndex } = pickStop(lockedBets, cur);
    winningClub = clubId;
    renderAll();
    el.stopRibbonWrap.classList.remove('hidden');
    sound.stopBet();

    const t1 = setTimeout(() => {
      el.stopRibbonWrap.classList.add('hidden');
      phase = 'SPINNING';

      const startPos = activeTile;
      const delta = (tileIndex - startPos + TRACK_LEN) % TRACK_LEN;
      const totalSteps = TRACK_LEN * 2 + (delta === 0 ? TRACK_LEN : delta);
      let step = 0;

      function nextTile() {
        step += 1;
        activeTile = (startPos + step) % TRACK_LEN;
        const p1 = (activeTile - 1 + TRACK_LEN) % TRACK_LEN;
        const p2 = (activeTile - 2 + TRACK_LEN) % TRACK_LEN;
        trailTiles = step < totalSteps ? (step >= 2 ? [p1, p2] : [p1]) : [];
        renderTrackHighlight();

        const prog = step / totalSteps;
        sound.step(step, prog);

        if (step < totalSteps) {
          let d = 40;
          if (step <= 5) d = 112 - step * 14;
          else if (prog > 0.72) d = Math.round(42 + Math.pow((prog - 0.72) / 0.28, 2.35) * 310);
          timers.push(setTimeout(nextTile, d));
        } else {
          phase = 'REVEAL';
          renderTrackHighlight();
          renderPockets();
          const spec = CLUB_MAP[clubId];
          el.floodlights.classList.remove('hidden');
          el.revealShield.style.boxShadow = `0 12px 0 #070d1f, 0 0 46px ${spec.glow}, inset 0 2px 2px rgba(255,255,255,0.45)`;
          el.revealShield.innerHTML = crestSvg(clubId, 118);
          el.revealName.textContent = spec.name;
          el.revealMult.textContent = '×' + spec.multiplier;
          el.revealOverlay.classList.remove('hidden');
          sound.reveal();

          // Liquidación: no se cancela si el jugador sale; el saldo se acredita en el servidor.
          setTimeout(() => {
            el.floodlights.classList.add('hidden');
            el.revealOverlay.classList.add('hidden');

            const winBet = lockedBets[clubId] || 0;
            let payout = winBet > 0 ? Math.round(winBet * spec.multiplier) : 0;
            if (cur === 'creditos') payout = Math.floor(payout / 10) * 10;
            const net = payout - tot;

            phase = 'PAYOUT';
            state.history = [...state.history, clubId].slice(-20);

            if (payout > 0) {
              const isJackpot = spec.multiplier >= 20;
              const isBig = spec.multiplier >= 10 || payout >= tot * 4;
              triggerBurst(cur, isJackpot ? 'jackpot' : isBig ? 'big' : 'small');
              sound.win(isBig);
              if (isBig) setTimeout(() => triggerBurst(cur, 'big'), 480);

              el.winMedallion.innerHTML = crestSvg(clubId, 60);
              el.winClubText.textContent = `¡Ganó ${spec.name}!`;
              el.winMultPill.textContent = '×' + spec.multiplier;
              el.winCurrIcon.innerHTML = currencySvg(cur, 36);
              el.winBetVal.textContent = fmtAmt(cur, tot);
              el.winNetVal.textContent = (net >= 0 ? '+' : '') + fmtAmt(cur, net);
              el.winOverlay.classList.remove('hidden');
              rollWinCounter(payout);
            } else {
              sound.miss();
              el.missIconBox.innerHTML = crestSvg(clubId, 34);
              el.missClubName.innerHTML = `${spec.name} <span style="font-family:var(--font-mono);color:#fde68a;">×${spec.multiplier}</span>`;
              el.missBanner.classList.remove('hidden');
            }

            renderAll();

            Promise.resolve(
              latestRef.current.onSettleRound({
                roundId,
                betKind: cur === 'oro' ? 'coins' : 'cash',
                stakeAmount: tot,
                outcome: payout > 0 ? 'won' : 'lost',
                multiplierBps: payout > 0 ? Math.round((payout / tot) * 100) : 0,
                payoutAmount: payout,
                coinReward: 0,
                summary: `Clubes VIP · ${spec.name} · ${payout > 0 ? 'ganó' : 'perdió'}`,
              })
            ).catch(() => showToast('No se pudo registrar el resultado'));

            // Sin premio, la mesa se limpia y puedes volver a apostar sin esperar.
            setTimeout(() => {
              if (phase === 'PAYOUT') { bets = {}; renderPockets(); renderDock(); }
            }, 1550);
            setTimeout(() => {
              if (phase === 'PAYOUT') {
                el.winOverlay.classList.add('hidden');
                el.missBanner.classList.add('hidden');
              }
            }, 3400);
          }, 1350);
        }
      }
      nextTile();
    }, 660);
    timers.push(t1);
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

  el.btnTrend.addEventListener('click', () => { renderTrendModal(); el.trendOverlay.classList.remove('hidden'); });
  el.btnCloseTrend.addEventListener('click', () => el.trendOverlay.classList.add('hidden'));
  el.trendOverlay.addEventListener('click', (e) => { if (e.target === el.trendOverlay) el.trendOverlay.classList.add('hidden'); });

  el.btnRules.addEventListener('click', () => el.rulesOverlay.classList.remove('hidden'));
  el.btnCloseRules.addEventListener('click', () => el.rulesOverlay.classList.add('hidden'));
  el.btnRulesOk.addEventListener('click', () => el.rulesOverlay.classList.add('hidden'));
  el.rulesOverlay.addEventListener('click', (e) => { if (e.target === el.rulesOverlay) el.rulesOverlay.classList.add('hidden'); });

  el.winOverlay.addEventListener('click', () => el.winOverlay.classList.add('hidden'));
  el.missBanner.addEventListener('click', () => el.missBanner.classList.add('hidden'));

  el.pitchGrid.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-club]');
    if (btn) placeChip(btn.getAttribute('data-club'));
  });
  el.pitchGrid.addEventListener('contextmenu', (e) => {
    const btn = e.target.closest('[data-club]');
    if (btn) { e.preventDefault(); removeChip(btn.getAttribute('data-club')); }
  });

  el.chipsTray.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chip]');
    if (!btn || busy()) return;
    state.chipIdx = Number(btn.getAttribute('data-chip'));
    sound.chip(state.chipIdx);
    renderDock();
    saveState();
  });

  el.btnClear.addEventListener('click', () => {
    if (totalBetOf(bets) === 0 || busy()) return;
    if (phase === 'PAYOUT') leavePayout();
    bets = {};
    sound.clear();
    renderAll();
  });
  el.btnRepeat.addEventListener('click', repeatBets);
  el.btnSpin.addEventListener('click', () => startSpin());

  function onKeyDown(e) {
    if (e.key === 'Escape') {
      el.trendOverlay.classList.add('hidden');
      el.rulesOverlay.classList.add('hidden');
      return;
    }
    if ((e.code === 'Space' || e.key === 'Enter') && !e.repeat) {
      if (document.activeElement && document.activeElement.tagName === 'BUTTON') return;
      if (!busy() && totalBetOf(bets) > 0) {
        e.preventDefault();
        startSpin();
      }
    }
  }
  window.addEventListener('keydown', onKeyDown);

  initBoardDom();
  renderAll();

  apiRef.current = { refresh: () => renderAll() };

  return () => {
    if (toastTimer) clearTimeout(toastTimer);
    window.removeEventListener('keydown', onKeyDown);
    apiRef.current = null;
  };
}
