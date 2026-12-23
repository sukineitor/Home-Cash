import React, { useEffect, useState } from 'react';
import { GoldIcon } from './GoldIcon';
import { Bot, Check, Gift, Globe, Palette, Smartphone, UserPlus, Users } from 'lucide-react';
import classicEmblemImg from '../assets/images/classic_mode_emblem_1797248841653.jpg';
import survivalEmblemImg from '../assets/images/survival_mode_emblem_1797247874485.jpg';
import {
  BetKind,
  FriendInviteTarget,
  GameMode,
  PlayerCount,
  TableOpponentMode,
  UserAccount,
} from '../types';
import { formatCoins, formatCredits } from '../utils/storage';
import { CreditIcon } from './CreditIcon';
import { StakePicker } from './StakePicker';

interface PlayLobbyProps {
  user: UserAccount;
  friendTargets: FriendInviteTarget[];
  isCloudMode: boolean;
  roomBusy?: boolean;
  preselectedInvites: FriendInviteTarget[];
  initialGameMode?: GameMode;
  onGoFriends: () => void;
  onGoShop: () => void;
  onJoinRoomCode: (code: string) => void;
  onStartMatch: (opts: {
    gameMode: GameMode;
    betKind: BetKind;
    stakeAmount: number;
    playerCount: PlayerCount;
    opponentMode: TableOpponentMode;
    invitedFriends: FriendInviteTarget[];
  }) => void;
}

const OPPONENTS: { id: TableOpponentMode; label: string; sub: string; icon: React.ReactNode; tone: string }[] = [
  { id: 'online', label: 'En línea', sub: 'Con jugadores reales', icon: <Globe className="h-10 w-10" />, tone: '#38bdf8' },
  { id: 'friends', label: 'Con amigos', sub: 'Crea tu sala o entra con código', icon: <Users className="h-10 w-10" />, tone: '#5ee69a' },
  { id: 'bots', label: 'Contra la máquina', sub: 'Empieza al instante', icon: <Bot className="h-10 w-10" />, tone: '#c4b5fd' },
  { id: 'local', label: 'En este celular', sub: 'Por turnos, sin apuesta', icon: <Smartphone className="h-10 w-10" />, tone: '#fdba74' },
];

const MODES: { id: GameMode; label: string; sub: string; img: string }[] = [
  { id: 'classic', label: 'Clásico', sub: 'Sin límite de tiempo', img: classicEmblemImg },
  { id: 'timed_5', label: 'Supervivencia', sub: '5 minutos, sin apuesta', img: survivalEmblemImg },
];

const PLAYER_COUNTS: PlayerCount[] = [2, 3, 4];
const PAWN_COLORS = ['#DC0B2B', '#2563eb', '#F59E0B', '#16a34a'];
const COIN_STAKES = [50, 100, 250, 500];
// Cents: 50 = 5 Cr (S/ 0.50), 100 = 10 Cr (S/ 1), 500 = 50 Cr (S/ 5), 1000 = 100 Cr (S/ 10)
const CASH_STAKES = [50, 100, 200, 500, 1000];

