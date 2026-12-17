import { GameSymbol } from './GameSymbol';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { UserAccount } from '../types';
import { sound } from '../utils/sound';
import { formatCoins, formatCreditsLabel } from '../utils/storage';
import {
  CHEST_PRIZES,
  FISH,
  MiniGameId,
  MiniOutcome,
  SCRATCH_SYMBOLS,
  SCRATCH_TRIPLE_TABLE,
  SLOT_SYMBOLS,
  SLOT_TRIPLE_TABLE,
  SLOT_TWO_CHERRIES_MULT,
  castFishing,
  flipCoin,
  openChest,
  scratchCard,
  spinSlots,
} from '../utils/miniOutcomes';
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
  active: boolean;
  onCleared: () => void;
  register: (api: ScratchCellApi | null) => void;
}> = ({ symbol, active, onCleared, register }) => {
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
      className={`relative aspect-square overflow-hidden rounded-xl bg-white transition-shadow duration-300 ${
        near && !cleared
          ? 'animate-pulse shadow-[0_0_18px_rgba(253,224,71,0.9)]'
          : 'shadow-[inset_0_2px_6px_rgba(0,0,0,0.25)]'
      }`}
    >
      <div className="flex h-full w-full items-center justify-center">
        <GameSymbol symbol={symbol} size={64} />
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

const SLOT_CSS = `
@import url('https://fonts.googleapis.com/css2?family=Cinzel:wght@700;900&family=Lobster&display=swap');
.hcs-root{--cell-h:84px;font-family:'Inter',system-ui,sans-serif;width:100%;max-width:360px;margin:0 auto;color:#fff8e7;user-select:none;-webkit-user-select:none}
.hcs-arch{position:relative;width:86%;margin:0 auto;padding-top:18px;background:linear-gradient(180deg,#ffdf6b 0%,#e09a14 45%,#8c5204 100%);border-radius:200px 200px 0 0;border:3px solid #754203;border-bottom:none;box-shadow:0 -4px 22px rgba(255,200,60,.35),inset 0 4px 8px rgba(255,255,230,.8),inset 0 -4px 10px rgba(80,35,0,.8);z-index:3}
.hcs-arch-inner{width:86%;margin:0 auto;padding:14px 10px 8px;background:radial-gradient(ellipse at 50% 80%,#5c2a09 0%,#2a1004 75%,#170802 100%);border-radius:180px 180px 0 0;border:3px solid #ffd559;border-bottom:none;box-shadow:inset 0 8px 20px rgba(0,0,0,.85);text-align:center;position:relative}
.hcs-arch-bulbs{position:absolute;top:-6px;left:0;right:0;display:flex;justify-content:space-around;padding:0 16px}
.hcs-script{font-family:'Lobster',cursive;font-size:34px;line-height:.9;color:#ff2e38;background:linear-gradient(180deg,#ff6b6b 0%,#e31922 50%,#99080f 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #590408) drop-shadow(0 5px 8px rgba(0,0,0,.85));margin-bottom:-4px;position:relative;z-index:2}
.hcs-main{font-family:'Cinzel',serif;font-weight:900;font-size:28px;line-height:1.05;letter-spacing:2px;background:linear-gradient(180deg,#fffbe0 0%,#ffe066 32%,#d99116 65%,#fff2a8 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 3px 0 #4d2900) drop-shadow(0 5px 6px rgba(0,0,0,.9))}
.hcs-bulb{width:10px;height:10px;border-radius:50%;flex-shrink:0;background:radial-gradient(circle at 35% 35%,#fff 0%,#fff2a6 55%,#f59e0b 100%);box-shadow:0 0 7px 2px rgba(255,232,130,.95);animation:hcsBulb 1.1s ease-in-out infinite}
@keyframes hcsBulb{0%,100%{opacity:1}50%{opacity:.3}}
.hcs-jp{width:96%;margin:-2px auto 6px;display:grid;grid-template-columns:repeat(3,1fr);gap:6px;padding:6px;background:linear-gradient(180deg,#3b1c07 0%,#1d0c03 100%);border:2px solid #d9981e;border-radius:12px;box-shadow:0 6px 16px rgba(0,0,0,.7),inset 0 1px 4px rgba(255,224,130,.4);position:relative;z-index:5}
.hcs-pill{border-radius:8px;padding:4px;text-align:center;border:1px solid rgba(255,220,120,.45);min-width:0}
.hcs-pill-mini{background:linear-gradient(180deg,#1b4d3e 0%,#0d2b22 100%)}
.hcs-pill-major{background:linear-gradient(180deg,#1e3a6e 0%,#0d1d3d 100%)}
.hcs-pill-grand{background:linear-gradient(180deg,#8c1118 0%,#450509 100%);border-color:#ffd559;box-shadow:0 0 10px rgba(255,196,0,.35)}
.hcs-lbl{font-family:'Cinzel',serif;font-size:10px;font-weight:900;letter-spacing:1px;color:#ffe380;text-shadow:0 1px 2px #000}
.hcs-amt{font-size:12px;font-weight:800;color:#fff;text-shadow:0 1px 4px rgba(0,0,0,.9);font-variant-numeric:tabular-nums;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.hcs-body{position:relative;width:100%;background:linear-gradient(135deg,#ffe070 0%,#d99114 28%,#8f5304 52%,#e6a825 78%,#6e3d02 100%);border-radius:22px;padding:16px 26px 14px;box-shadow:0 18px 40px rgba(0,0,0,.85),inset 0 2px 6px rgba(255,250,210,.85),inset 0 -4px 10px rgba(60,25,0,.9);border:3px solid #6b3c02;z-index:4}
.hcs-bulb-row{display:flex;justify-content:space-between;padding:0 6px;margin-bottom:8px}
.hcs-col{position:absolute;top:26px;bottom:22px;display:flex;flex-direction:column;justify-content:space-between;z-index:6;pointer-events:none}
.hcs-col-l{left:6px}.hcs-col-r{right:6px}
.hcs-bezel{position:relative;background:linear-gradient(180deg,#2b1404 0%,#140801 50%,#2b1404 100%);border-radius:14px;padding:8px;border:3px solid #f7c744;box-shadow:inset 0 8px 18px rgba(0,0,0,.95),0 4px 12px rgba(0,0,0,.6);cursor:pointer;transition:box-shadow .3s}
.hcs-bezel-win{box-shadow:inset 0 8px 18px rgba(0,0,0,.95),0 0 26px rgba(255,220,80,.9)}
.hcs-bezel:active{transform:scale(.99)}
.hcs-ptr{position:absolute;top:50%;transform:translateY(-50%);width:0;height:0;z-index:10;filter:drop-shadow(0 2px 4px rgba(0,0,0,.85));pointer-events:none}
.hcs-ptr-l{left:-4px;border-top:12px solid transparent;border-bottom:12px solid transparent;border-left:18px solid #ff242e}
.hcs-ptr-r{right:-4px;border-top:12px solid transparent;border-bottom:12px solid transparent;border-right:18px solid #ff242e}
.hcs-viewport{position:relative;display:grid;grid-template-columns:repeat(3,1fr);gap:4px;height:calc(var(--cell-h) * 3);background:#140902;border-radius:10px;overflow:hidden;box-shadow:inset 0 0 12px #000}
.hcs-drum{position:relative;height:100%;overflow:hidden;background:linear-gradient(180deg,#5c3d07 0%,#b8821c 11%,#f2cb57 26%,#fff7c7 46%,#ffec99 54%,#e0a92b 76%,#8f5f0c 90%,#472c03 100%);box-shadow:inset 4px 0 8px rgba(102,62,0,.45),inset -4px 0 8px rgba(102,62,0,.45)}
.hcs-drum::after{content:'';position:absolute;inset:0;pointer-events:none;z-index:4;background:linear-gradient(180deg,rgba(26,12,0,.72) 0%,rgba(26,12,0,.22) 18%,rgba(255,255,255,.14) 46%,rgba(255,255,255,0) 56%,rgba(26,12,0,.25) 82%,rgba(26,12,0,.76) 100%)}
.hcs-drum-win{animation:hcsWinPulse .35s infinite alternate}
@keyframes hcsWinPulse{from{filter:brightness(1)}to{filter:brightness(1.25)}}
.hcs-strip{position:absolute;top:0;left:0;width:100%;display:flex;flex-direction:column;align-items:center;animation:hcsSpin .28s linear infinite;filter:blur(1.2px)}
@keyframes hcsSpin{from{transform:translateY(0)}to{transform:translateY(-50%)}}
.hcs-cell{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;filter:drop-shadow(0 3px 4px rgba(40,15,0,.55))}
.hcs-cell-win{animation:hcsBounce .55s ease-in-out infinite alternate;filter:drop-shadow(0 0 12px rgba(255,230,90,1)) drop-shadow(0 3px 5px rgba(0,0,0,.7))}
@keyframes hcsBounce{from{transform:scale(1)}to{transform:scale(1.16)}}
.hcs-stop{animation:hcsStop .4s ease-out}
@keyframes hcsStop{0%{transform:translateY(-16px);opacity:.3}60%{transform:translateY(4px);opacity:1}100%{transform:translateY(0)}}
.hcs-led{margin-top:12px;background:linear-gradient(180deg,#1b1b1d 0%,#0d0d0f 55%,#18181b 100%);border:3px solid #6b460a;border-radius:12px;padding:8px 10px;box-shadow:inset 0 4px 12px rgba(0,0,0,.95),0 2px 0 rgba(255,226,130,.5);display:flex;align-items:center;justify-content:space-between;gap:6px;position:relative;transition:box-shadow .3s,border-color .3s}
.hcs-led-win{border-color:#ffe066;box-shadow:inset 0 0 20px rgba(255,196,0,.45),0 0 18px rgba(255,200,40,.7)}
.hcs-chev{display:flex;gap:2px;font-weight:900;font-size:16px;color:#ffe28a}
.hcs-chev span{opacity:.25;animation:hcsChev 1.1s infinite}
.hcs-chev span:nth-child(2){animation-delay:.2s}
.hcs-chev span:nth-child(3){animation-delay:.4s}
@keyframes hcsChev{0%,100%{opacity:.25}50%{opacity:1;color:#fff6c2;text-shadow:0 0 10px #ffcc00}}
.hcs-led-c{text-align:center;flex:1;min-width:0}
.hcs-led-title{font-family:'Cinzel',serif;font-weight:900;font-size:20px;letter-spacing:3px;background:linear-gradient(180deg,#fffbe0 0%,#ffd54f 50%,#cc7a00 100%);-webkit-background-clip:text;background-clip:text;-webkit-text-fill-color:transparent;filter:drop-shadow(0 0 8px rgba(255,190,40,.65));line-height:1.05}
.hcs-led-msg{font-size:11px;font-weight:700;color:#ffd97d;letter-spacing:.5px;min-height:1.1em}
.hcs-spin{margin-top:12px;width:100%;border:2px solid #ffd559;border-radius:16px;padding:12px 20px;background:linear-gradient(180deg,#ff4b54 0%,#d6151e 50%,#8f060c 100%);color:#fff9e6;font-family:'Cinzel',serif;font-size:19px;font-weight:900;letter-spacing:2px;box-shadow:0 6px 0 #5c0408,0 10px 20px rgba(0,0,0,.65),inset 0 2px 5px rgba(255,220,220,.5);text-shadow:0 2px 3px rgba(0,0,0,.8);cursor:pointer}
.hcs-spin:active:not(:disabled){transform:translateY(2px)}
.hcs-spin:disabled{opacity:.5;cursor:not-allowed}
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
    const total = SCRATCH_SYMBOLS.reduce((a, s) => a + s.w, 0);
    title = 'Rasca y Gana';
    steps = ['Elige cuánto apostar.', 'Se rascan tres casillas.', 'Gana si las tres son iguales.'];
    rows = SCRATCH_SYMBOLS.map((sym) =>
      row(`${sym.emoji} ${sym.emoji} ${sym.emoji}`, `+${SCRATCH_TRIPLE_TABLE[sym.id]}×`, `prob. ${pct(Math.pow(sym.w / total, 3), 1)}`)
    );
    footer = example(SCRATCH_TRIPLE_TABLE.trebol, 'salen tres 🍀');
  } else if (game === 'coinflip') {
    title = 'Cara o Cruz';
    steps = ['Elige cara o cruz.', 'Lanza la moneda.', 'Si aciertas el lado, ganas.'];
    rows = [row('Aciertas el lado', '+1.9×', 'prob. 47%')];
    footer = example(1.9, 'aciertas');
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

  const stakes = currency === 'coins' ? COIN_STAKES : CASH_STAKES_CENTS;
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

  const finish = (result: MiniOutcome, summary: string, roundId: string) => {
    const mult = result.mult;
    const won = mult > 0;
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
    }).finally(() => {
      setBusy(false);
      resolveRoundRef.current?.();
      resolveRoundRef.current = null;
    });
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
      const r = scratchCard();
      setOutcome(r.outcome);
      setShown(r.cells);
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
      const r = flipCoin();
      setOutcome(r.outcome);
      setShown([r.side]);
      later(900, () => finish(r.outcome, `Cara o cruz · ${side} vs ${r.side} · ${r.outcome.label}`, roundId!));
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
        const t = window.setTimeout(res, 900 / speedRef.current);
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
  const scratchVisual = (
    <div className="flex w-full flex-col items-center gap-3">
      <div className="grid w-full grid-cols-3 gap-3 rounded-2xl border-2 border-[#a3e635]/60 bg-gradient-to-b from-[#1e293b] to-[#0f172a] p-4 shadow-[inset_0_4px_14px_rgba(0,0,0,0.6)]">
        {[0, 1, 2].map((i) => (
          <ScratchCell
            key={`${scratchRound}-${i}`}
            symbol={shown[i] ?? '❔'}
            active={phase === 'playing'}
            onCleared={() => onScratchCleared(i)}
            register={(api) => {
              scratchApis.current[i] = api;
            }}
          />
        ))}
      </div>
      {phase === 'playing' && revealed < 3 && (
        <button
          type="button"
          onClick={revealAllScratch}
          className="rounded-xl border border-[#a3e635]/50 bg-white/10 px-4 py-2 text-xs font-black text-white cursor-pointer"
        >
          Revelar todo
        </button>
      )}
      <p className="text-xs text-white/60">
        {phase === 'playing' ? 'Raspa la hojita con el dedo o el mouse' : phase === 'idle' ? 'Toca Jugar y raspa las tres casillas' : ''}
      </p>
    </div>
  );
  const potLabel = (mult: number) => {
    const gross = Math.round(stake * mult);
    return currency === 'coins' ? `${formatCoins(gross)} 🪙` : formatCreditsLabel(gross);
  };
  const bulbs = (n: number, key: string) =>
    Array.from({ length: n }).map((_, k) => (
      <span key={`${key}${k}`} className="hcs-bulb" style={{ animationDelay: `${(k % 3) * 0.35}s` }} />
    ));
  const slotsStatus = phase === 'result' ? (slotsWon ? `¡Ganaste ${potLabel(outcome?.mult ?? 0)}!` : 'Sin premio · Gira otra vez') : isPlaying ? 'Girando…' : 'Toca el botón para girar';
  const slotsVisual = (
    <div className="hcs-root">
      <style>{SLOT_CSS}</style>

      <header className="hcs-arch">
        <div className="hcs-arch-inner">
          <div className="hcs-arch-bulbs">{bulbs(7, 'arch')}</div>
          <div className="hcs-script">Jackpot</div>
          <div className="hcs-main">SLOTS</div>
        </div>
      </header>

      <section className="hcs-jp" aria-label="Pagos de la máquina">
        <div className="hcs-pill hcs-pill-mini">
          <div className="hcs-lbl">MINI 🍒</div>
          <div className="hcs-amt">{potLabel(SLOT_TRIPLE_TABLE.cereza)}</div>
        </div>
        <div className="hcs-pill hcs-pill-major">
          <div className="hcs-lbl">MAJOR 💎</div>
          <div className="hcs-amt">{potLabel(SLOT_TRIPLE_TABLE.diamante)}</div>
        </div>
        <div className="hcs-pill hcs-pill-grand">
          <div className="hcs-lbl">GRAND 7️⃣</div>
          <div className="hcs-amt">{potLabel(SLOT_TRIPLE_TABLE.siete)}</div>
        </div>
      </section>

      <section className="hcs-body">
        <div className="hcs-bulb-row">{bulbs(9, 'top')}</div>
        <div className="hcs-col hcs-col-l">{bulbs(7, 'l')}</div>
        <div className="hcs-col hcs-col-r">{bulbs(7, 'r')}</div>

        <div
          className={`hcs-bezel ${slotsWon ? 'hcs-bezel-win' : ''}`}
          onClick={() => {
            if (!isPlaying && !busy && !autoRunning) void play();
          }}
          role="button"
          aria-label="Girar la máquina"
        >
          <div className="hcs-ptr hcs-ptr-l" />
          <div className="hcs-ptr hcs-ptr-r" />
          <div className="hcs-viewport">
            {[0, 1, 2].map((i) => {
              const spinning = isPlaying && revealed <= i;
              const winCell = slotsWon;
              return (
                <div key={i} className={`hcs-drum ${winCell ? 'hcs-drum-win' : ''}`}>
                  {spinning ? (
                    <div className="hcs-strip">
                      {[...SLOT_SYMBOLS, ...SLOT_SYMBOLS].map((sym, k) => (
                        <div key={k} className="flex w-full items-center justify-center" style={{ height: 'var(--cell-h)' }}>
                          <GameSymbol symbol={sym.emoji} size={64} />
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div
                      className={`hcs-cell ${winCell ? 'hcs-cell-win' : ''} ${revealed > i ? 'hcs-stop' : ''}`}
                      key={`${i}-${revealed > i ? 'stop' : 'idle'}`}
                    >
                      <GameSymbol symbol={shown[i] ?? '7️⃣'} size={64} />
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        <div className={`hcs-led ${slotsWon ? 'hcs-led-win' : ''}`}>
          <div className="hcs-chev" aria-hidden="true">
            <span>›</span>
            <span>›</span>
            <span>›</span>
          </div>
          <div className="hcs-led-c">
            <div className="hcs-led-title">JACKPOT</div>
            <div className="hcs-led-msg">{slotsStatus}</div>
          </div>
          <div className="hcs-chev" aria-hidden="true">
            <span>‹</span>
            <span>‹</span>
            <span>‹</span>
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
      </section>
    </div>
  );

  const resultText = outcome ? (outcome.mult > 0 ? `+${outcome.label}` : outcome.label) : '';
  const won = !!outcome && outcome.mult > 0;

  const visual = useMemo(() => {
    if (game === 'coinflip') {
      const showing = shown[0];
      return (
        <div className="flex flex-col items-center gap-4">
          <div
            className={`flex h-32 w-32 items-center justify-center rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.35),transparent_70%)] transition-transform duration-700 ${
              isPlaying ? 'animate-spin' : ''
            }`}
          >
            <GameSymbol symbol={phase === 'result' && showing ? (showing === 'cara' ? '👑' : '⭐') : '🪙'} size={112} />
          </div>
          <div className="flex gap-2">
            {(['cara', 'cruz'] as const).map((s) => (
              <button
                key={s}
                type="button"
                disabled={isPlaying}
                onClick={() => setSide(s)}
                className={`min-h-[40px] rounded-xl px-5 text-sm font-black cursor-pointer disabled:opacity-50 ${
                  side === s ? 'bg-[#fbbf24] text-[#2a1b00]' : 'bg-white/10 text-white/80'
                }`}
              >
                {s === 'cara' ? '👑 Cara' : '⭐ Cruz'}
              </button>
            ))}
          </div>
        </div>
      );
    }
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

      <div
        className="rounded-[24px] border-2 bg-gradient-to-b from-[#1e1b2e] to-[#0b0a14] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
        style={{ borderColor: `${def.accent}aa` }}
      >
        <div className="flex min-h-[170px] items-center justify-center">{game === 'slots' ? slotsVisual : game === 'scratch' ? scratchVisual : visual}</div>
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
