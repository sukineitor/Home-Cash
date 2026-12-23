import { winRateFor } from '../utils/odds';
import { GoldIcon } from './GoldIcon';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Repeat } from 'lucide-react';
import { UserAccount } from '../types';
import {
  CloudLiveBetDoc,
  subscribeCloudLiveBets,
} from '../services/firestoreService';
import {
  LiveTableBetEntry,
  generateDiceBotBets,
} from '../utils/liveTableFeed';
import { sound } from '../utils/sound';
import { formatCoins, formatCredits, formatCreditsLabel } from '../utils/storage';
import { CasinoDie } from './CasinoDie';
import { CreditIcon } from './CreditIcon';
import { StakePicker } from './StakePicker';
import { LiveBetsPanel } from './LiveBetsPanel';
import { AutoPlayControls, useAutoPlay } from './AutoPlayControls';
import { WinCelebration, WinCelebrationData } from './WinCelebration';

interface DiceBetGameViewProps {
  user: UserAccount;
  username: string;
  communityNames: string[];
  isCloudMode: boolean;
  onStartRound: (params: {
    betKind: 'coins' | 'cash';
    stakeAmount: number;
    summary: string;
  }) => Promise<string | null>;
  onSettleRound: (params: {
    roundId: string;
    betKind: 'coins' | 'cash';
    stakeAmount: number;
    outcome: 'won' | 'lost';
    multiplierBps: number;
    payoutAmount: number;
    summary: string;
  }) => Promise<void>;
  onToast: (msg: string) => void;
}

type DiceBetId = 'low' | 'high' | 'even' | 'odd' | 'seven' | 'double';

interface DiceOption {
  id: DiceBetId;
  label: string;
  hint: string;
  mult: number;
}

const DICE_OPTIONS: DiceOption[] = [
  { id: 'low', label: 'Menor', hint: 'Suma 2 a 6', mult: 2 },
  { id: 'seven', label: 'Siete', hint: 'Suma 7', mult: 5 },
  { id: 'high', label: 'Mayor', hint: 'Suma 8 a 12', mult: 2 },
  { id: 'even', label: 'Par', hint: 'Suma par', mult: 2 },
  { id: 'double', label: 'Dobles', hint: 'Dados iguales', mult: 5 },
  { id: 'odd', label: 'Impar', hint: 'Suma impar', mult: 2 },
];

const COIN_STAKES = [20, 50, 100, 200, 500];
const CASH_STAKES = [50, 100, 200, 500, 1000]; // 5, 10, 20, 50, 100 Cr
// Créditos: Siete Oro y Dobles pagan 2× (en Oro 5×) para que la casa tenga ventaja con 40% de victorias.
const payMultOf = (opt: { id: string; mult: number }, kind: 'coins' | 'cash') =>
  kind === 'cash' && (opt.id === 'seven' || opt.id === 'double') ? 2 : opt.mult;

function evaluateDiceBet(bet: DiceBetId, d1: number, d2: number): boolean {
  const sum = d1 + d2;
  switch (bet) {
    case 'low':
      return sum >= 2 && sum <= 6;
    case 'high':
      return sum >= 8 && sum <= 12;
    case 'even':
      return sum % 2 === 0;
    case 'odd':
      return sum % 2 === 1;
    case 'seven':
      return sum === 7;
    case 'double':
      return d1 === d2;
  }
}

const ROLL_MS = 1150;