export const PlayLobby: React.FC<PlayLobbyProps> = ({
  user,
  friendTargets,
  isCloudMode,
  roomBusy = false,
  preselectedInvites,
  initialGameMode = 'classic',
  onGoFriends,
  onGoShop,
  onJoinRoomCode,
  onStartMatch,
}) => {
  const [gameMode, setGameMode] = useState<GameMode>(initialGameMode);
  const [playerCount, setPlayerCount] = useState<PlayerCount>(4);
  const [opponentMode, setOpponentMode] = useState<TableOpponentMode>(
    preselectedInvites.length > 0 ? 'friends' : 'online'
  );
  const [chosenBet, setBetKind] = useState<BetKind>('coins');
  // Paso 1: elegir rival. Paso 2: ajustar la partida.
  const [step, setStep] = useState<1 | 2>(preselectedInvites.length > 0 ? 2 : 1);
  const [coinStake, setCoinStake] = useState<number>(100);
  const [cashStake, setCashStake] = useState<number>(100);
  const [invited, setInvited] = useState<FriendInviteTarget[]>(preselectedInvites);
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [playErr, setPlayErr] = useState('');

  useEffect(() => {
    setGameMode(initialGameMode);
  }, [initialGameMode]);

  useEffect(() => {
    if (preselectedInvites.length > 0) {
      setInvited(preselectedInvites.slice(0, playerCount - 1));
      setOpponentMode('friends');
    }
  }, [preselectedInvites, playerCount]);

  const maxInvites = playerCount - 1;
  const trimmedInvites = invited.slice(0, maxInvites);
  const isExcluded = user.excludedUntil > Date.now();
  const creditsAllowed = opponentMode === 'online' || opponentMode === 'friends';
  // Local y Supervivencia van sin apuesta; Créditos solo contra personas reales.
  const betAllowed = opponentMode !== 'local' && gameMode === 'classic';
  const betKind: BetKind = !betAllowed ? 'free' : chosenBet === 'cash' && !creditsAllowed ? 'coins' : chosenBet;

  const toggleInvite = (target: FriendInviteTarget) => {
    setInvited((prev) => {
      const exists = prev.some((x) => x.username === target.username);
      if (exists) return prev.filter((x) => x.username !== target.username);
      if (prev.length >= maxInvites) {
        return [...prev.slice(1), target];
      }
      return [...prev, target];
    });
  };

  const coinPrize = coinStake * playerCount;
  const cashPrize = cashStake * playerCount;

  const isLocalMode = opponentMode === 'local';
  const isRemoteMode = opponentMode === 'online' || opponentMode === 'friends';

  const handleLaunch = () => {
    setPlayErr('');
    if (isLocalMode) {
      onStartMatch({
        gameMode,
        betKind: 'free',
        stakeAmount: 0,
        playerCount,
        opponentMode,
        invitedFriends: [],
      });
      return;
    }

    if (isRemoteMode && !isCloudMode) {
      setPlayErr('Inicia sesión con Google para jugar En línea o con Amigos.');
      return;
    }

    if (betKind === 'cash') {
      if (!creditsAllowed) {
        setPlayErr('Créditos solo disponibles en En línea o Amigos.');
        return;
      }
      if (isExcluded) {
        setPlayErr('Tus apuestas están pausadas. Juega con Oro o gratis.');
        return;
      }
      if (user.balance < cashStake) {
        setPlayErr('Créditos insuficientes.');
        return;
      }
    } else if (betKind === 'coins') {
      if (user.coins < coinStake) {
        setPlayErr('Monedas insuficientes.');
        return;
      }
    }

    onStartMatch({
      gameMode,
      betKind,
      stakeAmount: betKind === 'cash' ? cashStake : betKind === 'coins' ? coinStake : 0,
      playerCount,
      opponentMode,
      invitedFriends: trimmedInvites,
    });
  };

  const handleJoinByCode = () => {
    setPlayErr('');
    if (!isCloudMode) {
      setPlayErr('Inicia sesión con Google para unirte a una sala.');
      return;
    }
    const clean = roomCodeInput.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(clean)) {
      setPlayErr('Ingresa un código válido de 6 caracteres.');
      return;
    }
    onJoinRoomCode(clean);
  };

  const opponent = OPPONENTS.find((o) => o.id === opponentMode) ?? OPPONENTS[0];
  const prize = betKind === 'coins' ? coinPrize : cashPrize;
  const sectionTitle = 'mb-2 text-center text-base font-black text-[#ffd166]';
  const optionCls = (active: boolean) =>
    `rounded-2xl border-2 transition cursor-pointer ${
      active ? 'border-[#ffd166] bg-[#ffd166] text-[#2a1b00] shadow-[0_0_18px_rgba(255,209,102,0.4)]' : 'border-white/15 bg-[#0b0b2f] text-white'
    }`;

  if (step === 1) {
    return (
      <div className="mx-auto max-w-[560px] space-y-4">
        <h2 className="text-center font-display text-2xl font-black text-[#ffd166]">¿Con quién quieres jugar?</h2>
        <div className="grid grid-cols-2 gap-3">
          {OPPONENTS.map((o) => (
            <button
              key={o.id}
              type="button"
              onClick={() => {
                setOpponentMode(o.id);
                setPlayErr('');
                setStep(2);
              }}
              className="flex min-h-[168px] flex-col items-center justify-center gap-2 rounded-3xl border-2 bg-gradient-to-b from-[#14165a] to-[#07071f] px-3 py-4 text-center text-white shadow-lg transition active:scale-[0.97] cursor-pointer"
              style={{ borderColor: `${o.tone}aa` }}
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full" style={{ background: `${o.tone}26`, color: o.tone }}>
                {o.icon}
              </span>
              <span className="text-lg font-black leading-tight">{o.label}</span>
              <span className="text-xs font-semibold leading-snug text-[#bfe0cd]">{o.sub}</span>
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={onGoShop}
          className="mx-auto flex min-h-[48px] items-center justify-center gap-2 px-4 text-sm font-bold text-[#ffd166] cursor-pointer"
        >
          <Palette className="h-6 w-6" />
          Cambiar tablero, fichas y dados
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[560px] space-y-5">
      <button
        type="button"
        onClick={() => {
          setStep(1);
          setPlayErr('');
        }}
        className="flex w-full items-center gap-3 rounded-2xl border-2 bg-[#0b0b2f] px-3 py-2 text-left text-white cursor-pointer"
        style={{ borderColor: `${opponent.tone}aa` }}
      >
        <span style={{ color: opponent.tone }}>{opponent.icon}</span>
        <span className="min-w-0 flex-1 text-lg font-black">{opponent.label}</span>
        <span className="text-sm font-bold text-[#ffd166]">Cambiar</span>
      </button>

      {isRemoteMode && !isCloudMode && (
        <p className="rounded-xl bg-[#ffd166]/10 px-3 py-2 text-center text-sm font-bold text-[#ffd166]">
          Inicia sesión con Google para jugar con otras personas.
        </p>
      )}

      {opponentMode === 'friends' && (
        <section>
          <h3 className={sectionTitle}>¿Te pasaron un código?</h3>
          <div className="flex gap-2">
            <input
              type="text"
              maxLength={6}
              value={roomCodeInput}
              onChange={(e) => {
                setRoomCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''));
                setPlayErr('');
              }}
              aria-label="Código de sala"
              placeholder="A7K9P2"
              className="min-h-[52px] min-w-0 flex-1 rounded-2xl border-2 border-white/15 bg-black/40 px-3 text-center font-mono text-lg font-bold tracking-widest text-white uppercase placeholder:text-white/30 outline-none focus:border-[#ffd166]"
            />
            <button
              type="button"
              disabled={roomBusy || roomCodeInput.trim().length < 6}
              onClick={handleJoinByCode}
              className="shrink-0 rounded-2xl bg-[#5ee69a] px-6 text-base font-black text-[#04251a] disabled:opacity-40 cursor-pointer"
            >
              Entrar
            </button>
          </div>
          <p className="mt-4 text-center text-sm font-bold text-[#bfe0cd]">O crea tu sala aquí abajo</p>
        </section>
      )}

      <section>
        <h3 className={sectionTitle}>Modo de juego</h3>
        <div className="grid grid-cols-2 gap-3">
          {MODES.map((m) => {
            const active = gameMode === m.id;
            return (
              <button key={m.id} type="button" aria-pressed={active} onClick={() => setGameMode(m.id)} className={`flex flex-col items-center px-2 py-3 text-center ${optionCls(active)}`}>
                <img src={m.img} alt="" className="h-14 w-14 rounded-xl object-cover" />
                <span className="mt-2 text-base font-black leading-tight">{m.label}</span>
                <span className={`mt-0.5 text-xs font-semibold ${active ? 'text-[#5c3a00]' : 'text-[#bfe0cd]'}`}>{m.sub}</span>
              </button>
            );
          })}
        </div>
      </section>

      <section>
        <h3 className={sectionTitle}>¿Cuántos jugadores?</h3>
        <div className="grid grid-cols-3 gap-3">
          {PLAYER_COUNTS.map((n) => {
            const active = playerCount === n;
            return (
              <button
                key={n}
                type="button"
                aria-pressed={active}
                aria-label={`${n} jugadores`}
                onClick={() => setPlayerCount(n)}
                className={`flex min-h-[60px] flex-col items-center justify-center gap-1 ${optionCls(active)}`}
              >
                <span className="text-xl font-black leading-none">{n}</span>
                <span className="flex gap-1">
                  {PAWN_COLORS.slice(0, n).map((c) => (
                    <i key={c} className="h-3 w-3 rounded-full ring-1 ring-black/50" style={{ background: c }} />
                  ))}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {opponentMode === 'friends' && (
        <section>
          <h3 className={sectionTitle}>
            Invita a {maxInvites} {maxInvites === 1 ? 'amigo' : 'amigos'} ({trimmedInvites.length}/{maxInvites})
          </h3>
          <div className="flex flex-wrap items-center justify-center gap-2">
            {friendTargets.map((f) => {
              const selected = trimmedInvites.some((x) => x.username === f.username);
              return (
                <button
                  key={f.username}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => toggleInvite(f)}
                  className={`inline-flex min-h-[44px] items-center gap-1.5 px-4 text-sm font-bold ${optionCls(selected)}`}
                >
                  {selected && <Check className="h-5 w-5" />}
                  {f.username}
                </button>
              );
            })}
            <button type="button" onClick={onGoFriends} className="inline-flex min-h-[44px] items-center gap-1.5 px-3 text-sm font-bold text-[#ffd166] cursor-pointer">
              <UserPlus className="h-6 w-6" />
              Agregar amigos
            </button>
          </div>
        </section>
      )}

      {betAllowed && (
        <section>
          <h3 className={sectionTitle}>Apuesta</h3>
          <div className={`mb-2 grid gap-3 ${creditsAllowed ? 'grid-cols-3' : 'grid-cols-2'}`}>
            {(
              [
                { id: 'free', label: 'Gratis', icon: <Gift className="h-8 w-8" /> },
                { id: 'coins', label: 'Oro', icon: <GoldIcon className="h-8 w-8" /> },
                { id: 'cash', label: 'Créditos', icon: <CreditIcon className="h-8 w-8" /> },
              ] as const
            )
              .filter((b) => b.id !== 'cash' || creditsAllowed)
              .map((b) => (
                <button
                  key={b.id}
                  type="button"
                  aria-pressed={betKind === b.id}
                  onClick={() => {
                    setBetKind(b.id);
                    setPlayErr('');
                  }}
                  className={`flex min-h-[72px] flex-col items-center justify-center gap-1 text-sm font-black ${optionCls(betKind === b.id)}`}
                >
                  {b.icon}
                  {b.label}
                </button>
              ))}
          </div>
          {betKind !== 'free' && (
            <StakePicker
              kind={betKind}
              stakes={betKind === 'coins' ? COIN_STAKES : CASH_STAKES}
              value={betKind === 'coins' ? coinStake : cashStake}
              onChange={(v) => {
                if (betKind === 'coins') setCoinStake(v);
                else setCashStake(v);
                setPlayErr('');
              }}
            />
          )}
        </section>
      )}

      <div>
        <button
          type="button"
          disabled={roomBusy}
          onClick={handleLaunch}
          className="flex min-h-[68px] w-full flex-col items-center justify-center rounded-3xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#d99b1e] px-6 font-black text-[#2a1b00] shadow-[0_6px_0_#7a4c04] active:translate-y-0.5 disabled:opacity-60 cursor-pointer"
        >
          <span className="text-xl leading-tight">
            {roomBusy ? 'Conectando…' : opponentMode === 'friends' ? 'Crear sala' : opponentMode === 'online' ? 'Buscar partida' : 'Jugar'}
          </span>
          {betKind !== 'free' && !roomBusy && (
            <span className="text-sm font-bold">
              Premio: {betKind === 'coins' ? `${formatCoins(prize)} de Oro` : `${formatCredits(prize)} Créditos`}
            </span>
          )}
        </button>
        {playErr && <p role="alert" className="mt-3 text-center text-sm font-bold text-[#ff8a8a]">{playErr}</p>}
      </div>
    </div>
  );
};
