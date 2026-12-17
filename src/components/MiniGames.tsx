import { GameSymbol } from './GameSymbol';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Flame, RotateCw, Zap } from 'lucide-react';
import { IMPERIUM_ART } from './imperiumArt';
import { UserAccount } from '../types';
import { sound } from '../utils/sound';
import { formatCoins, formatCreditsLabel } from '../utils/storage';
import {
  CHEST_PRIZES,
  FISH,
  MiniGameId,
  MiniOutcome,
  SLOT_SYMBOLS,
  SLOT_TRIPLE_TABLE,
  SLOT_TWO_CHERRIES_MULT,
  castFishing,
  CRUZ_TIERS,
  cruzTier,
  flipCoin,
  openChest,
  TICKET_SYMBOLS,
  TicketSym,
  scratchTicket,
  spinSlots,
} from '../utils/miniOutcomes';
import { RASCA_ART } from './rascaArt';
import { CRUZ_ART } from './cruzArt';
import { WinCelebration, WinCelebrationData } from './WinCelebration';

type Currency = 'coins' | 'cash';

export interface MiniGameDef {
  id: MiniGameId;
  title: string;
  emoji: string;
  tagline: string;
  accent: string; // color principal
}

export const MINI_GAMES: MiniGameDef[] = [
  { id: 'slots', title: 'Tragamonedas', emoji: '🎰', tagline: 'Tres carretes', accent: '#f472b6' },
  { id: 'scratch', title: 'Rasca y Gana', emoji: '🎟️', tagline: 'Tres casillas iguales', accent: '#a3e635' },
  { id: 'coinflip', title: 'Cara o Cruz', emoji: '🪙', tagline: 'Adivina el lado', accent: '#fbbf24' },
  { id: 'fishing', title: 'Pesca Dorada', emoji: '🎣', tagline: 'Lanza el anzuelo', accent: '#38bdf8' },
  { id: 'chest', title: 'Cofres', emoji: '🧰', tagline: 'Elige un cofre', accent: '#fb923c' },
];

interface MiniGameProps {
  game: MiniGameId;
  user: UserAccount;
  onGoBack: () => void;
  onGoWallet: () => void;
  onStartRound: (params: { betKind: Currency; stakeAmount: number; summary: string }) => Promise<string | null>;
  onSettleRound: (params: {
    roundId: string;
    betKind: Currency;
    stakeAmount: number;
    outcome: 'won' | 'lost';
    multiplierBps: number;
    payoutAmount: number;
    coinReward?: number;
    summary: string;
  }) => Promise<void>;
  onToast: (msg: string) => void;
}

const COIN_STAKES = [10, 25, 50, 100];
const SCRATCH_COIN_STAKES = [10, 25, 50, 100, 250];
const CASH_STAKES_CENTS = [10, 20, 50, 100, 200, 500];

type Phase = 'idle' | 'playing' | 'result';

interface ScratchCellApi {
  autoScratch: (ms: number) => Promise<void>;
  clearAll: () => void;
}

const FOIL_W = 240;

