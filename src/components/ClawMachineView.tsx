import { GameSymbol } from './GameSymbol';
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ChevronLeft, ChevronRight } from 'lucide-react';
import { UserAccount } from '../types';
import { sound } from '../utils/sound';
import { formatCoins, formatCreditsLabel } from '../utils/storage';
import { WinCelebration, WinCelebrationData } from './WinCelebration';

type Currency = 'coins' | 'cash';

interface ClawMachineViewProps {
  user: UserAccount;
  username: string;
  communityNames: string[];
  isCloudMode: boolean;
  onGoBack: () => void;
  onGoWallet: () => void;
  onStartRound: (params: {
    betKind: Currency;
    stakeAmount: number;
    summary: string;
  }) => Promise<string | null>;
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

interface ClawPrize {
  id: string;
  name: string;
  emoji: string;
  currency: Currency;
  mult: number; // premio = apuesta × mult
  major: boolean; // premio grande: mucho más difícil de agarrar
  xPct: number; // posición horizontal dentro del foso
  color: string; // gradiente de la cápsula
}

// Oro: solo premios de oro. Créditos: solo premios en créditos.
const CLAW_PRIZES: ClawPrize[] = [
  { id: 'osito', name: 'Osito', emoji: '🧸', currency: 'coins', mult: 2, major: false, xPct: 28, color: 'from-[#fde68a] to-[#b45309]' },
  { id: 'cofre', name: 'Cofre', emoji: '🪙', currency: 'coins', mult: 3, major: false, xPct: 52, color: 'from-[#fcd34d] to-[#92400e]' },
  { id: 'dragon', name: 'Dragón', emoji: '🐉', currency: 'coins', mult: 8, major: true, xPct: 76, color: 'from-[#fbbf24] to-[#7c2d12]' },
  { id: 'estrella', name: 'Estrella', emoji: '💎', currency: 'cash', mult: 2, major: false, xPct: 30, color: 'from-[#93c5fd] to-[#1e3a8a]' },
  { id: 'corona', name: 'Corona', emoji: '👑', currency: 'cash', mult: 3, major: false, xPct: 58, color: 'from-[#c4b5fd] to-[#4c1d95]' },
  { id: 'capsula', name: 'Cápsula', emoji: '💠', currency: 'cash', mult: 5, major: true, xPct: 84, color: 'from-[#67e8f9] to-[#155e75]' },
];

const COIN_STAKES = [10, 25, 50, 100];
const CASH_STAKES_CENTS = [10, 20, 50, 100, 200, 500];

// Probabilidad de agarre cuando la garra está alineada con el premio.
const WIN_CHANCE = { normal: 0.28, major: 0.07 };
// Después de ganar, estas jugadas no pueden volver a ganar.
const COOLDOWN_DROPS = 2;
const COOLDOWN_KEY = 'luckCash.clawCooldown.v2';
const ALIGN_TOLERANCE = 11;

function loadSinceWin(): number {
  try {
    const raw = localStorage.getItem(COOLDOWN_KEY);
    const n = raw === null ? COOLDOWN_DROPS : Number(raw);
    return Number.isFinite(n) ? n : COOLDOWN_DROPS;
  } catch {
    return COOLDOWN_DROPS;
  }
}

function saveSinceWin(n: number): void {
  try {
    localStorage.setItem(COOLDOWN_KEY, String(n));
  } catch {
    // ignore
  }
}

type ClawPhase = 'idle' | 'descending' | 'grabbing' | 'lifting' | 'slipping' | 'delivering' | 'result';

export const ClawMachineView: React.FC<ClawMachineViewProps> = ({
  user,
  onGoBack,
  onGoWallet,
  onStartRound,
  onSettleRound,
  onToast,
}) => {
  const [currency, setCurrency] = useState<Currency>('coins');
  const [stake, setStake] = useState<number>(COIN_STAKES[1]);
  const [clawX, setClawX] = useState<number>(50);
  const [phase, setPhase] = useState<ClawPhase>('idle');
  const [grabbed, setGrabbed] = useState<ClawPrize | null>(null);
  const [clawClosed, setClawClosed] = useState(false);
  const [banner, setBanner] = useState<{ won: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [winCelebration, setWinCelebration] = useState<WinCelebrationData | null>(null);
  const timersRef = useRef<number[]>([]);

  const pool = useMemo(() => CLAW_PRIZES.filter((p) => p.currency === currency), [currency]);
  const stakes: number[] = currency === 'coins' ? COIN_STAKES : CASH_STAKES_CENTS;
  const balance = currency === 'coins' ? user.coins : user.balance;
  const cashPaused = currency === 'cash' && user.excludedUntil > Date.now();
  const canAfford = balance >= stake && !cashPaused;
  const isPlaying = phase !== 'idle' && phase !== 'result';

  // Al cambiar de moneda, usa una apuesta válida para esa moneda.
  useEffect(() => {
    setStake(stakes[1] ?? stakes[0]);
    setClawX(50);
    setBanner(null);
    setGrabbed(null);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currency]);

  useEffect(() => () => timersRef.current.forEach((t) => window.clearTimeout(t)), []);

  const nearest = useMemo(() => {
    let best = pool[0];
    let bestDist = Infinity;
    for (const p of pool) {
      const d = Math.abs(p.xPct - clawX);
      if (d < bestDist) {
        bestDist = d;
        best = p;
      }
    }
    return { prize: best, distance: bestDist };
  }, [pool, clawX]);

  const aligned = nearest.distance <= ALIGN_TOLERANCE;

  const moveClaw = useCallback(
    (delta: number) => {
      if (isPlaying || busy) return;
      setBanner(null);
      setGrabbed(null);
      setPhase('idle');
      setClawX((prev) => Math.max(18, Math.min(88, prev + delta)));
      sound.playRouletteTick(delta > 0 ? 80 : -80);
    },
    [isPlaying, busy]
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        moveClaw(-6);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        moveClaw(6);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [moveClaw]);

  const drop = async () => {
    if (busy || isPlaying) return;
    if (cashPaused) {
      onToast('Tus apuestas en Créditos están pausadas.');
      return;
    }
    if (!canAfford) {
      onToast(currency === 'coins' ? 'No tienes suficiente oro.' : 'No tienes suficientes créditos.');
      return;
    }

    setBusy(true);
    setBanner(null);
    setGrabbed(null);
    setClawClosed(false);

    const target = nearest.prize;
    let roundId: string | null = null;
    try {
      roundId = await onStartRound({
        betKind: currency,
        stakeAmount: stake,
        summary: `Garra · ${target.name}`,
      });
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'No se pudo iniciar la jugada.');
      setBusy(false);
      return;
    }
    if (!roundId) {
      setBusy(false);
      return;
    }

    // Resultado aleatorio: solo si la garra está alineada, con cooldown tras cada premio.
    const sinceWin = loadSinceWin();
    const chance = target.major ? WIN_CHANCE.major : WIN_CHANCE.normal;
    const inCooldown = sinceWin < COOLDOWN_DROPS;
    const won = aligned && !inCooldown && Math.random() < chance;
    saveSinceWin(won ? 0 : Math.min(COOLDOWN_DROPS, sinceWin + 1));

    const payout = won ? stake * target.mult : 0;
    const payoutCents = currency === 'cash' ? payout : 0;
    const coinReward = currency === 'coins' ? payout : 0;
    const multiplierBps = won ? target.mult * 100 : 0;

    setPhase('descending');
    sound.playClawDrop();

    const t1 = window.setTimeout(() => {
      setPhase('grabbing');
      setClawClosed(true);
      if (aligned) setGrabbed(target);
      sound.playChatPop();

      const t2 = window.setTimeout(() => {
        setPhase('lifting');

        const t3 = window.setTimeout(() => {
          if (!won) {
            setPhase('slipping');
            setClawClosed(false);
            setGrabbed(null);
            sound.playClawSlip();
            const t4 = window.setTimeout(() => {
              setPhase('result');
              setBanner({ won: false, text: aligned ? 'Se soltó' : 'Fuera de alcance' });
              void onSettleRound({
                roundId: roundId!,
                betKind: currency,
                stakeAmount: stake,
                outcome: 'lost',
                multiplierBps: 0,
                payoutAmount: 0,
                coinReward: 0,
                summary: `Garra · soltó ${target.name}`,
              }).finally(() => setBusy(false));
            }, 720);
            timersRef.current.push(t4);
          } else {
            setPhase('delivering');
            setClawX(12);
            const t4 = window.setTimeout(() => {
              setClawClosed(false);
              setGrabbed(null);
              setPhase('result');
              sound.playWin();
              const amountLabel =
                currency === 'cash' ? formatCreditsLabel(payoutCents) : `${formatCoins(coinReward)} 🪙`;
              setBanner({ won: true, text: `+${amountLabel}` });
              setWinCelebration({
                id: Date.now(),
                amountLabel,
                currency,
                multiplierLabel: `${target.mult}×`,
                subtitle: target.name,
              });
              void onSettleRound({
                roundId: roundId!,
                betKind: currency,
                stakeAmount: stake,
                outcome: 'won',
                multiplierBps,
                payoutAmount: payoutCents,
                coinReward,
                summary: `Garra · ${target.name} ${target.mult}×`,
              }).finally(() => setBusy(false));
            }, 880);
            timersRef.current.push(t4);
          }
        }, 720);
        timersRef.current.push(t3);
      }, 480);
      timersRef.current.push(t2);
    }, 680);
    timersRef.current.push(t1);
  };

  const cableDropPx =
    phase === 'descending' || phase === 'grabbing' ? 152 : phase === 'lifting' || phase === 'slipping' ? 44 : 22;

  const accent = currency === 'coins' ? '#ffd166' : '#7dd3fc';

  return (
    <div className="mx-auto max-w-[520px] space-y-3">
      <WinCelebration win={winCelebration} onDismiss={() => setWinCelebration(null)} />

      {/* Cabecera */}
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
          <h2 className="font-display text-xl font-black tracking-wide" style={{ color: accent }}>
            Garra Gold
          </h2>
        </div>
        <button
          type="button"
          onClick={onGoWallet}
          className="rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
        >
          {currency === 'coins' ? `🪙 ${formatCoins(user.coins)}` : `💠 ${formatCreditsLabel(user.balance)}`}
        </button>
      </div>

      {/* Moneda */}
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
            disabled={isPlaying}
            onClick={() => setCurrency(opt.id)}
            className={`min-h-[40px] rounded-xl text-sm font-black transition cursor-pointer disabled:opacity-50 ${
              currency === opt.id
                ? 'bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00]'
                : 'text-white/70'
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>

      {/* Foso */}
      <div className="relative overflow-hidden rounded-[24px] border-2 border-[#60a5fa]/50 bg-gradient-to-b from-[#0b2545] to-[#020b18] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.5)]">
        <div className="relative h-[290px] overflow-hidden rounded-2xl bg-[radial-gradient(ellipse_at_50%_20%,#1e3a8a_0%,#0b1d44_48%,#030a1c_100%)] shadow-[inset_0_0_40px_rgba(0,0,0,0.7)]">
          {/* Reflejo del cristal */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(105deg,rgba(255,255,255,0)_28%,rgba(255,255,255,0.12)_38%,rgba(255,255,255,0)_46%,rgba(255,255,255,0.07)_60%,rgba(255,255,255,0)_70%)]" />
          {/* Piso de la vitrina */}
          <div className="pointer-events-none absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-[#1e293b]/90 to-transparent" />
          {/* Riel metálico y garra */}
          <div className="absolute left-0 right-0 top-3 h-2.5 rounded-full bg-gradient-to-r from-[#475569] via-[#e2e8f0] to-[#475569] shadow-[0_2px_6px_rgba(0,0,0,0.6)]" />
          <div
            className="absolute top-3 flex flex-col items-center transition-all duration-500 ease-out"
            style={{ left: `${clawX}%`, transform: 'translateX(-50%)' }}
          >
            <div className="w-[2px] bg-[#cbd5e1] transition-all duration-500" style={{ height: cableDropPx }} />
            <div className="relative h-7 w-9">
              <span
                className={`absolute left-0 top-0 h-4 w-[3px] origin-top rounded bg-[#e2e8f0] transition-transform duration-300 ${
                  clawClosed ? 'rotate-[18deg]' : 'rotate-[32deg]'
                }`}
              />
              <span
                className={`absolute right-0 top-0 h-4 w-[3px] origin-top rounded bg-[#e2e8f0] transition-transform duration-300 ${
                  clawClosed ? '-rotate-[18deg]' : '-rotate-[32deg]'
                }`}
              />
            </div>
          </div>

          {/* Premios de la moneda elegida */}
          {pool.map((p) => {
            const isTarget = aligned && nearest.prize.id === p.id;
            return (
              <div
                key={p.id}
                className="absolute bottom-6 flex w-14 -translate-x-1/2 flex-col items-center"
                style={{ left: `${p.xPct}%` }}
              >
                <div
                  className={`flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/40 bg-gradient-to-b shadow-[0_6px_0_rgba(0,0,0,0.35),0_10px_18px_rgba(0,0,0,0.5)] transition-transform ${p.color} ${
                    isTarget && (phase === 'idle' || phase === 'result') ? 'scale-110 ring-2 ring-[#ffd166]' : ''
                  } ${grabbed?.id === p.id ? '-translate-y-24 opacity-0' : ''}`}
                >
                  <GameSymbol symbol={p.emoji} size={40} />
                </div>
                <span className="mt-1 text-[10px] font-black text-white/80">
                  {p.mult}×{p.major ? ' ★' : ''}
                </span>
              </div>
            );
          })}

          <div className="absolute bottom-0 left-0 flex h-6 w-full items-center justify-center bg-black/60 text-[10px] font-bold tracking-widest text-white/60">
            SALIDA
          </div>
        </div>
      </div>

      {/* Resultado */}
      <div className="flex h-10 items-center justify-center">
        {banner && (
          <span
            className={`rounded-full px-4 py-1.5 text-sm font-black ${
              banner.won ? 'bg-[#22c55e] text-white' : 'bg-white/15 text-white/80'
            }`}
          >
            {banner.text}
          </span>
        )}
      </div>

      {/* Controles */}
      <div className="flex items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => moveClaw(-6)}
          disabled={isPlaying || busy}
          className="flex h-12 w-14 items-center justify-center rounded-2xl bg-white/10 text-white disabled:opacity-40 cursor-pointer"
          aria-label="Mover izquierda"
        >
          <ChevronLeft className="h-6 w-6" />
        </button>
        <button
          type="button"
          onClick={drop}
          disabled={isPlaying || busy || !canAfford}
          className="h-12 flex-1 rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#b8760b] text-base font-black text-[#2a1b00] shadow-[0_5px_0_#7a4f08] transition active:translate-y-0.5 disabled:opacity-40 cursor-pointer"
        >
          {isPlaying ? '…' : `Soltar · ${currency === 'coins' ? `${stake} 🪙` : formatCreditsLabel(stake)}`}
        </button>
        <button
          type="button"
          onClick={() => moveClaw(6)}
          disabled={isPlaying || busy}
          className="flex h-12 w-14 items-center justify-center rounded-2xl bg-white/10 text-white disabled:opacity-40 cursor-pointer"
          aria-label="Mover derecha"
        >
          <ChevronRight className="h-6 w-6" />
        </button>
      </div>

      {/* Apuesta */}
      <div className="grid grid-cols-4 gap-2">
        {stakes.map((s) => (
          <button
            key={s}
            type="button"
            disabled={isPlaying}
            onClick={() => setStake(s)}
            className={`min-h-[40px] rounded-xl text-xs font-black cursor-pointer disabled:opacity-50 ${
              stake === s ? 'bg-[#ffd166] text-[#2a1b00]' : 'bg-white/10 text-white/80'
            }`}
          >
            {currency === 'coins' ? `🪙 ${s}` : formatCreditsLabel(s)}
          </button>
        ))}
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
