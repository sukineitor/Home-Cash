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
  SLOT_SYMBOLS,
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
      timersRef.current.forEach((t) => window.clearTimeout(t));
      if (spinRef.current) window.clearInterval(spinRef.current);
    },
    []
  );

  const later = (ms: number, fn: () => void) => {
    const t = window.setTimeout(fn, ms);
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
      setCelebration({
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
    }).finally(() => setBusy(false));
  };

  const play = async () => {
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
    setCelebration(null);
    let roundId: string | null = null;
    try {
      roundId = await onStartRound({ betKind: currency, stakeAmount: stake, summary: `${def.title}` });
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'No se pudo iniciar la jugada.');
      setBusy(false);
      return;
    }
    if (!roundId) {
      setBusy(false);
      return;
    }

    // El resultado se decide al empezar, y la animación solo lo muestra.
    setPhase('playing');
    setRevealed(0);
    sound.playRouletteTick(40);

    if (game === 'slots') {
      const r = spinSlots();
      setOutcome(r.outcome);
      const emojis = SLOT_SYMBOLS.map((s) => s.emoji);
      let ticks = 0;
      spinRef.current = window.setInterval(() => {
        ticks += 1;
        setShown([0, 1, 2].map(() => emojis[Math.floor(Math.random() * emojis.length)]));
        sound.playRouletteTick(30);
      }, 90);
      later(1200, () => {
        if (spinRef.current) window.clearInterval(spinRef.current);
        setShown(r.symbols);
        finish(r.outcome, `Tragamonedas · ${r.outcome.label}`, roundId!);
      });
    } else if (game === 'scratch') {
      const r = scratchCard();
      setOutcome(r.outcome);
      setShown(r.cells);
      [1, 2, 3].forEach((n, i) => later(350 * n, () => setRevealed(n)));
      later(350 * 3 + 300, () => finish(r.outcome, `Rasca · ${r.outcome.label}`, roundId!));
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
  };

  const resultText = outcome ? (outcome.mult > 0 ? `+${outcome.label}` : outcome.label) : '';
  const won = !!outcome && outcome.mult > 0;

  const visual = useMemo(() => {
    if (game === 'slots') {
      return (
        <div className="flex items-center justify-center gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className={`flex h-24 w-20 items-center justify-center rounded-2xl border-2 border-[#fde68a]/60 bg-[linear-gradient(180deg,#2a0f2a_0%,#120612_50%,#2a0f2a_100%)] shadow-[inset_0_2px_10px_rgba(0,0,0,0.8),0_6px_14px_rgba(0,0,0,0.5)] ${
                isPlaying ? 'animate-pulse' : ''
              }`}
            >
              <GameSymbol symbol={shown[i] ?? '❔'} size={58} />
            </div>
          ))}
        </div>
      );
    }
    if (game === 'scratch') {
      return (
        <div className="flex items-center justify-center gap-3">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              style={
                revealed > i
                  ? undefined
                  : {
                      backgroundImage:
                        'repeating-linear-gradient(135deg, rgba(255,255,255,0.22) 0 6px, transparent 6px 12px), linear-gradient(160deg, #f8fafc 0%, #cbd5e1 35%, #94a3b8 70%, #e2e8f0 100%)',
                      boxShadow: 'inset 0 2px 6px rgba(255,255,255,0.7), inset 0 -4px 10px rgba(0,0,0,0.25), 0 8px 16px rgba(0,0,0,0.45)',
                    }
              }
              className={`flex h-24 w-20 items-center justify-center rounded-2xl border-2 text-4xl transition-all duration-300 ${
                revealed > i
                  ? 'border-[#a3e635] bg-gradient-to-b from-white to-[#e2e8f0] text-5xl shadow-[0_8px_16px_rgba(0,0,0,0.4)]'
                  : 'border-[#e2e8f0]/80 text-white/60'
              }`}
            >
              {revealed > i ? <GameSymbol symbol={shown[i]} size={58} /> : '?'}
            </div>
          ))}
        </div>
      );
    }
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
        <button
          type="button"
          onClick={onGoWallet}
          className="rounded-xl border border-white/15 bg-black/30 px-3 py-1.5 text-xs font-bold text-white cursor-pointer"
        >
          {currency === 'coins' ? `🪙 ${formatCoins(user.coins)}` : `💠 ${formatCreditsLabel(user.balance)}`}
        </button>
      </div>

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

      <img src={`/game-art/${game}.svg`} alt="" className="aspect-[4/3] max-h-72 w-full rounded-[24px] border-2 border-white/10 object-cover shadow-xl" />
      <div
        className="rounded-[24px] border-2 bg-gradient-to-b from-[#1e1b2e] to-[#0b0a14] p-5 shadow-[0_18px_40px_rgba(0,0,0,0.5)]"
        style={{ borderColor: `${def.accent}aa` }}
      >
        <div className="flex min-h-[170px] items-center justify-center">{visual}</div>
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
        onClick={play}
        disabled={isPlaying || busy || !canAfford}
        className="h-12 w-full rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#b8760b] text-base font-black text-[#2a1b00] shadow-[0_5px_0_#7a4f08] transition active:translate-y-0.5 disabled:opacity-40 cursor-pointer"
      >
        {isPlaying ? '…' : `Jugar · ${currency === 'coins' ? `${stake} 🪙` : formatCreditsLabel(stake)}`}
      </button>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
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

export { FISH };