// Una casilla con capa plateada que se raspa con el dedo o el mouse.
const ScratchCell: React.FC<{
  symbol: string;
  win: boolean;
  active: boolean;
  onCleared: () => void;
  register: (api: ScratchCellApi | null) => void;
}> = ({ symbol, win, active, onCleared, register }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [cleared, setCleared] = useState(false);
  const [near, setNear] = useState(false);
  const clearedRef = useRef(false);
  const drawingRef = useRef(false);
  const lastRef = useRef<{ x: number; y: number } | null>(null);
  const lastCheckRef = useRef(0);
  const onClearedRef = useRef(onCleared);
  const activeRef = useRef(active);
  onClearedRef.current = onCleared;
  activeRef.current = active;

  const paint = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return;
    const w = c.width;
    const h = c.height;
    ctx.globalCompositeOperation = 'source-over';
    const g = ctx.createLinearGradient(0, 0, w, h);
    g.addColorStop(0, '#f1f5f9');
    g.addColorStop(0.3, '#94a3b8');
    g.addColorStop(0.55, '#e2e8f0');
    g.addColorStop(0.8, '#94a3b8');
    g.addColorStop(1, '#cbd5e1');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = 'rgba(255,255,255,0.35)';
    ctx.lineWidth = 7;
    for (let x = -h; x < w; x += 22) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h, h);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(30,41,59,0.6)';
    ctx.font = 'bold 24px system-ui, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('RASCA', w / 2, h / 2);
  };

  const scratchLine = (a: { x: number; y: number }, b: { x: number; y: number }) => {
    const ctx = canvasRef.current?.getContext('2d');
    if (!ctx) return;
    ctx.globalCompositeOperation = 'destination-out';
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.lineWidth = FOIL_W * 0.17;
    ctx.strokeStyle = '#000';
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  };

  // Fracción de la capa que ya se raspó (muestreo para no leer todos los píxeles).
  const clearedFraction = () => {
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (!c || !ctx) return 0;
    const d = ctx.getImageData(0, 0, c.width, c.height).data;
    let open = 0;
    let total = 0;
    for (let p = 3; p < d.length; p += 16) {
      total += 1;
      if (d[p] < 128) open += 1;
    }
    return total ? open / total : 0;
  };

  const clearAll = () => {
    if (clearedRef.current) return;
    const c = canvasRef.current;
    const ctx = c?.getContext('2d');
    if (c && ctx) {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, c.width, c.height);
    }
    clearedRef.current = true;
    setCleared(true);
    sound.playChatPop();
    onClearedRef.current();
  };

  const checkProgress = () => {
    const f = clearedFraction();
    if (f >= 0.3) setNear(true);
    if (f >= 0.5) clearAll();
  };

  const toCanvas = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const c = canvasRef.current!;
    const r = c.getBoundingClientRect();
    return { x: ((e.clientX - r.left) * c.width) / r.width, y: ((e.clientY - r.top) * c.height) / r.height };
  };

  useEffect(() => {
    paint();
    register({
      autoScratch: (ms) =>
        new Promise<void>((resolve) => {
          const c = canvasRef.current;
          if (!c || clearedRef.current) {
            resolve();
            return;
          }
          const start = performance.now();
          let last: { x: number; y: number } | null = null;
          const frame = (now: number) => {
            if (clearedRef.current) {
              resolve();
              return;
            }
            const t = Math.min(1, (now - start) / ms);
            // Zigzag de arriba abajo, como una mano raspando.
            const tri = 1 - Math.abs(2 * ((t * 6) % 1) - 1);
            const p = { x: c.width * (0.12 + 0.76 * tri), y: c.height * (0.1 + 0.8 * t) };
            scratchLine(last ?? p, p);
            last = p;
            if (t >= 1) {
              clearAll();
              resolve();
            } else {
              requestAnimationFrame(frame);
            }
          };
          requestAnimationFrame(frame);
        }),
      clearAll: () => clearAll(),
    });
    return () => register(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className={`hcr-cell ${win && cleared ? 'hcr-cell-win' : ''} ${near && !cleared ? 'animate-pulse' : ''}`}
    >
      <div className="flex h-full w-full items-center justify-center">
        <span className="hcr-art" dangerouslySetInnerHTML={{ __html: RASCA_ART[symbol] ?? '' }} />
      </div>
      <canvas
        ref={canvasRef}
        width={FOIL_W}
        height={FOIL_W}
        onPointerDown={(e) => {
          if (!activeRef.current || clearedRef.current) return;
          drawingRef.current = true;
          e.currentTarget.setPointerCapture(e.pointerId);
          const p = toCanvas(e);
          lastRef.current = p;
          scratchLine(p, p);
        }}
        onPointerMove={(e) => {
          if (!drawingRef.current || !lastRef.current) return;
          const p = toCanvas(e);
          scratchLine(lastRef.current, p);
          lastRef.current = p;
          const now = Date.now();
          if (now - lastCheckRef.current > 120) {
            lastCheckRef.current = now;
            checkProgress();
          }
        }}
        onPointerUp={() => {
          drawingRef.current = false;
          lastRef.current = null;
          checkProgress();
        }}
        onPointerCancel={() => {
          drawingRef.current = false;
          lastRef.current = null;
        }}
        className={`absolute inset-0 h-full w-full touch-none transition-opacity duration-300 ${
          cleared ? 'pointer-events-none opacity-0' : active ? 'cursor-crosshair' : ''
        }`}
      />
    </div>
  );
};

const CRUZ_CSS = `
.hcc-root { color: #fff; }
.hcc-card { position: relative; border-radius: 24px; border: 1.5px solid rgba(245,195,66,.35); padding: 14px 16px 16px;
  background: radial-gradient(circle at 50% 38%, rgba(245,195,66,.14), transparent 62%), linear-gradient(#17130b, #0b0a10);
  box-shadow: 0 18px 40px rgba(0,0,0,.5); }
.hcc-top { display: flex; justify-content: space-between; align-items: center; gap: 8px; flex-wrap: wrap; font-size: 13px;
  color: rgba(255,255,255,.65); padding-bottom: 10px; border-bottom: 1px solid rgba(255,255,255,.08); }
.hcc-mult { color: #fcd34d; font-weight: 900; font-variant-numeric: tabular-nums; }
.hcc-tier { font-style: normal; font-size: 11px; font-weight: 800; color: #fde68a; margin-left: 4px; }
.hcc-top b { color: #fff; font-weight: 900; }
.hcc-stage { height: 220px; display: flex; align-items: center; justify-content: center; perspective: 900px; cursor: pointer; user-select: none; }
.hcc-coin { position: relative; width: 196px; height: 196px; transform-style: preserve-3d; filter: drop-shadow(0 16px 22px rgba(0,0,0,.55)); }
.hcc-face { position: absolute; inset: 0; border-radius: 50%; backface-visibility: hidden; -webkit-backface-visibility: hidden; }
.hcc-face svg { width: 100%; height: 100%; display: block; }
.hcc-back { transform: rotateY(180deg); }
.hcc-choice { text-align: center; font-size: 15px; font-weight: 800; margin: 2px 0 0; }
.hcc-choice b { color: #fcd34d; font-weight: 900; }
.hcc-hint { text-align: center; font-size: 12px; color: rgba(255,255,255,.55); margin: 4px 0 10px; }
.hcc-history { display: flex; align-items: center; justify-content: space-between; gap: 8px; padding-top: 10px; border-top: 1px solid rgba(255,255,255,.08);
  font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.5); }
.hcc-dots { display: flex; gap: 5px; align-items: center; letter-spacing: 0; text-transform: none; }
.hcc-dot { width: 22px; height: 22px; border-radius: 999px; display: inline-flex; align-items: center; justify-content: center; font-size: 10px; font-weight: 900; }
.hcc-dot-win { background: #22c55e; color: #052e16; }
.hcc-dot-lose { background: rgba(255,255,255,.12); color: rgba(255,255,255,.6); }
.hcc-panel { margin-top: 12px; border-radius: 22px; border: 1px solid rgba(255,255,255,.08); background: rgba(0,0,0,.35); overflow: hidden; }
.hcc-tabs { display: grid; grid-template-columns: 1fr 1fr; background: rgba(0,0,0,.4); padding: 6px; gap: 6px; }
.hcc-tab { min-height: 40px; border-radius: 14px; font-size: 14px; font-weight: 800; color: rgba(255,255,255,.45); cursor: pointer; }
.hcc-tab-on { background: rgba(255,255,255,.1); color: #fff; }
.hcc-body { padding: 14px; display: grid; gap: 12px; }
.hcc-label { display: flex; justify-content: space-between; align-items: center; font-size: 11px; font-weight: 800; letter-spacing: .14em; text-transform: uppercase; color: rgba(255,255,255,.5); }
.hcc-label b { font-family: ui-monospace, monospace; letter-spacing: 0; color: #fde68a; text-transform: none; font-size: 12px; }
.hcc-picks { display: grid; grid-template-columns: 1fr 1fr; gap: 8px; padding: 6px; border-radius: 18px; background: rgba(255,255,255,.04); }
.hcc-pick { display: flex; align-items: center; gap: 10px; padding: 10px 12px; border-radius: 14px; border: 1.5px solid transparent; color: rgba(255,255,255,.6); text-align: left; cursor: pointer; }
.hcc-pick-on { border-color: rgba(245,195,66,.7); background: rgba(245,195,66,.08); color: #fff; }
.hcc-pick-name { display: block; font-size: 15px; font-weight: 900; }
.hcc-pick-sub { display: block; font-size: 11px; opacity: .65; }
.hcc-pick svg { width: 26px; height: 26px; flex: none; }
.hcc-chips { display: grid; grid-template-columns: repeat(4, 1fr); gap: 8px; }
.hcc-chip { min-height: 42px; border-radius: 12px; background: rgba(255,255,255,.06); color: rgba(255,255,255,.85); font-weight: 900; display: flex; align-items: center; justify-content: center; gap: 6px; font-variant-numeric: tabular-nums; cursor: pointer; }
.hcc-chip svg { width: 15px; height: 15px; flex: none; }
.hcc-chip-on { background: linear-gradient(#ffe89e, #f5c342 60%, #d99a1e); color: #2a1b00; box-shadow: 0 0 16px rgba(251,191,36,.35); }
.hcc-grid3 { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; }
.hcc-opt { min-height: 38px; border-radius: 12px; background: rgba(255,255,255,.05); color: rgba(255,255,255,.7); font-family: ui-monospace, monospace; font-weight: 800; cursor: pointer; }
.hcc-opt-on { background: rgba(245,195,66,.16); color: #fde68a; box-shadow: inset 0 0 0 1.5px rgba(245,195,66,.55); }
.hcc-main { height: 52px; width: 100%; border-radius: 16px; background: linear-gradient(#ffe89e, #f5c342 55%, #b8760b); color: #2a1b00;
  font-weight: 900; font-size: 15px; display: flex; align-items: center; justify-content: center; gap: 8px; box-shadow: 0 5px 0 #7a4f08; cursor: pointer; }
.hcc-main svg { width: 16px; height: 16px; flex: none; }
.hcc-main:disabled { opacity: .4; cursor: not-allowed; }
.hcc-status { text-align: center; font-size: 12px; color: rgba(255,255,255,.6); margin: 0; min-height: 16px; }
`;

const RASCA_CSS = `
.hcr-root{width:100%;max-width:560px;margin:0 auto;color:#f5f0e6;font-family:'Plus Jakarta Sans',system-ui,sans-serif;display:flex;flex-direction:column;gap:12px}
.hcr-ticket{border-radius:20px;border:1px solid #6b4f1d;background:linear-gradient(180deg,#1b1408,#0c0904);padding:14px;box-shadow:0 14px 34px rgba(0,0,0,.6)}
.hcr-head{display:flex;align-items:center;justify-content:space-between;gap:8px;font-size:13px;color:#c9b48a}
.hcr-edition{font-weight:800;color:#fde68a}
.hcr-serial{font-family:'JetBrains Mono',monospace;font-size:12px;color:#a8946a}
.hcr-board{margin-top:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;padding:12px;border-radius:16px;border:1px solid #4a3714;background:#0a0703}
.hcr-cell{position:relative;aspect-ratio:1/1;border-radius:16px;overflow:hidden;background:#fff;border:3px solid #cbd5e1;box-shadow:inset 0 2px 6px rgba(255,255,255,.7),0 8px 16px rgba(0,0,0,.45);transition:box-shadow .3s,border-color .3s}
.hcr-cell-win{border-color:#fde047;box-shadow:0 0 22px rgba(253,224,71,.85)}
.hcr-art{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;padding:12%}
.hcr-art svg{width:100%;height:100%;filter:drop-shadow(0 3px 4px rgba(0,0,0,.35))}
.hcr-hint{margin:12px 0 0;text-align:center;font-size:13px;color:#b9a47a;min-height:2.4em}
.hcr-bar{border-radius:20px;border:1px solid #6b4f1d;background:linear-gradient(180deg,#1b1408,#0c0904);padding:14px;display:flex;flex-direction:column;gap:10px}
.hcr-main{width:100%;min-height:54px;border-radius:14px;border:0;font-weight:800;font-size:16px;color:#120c04;background:linear-gradient(180deg,#f0c76e,#c78f32 55%,#8f5e16);box-shadow:0 12px 30px rgba(202,138,4,.3),inset 0 1px 1px rgba(255,250,220,.65);cursor:pointer}
.hcr-main:active:not(:disabled){transform:translateY(2px)}
.hcr-main:disabled{opacity:.5;cursor:not-allowed}
.hcr-label{display:flex;justify-content:space-between;font-size:13px;color:#c9b48a;margin-top:4px}
.hcr-chips{display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:6px;border-radius:14px;background:#050301;border:1px solid #3a2a10}
.hcr-chip{min-height:40px;border-radius:10px;font-weight:700;font-size:13px;color:#d6c39a;background:transparent;border:0;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px}
.hcr-chip-on{background:linear-gradient(180deg,#f0c76e,#b97d26);color:#2a1a02}
.hcr-chip:disabled{opacity:.4;cursor:not-allowed}
.hcr-coin{width:18px;height:18px;display:inline-block}
.hcr-coin svg{width:100%;height:100%}
.hcr-grid3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hcr-opt{min-height:44px;border-radius:12px;background:#140c05;border:1px solid #3a2a10;color:#e7d6ae;font-weight:700;font-size:14px;cursor:pointer}
.hcr-opt-on{background:linear-gradient(180deg,#ffd45c,#e0a436);color:#2a1a02;border-color:#ffd45c}
.hcr-opt:disabled{opacity:.4;cursor:not-allowed}
.hcr-status{margin:0;text-align:center;font-size:13px;font-weight:700;color:#fde68a;min-height:1.3em}
@media(max-width:380px){.hcr-chip{font-size:11px}}
`;

// Cada símbolo del tragamonedas usa su ilustración del diseño Imperium.
const SLOT_ART_BY_ID: Record<string, string> = {
  siete: 'Siete Imperial VII',
  diamante: 'Águila Imperial Wild',
  cereza: 'Corona de Laurel Bonus',
  campana: 'Casco de Centurión',
  estrella: 'Aureus de Oro',
};

const ImpSymbol: React.FC<{ emoji: string }> = ({ emoji }) => {
  const id = SLOT_SYMBOLS.find((x) => x.emoji === emoji)?.id;
  const name = id ? SLOT_ART_BY_ID[id] : undefined;
  const svg = name ? IMPERIUM_ART[name] : undefined;
  if (!svg) return <GameSymbol symbol={emoji} size={64} />;
  return <span className="hcs-art" dangerouslySetInnerHTML={{ __html: svg }} />;
};

const SLOT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Lobster&display=swap');
.hcs-root{--cell-h:84px;width:100%;max-width:560px;margin:0 auto;color:#f7eedd;user-select:none;-webkit-user-select:none;font-family:system-ui,sans-serif}
.hcs-tiles{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;padding:10px 12px;border-radius:12px;border:1px solid rgba(120,69,18,.7);background:rgba(26,13,5,.92);text-align:center;margin-bottom:14px}
.hcs-tile{border-left:1px solid rgba(110,63,16,.45)}
.hcs-tile:first-child{border-left:none}
.hcs-tile-l{font-size:11px;font-weight:600;color:#e6cca4}
.hcs-tile-v{font-size:14px;font-weight:900;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hcs-arch{position:relative;width:90%;margin:0 auto -6px;padding:12px 10px 0;border-radius:999px 999px 0 0;background:linear-gradient(#ffe38e 0%,#eab138 14%,#b77414 48%,#df9f2b 82%,#874d0a 100%);box-shadow:0 0 40px rgba(245,179,46,.22),inset 0 2px 2px #fffbe0b3;z-index:3}
.hcs-arch-in{position:relative;padding:18px 10px 12px;border-radius:999px 999px 0 0;border:4px solid #f8ca52;background:radial-gradient(ellipse at 50% 100%,#3a1f06 0%,#1d0d03 75%);overflow:hidden;text-align:center}
.hcs-arch-rays{position:absolute;inset:0;opacity:.2;background:repeating-conic-gradient(from 270deg at 50% 100%,#f8ca52 0 6deg,transparent 6deg 16deg);pointer-events:none}
.hcs-ruby{position:relative;display:block;font-family:'Lobster',cursive;font-size:40px;line-height:1;margin-bottom:-14px;transform:rotate(-3deg);color:#0000;background:linear-gradient(#ff7b7b 0%,#ef233c 44%,#a8081c 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 2px #4a030c) drop-shadow(0 4px 10px #000000b3)}
.hcs-gold{position:relative;margin:0;font-family:'Cinzel',serif;font-weight:900;font-size:54px;letter-spacing:.06em;line-height:1;color:#0000;background:linear-gradient(#fff9d6 0%,#f9d66b 24%,#c88416 52%,#f8cf5c 76%,#915509 100%);-webkit-background-clip:text;background-clip:text;filter:drop-shadow(0 2px #4d2804) drop-shadow(0 5px 8px #000000b8)}
.hcs-bulb{position:absolute;width:10px;height:10px;border-radius:50%;background:#fffbe6;animation:hcsChaseA 1.1s step-end infinite}
.hcs-bulb-b{animation-name:hcsChaseB}
@keyframes hcsChaseA{0%,49%{opacity:1;transform:scale(1.1);box-shadow:0 0 8px 3px #fff8ccf2,0 0 18px 5px #fbbf24bf}50%,to{opacity:.45;transform:scale(.88);box-shadow:0 0 3px 1px #f59e0b66}}
@keyframes hcsChaseB{0%,49%{opacity:.45;transform:scale(.88);box-shadow:0 0 3px 1px #f59e0b66}50%,to{opacity:1;transform:scale(1.1);box-shadow:0 0 8px 3px #fff8ccf2,0 0 18px 5px #fbbf24bf}}
.hcs-frame{position:relative;z-index:4;margin-top:-4px;padding:14px 14px 12px;border-radius:24px;border:2px solid #733d06;background:linear-gradient(#ffe38e 0%,#eab138 14%,#b77414 48%,#df9f2b 82%,#874d0a 100%);box-shadow:0 26px 65px #000000c7,0 0 50px #f5b32e38,inset 0 2px 2px #fffbe0b3,inset 0 -3px 6px #482204bf}
.hcs-frame-bulbs{position:absolute;inset:0;pointer-events:none;z-index:6}
.hcs-bezel{position:relative;padding:8px;border-radius:16px;border:2px solid #783f06;background:linear-gradient(#5a300a,#2b1404);box-shadow:inset 0 2px 6px #fff2b0}
.hcs-window{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;height:calc(var(--cell-h) * 3);padding:3px;border-radius:12px;overflow:hidden;background:#1a0b03;box-shadow:inset 0 8px 22px rgba(0,0,0,.95);cursor:pointer}
.hcs-reel{position:relative;height:100%;overflow:hidden;border-radius:6px;background:linear-gradient(#523306 0%,#9f6d13 10%,#dfa834 22%,#fce494 38%,#fff7d6 50%,#f7d678 64%,#d49928 80%,#8c5c0d 91%,#452904 100%)}
.hcs-reel::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:4;background:linear-gradient(#100802d6 0%,#1c0f046b 12%,#fffce824 36%,#fffff538 50%,#fff4c814 64%,#1c0f0473 88%,#100802e0 100%)}
.hcs-line{position:absolute;left:0;right:0;top:50%;height:2px;margin-top:-1px;background:rgba(239,68,68,.35);z-index:5;pointer-events:none}
.hcs-strip{position:absolute;top:0;left:0;width:100%;display:flex;flex-direction:column;align-items:center;animation:hcsSpin .28s linear infinite;filter:blur(1.2px)}
@keyframes hcsSpin{from{transform:translateY(0)}to{transform:translateY(-50%)}}
.hcs-cell{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 4px rgba(40,15,0,.55))}
.hcs-cell-stop{animation:hcsStop .4s ease-out}
@keyframes hcsStop{0%{transform:translateY(-16px);opacity:.3}60%{transform:translateY(4px);opacity:1}100%{transform:translateY(0)}}
.hcs-cell-win{animation:hcsWin .6s ease-in-out infinite}
@keyframes hcsWin{0%,to{filter:drop-shadow(0 0 8px #fde047b3);transform:scale(1)}50%{filter:drop-shadow(0 0 18px #fffacdfa);transform:scale(1.12)}}
.hcs-ptr{position:absolute;top:50%;transform:translateY(-50%);width:0;height:0;z-index:10;pointer-events:none;filter:drop-shadow(0 2px 4px rgba(0,0,0,.85))}
.hcs-ptr-l{left:-10px;border-top:12px solid transparent;border-bottom:12px solid transparent;border-left:18px solid #ef4444}
.hcs-ptr-r{right:-10px;border-top:12px solid transparent;border-bottom:12px solid transparent;border-right:18px solid #ef4444}
.hcs-led{position:relative;margin-top:14px;padding:12px 14px;border-radius:12px;border:2px solid #5c3610;background:linear-gradient(#2b2623,#171412 50%,#0f0d0c);box-shadow:inset 0 3px 10px rgba(0,0,0,.85),0 2px 0 rgba(255,215,120,.18);display:flex;align-items:center;justify-content:space-between;gap:8px}
.hcs-chev{display:flex;gap:6px;font-size:20px;font-weight:900;color:#fde07a}
.hcs-chev span{animation:hcsWave 1.1s ease-in-out infinite}
.hcs-chev span:nth-child(2){animation-delay:.2s}
.hcs-chev span:nth-child(3){animation-delay:.4s}
.hcs-chev-r{transform:scaleX(-1)}
@keyframes hcsWave{0%,to{opacity:.35}50%{opacity:1}}
.hcs-led-txt{font-weight:900;font-size:26px;letter-spacing:.09em;color:#fde07a;text-shadow:0 0 8px #fbbf24d9,0 0 18px #d977068c,0 2px #5c3004;white-space:nowrap}
.hcs-stats{margin-top:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hcs-stat{border-radius:10px;border:1px solid rgba(115,66,16,.7);background:rgba(18,8,3,.9);padding:8px;text-align:center}
.hcs-stat-l{font-size:11px;font-weight:500;color:#c9a87c}
.hcs-stat-v{margin-top:2px;font-size:14px;font-weight:700;color:#fef08a;font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hcs-spin{margin-top:12px;width:100%;min-height:58px;border-radius:14px;border:2px solid #fde68a;background:linear-gradient(#ef4444,#b91c1c);color:#fffbeb;font-size:20px;font-weight:900;letter-spacing:.08em;box-shadow:0 6px 20px rgba(185,28,28,.5),inset 0 2px 2px rgba(255,255,255,.35);cursor:pointer}
.hcs-spin:hover:not(:disabled){filter:brightness(1.1)}
.hcs-spin:active:not(:disabled){transform:scale(.98)}
.hcs-spin:disabled{opacity:.5;cursor:not-allowed}
.hcs-art{display:flex;width:90%;height:90%;align-items:center;justify-content:center}
.hcs-art svg{width:100%;height:100%;filter:drop-shadow(0 3px 4px rgba(40,15,0,.55))}
.hcs-actions{margin-top:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hcs-act{display:flex;align-items:center;justify-content:center;gap:6px;min-height:42px;padding:8px 10px;border-radius:10px;border:1px solid #804810;background:#241106;color:#f3dfb8;font-size:12px;font-weight:600;white-space:nowrap;cursor:pointer}
.hcs-act:hover:not(:disabled){background:#361b0a;color:#fff}
.hcs-act:disabled{opacity:.5;cursor:not-allowed}
.hcs-act-on{background:linear-gradient(#166534,#0d3d20);border-color:#4ade80;color:#bbf7d0}
.hcs-picker{margin-top:8px;display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.hcs-status{margin:10px 0 0;text-align:center;font-size:12px;font-weight:600;color:#d8be98;min-height:1.2em}
`;

const pct = (w: number, total: number) => {
  const v = (w / total) * 100;
  return v >= 10 ? `${Math.round(v)}%` : `${Math.round(v * 10) / 10}%`;
};

const MiniGuide: React.FC<{ game: MiniGameId; stake: number; currency: Currency }> = ({ game, stake, currency }) => {
  const money = (mult: number) => {
    const gross = Math.round(stake * mult);
    return currency === 'coins' ? `${formatCoins(gross)} 🪙` : formatCreditsLabel(gross);
  };
  const row = (left: string, right: string, odds?: string) => (
    <li key={left + right} className="flex items-center justify-between gap-3 rounded-xl bg-white/5 px-3 py-1.5 text-sm">
      <span className="font-bold text-white">{left}</span>
      <span className="text-right">
        <span className="font-black text-[#fde68a]">{right}</span>
        {odds && <span className="ml-2 text-xs text-white/50">{odds}</span>}
      </span>
    </li>
  );
  const stakeLabel = currency === 'coins' ? `${formatCoins(stake)} 🪙` : formatCreditsLabel(stake);
  const example = (mult: number, what: string) => (
    <p className="mt-3 text-xs text-white/60">
      Ejemplo: apuestas {stakeLabel} y {what} → ganas{' '}
      <b className="text-white">{mult > 0 ? money(mult) : 'nada'}</b>.
    </p>
  );

  let title = '';
  let steps: string[] = [];
  let rows: React.ReactNode[] = [];
  let footer: React.ReactNode = null;

  if (game === 'slots') {
    const total = SLOT_SYMBOLS.reduce((a, s) => a + s.w, 0);
    title = 'Tragamonedas';
    steps = ['Elige cuánto apostar.', 'Tira la palanca: salen tres carretes.', 'Gana con tres símbolos iguales o con dos cerezas.'];
    rows = [
      ...SLOT_SYMBOLS.map((sym) =>
        row(`${sym.emoji} ${sym.emoji} ${sym.emoji}`, `+${SLOT_TRIPLE_TABLE[sym.id]}×`, `prob. ${pct(Math.pow(sym.w / total, 3), 1)}`)
      ),
    ];
    const cherry = SLOT_SYMBOLS.find((x) => x.id === 'cereza')!;
    const pc = cherry.w / total;
    rows.push(row('🍒 🍒 + otro', `+${SLOT_TWO_CHERRIES_MULT}×`, `prob. ${pct(3 * pc * pc * (1 - pc), 1)}`));
    footer = example(SLOT_TRIPLE_TABLE.siete, 'salen 7️⃣ 7️⃣ 7️⃣');
  } else if (game === 'scratch') {
    title = 'Rasca y Gana';
    steps = ['Elige el valor del boleto.', 'Raspa las 3 casillas o usa Revelar todo.', 'Tres iguales o dos iguales pagan. El Comodín completa parejas.'];
    rows = Object.entries(TICKET_SYMBOLS).map(([, t]) =>
      row(t.name, `×${t.mult3}`, t.pair > 0 ? `pareja ×${t.pair}` : undefined)
    );
    footer = example(TICKET_SYMBOLS.SEVEN.mult3, 'salen tres Triple Siete');
  } else if (game === 'coinflip') {
    title = 'Cara o Cruz';
    steps = ['Elige cara o cruz.', 'Lanza la moneda: 50% de probabilidad.', 'Si aciertas, cobras el pago de tu racha.'];
    rows = CRUZ_TIERS.map((t) => row(t.label, `${t.mult}×`, t.minStreak > 1 ? `${t.minStreak}+ aciertos seguidos` : 'racha 0-2'));
    footer = example(CRUZ_TIERS[0].mult, 'aciertas sin racha');
  } else if (game === 'fishing') {
    const total = FISH.reduce((a, f) => a + f.w, 0);
    title = 'Pesca Dorada';
    steps = ['Elige cuánto apostar.', 'Lanza el anzuelo: sale algo del mar.', 'Cada pez paga distinto; "Nada" no paga.'];
    rows = FISH.map((f) =>
      f.mult > 0 ? row(`${f.emoji} ${f.name}`, `+${f.mult}×`, `prob. ${pct(f.w, total)}`) : row(`${f.emoji} Nada`, '0×', `prob. ${pct(f.w, total)}`)
    );
    footer = example(FISH[4].mult, 'sale un Cofre del mar');
  } else {
    const total = CHEST_PRIZES.reduce((a, c) => a + c.w, 0);
    title = 'Cofres';
    steps = ['Elige cuánto apostar.', 'Abre uno de los 5 cofres.', 'Cada cofre esconde un premio distinto.'];
    rows = [...CHEST_PRIZES]
      .sort((a, b) => b.mult - a.mult)
      .map((c) => row(c.mult > 0 ? `Premio ${c.mult}×` : 'Vacío', c.mult > 0 ? `+${c.mult}×` : '0×', `prob. ${pct(c.w, total)}`));
    footer = example(CHEST_PRIZES[3].mult, 'el cofre tiene premio 5×');
  }

  return (
    <div className="rounded-[20px] border border-white/15 bg-[#0f0c1c]/95 p-4 shadow-xl">
      <p className="mb-2 font-display text-base font-black text-white">📖 Cómo se juega · {title}</p>
      <ol className="mb-3 list-decimal space-y-1 pl-5 text-sm text-white/80">
        {steps.map((st) => (
          <li key={st}>{st}</li>
        ))}
      </ol>
      <p className="mb-1.5 text-xs font-black uppercase tracking-wider text-white/50">Cuánto pagas</p>
      <ul className="space-y-1.5">{rows}</ul>
      {footer}
    </div>
  );
};

export const MiniGame: React.FC<MiniGameProps> = ({
  game,
  user,
  onGoBack,
  onGoWallet,
  onStartRound,
  onSettleRound,
  onToast,
}) => {
  const def = MINI_GAMES.find((g) => g.id === game)!;
  const [currency, setCurrency] = useState<Currency>('coins');
  const [stake, setStake] = useState<number>(COIN_STAKES[1]);
  const [phase, setPhase] = useState<Phase>('idle');
  const [busy, setBusy] = useState(false);
  const [side, setSide] = useState<'cara' | 'cruz'>('cara');
  const [outcome, setOutcome] = useState<MiniOutcome | null>(null);
  const [shown, setShown] = useState<string[]>([]);
  const [revealed, setRevealed] = useState(0);
  const [chestData, setChestData] = useState<{ prizes: number[]; picked: number } | null>(null);
  const [fishName, setFishName] = useState<string>('');
  const [celebration, setCelebration] = useState<WinCelebrationData | null>(null);
  const [showGuide, setShowGuide] = useState(false);
  const [autoPick, setAutoPick] = useState(false);
  const [scratchWin, setScratchWin] = useState<number[]>([]);
  const [ticketSerial, setTicketSerial] = useState('');
  const scratchStreakRef = useRef(0);
  const lastWonRef = useRef(false);
  // Cara o cruz: racha (sube el pago), historial y rotación acumulada de la moneda.
  const cruzStreakRef = useRef(0);
  const [cruzStreak, setCruzStreak] = useState(0);
  const [cruzHistory, setCruzHistory] = useState<{ side: 'cara' | 'cruz'; won: boolean }[]>([]);
  const [cruzTab, setCruzTab] = useState<'manual' | 'auto'>('manual');
  const [cruzAutoCount, setCruzAutoCount] = useState<10 | 20 | 30>(10);
  const cruzSideRef = useRef<'cara' | 'cruz'>('cara');
  const coinRef = useRef<HTMLDivElement | null>(null);
  const coinRotRef = useRef(0);
  const [speed, setSpeed] = useState<1 | 1.5 | 2>(1);
  const [autoRunning, setAutoRunning] = useState(false);
  const [autoLeft, setAutoLeft] = useState(0);
  const [scratchRound, setScratchRound] = useState(0);
  const scratchApis = useRef<(ScratchCellApi | null)[]>([null, null, null]);
  const scratchDoneRef = useRef<Set<number>>(new Set());
  const scratchFinishRef = useRef<(() => void) | null>(null);
  const scratchIdleRef = useRef<number | null>(null);
  const autoRef = useRef(false);
  const speedRef = useRef<number>(1);
  const resolveRoundRef = useRef<(() => void) | null>(null);
  const playRef = useRef<() => Promise<boolean>>(async () => false);
  speedRef.current = speed;
  const timersRef = useRef<number[]>([]);
  const spinRef = useRef<number | null>(null);

  const stakes = currency === 'coins' ? (game === 'scratch' ? SCRATCH_COIN_STAKES : COIN_STAKES) : CASH_STAKES_CENTS;
  const balance = currency === 'coins' ? user.coins : user.balance;
  const cashPaused = currency === 'cash' && user.excludedUntil > Date.now();
  const canAfford = balance >= stake && !cashPaused;
  const isPlaying = phase === 'playing';

  useEffect(() => {
    setStake(currency === 'coins' ? COIN_STAKES[1] : CASH_STAKES_CENTS[1]);
  }, [currency]);

  useEffect(
    () => () => {
      autoRef.current = false;
      timersRef.current.forEach((t) => window.clearTimeout(t));
      if (spinRef.current) window.clearInterval(spinRef.current);
    },
    []
  );

  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, ms / speedRef.current);
    timersRef.current.push(t);
  };

  // La moneda da vueltas y cae en la cara del resultado (cara = 0°, cruz = 180° mod 360).
  const spinCoin = (result: 'cara' | 'cruz') => {
    const el = coinRef.current;
    const from = coinRotRef.current;
    const base = from - (((from % 360) + 360) % 360);
    const to = base + 1080 + (result === 'cruz' ? 180 : 0);
    coinRotRef.current = to;
    if (!el) return;
    el.style.transform = `rotateY(${to}deg)`;
    el.animate([{ transform: `rotateY(${from}deg)` }, { transform: `rotateY(${to}deg)` }], {
      duration: 950 / speedRef.current,
      easing: 'cubic-bezier(.2,.7,.2,1)',
    });
  };

  const finish = (result: MiniOutcome, summary: string, roundId: string) => {
    const mult = result.mult;
    const won = mult > 0;
    lastWonRef.current = won;
    if (game === 'scratch') scratchStreakRef.current = won ? scratchStreakRef.current + 1 : 0;
    if (game === 'coinflip') {
      cruzStreakRef.current = won ? cruzStreakRef.current + 1 : 0;
      setCruzStreak(cruzStreakRef.current);
      setCruzHistory((h) => [{ side: cruzSideRef.current, won }, ...h].slice(0, 12));
    }
    const gross = won ? Math.round(stake * mult) : 0;
    const payoutCents = currency === 'cash' ? gross : 0;
    const coinReward = currency === 'coins' ? gross : 0;
    setPhase('result');
    if (won) {
      sound.playWin();
      const amountLabel = currency === 'cash' ? formatCreditsLabel(gross) : `${formatCoins(gross)} 🪙`;
      if (!autoRef.current) setCelebration({
        id: Date.now(),
        amountLabel,
        currency,
        multiplierLabel: `${mult}×`,
        subtitle: def.title,
      });
    } else {
      sound.playChatPop();
    }
    void onSettleRound({
      roundId,
      betKind: currency,
      stakeAmount: stake,
      outcome: won ? 'won' : 'lost',
      multiplierBps: Math.round(mult * 100),
      payoutAmount: payoutCents,
      coinReward,
      summary,
    }).catch(() => undefined);
    // El resultado ya se muestra: se puede volver a apostar sin esperar a que se guarde.
    setBusy(false);
    resolveRoundRef.current?.();
    resolveRoundRef.current = null;
  };

  // --- Rasca y gana: la jugada se liquida cuando las tres casillas están descubiertas ---
  const completeScratch = () => {
    const f = scratchFinishRef.current;
    if (!f) return;
    scratchFinishRef.current = null;
    if (scratchIdleRef.current !== null) window.clearTimeout(scratchIdleRef.current);
    scratchIdleRef.current = null;
    f();
  };
  const onScratchCleared = (i: number) => {
    if (scratchDoneRef.current.has(i)) return;
    scratchDoneRef.current.add(i);
    setRevealed(scratchDoneRef.current.size);
    if (scratchDoneRef.current.size >= 3) completeScratch();
  };
  const revealAllScratch = () => {
    scratchApis.current.forEach((a) => a?.clearAll());
    completeScratch();
  };
  const autoScratchAll = async () => {
    for (let i = 0; i < 3; i++) {
      const api = scratchApis.current[i];
      if (!api) break;
      await api.autoScratch(900 / speedRef.current);
      await new Promise<void>((res) => {
        window.setTimeout(res, 200 / speedRef.current);
      });
    }
    completeScratch();
  };

  const play = async (): Promise<boolean> => {
    if (busy || isPlaying) return false;
    if (cashPaused) {
      onToast('Tus apuestas en Créditos están pausadas.');
      return false;
    }
    if (!canAfford) {
      onToast(currency === 'coins' ? 'No tienes suficiente oro.' : 'No tienes suficientes créditos.');
      return false;
    }
    setBusy(true);
    setCelebration(null);
    let roundId: string | null = null;
    try {
      roundId = await onStartRound({ betKind: currency, stakeAmount: stake, summary: `${def.title}` });
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'No se pudo iniciar la jugada.');
      setBusy(false);
      return false;
    }
    if (!roundId) {
      setBusy(false);
      return false;
    }

    // El resultado se decide al empezar, y la animación solo lo muestra.
    setPhase('playing');
    setRevealed(0);
    const roundDone = new Promise<void>((res) => {
      resolveRoundRef.current = res;
    });
    sound.playRouletteTick(40);

    if (game === 'slots') {
      const r = spinSlots();
      setOutcome(r.outcome);
      // Los carretes se detienen uno por uno; el resultado ya está decidido.
      const stopReel = (i: number) => {
        setShown((prev) => {
          const next = [...prev];
          next[i] = r.symbols[i];
          return next;
        });
        setRevealed(i + 1);
        sound.playRouletteTick(60);
      };
      later(700, () => stopReel(0));
      later(950, () => stopReel(1));
      later(1200, () => {
        stopReel(2);
        finish(r.outcome, `Tragamonedas · ${r.outcome.label}`, roundId!);
      });
    } else if (game === 'scratch') {
      const r = scratchTicket(scratchStreakRef.current);
      setOutcome(r.outcome);
      setShown(r.cells);
      setScratchWin(r.winIdx);
      setTicketSerial(`Nº ${100000 + Math.floor(Math.random() * 899999)}`);
      scratchDoneRef.current = new Set();
      scratchFinishRef.current = () => finish(r.outcome, `Rasca · ${r.outcome.label}`, roundId!);
      setScratchRound((n) => n + 1);
      if (autoRef.current) {
        // En automático la mano raspa sola, después de que se monten las casillas nuevas.
        window.setTimeout(() => void autoScratchAll(), 80);
      } else {
        // Si no raspas en 12 s, se destapa todo para no dejar la jugada colgada.
        scratchIdleRef.current = window.setTimeout(() => revealAllScratch(), 12000);
      }
    } else if (game === 'coinflip') {
      const r = flipCoin(side, cruzStreakRef.current);
      cruzSideRef.current = r.side;
      setOutcome(r.outcome);
      setShown([r.side]);
      spinCoin(r.side);
      later(950, () => finish(r.outcome, `Cara o cruz · ${side} vs ${r.side} · ${r.outcome.label}`, roundId!));
    } else if (game === 'fishing') {
      const r = castFishing();
      setOutcome(r.outcome);
      setFishName(r.fish.emoji);
      later(1100, () => finish(r.outcome, `Pesca · ${r.outcome.label}`, roundId!));
    } else {
      const r = openChest();
      setOutcome(r.outcome);
      setChestData({ prizes: r.prizes, picked: r.picked });
      later(900, () => finish(r.outcome, `Cofres · ${r.outcome.label}`, roundId!));
    }
    await roundDone;
    return true;
  };
  playRef.current = play;

  // Cara o cruz: Espacio lanza la moneda (solo si no hay una jugada ni tanda en curso).
  useEffect(() => {
    if (game !== 'coinflip') return;
    const onKey = (e: KeyboardEvent) => {
      if (e.code !== 'Space' || e.repeat) return;
      const t = e.target as HTMLElement | null;
      if (t && (t.tagName === 'INPUT' || t.tagName === 'TEXTAREA' || t.tagName === 'BUTTON' || t.isContentEditable)) return;
      if (autoRef.current || isPlaying || busy) return;
      e.preventDefault();
      void playRef.current();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [game, isPlaying, busy]);

  // Tanda automática: juega N rondas seguidas (puede detenerse en cualquier momento).
  const startAuto = async (total: number) => {
    if (autoRef.current) return;
    autoRef.current = true;
    setAutoRunning(true);
    for (let k = total; k > 0; k--) {
      if (!autoRef.current) break;
      setAutoLeft(k);
      const started = await playRef.current();
      if (!started || !autoRef.current) break;
      await new Promise<void>((res) => {
        const t = window.setTimeout(res, ((game === 'scratch' || game === 'coinflip') && !lastWonRef.current ? 250 : 900) / speedRef.current);
        timersRef.current.push(t);
      });
    }
    autoRef.current = false;
    setAutoRunning(false);
    setAutoLeft(0);
  };
  const stopAuto = () => {
    autoRef.current = false;
  };

  const slotsWon = phase === 'result' && !!outcome && outcome.mult > 0;
  const scratchPrize = currency === 'coins' ? `${formatCoins(Math.round(stake * TICKET_SYMBOLS.DIAMOND.mult3))} 🪙` : formatCreditsLabel(Math.round(stake * TICKET_SYMBOLS.DIAMOND.mult3));
  const scratchEdition = currency === 'coins' ? ({ 10: 'Clásica', 25: 'Real', 50: 'Imperial', 100: 'Platino', 250: 'Diamante' } as Record<number, string>)[stake] ?? 'Real' : 'Créditos';
  const scratchMain = autoRunning ? `Automático · faltan ${autoLeft}` : phase === 'playing' && revealed < 3 ? '' : isPlaying ? '…' : 'Comprar boleto';
  const scratchStatus =
    phase === 'result' && outcome
      ? outcome.label
      : phase === 'playing'
        ? 'Raspando…'
        : 'Compra un boleto para empezar';
  const scratchVisual = (
    <div className="hcr-root">
      <style>{RASCA_CSS}</style>

      <div className="hcr-ticket">
        <div className="hcr-head">
          <span className="hcr-edition">Edición {scratchEdition}</span>
          <span>{stake} {currency === 'coins' ? 'Oro' : 'Créditos'}</span>
          <span className="hcr-serial">{ticketSerial || 'Nº ------'}</span>
        </div>
        <div className="hcr-board">
          {[0, 1, 2].map((i) => (
            <ScratchCell
              key={`${scratchRound}-${i}`}
              symbol={shown[i] ?? 'COIN'}
              win={phase === 'result' && scratchWin.includes(i)}
              active={phase === 'playing'}
              onCleared={() => onScratchCleared(i)}
              register={(api) => {
                scratchApis.current[i] = api;
              }}
            />
          ))}
        </div>
        <p className="hcr-hint">
          {phase === 'playing' ? 'Raspa las 3 casillas con el mouse o el dedo, o usa Revelar todo.' : 'Cada boleto tiene 3 casillas.'}
        </p>
      </div>

      <div className="hcr-bar">
        {scratchMain === '' ? (
          <button type="button" className="hcr-main" onClick={revealAllScratch}>
            ✨ Revelar todo
          </button>
        ) : (
          <button
            type="button"
            className="hcr-main"
            onClick={() => void play()}
            disabled={isPlaying || busy || autoRunning || !canAfford}
          >
            {scratchMain}
          </button>
        )}

        <div className="hcr-label">
          <span>Valor del boleto</span>
          <span>Premio máx. {scratchPrize}</span>
        </div>
        <div className="hcr-chips">
          {stakes.map((s) => (
            <button
              key={s}
              type="button"
              disabled={isPlaying || autoRunning}
              onClick={() => setStake(s)}
              className={`hcr-chip ${stake === s ? 'hcr-chip-on' : ''}`}
            >
              {currency === 'coins' ? (
                <>
                  <span className="hcr-coin" dangerouslySetInnerHTML={{ __html: RASCA_ART.COIN }} />
                  {s}
                </>
              ) : (
                formatCreditsLabel(s)
              )}
            </button>
          ))}
        </div>

        <div className="hcr-label">
          <span>Jugar automáticamente</span>
        </div>
        <div className="hcr-grid3">
          {autoRunning ? (
            <button type="button" className="hcr-opt hcr-opt-on" onClick={stopAuto}>
              ■ Detener
            </button>
          ) : (
            [10, 20, 30].map((n) => (
              <button
                key={n}
                type="button"
                className="hcr-opt"
                disabled={!canAfford || isPlaying || busy}
                onClick={() => void startAuto(n)}
              >
                ▶ {n}×
              </button>
            ))
          )}
        </div>

        <div className="hcr-label">
          <span>Velocidad</span>
        </div>
        <div className="hcr-grid3">
          {([1, 1.5, 2] as const).map((v) => (
            <button
              key={v}
              type="button"
              className={`hcr-opt ${speed === v ? 'hcr-opt-on' : ''}`}
              onClick={() => setSpeed(v)}
            >
              x{v}
            </button>
          ))}
        </div>

        <p className="hcr-status">{scratchStatus}</p>
      </div>
    </div>
  );

  const potLabel = (mult: number) => {
    const gross = Math.round(stake * mult);
    return currency === 'coins' ? `${formatCoins(gross)} 🪙` : formatCreditsLabel(gross);
  };
  const frameBulbs = (
    <div className="hcs-frame-bulbs">
      {Array.from({ length: 11 }).map((_, k) => (
        <span
          key={`t${k}`}
          className={`hcs-bulb ${k % 2 ? 'hcs-bulb-b' : ''}`}
          style={{ top: 6, left: `${(k / 10) * 92 + 4}%` }}
        />
      ))}
      {Array.from({ length: 9 }).map((_, k) => (
        <span
          key={`l${k}`}
          className={`hcs-bulb ${k % 2 ? '' : 'hcs-bulb-b'}`}
          style={{ left: 6, top: `${(k / 8) * 88 + 6}%` }}
        />
      ))}
      {Array.from({ length: 9 }).map((_, k) => (
        <span
          key={`r${k}`}
          className={`hcs-bulb ${k % 2 ? '' : 'hcs-bulb-b'}`}
          style={{ right: 6, top: `${(k / 8) * 88 + 6}%` }}
        />
      ))}
    </div>
  );
  const archBulbs = Array.from({ length: 9 }).map((_, k) => {
    const ang = Math.PI * (1 - k / 8);
    return (
      <span
        key={`a${k}`}
        className={`hcs-bulb ${k % 2 ? 'hcs-bulb-b' : ''}`}
        style={{ left: `${50 + Math.cos(ang) * 46}%`, top: `${100 - Math.sin(ang) * 92}%`, transform: 'translate(-50%,-50%)' }}
      />
    );
  });
  const slotsStatus =
    phase === 'result'
      ? slotsWon
        ? `¡Ganaste ${potLabel(outcome?.mult ?? 0)}!`
        : 'Sin premio · gira otra vez'
      : isPlaying
        ? 'Girando…'
        : 'Toca GIRAR para jugar';
  const slotsVisual = (
    <div className="hcs-root">
      <style>{SLOT_CSS}</style>

      <div className="hcs-tiles">
        <div className="hcs-tile">
          <div className="hcs-tile-l">Gran · VII</div>
          <div className="hcs-tile-v" style={{ color: '#fde07a' }}>{potLabel(SLOT_TRIPLE_TABLE.siete)}</div>
        </div>
        <div className="hcs-tile">
          <div className="hcs-tile-l">Mayor · Águila</div>
          <div className="hcs-tile-v" style={{ color: '#f5c26b' }}>{potLabel(SLOT_TRIPLE_TABLE.diamante)}</div>
        </div>
        <div className="hcs-tile">
          <div className="hcs-tile-l">Menor · Corona</div>
          <div className="hcs-tile-v" style={{ color: '#e8c68b' }}>{potLabel(SLOT_TRIPLE_TABLE.cereza)}</div>
        </div>
      </div>

      <header className="hcs-arch">
        <div className="hcs-arch-in">
          <div className="hcs-arch-rays" />
          {archBulbs}
          <span className="hcs-ruby">Imperium</span>
          <h3 className="hcs-gold">SLOTS</h3>
        </div>
      </header>

      <div className="hcs-frame">
        {frameBulbs}
        <div className="hcs-bezel">
          <div className="hcs-window" onClick={() => { if (!isPlaying && !busy && !autoRunning) void play(); }} role="button" aria-label="Girar la máquina">
            {[0, 1, 2].map((i) => {
              const spinning = isPlaying && revealed <= i;
              return (
                <div key={i} className="hcs-reel">
                  {spinning ? (
                    <div className="hcs-strip">
                      {[...SLOT_SYMBOLS, ...SLOT_SYMBOLS].map((sym, k) => (
                        <div key={k} className="flex w-full items-center justify-center" style={{ height: 'var(--cell-h)' }}>
                          <ImpSymbol emoji={sym.emoji} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      key={`${i}-${revealed > i ? 'stop' : 'idle'}`}
                      className={`hcs-cell ${slotsWon ? 'hcs-cell-win' : ''} ${revealed > i ? 'hcs-cell-stop' : ''}`}
                    >
                      <ImpSymbol emoji={shown[i] ?? SLOT_SYMBOLS[4].emoji} />
                    </div>
                  )}
                </div>
              );
            })}
            <div className="hcs-line" />
          </div>
          <div className="hcs-ptr hcs-ptr-l" />
          <div className="hcs-ptr hcs-ptr-r" />
        </div>

        <div className="hcs-led">
          <div className="hcs-chev" aria-hidden="true">
            <span>›</span>
            <span>›</span>
            <span>›</span>
          </div>
          <div className="hcs-led-txt">JACKPOT</div>
          <div className="hcs-chev hcs-chev-r" aria-hidden="true">
            <span>›</span>
            <span>›</span>
            <span>›</span>
          </div>
        </div>

        <div className="hcs-stats">
          <div className="hcs-stat">
            <div className="hcs-stat-l">Saldo</div>
            <div className="hcs-stat-v">{currency === 'coins' ? formatCoins(user.coins) : formatCreditsLabel(user.balance)}</div>
          </div>
          <div className="hcs-stat">
            <div className="hcs-stat-l">Último premio</div>
            <div className="hcs-stat-v">{slotsWon && outcome ? potLabel(outcome.mult) : '0'}</div>
          </div>
          <div className="hcs-stat">
            <div className="hcs-stat-l">Apuesta</div>
            <div className="hcs-stat-v">{currency === 'coins' ? `${formatCoins(stake)} 🪙` : formatCreditsLabel(stake)}</div>
          </div>
        </div>

        <button
          type="button"
          className="hcs-spin"
          onClick={() => void play()}
          disabled={isPlaying || busy || autoRunning || !canAfford}
        >
          {isPlaying ? 'GIRANDO…' : 'GIRAR'}
        </button>
        <div className="hcs-actions">
          <button
            type="button"
            className="hcs-act"
            disabled={isPlaying || autoRunning}
            onClick={() => setStake(stakes[stakes.length - 1])}
          >
            <Flame className="h-4 w-4" />
            Apuesta Máx.
          </button>
          <button
            type="button"
            className={`hcs-act ${autoRunning || autoPick ? 'hcs-act-on' : ''}`}
            onClick={() => {
              if (autoRunning) stopAuto();
              else setAutoPick((v) => !v);
            }}
          >
            <RotateCw className="h-4 w-4" />
            {autoRunning ? `Detener · ${autoLeft}` : 'Auto'}
          </button>
          <button
            type="button"
            className={`hcs-act ${speed !== 1 ? 'hcs-act-on' : ''}`}
            onClick={() => setSpeed(speed === 1 ? 1.5 : speed === 1.5 ? 2 : 1)}
          >
            <Zap className="h-4 w-4" />
            Turbo x{speed}
          </button>
        </div>
        {autoPick && !autoRunning && (
          <div className="hcs-picker">
            {[10, 20, 30].map((n) => (
              <button
                key={n}
                type="button"
                className="hcs-act"
                disabled={!canAfford || isPlaying || busy}
                onClick={() => {
                  setAutoPick(false);
                  void startAuto(n);
                }}
              >
                {n} giros
              </button>
            ))}
          </div>
        )}
        <p className="hcs-status">{slotsStatus}</p>
      </div>
    </div>
  );

  const cruzTierNow = cruzTier(cruzStreak);
  const cruzBusy = isPlaying || busy || autoRunning;
  const cruzCanPlay = !cruzBusy && canAfford;
  const cruzTabNow = autoRunning ? 'auto' : cruzTab;
  const cruzGross = (m: number) => (currency === 'coins' ? formatCoins(Math.round(stake * m)) : formatCreditsLabel(Math.round(stake * m)));
  const cruzPlay = () => {
    if (autoRef.current || isPlaying || busy) return;
    void play();
  };
  const cruzStatus =
    phase === 'result' && outcome
      ? outcome.mult > 0
        ? `¡Ganaste ${cruzGross(outcome.mult)}!`
        : 'Sin premio · vuelve a apostar'
      : phase === 'playing'
        ? 'Lanzando…'
        : canAfford
          ? 'Elige cara o cruz y lanza'
          : currency === 'coins'
            ? 'No tienes suficiente oro'
            : 'No tienes suficientes créditos';
  const cruzPicks = (
    <div className="hcc-picks">
      {(['cara', 'cruz'] as const).map((s) => (
        <button
          key={s}
          type="button"
          disabled={cruzBusy}
          onClick={() => setSide(s)}
          className={`hcc-pick ${side === s ? 'hcc-pick-on' : ''}`}
        >
          <span dangerouslySetInnerHTML={{ __html: s === 'cara' ? CRUZ_ART.PICK_CARA : CRUZ_ART.PICK_CRUZ }} />
          <span>
            <span className="hcc-pick-name">{s === 'cara' ? 'Cara' : 'Cruz'}</span>
            <span className="hcc-pick-sub">{s === 'cara' ? 'Corona Real' : 'Cruz Imperial'}</span>
          </span>
        </button>
      ))}
    </div>
  );
  const cruzChips = (
    <div className="hcc-chips">
      {stakes.map((s) => (
        <button
          key={s}
          type="button"
          disabled={cruzBusy}
          onClick={() => setStake(s)}
          className={`hcc-chip ${stake === s ? 'hcc-chip-on' : ''}`}
        >
          {currency === 'coins' ? (
            <>
              <span dangerouslySetInnerHTML={{ __html: CRUZ_ART.CHIP_ORO }} />
              {s}
            </>
          ) : (
            formatCreditsLabel(s)
          )}
        </button>
      ))}
    </div>
  );
  const cruzIcon = currency === 'coins' ? CRUZ_ART.CHIP_ORO : CRUZ_ART.CREDITOS;
  const cruzVisual = (
    <div className="hcc-root">
      <style>{CRUZ_CSS}</style>

      <div className="hcc-card">
        <div className="hcc-top">
          <span>
            Multiplicador · <b className="hcc-mult">{cruzTierNow.mult}×</b>
            <i className="hcc-tier">{cruzTierNow.label}</i>
          </span>
          <span>
            Racha <b>{cruzStreak}</b> · 3+ aciertos suben el pago
          </span>
        </div>

        <div className="hcc-stage" onClick={cruzPlay} role="button" aria-label="Lanzar moneda">
          <div className="hcc-coin" ref={coinRef}>
            <span className="hcc-face hcc-front" dangerouslySetInnerHTML={{ __html: currency === 'coins' ? CRUZ_ART.CARA : CRUZ_ART.CARA_CRED }} />
            <span className="hcc-face hcc-back" dangerouslySetInnerHTML={{ __html: currency === 'coins' ? CRUZ_ART.CRUZ : CRUZ_ART.CRUZ_CRED }} />
          </div>
        </div>

        <p className="hcc-choice">
          Tu elección: <b>{side === 'cara' ? 'Cara (Corona Real)' : 'Cruz (Cruz Imperial)'}</b>
        </p>
        <p className="hcc-hint">
          {phase === 'playing' ? 'La moneda está en el aire…' : 'Toca la moneda o pulsa Espacio para lanzar'}
        </p>

        <div className="hcc-history">
          <span>Últimos giros</span>
          {cruzHistory.length === 0 ? (
            <span style={{ textTransform: 'none', letterSpacing: 0, fontWeight: 600 }}>Sin lanzamientos todavía</span>
          ) : (
            <span className="hcc-dots">
              {cruzHistory.map((h, i) => (
                <span
                  key={i}
                  title={h.side === 'cara' ? 'Cara' : 'Cruz'}
                  className={`hcc-dot ${h.won ? 'hcc-dot-win' : 'hcc-dot-lose'}`}
                >
                  {h.won ? '✓' : '✕'}
                </span>
              ))}
            </span>
          )}
        </div>
      </div>

      <div className="hcc-panel">
        <div className="hcc-tabs">
          {(['manual', 'auto'] as const).map((t) => (
            <button
              key={t}
              type="button"
              disabled={autoRunning}
              onClick={() => setCruzTab(t)}
              className={`hcc-tab ${cruzTabNow === t ? 'hcc-tab-on' : ''}`}
            >
              {t === 'manual' ? 'Manual' : 'Automático'}
            </button>
          ))}
        </div>

        <div className="hcc-body">
          {cruzPicks}
          <div className="hcc-label">
            <span>Apuesta</span>
            <b>
              Premio: {cruzGross(cruzTierNow.mult)} ({cruzTierNow.mult}×)
            </b>
          </div>
          {cruzChips}

          {cruzTabNow === 'manual' ? (
            <>
              <button type="button" className="hcc-main" onClick={cruzPlay} disabled={!cruzCanPlay}>
                {isPlaying ? '…' : 'Jugar'}
                {!isPlaying && (
                  <>
                    · <span dangerouslySetInnerHTML={{ __html: cruzIcon }} />
                    {currency === 'coins' ? stake : formatCreditsLabel(stake)}
                  </>
                )}
              </button>
            </>
          ) : (
            <>
              <div className="hcc-label">
                <span>Tiradas</span>
              </div>
              <div className="hcc-grid3">
                {([10, 20, 30] as const).map((n) => (
                  <button
                    key={n}
                    type="button"
                    disabled={autoRunning}
                    onClick={() => setCruzAutoCount(n)}
                    className={`hcc-opt ${cruzAutoCount === n ? 'hcc-opt-on' : ''}`}
                  >
                    {n}×
                  </button>
                ))}
              </div>
              <div className="hcc-label">
                <span>Velocidad</span>
              </div>
              <div className="hcc-grid3">
                {([1, 1.5, 2] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setSpeed(v)}
                    className={`hcc-opt ${speed === v ? 'hcc-opt-on' : ''}`}
                  >
                    x{v}
                  </button>
                ))}
              </div>
              {autoRunning ? (
                <button type="button" className="hcc-main" onClick={stopAuto}>
                  ■ Detener · faltan {autoLeft}
                </button>
              ) : (
                <button
                  type="button"
                  className="hcc-main"
                  onClick={() => void startAuto(cruzAutoCount)}
                  disabled={!cruzCanPlay}
                >
                  ▶ Iniciar automático ({cruzAutoCount}×) ·{' '}
                  <span dangerouslySetInnerHTML={{ __html: cruzIcon }} />
                  {currency === 'coins' ? stake : formatCreditsLabel(stake)}
                </button>
              )}
            </>
          )}

          <p className="hcc-status">{cruzStatus}</p>
        </div>
      </div>
    </div>
  );

  const resultText = outcome ? (outcome.mult > 0 ? `+${outcome.label}` : outcome.label) : '';
  const won = !!outcome && outcome.mult > 0;

  const visual = useMemo(() => {
    if (game === 'fishing') {
      return (
        <div className="relative flex h-40 w-full items-end justify-center overflow-hidden rounded-2xl bg-gradient-to-b from-[#0c4a6e] to-[#082f49]">
          <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-white/30" />
          <div
            className={`mb-6 transition-all duration-700 ${
              phase === 'result' ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-40'
            }`}
          >
            <GameSymbol symbol={phase === 'result' ? fishName || '🎣' : '🎣'} size={84} />
          </div>
        </div>
      );
    }
    // chest
    return (
      <div className="grid grid-cols-5 gap-2">
        {CHEST_PRIZES.map((_, i) => {
          const open = phase === 'result' && chestData;
          const prize = open ? chestData!.prizes[i] : null;
          const isPicked = open && chestData!.picked === i;
          return (
            <div
              key={i}
              className={`flex aspect-square flex-col items-center justify-center rounded-xl border-2 text-lg font-black transition-all ${
                isPicked
                  ? 'border-[#fde68a] bg-gradient-to-b from-[#fde68a]/30 to-[#fb923c]/40 text-[#fff7cf] scale-110 shadow-[0_0_18px_rgba(251,191,36,0.6)]'
                  : open
                    ? 'border-white/10 bg-black/40 text-white/40'
                    : 'border-[#fb923c]/60 bg-gradient-to-b from-[#9a3412] to-[#431407] shadow-[0_6px_12px_rgba(0,0,0,0.5)]'
              }`}
            >
              {open ? (
                prize! > 0 ? (
                  <>
                    <GameSymbol symbol="🪙" size={34} />
                    <span className="text-xs">{prize}×</span>
                  </>
                ) : (
                  <span>✖</span>
                )
              ) : (
                <GameSymbol symbol="🧰" size={50} />
              )}
            </div>
          );
        })}
      </div>
    );
  }, [game, shown, revealed, phase, side, fishName, chestData, isPlaying]);

  return (
    <div className="mx-auto max-w-[520px] space-y-3">
      <WinCelebration win={celebration} onDismiss={() => setCelebration(null)} />

      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onGoBack}
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white cursor-pointer"
            aria-label="Volver"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <h2 className="font-display text-xl font-black tracking-wide" style={{ color: def.accent }}>
            {def.emoji} {def.title}
          </h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowGuide((v) => !v)}
            aria-expanded={showGuide}
            className="rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
          >
            ❔ Cómo se juega
          </button>
          <button
            type="button"
            onClick={onGoWallet}
            className="rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
          >
          {currency === 'coins' ? `🪙 ${formatCoins(user.coins)}` : `💠 ${formatCreditsLabel(user.balance)}`}
          </button>
        </div>
      </div>

      {showGuide && <MiniGuide game={game} stake={stake} currency={currency} />}

      <div className="grid grid-cols-2 gap-2 rounded-2xl bg-black/30 p-1.5">
        {(
          [
            { id: 'coins', label: '🪙 Oro' },
            { id: 'cash', label: '💠 Créditos' },
          ] as const
        ).map((opt) => (
          <button
            key={opt.id}
            type="button"
            disabled={isPlaying || autoRunning}
            onClick={() => setCurrency(opt.id)}
            className={`min-h-[40px] rounded-xl text-sm font-black cursor-pointer disabled:opacity-50 ${
              currency === opt.id
                ? 'bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00]'
                : 'text-white/70'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {game === 'scratch' ? scratchVisual : game === 'coinflip' ? cruzVisual : (
      <div
        className="rounded-[24px] border-2 bg-gradient-to-b from-[#1e1b2e] to-[#0b0a14] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
        style={{ borderColor: `${def.accent}aa` }}
      >
        <div className="flex min-h-[170px] items-center justify-center">{game === 'slots' ? slotsVisual : visual}</div>
        <div className="mt-4 flex h-8 items-center justify-center">
          {phase === 'result' && outcome && (
            <span
              className={`rounded-full px-4 py-1 text-sm font-black ${
                won ? 'bg-[#22c55e] text-white' : 'bg-white/15 text-white/80'
              }`}
            >
              {resultText}
            </span>
          )}
          {phase === 'idle' && <span className="text-xs text-white/60">{def.tagline}</span>}
        </div>
      </div>
      )}

      {game !== 'scratch' && game !== 'coinflip' && (<>
      <button
        type="button"
        onClick={() => void play()}
        disabled={isPlaying || busy || !canAfford || autoRunning}
        className="h-12 w-full rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#b8760b] text-base font-black text-[#2a1b00] shadow-[0_5px_0_#7a4f08] transition active:translate-y-0.5 disabled:opacity-40 cursor-pointer"
      >
        {autoRunning
          ? `Automático · faltan ${autoLeft}`
          : isPlaying
            ? '…'
            : `Jugar · ${currency === 'coins' ? `${stake} 🪙` : formatCreditsLabel(stake)}`}
      </button>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
        {stakes.map((s) => (
          <button
            key={s}
            type="button"
            disabled={isPlaying || autoRunning}
            onClick={() => setStake(s)}
            className={`min-h-[40px] rounded-xl text-xs font-black cursor-pointer disabled:opacity-50 ${
              stake === s ? 'bg-[#ffd166] text-[#2a1b00]' : 'bg-white/10 text-white/80'
            }`}
          >
            {currency === 'coins' ? `🪙 ${s}` : formatCreditsLabel(s)}
          </button>
        ))}
      </div>

      </>)}

      {game !== 'slots' && game !== 'scratch' && game !== 'coinflip' && (
      <div className="space-y-2.5 rounded-2xl bg-black/30 p-3">
        <div className="flex items-center justify-between gap-2">
          <p className="text-xs font-black text-white">🤖 Jugar automáticamente</p>
          {autoRunning && <span className="text-xs font-bold text-[#fde68a]">Faltan {autoLeft}</span>}
        </div>
        {autoRunning ? (
          <button
            type="button"
            onClick={stopAuto}
            className="h-10 w-full rounded-xl bg-[#ef4444] text-sm font-black text-white cursor-pointer"
          >
            ■ Detener
          </button>
        ) : (
          <div className="grid grid-cols-3 gap-2">
            {[10, 20, 30].map((n) => (
              <button
                key={n}
                type="button"
                disabled={!canAfford || isPlaying || busy}
                onClick={() => void startAuto(n)}
                className="min-h-[40px] rounded-xl bg-white/10 text-xs font-black text-white cursor-pointer disabled:opacity-40"
              >
                ▶ {n} veces
              </button>
            ))}
          </div>
        )}
        <div>
          <p className="mb-1 text-[11px] font-bold text-white/60">Velocidad</p>
          <div className="grid grid-cols-3 gap-2">
            {([1, 1.5, 2] as const).map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setSpeed(v)}
                className={`min-h-[36px] rounded-xl text-xs font-black cursor-pointer ${
                  speed === v ? 'bg-[#ffd166] text-[#2a1b00]' : 'bg-white/10 text-white/80'
                }`}
              >
                x{v}
              </button>
            ))}
          </div>
        </div>
      </div>
      )}

      {!canAfford && (
        <button
          type="button"
          onClick={onGoWallet}
          className="w-full rounded-2xl border border-[#ffd166]/50 py-2 text-sm font-bold text-[#ffd166] cursor-pointer"
        >
          {currency === 'coins' ? 'Consigue más oro jugando' : 'Recarga créditos en Caja'}
        </button>
      )}
    </div>
  );
};

export { FISH };
