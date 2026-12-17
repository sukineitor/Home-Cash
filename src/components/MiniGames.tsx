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
  const bulbRow = (n: number, key: string, vertical = false) => (
    <div className={`flex ${vertical ? 'h-full flex-col justify-between' : 'w-full justify-between px-8'}`}>
      {Array.from({ length: n }).map((_, k) => (
        <span
          key={`${key}${k}`}
          className="block h-2.5 w-2.5 shrink-0 rounded-full"
          style={{
            background: 'radial-gradient(circle at 35% 35%, #ffffff 0%, #fef08a 45%, #d97706 100%)',
            boxShadow: '0 0 8px 2px rgba(253,224,71,0.85)',
            animation: `hcBulb ${slotsWon ? 0.25 : 1.2}s ease-in-out infinite`,
            animationDelay: `${(k % 3) * 0.3}s`,
          }}
        />
      ))}
    </div>
  );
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
  const slotsVisual = (
    <div className="flex w-full flex-col items-center gap-3">
      <style>{`
        @keyframes hcReel { from { transform: translateY(0); } to { transform: translateY(-50%); } }
        @keyframes hcBulb { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
        @keyframes hcStop { 0% { transform: translateY(-16px); opacity: 0.3; } 60% { transform: translateY(5px); opacity: 1; } 100% { transform: translateY(0); } }
      `}</style>
      <button
        type="button"
        onClick={() => {
          if (!isPlaying && !busy && !autoRunning) void play();
        }}
        disabled={isPlaying || busy || autoRunning}
        aria-label="Girar la máquina"
        className="group block w-full max-w-[340px] cursor-pointer select-none transition-transform duration-150 active:scale-[0.97] disabled:cursor-default"
        style={{ perspective: '900px' }}
      >
        <div style={{ transform: 'rotateX(8deg)', transformStyle: 'preserve-3d' }}>
          {/* Arco superior con el rótulo */}
          <div className="relative mx-auto flex h-[96px] w-[86%] items-end justify-center rounded-t-[130px] border-[4px] border-b-0 border-[#fcd34d] bg-gradient-to-b from-[#fef3c7] via-[#d97706] to-[#7c2d12] pb-2 shadow-[inset_0_8px_14px_rgba(255,255,255,0.45),0_-6px_16px_rgba(253,224,71,0.25)]">
            <div className="absolute -top-2.5 left-4 right-4">{bulbRow(7, 'top')}</div>
            <span
              className="font-display text-[44px] font-black italic leading-none"
              style={{
                background: 'linear-gradient(180deg,#fffbeb 0%,#fde047 40%,#b45309 100%)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
                filter: 'drop-shadow(0 3px 0 #451a03) drop-shadow(0 0 10px rgba(253,224,71,0.5))',
              }}
            >
              SLOTS
            </span>
          </div>

          {/* Cuerpo dorado con focos laterales */}
          <div className="relative flex gap-2 rounded-[26px] border-[4px] border-[#fcd34d] bg-gradient-to-r from-[#92400e] via-[#fbbf24] to-[#92400e] p-2.5 shadow-[0_26px_44px_rgba(0,0,0,0.75),inset_0_2px_0_rgba(255,255,255,0.4)]">
            <div className="w-3 py-2">{bulbRow(9, 'l', true)}</div>
            <div className="flex-1 space-y-3 rounded-2xl bg-gradient-to-b from-[#7c2d12] via-[#450a0a] to-[#7c2d12] p-3">
              {/* Ventana de carretes */}
              <div
                className={`rounded-xl border-[3px] border-[#fde68a] bg-[#0a0306] p-2 shadow-[inset_0_8px_20px_rgba(0,0,0,0.95)] transition-shadow duration-300 ${
                  slotsWon ? 'shadow-[0_0_28px_rgba(253,224,71,0.95)]' : ''
                }`}
              >
                <div className="flex gap-2">
                  {[0, 1, 2].map((i) => {
                    const spinning = isPlaying && revealed <= i;
                    return (
                      <div
                        key={i}
                        className="relative h-[104px] flex-1 overflow-hidden rounded-lg"
                        style={{
                          background:
                            'linear-gradient(180deg,#fef3c7 0%,#fbbf24 22%,#d97706 50%,#fbbf24 78%,#fef3c7 100%)',
                          boxShadow:
                            'inset 0 12px 14px -6px rgba(0,0,0,0.8), inset 0 -12px 14px -6px rgba(0,0,0,0.8)',
                        }}
                      >
                        {spinning ? (
                          <div
                            className="absolute inset-x-0 top-0 flex flex-col items-center"
                            style={{ animation: 'hcReel 0.28s linear infinite', filter: 'blur(1.5px)' }}
                          >
                            {[...SLOT_SYMBOLS, ...SLOT_SYMBOLS].map((sym, k) => (
                              <div key={k} className="flex h-[104px] w-full items-center justify-center">
                                <GameSymbol symbol={sym.emoji} size={64} />
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div
                            className="flex h-full w-full items-center justify-center"
                            style={{ animation: revealed > i ? 'hcStop 0.4s ease-out' : undefined }}
                          >
                            <GameSymbol symbol={shown[i] ?? '7️⃣'} size={68} />
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Placa de JACKPOT */}
              <div className="rounded-xl border-2 border-[#fde68a]/70 bg-[#0a0306] py-1.5 text-center shadow-[inset_0_2px_8px_rgba(0,0,0,0.9)]">
                <span
                  className="font-display text-[20px] font-black tracking-[0.25em]"
                  style={{ color: '#fde047', textShadow: '0 0 10px rgba(253,224,71,0.8)' }}
                >
                  JACKPOT
                </span>
              </div>
            </div>
            <div className="w-3 py-2">{bulbRow(9, 'r', true)}</div>
          </div>

          {/* Base */}
          <div className="mx-auto h-5 w-[92%] rounded-b-2xl bg-gradient-to-b from-[#78350f] to-[#1c0a02] shadow-[0_18px_26px_rgba(0,0,0,0.85)]" />
        </div>
      </button>
      <p className="text-xs font-bold text-white/70">{isPlaying ? 'Girando…' : 'Toca la máquina para girar'}</p>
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
