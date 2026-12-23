import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Info, Minus, Plus, Repeat, Volume2, VolumeX, X, Zap } from 'lucide-react';
import { formatCoins, formatCredits } from '../../utils/storage';
import { CreditIcon } from '../CreditIcon';
import { GoldIcon } from '../GoldIcon';
import {
  PAYLINES, REELS, ROWS, SYMBOLS, SYMBOL_IDS, VAULT_DIAMONDS, VAULT_MULT, VAULT_SIZE,
  deadGrid, linePay, spin, type Currency, type Grid, type SpinResult,
} from './diamondEngine';
import { Reel, artOf } from './diamondReel';
import { DiamondFx } from './diamondFx';
import { DiamondSound, type WinTier } from './diamondSound';
import './diamond.css';

interface DiamondSpinGameProps {
  user: { playerId: string; coins: number; balance: number };
  onStartRound: (args: { betKind: Currency; stakeAmount: number; summary: string }) => Promise<string | null>;
  onSettleRound: (args: {
    roundId: string;
    betKind: Currency;
    stakeAmount: number;
    outcome: 'won' | 'lost';
    multiplierBps: number;
    payoutAmount: number;
    coinReward: number;
    summary: string;
  }) => Promise<unknown>;
  onToast: (message: string) => void;
}

// Apuestas en unidades visibles. 1 Crédito = 10 en el saldo interno.
const STAKES: Record<Currency, number[]> = { cash: [5, 10, 20, 50, 100], coins: [10, 25, 50, 100, 250] };
const toStored = (c: Currency, units: number) => (c === 'cash' ? units * 10 : units);
const fmt = (c: Currency, units: number) => (c === 'cash' ? formatCredits(units * 10) : formatCoins(units));

const SOUND_KEY = 'homecash.diamond.sound';
const LINE_COLORS = ['#38bdf8', '#facc15', '#4ade80', '#fb923c', '#e879f9', '#fb7185', '#22d3ee', '#a3e635'];
const SHOWCASE: Grid = [
  ['cherry', 'diamond', 'plum', 'orange'],
  ['bell', 'diamond', 'lemon', 'grapes'],
  ['plum', 'diamond', 'watermelon', 'cherry'],
  ['orange', 'diamond', 'bell', 'lemon'],
  ['grapes', 'diamond', 'cherry', 'watermelon'],
];

// La bóveda se guarda por jugador, moneda y apuesta: así el premio siempre corresponde a lo jugado.
type Vaults = Record<string, number>;
const vaultStore = (playerId: string) => `homecash.diamond.vault.${playerId}`;
function readVaults(playerId: string): Vaults {
  try {
    const v = JSON.parse(localStorage.getItem(vaultStore(playerId)) || '{}');
    return v && typeof v === 'object' ? v : {};
  } catch {
    return {};
  }
}
const vaultCount = (v: Vaults, key: string) => Math.min(VAULT_SIZE - 1, Math.max(0, Math.floor(Number(v[key]) || 0)));

interface Round {
  id: string;
  currency: Currency;
  bet: number;
  result: SpinResult;
  charged: boolean;
  jackpot: boolean;
  payout: number;
  vaultBefore: number;
  settled: boolean;
}

const CoinIcon: React.FC<{ kind: Currency; className?: string }> = ({ kind, className }) =>
  kind === 'coins' ? <GoldIcon className={className} /> : <CreditIcon className={className} />;