export const DiceBetGameView: React.FC<DiceBetGameViewProps> = ({
  user,
  username,
  communityNames,
  isCloudMode,
  onStartRound,
  onSettleRound,
  onToast,
}) => {
  const [betKind, setBetKind] = useState<'coins' | 'cash'>('coins');
  const [coinStake, setCoinStake] = useState<number>(50);
  const [cashStake, setCashStake] = useState<number>(50); // 5 Cr
  const [selectedBet, setSelectedBet] = useState<DiceBetId>('high');

  const [die1, setDie1] = useState<number>(5);
  const [die2, setDie2] = useState<number>(4);
  const [rolling, setRolling] = useState<boolean>(false);
  const [rollId, setRollId] = useState(0);
  const [rollMs, setRollMs] = useState(ROLL_MS);
  const [showAuto, setShowAuto] = useState(false);
  const [recentRolls, setRecentRolls] = useState<
    Array<{ id: number; d1: number; d2: number; sum: number }>
  >([]);
  const [lastResultText, setLastResultText] = useState<string>(
    '¿Qué va a salir? Elige y lanza'
  );
  const [winPopup, setWinPopup] = useState<WinCelebrationData | null>(null);
  const [userLiveEntry, setUserLiveEntry] = useState<LiveTableBetEntry | null>(
    null
  );
  const roundSeqRef = useRef<number>(1);
  const [botFeed, setBotFeed] = useState<LiveTableBetEntry[]>(() =>
    generateDiceBotBets(1, communityNames, username).map((b, i) =>
      i < 4
        ? {
            ...b,
            status: Math.random() < 0.45 ? 'won' : 'lost',
            multiplierBps: b.pickKind === 'seven' || b.pickKind === 'double' ? 500 : 200,
            payoutAmount:
              Math.random() < 0.45
                ? b.stakeAmount * (b.pickKind === 'seven' || b.pickKind === 'double' ? 5 : 2)
                : 0,
          }
        : b
    )
  );
  const [cloudFeed, setCloudFeed] = useState<CloudLiveBetDoc[]>([]);
  const mountedRef = useRef(true);
  const tickTimerRef = useRef<number | null>(null);
  // Liquidación pendiente: si el jugador sale con los dados en el aire, se paga igual.
  const settleRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      settleRef.current?.();
      if (tickTimerRef.current !== null) {
        window.clearTimeout(tickTimerRef.current);
      }
    };
  }, []);

  // Continuous live bets stream (bots always active even when solo)
  useEffect(() => {
    const interval = window.setInterval(() => {
      roundSeqRef.current += 1;
      const fresh = generateDiceBotBets(
        roundSeqRef.current,
        communityNames,
        username
      ).slice(0, 3).map((b) => {
        const rollWon = Math.random() < (b.pickKind === 'seven' || b.pickKind === 'double' ? 0.22 : 0.44);
        const mult = b.pickKind === 'seven' || b.pickKind === 'double' ? 5 : 2;
        return {
          ...b,
          status: rollWon ? ('won' as const) : ('lost' as const),
          multiplierBps: rollWon ? mult * 100 : 0,
          payoutAmount: rollWon ? b.stakeAmount * mult : 0,
          updatedAt: Date.now(),
        };
      });
      setBotFeed((prev) => [...fresh, ...prev].slice(0, 12));
    }, 3400);
    return () => window.clearInterval(interval);
  }, [communityNames, username]);

  useEffect(() => {
    if (!isCloudMode) {
      setCloudFeed([]);
      return;
    }
    return subscribeCloudLiveBets('dice', (items) => {
      setCloudFeed(items);
    });
  }, [isCloudMode]);

  const activeStake = betKind === 'coins' ? coinStake : cashStake;
  const activeOpt =
    DICE_OPTIONS.find((o) => o.id === selectedBet) || DICE_OPTIONS[0];
  const wholeBalanceCoins = Math.floor(user.coins);
  const wholeBalanceCash = Math.floor(user.balance);
  const canAfford =
    betKind === 'coins'
      ? wholeBalanceCoins >= activeStake
      : wholeBalanceCash >= activeStake;

  const mergedFeed = useMemo<LiveTableBetEntry[]>(() => {
    const mappedCloud: LiveTableBetEntry[] = cloudFeed
      .filter((c) => c.uid !== user.uid)
      .map((c) => ({
        id: c.id,
        username: c.username,
        betKind: c.betKind,
        stakeAmount: Math.round(c.stakeAmount),
        status: c.status,
        multiplierBps: c.multiplierBps,
        payoutAmount: Math.round(c.payoutAmount),
        detail: c.detail,
        updatedAt: c.updatedAt,
        isUser: false,
      }));
    const list: LiveTableBetEntry[] = [];
    if (userLiveEntry) list.push(userLiveEntry);
    list.push(...mappedCloud, ...botFeed);
    return list.slice(0, 14);
  }, [botFeed, cloudFeed, user.uid, userLiveEntry]);

  const auto = useAutoPlay(() => handleRoll(), 1900);

  const handleRoll = async (): Promise<boolean> => {
    if (rolling) return false;
    if (!canAfford) {
      onToast(
        betKind === 'coins'
          ? 'No tienes suficientes monedas.'
          : 'No tienes suficientes créditos. Recarga en Caja.'
      );
      return false;
    }

    const opt = activeOpt;
    const roundId = await onStartRound({
      betKind,
      stakeAmount: activeStake,
      summary: `Dados de Oro · ${opt.label} (${payMultOf(opt, betKind)}×)`,
    });
    if (!roundId || !mountedRef.current) return false;

    setRolling(true);
    setWinPopup(null);
    setLastResultText('Lanzando…');
    sound.playDiceRoll();

    setUserLiveEntry({
      id: `user_${roundId}`,
      username,
      betKind,
      stakeAmount: activeStake,
      status: 'playing',
      multiplierBps: payMultOf(opt, betKind) * 100,
      payoutAmount: 0,
      detail: opt.label,
      updatedAt: Date.now(),
      isUser: true,
    });

    // Primero se decide si gana la jugada (según la moneda) y luego se reparten los dados.
    const wantWin = Math.random() < winRateFor(betKind);
    let finalD1 = 1;
    let finalD2 = 1;
    let won = false;
    for (let tries = 0; tries < 5000; tries++) {
      finalD1 = 1 + Math.floor(Math.random() * 6);
      finalD2 = 1 + Math.floor(Math.random() * 6);
      won = evaluateDiceBet(opt.id, finalD1, finalD2);
      if (won === wantWin) break;
    }
    const finalSum = finalD1 + finalD2;
    const payout = won ? activeStake * payMultOf(opt, betKind) : 0;
    const multBps = won ? payMultOf(opt, betKind) * 100 : 0;

    settleRef.current = () => {
      settleRef.current = null;
      void onSettleRound({
      roundId,
      betKind,
      stakeAmount: activeStake,
      outcome: won ? 'won' : 'lost',
      multiplierBps: multBps,
      payoutAmount: payout,
      summary: won
        ? `Dados de Oro · ${opt.label} (${finalD1}+${finalD2}=${finalSum})`
        : `Dados de Oro · Sin acierto (${finalD1}+${finalD2}=${finalSum})`,
    });
    };

    // Los dados ruedan en 3D y caen en el resultado; el premio se anuncia al detenerse.
    const duration = ROLL_MS / auto.speedRef.current;
    setRollMs(duration);
    setDie1(finalD1);
    setDie2(finalD2);
    setRollId((n) => n + 1);
    if (tickTimerRef.current !== null) window.clearTimeout(tickTimerRef.current);
    tickTimerRef.current = window.setTimeout(() => {
      tickTimerRef.current = null;
      if (!mountedRef.current) return;
      setRolling(false);
      setRecentRolls((prev) =>
        [
          { id: Date.now(), d1: finalD1, d2: finalD2, sum: finalSum },
          ...prev,
        ].slice(0, 10)
      );

      setUserLiveEntry({
        id: `user_${roundId}`,
        username,
        betKind,
        stakeAmount: activeStake,
        status: won ? 'won' : 'lost',
        multiplierBps: multBps,
        payoutAmount: payout,
        detail: `${finalD1} + ${finalD2} = ${finalSum}`,
        updatedAt: Date.now(),
        isUser: true,
      });

      if (won) {
        sound.playWin();
        setLastResultText(
          `¡Salió ${finalD1} + ${finalD2} = ${finalSum}! Ganaste ${
            betKind === 'coins'
              ? `${formatCoins(payout)} 🪙`
              : formatCreditsLabel(payout)
          }`
        );
        setWinPopup({
          id: Date.now(),
          amountLabel:
            betKind === 'coins'
              ? formatCoins(payout)
              : formatCreditsLabel(payout),
          currency: betKind,
          multiplierLabel: `${payMultOf(opt, betKind)}×`,
          subtitle: `${opt.label} · ${finalD1} + ${finalD2} = ${finalSum}`,
        });
      } else {
        sound.playClawSlip();
        setLastResultText(
          `Salió ${finalD1} + ${finalD2} = ${finalSum}. No era ${opt.label}.`
        );
      }

      settleRef.current?.();
    }, duration + 80);
    return true;
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">
      <WinCelebration win={winPopup} onDismiss={() => setWinPopup(null)} />

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        <div className="space-y-3 lg:col-span-7">
          {/* Mesa */}
          <div className="relative overflow-hidden rounded-[28px] border-2 border-[#ffd166]/50 bg-[radial-gradient(circle_at_50%_45%,#1b7a4a_0%,#0a3d25_55%,#04180f_100%)] px-4 pb-4 pt-3 text-center shadow-2xl">
            <h2 className="font-display text-xl font-black text-[#ffd166]">Dados de Oro</h2>
            <div className="flex items-center justify-center gap-5 pb-8 pt-12">
              <CasinoDie value={die1} rollId={rollId} durationMs={rollMs} tone="gold" />
              <span className="w-16 text-5xl font-black text-white tabular-nums drop-shadow-[0_2px_12px_rgba(255,209,102,0.6)]">
                {rolling ? '?' : die1 + die2}
              </span>
              <CasinoDie value={die2} rollId={rollId} durationMs={rollMs} tone="ruby" />
            </div>
            <p aria-live="polite" className="min-h-6 text-base font-extrabold text-white">{lastResultText}</p>
            {recentRolls.length > 0 && (
              <div className="mt-2 flex items-center justify-center gap-1.5" aria-label="Últimas sumas">
                {recentRolls.slice(0, 7).map((x, i) => (
                  <span
                    key={x.id}
                    className={`flex h-7 min-w-7 items-center justify-center rounded-full px-1.5 text-xs font-black tabular-nums ${
                      i === 0 ? 'bg-[#ffd166] text-[#2a1b00]' : 'bg-black/35 text-white/75'
                    }`}
                  >
                    {x.sum}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Jugada */}
          <div className="grid grid-cols-3 gap-2">
            {DICE_OPTIONS.map((opt) => {
              const active = selectedBet === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={active}
                  disabled={rolling || auto.autoRunning}
                  onClick={() => setSelectedBet(opt.id)}
                  className={`flex min-h-[74px] flex-col items-center justify-center rounded-2xl border-2 px-1 text-center transition cursor-pointer ${
                    active ? 'border-[#ffd166] bg-[#ffd166] text-[#2a1b00] shadow-[0_0_18px_rgba(255,209,102,0.45)]' : 'border-white/15 bg-[#0b0b2f] text-white'
                  }`}
                >
                  <span className="text-base font-black leading-tight">
                    {opt.label} <span className={active ? 'text-[#7a3f00]' : 'text-[#ffd166]'}>{payMultOf(opt, betKind)}×</span>
                  </span>
                  <span className={`mt-0.5 text-[11px] font-bold ${active ? 'text-[#5c3a00]' : 'text-[#bfe0cd]'}`}>{opt.hint}</span>
                </button>
              );
            })}
          </div>

          {/* Apuesta */}
          <div className="flex items-center gap-2">
            <div className="flex shrink-0 gap-1 rounded-2xl bg-black/40 p-1.5">
              {(['coins', 'cash'] as const).map((k) => (
                <button
                  key={k}
                  type="button"
                  aria-label={k === 'coins' ? 'Jugar con Oro' : 'Jugar con Créditos'}
                  aria-pressed={betKind === k}
                  disabled={rolling || auto.autoRunning}
                  onClick={() => setBetKind(k)}
                  className={`flex h-12 w-12 items-center justify-center rounded-xl cursor-pointer ${
                    betKind === k ? 'bg-white/20 ring-2 ring-[#ffd166]' : 'opacity-45'
                  }`}
                >
                  {k === 'coins' ? <GoldIcon className="h-9 w-9" /> : <CreditIcon className="h-9 w-9" />}
                </button>
              ))}
            </div>
            <div className="min-w-0 flex-1">
              <StakePicker
                kind={betKind}
                stakes={betKind === 'coins' ? COIN_STAKES : CASH_STAKES}
                value={activeStake}
                onChange={betKind === 'coins' ? setCoinStake : setCashStake}
                disabled={rolling || auto.autoRunning}
              />
            </div>
          </div>

          <div className="flex gap-2">
            <button
              type="button"
              disabled={rolling || !canAfford || auto.autoRunning}
              onClick={() => void handleRoll()}
              className="flex min-h-[64px] flex-1 flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#d99b1e] px-3 font-black text-[#2a1b00] shadow-[0_5px_0_#7a4c04] active:translate-y-0.5 disabled:opacity-50 cursor-pointer"
            >
              <span className="text-xl leading-tight">{rolling ? 'Lanzando…' : canAfford ? 'Lanzar' : 'Saldo insuficiente'}</span>
              {!rolling && canAfford && (
                <span className="text-xs font-bold">
                  Ganas {betKind === 'coins' ? `${formatCoins(activeStake * payMultOf(activeOpt, betKind))} de Oro` : `${formatCredits(activeStake * payMultOf(activeOpt, betKind))} Créditos`}
                </span>
              )}
            </button>
            <button
              type="button"
              aria-expanded={showAuto || auto.autoRunning}
              onClick={() => setShowAuto((v) => !v)}
              className={`flex w-[72px] shrink-0 flex-col items-center justify-center rounded-2xl border-2 text-xs font-black cursor-pointer ${
                showAuto || auto.autoRunning ? 'border-[#ffd166] text-[#ffd166]' : 'border-white/20 text-white'
              }`}
            >
              <Repeat className="h-6 w-6" />
              Auto
            </button>
          </div>
          {(showAuto || auto.autoRunning) && <AutoPlayControls auto={auto} canAfford={canAfford} busy={rolling} />}
        </div>

        {/* Live Players Feed */}
        <div className="hidden lg:col-span-5 lg:block">
          <LiveBetsPanel
            title="Jugadores en Mesa"
            roundStatusLabel={rolling ? 'Lanzando…' : 'En vivo'}
            entries={mergedFeed}
          />
        </div>
      </div>
    </div>
  );
};