export const DiamondSpinGame: React.FC<DiamondSpinGameProps> = (props) => {
  const { user } = props;
  const latest = useRef(props);
  latest.current = props;

  const [currency, setCurrency] = useState<Currency>('coins');
  const [stakeIdx, setStakeIdx] = useState(0);
  const [phase, setPhase] = useState<'idle' | 'starting' | 'spinning'>('idle');
  const [auto, setAuto] = useState(false);
  const [turbo, setTurbo] = useState(false);
  const [soundOn, setSoundOn] = useState(() => {
    try { return localStorage.getItem(SOUND_KEY) !== 'off'; } catch { return true; }
  });
  const [vaults, setVaults] = useState<Vaults>(() => readVaults(user.playerId));
  const [fullVault, setFullVault] = useState(false);
  const [win, setWin] = useState(0);
  const [last, setLast] = useState<Round | null>(null);
  const [lineIdx, setLineIdx] = useState(0);
  const [banner, setBanner] = useState<{ tier: WinTier; amount: number; currency: Currency } | null>(null);
  const [showPays, setShowPays] = useState(false);
  const [hot, setHot] = useState<number[]>([]);

  const bet = STAKES[currency][stakeIdx];
  const vaultKey = `${currency}-${bet}`;
  const filled = fullVault ? VAULT_SIZE : vaultCount(vaults, vaultKey);

  const hosts = useRef<(HTMLDivElement | null)[]>([]);
  const sockets = useRef<(HTMLDivElement | null)[]>([]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const reels = useRef<Reel[]>([]);
  const fx = useRef<DiamondFx | null>(null);
  const sfx = useRef<DiamondSound | null>(null);
  if (!sfx.current) sfx.current = new DiamondSound();
  sfx.current.enabled = soundOn;
  const round = useRef<Round | null>(null);
  const settling = useRef<Promise<unknown>>(Promise.resolve());
  const busy = useRef(false);
  const alive = useRef(true);
  const raf = useRef(0);
  const timers = useRef<number[]>([]);
  const shown = useRef<Grid>(SHOWCASE);
  const autoRef = useRef(auto);
  autoRef.current = auto;
  const turboRef = useRef(turbo);
  turboRef.current = turbo;

  const later = (fn: () => void, ms: number) => { timers.current.push(window.setTimeout(fn, ms)); };
  const clearTimers = () => { timers.current.forEach(clearTimeout); timers.current = []; };

  // Registra el premio y la bóveda una sola vez, aunque el jugador salga a mitad del giro.
  const settle = useCallback((r: Round) => {
    if (r.settled) return;
    r.settled = true;
    const p = latest.current;
    if (r.charged) {
      const next = readVaults(p.user.playerId);
      next[`${r.currency}-${r.bet}`] = r.jackpot ? 0 : r.vaultBefore + 1;
      try { localStorage.setItem(vaultStore(p.user.playerId), JSON.stringify(next)); } catch { /* sin almacenamiento */ }
      if (alive.current) setVaults(next);
    }
    const won = r.payout > 0;
    settling.current = Promise.resolve(
      p.onSettleRound({
        roundId: r.id,
        betKind: r.currency,
        stakeAmount: toStored(r.currency, r.bet),
        outcome: won ? 'won' : 'lost',
        multiplierBps: won ? Math.ceil((r.payout * 100) / r.bet) : 0,
        payoutAmount: toStored(r.currency, r.payout),
        coinReward: 0,
        summary: `Diamond Spin · ${r.jackpot ? 'Premio Mayor' : won ? `${r.result.lines.length} líneas` : 'sin premio'}`,
      })
    ).catch(() => p.onToast('No se pudo registrar el resultado. Revisa tu conexión.'));
  }, []);

  useEffect(() => {
    alive.current = true;
    reels.current = hosts.current.map((h, i) => new Reel(h!, i));
    reels.current.forEach((r, i) => r.show(shown.current[i]));
    fx.current = new DiamondFx(canvas.current!);
    // El efecto puede montarse dos veces en desarrollo.
    return () => {
      alive.current = false;
      cancelAnimationFrame(raf.current);
      clearTimers();
      fx.current?.stop();
      sfx.current?.close();
      if (round.current) settle(round.current);
    };
  }, [settle]);

  const loop = useCallback((now: number) => {
    let active = false;
    let tick = false;
    reels.current.forEach((r) => {
      if (r.frame(now)) tick = true;
      if (r.spinning) active = true;
    });
    if (tick && now - lastTick.current > 80) {
      lastTick.current = now;
      sfx.current?.tick(Math.floor(now / 80));
    }
    raf.current = active ? requestAnimationFrame(loop) : 0;
  }, []);
  const lastTick = useRef(0);

  const finish = (r: Round) => {
    settle(r);
    round.current = null;
    busy.current = false;
    clearTimers();
    setHot([]);
    setPhase('idle');
    setLast(r);
    setLineIdx(0);

    const cells = Array.from({ length: REELS }, () => new Set<number>());
    r.result.lines.forEach((l) => { for (let i = 0; i < l.count; i++) cells[i].add(PAYLINES[l.line][i]); });
    reels.current.forEach((reel, i) => reel.mark(cells[i]));

    if (r.charged) {
      const from: DOMRect[] = [];
      hosts.current.forEach((h) => h?.querySelectorAll('.ds-gem').forEach((g) => from.push(g.getBoundingClientRect())));
      const to = sockets.current[r.vaultBefore]?.getBoundingClientRect();
      if (to) fx.current?.comets(from, to);
      sfx.current?.socket(r.vaultBefore);
      if (r.jackpot) { setFullVault(true); later(() => setFullVault(false), 3600); }
    }

    let pause = 420;
    if (r.payout > 0) {
      const ratio = r.payout / r.bet;
      const tier: WinTier = r.jackpot ? 'jackpot' : ratio >= 10 ? 'mega' : ratio >= 5 ? 'big' : 'small';
      sfx.current?.win(tier);
      fx.current?.coins(tier === 'small' ? 14 : tier === 'big' ? 34 : 60, r.currency === 'coins', tier === 'small' ? 0.8 : 1.15);
      if (tier === 'mega' || tier === 'jackpot') fx.current?.burst(36);
      for (let s = 1; s <= 14; s++) later(() => setWin(Math.round((r.payout * s) / 14)), s * 32);
      if (tier !== 'small') {
        setBanner({ tier, amount: r.payout, currency: r.currency });
        if (autoRef.current) later(() => setBanner(null), 2800);
      }
      pause = tier === 'small' ? 1150 : 3000;
    } else if (r.charged) pause = 1100;
    if (autoRef.current) later(() => { if (autoRef.current) void play(); }, pause);
  };

  const play = async () => {
    const p = latest.current;
    if (busy.current) {
      const now = performance.now();
      reels.current.forEach((r) => r.slam(now));
      return;
    }
    const balance = currency === 'cash' ? p.user.balance : p.user.coins;
    if (Math.floor(balance) < toStored(currency, bet)) {
      setAuto(false);
      p.onToast(currency === 'cash' ? 'No te alcanzan los Créditos para esta apuesta.' : 'No te alcanza el Oro para esta apuesta.');
      return;
    }
    busy.current = true;
    clearTimers();
    setFullVault(false);
    setBanner(null);
    setWin(0);
    setLast(null);
    setPhase('starting');
    sfx.current?.spinStart();
    const fast = turboRef.current || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Los rodillos arrancan ya; el resultado se sortea recién cuando la apuesta quedó registrada.
    const t0 = performance.now();
    reels.current.forEach((r) => r.free(t0, fast));
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(loop);

    let id: string | null = null;
    let error = '';
    try {
      await settling.current;
      id = await p.onStartRound({
        betKind: currency,
        stakeAmount: toStored(currency, bet),
        summary: `Diamond Spin · ${fmt(currency, bet)} ${currency === 'cash' ? 'Créditos' : 'Oro'}`,
      });
    } catch (err) {
      error = err instanceof Error && !err.message.startsWith('{') ? err.message : '';
    }
    if (!id) {
      busy.current = false;
      if (!alive.current) return;
      cancelAnimationFrame(raf.current);
      reels.current.forEach((r, i) => r.show(shown.current[i]));
      setAuto(false);
      setPhase('idle');
      p.onToast(error || 'No se pudo iniciar el giro. Intenta de nuevo.');
      return;
    }

    const result = spin(bet, currency);
    const charged = result.diamonds >= VAULT_DIAMONDS;
    const vaultBefore = vaultCount(readVaults(p.user.playerId), vaultKey);
    const jackpot = charged && vaultBefore + 1 >= VAULT_SIZE;
    const r: Round = {
      id, currency, bet, result, charged, jackpot, vaultBefore, settled: false,
      payout: result.lineWin + (jackpot ? bet * VAULT_MULT : 0),
    };
    round.current = r;
    if (!alive.current) { settle(r); return; }

    setPhase('spinning');
    shown.current = result.grid;
    const gems = result.grid.map((c) => c.filter((s) => s === 'diamond').length);
    const seen = (n: number) => gems.slice(0, n).reduce((a, b) => a + b, 0);
    // Suspenso solo si de verdad ya hay 2 diamantes o más a la vista.
    const slow = !fast && seen(3) >= 2;
    const now = performance.now();
    let stopped = 0;
    reels.current.forEach((reel, i) => {
      const extra = slow && i >= 3 ? (i - 2) * 14 : 0;
      reel.land(now, result.grid[i], (fast ? 2 + i * 2 : 7 + i * 5) + extra, () => {
        stopped++;
        sfx.current?.reelStop(i, seen(i + 1), gems[i] > 0);
        if (slow && i >= 2 && i < REELS - 1) { setHot([i + 1]); sfx.current?.anticipation(); }
        if (stopped === REELS) later(() => finish(r), 90);
      });
    });
    // Si el teléfono pausó la animación (pantalla apagada), el giro termina igual.
    later(() => reels.current.forEach((reel) => reel.finish()), 7000);
  };

  // Recorre las líneas ganadoras.
  const lines = last?.result.lines ?? [];
  useEffect(() => {
    if (lines.length < 2) return undefined;
    const t = window.setInterval(() => setLineIdx((i) => (i + 1) % Math.min(8, lines.length)), 1100);
    return () => clearInterval(t);
  }, [last, lines.length]);

  // El giro automático se detiene si se deja la pantalla.
  useEffect(() => {
    const stop = () => { if (document.hidden) setAuto(false); };
    document.addEventListener('visibilitychange', stop);
    return () => document.removeEventListener('visibilitychange', stop);
  }, []);

  const changeStake = (d: number) => {
    sfx.current?.bet(d > 0);
    setStakeIdx((i) => Math.min(STAKES[currency].length - 1, Math.max(0, i + d)));
    setLast(null);
    setWin(0);
    setFullVault(false);
    reels.current.forEach((r) => r.mark(new Set()));
  };
  const changeCurrency = (c: Currency) => {
    if (c === currency) return;
    sfx.current?.click();
    setAuto(false);
    setCurrency(c);
    setStakeIdx(0);
    setLast(null);
    setWin(0);
    setFullVault(false);
    reels.current.forEach((r) => r.mark(new Set()));
  };
  const toggleAuto = () => {
    sfx.current?.click();
    const on = !auto;
    setAuto(on);
    autoRef.current = on;
    if (on && !busy.current) void play();
  };
  const toggleSound = () => {
    const on = !soundOn;
    setSoundOn(on);
    try { localStorage.setItem(SOUND_KEY, on ? 'on' : 'off'); } catch { /* sin almacenamiento */ }
  };

  const spinning = phase !== 'idle';
  const line = lines[lineIdx % Math.max(1, lines.length)];
  const points = useMemo(
    () => (line ? PAYLINES[line.line].slice(0, line.count).map((row, i) => `${i * 100 + 50},${row * 100 + 50}`).join(' ') : ''),
    [line]
  );
  const locked = spinning || auto;
  const left = VAULT_SIZE - filled;

  return (
    <div className={`ds-root ${currency === 'coins' ? 'ds-oro' : 'ds-cred'} ${spinning ? 'is-spinning' : ''}`}>
      <div className="ds-top">
        <div className="ds-switch" role="group" aria-label="Moneda">
          {(['coins', 'cash'] as const).map((c) => (
            <button key={c} type="button" disabled={locked} aria-pressed={currency === c} onClick={() => changeCurrency(c)}>
              <CoinIcon kind={c} className="h-6 w-6" />
              {c === 'coins' ? 'Oro' : 'Créditos'}
            </button>
          ))}
        </div>
        <button type="button" className="ds-icon" onClick={toggleSound} aria-label={soundOn ? 'Quitar sonido' : 'Poner sonido'}>
          {soundOn ? <Volume2 /> : <VolumeX />}
        </button>
        <button type="button" className="ds-icon" onClick={() => { sfx.current?.click(); setShowPays(true); }} aria-label="Premios y reglas">
          <Info />
        </button>
      </div>

      <div className="ds-stage">
        <button type="button" className="ds-side" aria-pressed={auto} onClick={toggleAuto}><Repeat />Auto</button>
        <div className="ds-crest">
          <div className="ds-hero" aria-hidden="true">
            <div className="ds-rays" />
            <img className="ds-dm ds-dm-l" src="/game-art/diamond/hero.webp" alt="" />
            <img className="ds-dm ds-dm-r" src="/game-art/diamond/hero.webp" alt="" />
            <img className="ds-dm ds-dm-c" src="/game-art/diamond/hero.webp" alt="" />
          </div>
          <h2 className="ds-title"><span>DIAMOND</span> <b>SPIN</b></h2>
        </div>
        <button type="button" className="ds-side" aria-pressed={turbo} onClick={() => { sfx.current?.click(); setTurbo((v) => !v); }}><Zap />Turbo</button>
      </div>

      <div className={`ds-vault ${fullVault ? 'is-full' : ''}`}>
        <div className="ds-vault-info">
          <span>Premio Mayor</span>
          <strong><CoinIcon kind={currency} className="h-6 w-6" />{fmt(currency, bet * VAULT_MULT)}</strong>
        </div>
        <div className="ds-sockets" role="img" aria-label={`${filled} de ${VAULT_SIZE} diamantes en la bóveda`}>
          {Array.from({ length: VAULT_SIZE }, (_, i) => (
            <div key={i} ref={(el) => { sockets.current[i] = el; }} className={i < filled ? 'on' : ''}>
              <img src={artOf('diamond')} alt="" />
            </div>
          ))}
        </div>
      </div>

      <div className="ds-cabinet">
        <div className="ds-reels">
          {Array.from({ length: REELS }, (_, i) => (
            <div key={i} className={`ds-reel ${hot.includes(i) ? 'is-hot' : ''}`}>
              <div ref={(el) => { hosts.current[i] = el; }} className="ds-window" />
            </div>
          ))}
          {line && (
            <svg className="ds-line" viewBox={`0 0 ${REELS * 100} ${ROWS * 100}`} preserveAspectRatio="none" aria-hidden="true">
              <polyline points={points} stroke={LINE_COLORS[line.line % 8]} strokeWidth="13" opacity="0.4" />
              <polyline points={points} stroke={LINE_COLORS[line.line % 8]} strokeWidth="6" />
              <polyline points={points} stroke="#fff" strokeWidth="2" />
            </svg>
          )}
        </div>
      </div>

      <p className="ds-msg" aria-live="polite">
        {hot.length > 0
          ? '¡Atención! Vienen diamantes…'
          : last?.charged && !last.jackpot
            ? '¡Un diamante más en la bóveda!'
            : line
              ? <>{line.count} × {SYMBOLS[line.symbol].name} <b>+{fmt(last!.currency, line.payout)}</b></>
              : `${VAULT_DIAMONDS} diamantes encienden la bóveda`}
      </p>

      <div className="ds-console">
        <div className="ds-wing">
          <span>Apuesta</span>
          <div className="ds-step">
            <button type="button" aria-label="Bajar apuesta" disabled={locked || stakeIdx === 0} onClick={() => changeStake(-1)}><Minus /></button>
            <strong aria-live="polite">{fmt(currency, bet)}</strong>
            <button type="button" aria-label="Subir apuesta" disabled={locked || stakeIdx === STAKES[currency].length - 1} onClick={() => changeStake(1)}><Plus /></button>
          </div>
        </div>
        <button type="button" className="ds-spin" onClick={() => { setBanner(null); void play(); }} disabled={phase === 'starting'} aria-label={spinning ? 'Parar' : 'Girar'}>
          <i />
          <span>{spinning ? 'PARAR' : 'GIRAR'}</span>
        </button>
        <div className="ds-wing">
          <span>Premio</span>
          <strong className={`ds-prize ${win > 0 ? 'on' : ''}`}>{win > 0 ? `+${fmt(currency, win)}` : '0'}</strong>
        </div>
      </div>

      <canvas ref={canvas} className="ds-fx" aria-hidden="true" />

      {banner && (
        <div className="ds-overlay" role="dialog" aria-modal="true" aria-label="Premio" onClick={() => setBanner(null)}>
          <div className="ds-win-card">
            <div className="ds-hero">
              <div className="ds-rays" />
              <img className="ds-dm ds-dm-l" src="/game-art/diamond/hero.webp" alt="" />
              <img className="ds-dm ds-dm-r" src="/game-art/diamond/hero.webp" alt="" />
              <img className="ds-dm ds-dm-c" src="/game-art/diamond/hero.webp" alt="" />
            </div>
            <h3>{banner.tier === 'jackpot' ? '¡PREMIO MAYOR!' : banner.tier === 'mega' ? '¡MEGA PREMIO!' : '¡GRAN PREMIO!'}</h3>
            <p><CoinIcon kind={banner.currency} className="h-11 w-11" />+{fmt(banner.currency, banner.amount)}</p>
            <button type="button">Seguir</button>
          </div>
        </div>
      )}

      {showPays && (
        <div className="ds-overlay" role="dialog" aria-modal="true" aria-label="Premios y reglas" onClick={() => setShowPays(false)}>
          <div className="ds-pays" onClick={(e) => e.stopPropagation()}>
            <header>
              <h3>Premios con apuesta {fmt(currency, bet)}</h3>
              <button type="button" className="ds-icon" onClick={() => setShowPays(false)} aria-label="Cerrar"><X /></button>
            </header>
            <ul className="ds-rules">
              <li>Junta 3, 4 o 5 iguales desde la izquierda en cualquiera de las 40 líneas. Se suman todas.</li>
              <li>El diamante reemplaza a cualquier figura.</li>
              <li>Si caen {VAULT_DIAMONDS} diamantes o más, se enciende un espacio de la bóveda. {left === 1 ? 'Te falta 1' : `Te faltan ${left}`} para ganar {fmt(currency, bet * VAULT_MULT)}.</li>
              <li>Cada apuesta tiene su propia bóveda, guardada en este dispositivo.</li>
            </ul>
            <div className="ds-table">
              {SYMBOL_IDS.map((id) => (
                <div key={id}>
                  <img src={artOf(id)} alt="" />
                  <div>
                    <b>{SYMBOLS[id].name}</b>
                    {[5, 4, 3].map((n) => <span key={n}>{n} iguales <em>{fmt(currency, linePay(id, n, bet))}</em></span>)}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
