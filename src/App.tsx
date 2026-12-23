import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Cherry,
  ArrowLeft,
  Award,
  BookOpen,
  Check,
  ClipboardList,
  Copy,
  Crown,
  Dices,
  Disc3,
  Timer,
  Edit3,
  ExternalLink,
  Globe,
  Hand,
  Home,
  Loader2,
  MessageCircle,
  Music,
  PauseCircle,
  ShieldCheck,
  SkipForward,
  Sparkles,
  Target,
  Trophy,
  Coins,
  Flag,
  Swords,
  User,
  Users,
  Volume2,
  VolumeX,
  Wallet,
  X,
} from 'lucide-react';
import {
  onAuthStateChanged,
  signOut,
  type User as FirebaseUser,
} from 'firebase/auth';
import ludoCoverImg from './assets/images/ludo_gold_cover_1797350140789.jpg';
import { MINI_GAMES } from './components/miniGamesList';
import type { MiniGameId } from './utils/miniOutcomes';

// Vistas pesadas: se descargan solo cuando el jugador las abre (mejora la carga inicial en celulares).
const MiniGame = lazy(() => import('./components/MiniGames').then((m) => ({ default: m.MiniGame })));
const FriendsScreen = lazy(() => import('./components/FriendsScreen').then((m) => ({ default: m.FriendsScreen })));
const PlayLobby = lazy(() => import('./components/PlayLobby').then((m) => ({ default: m.PlayLobby })));
const AdminConsole = lazy(() => import('./components/AdminConsole').then((m) => ({ default: m.AdminConsole })));
const GarraGoldGame = lazy(() => import('./components/garra/GarraGoldGame').then((m) => ({ default: m.GarraGoldGame })));
const DiceBetGameView = lazy(() => import('./components/DiceBetGameView').then((m) => ({ default: m.DiceBetGameView })));
const GameView = lazy(() => import('./components/GameView').then((m) => ({ default: m.GameView })));
const ShopScreen = lazy(() => import('./components/ShopScreen').then((m) => ({ default: m.ShopScreen })));
const BingoTaiwanesGame = lazy(() => import('./components/bingo/BingoTaiwanesGame').then((m) => ({ default: m.BingoTaiwanesGame })));
const PrecisionTimeGame = lazy(() => import('./components/precision/PrecisionTimeGame').then((m) => ({ default: m.PrecisionTimeGame })));
const TombolaVipGame = lazy(() => import('./components/tombola/TombolaVipGame').then((m) => ({ default: m.TombolaVipGame })));
const ClubesVipGame = lazy(() => import('./components/clubes/ClubesVipGame').then((m) => ({ default: m.ClubesVipGame })));
const CaraSelloVipGame = lazy(() => import('./components/cara/CaraSelloVipGame').then((m) => ({ default: m.CaraSelloVipGame })));
const HipodromoVipGame = lazy(() => import('./components/hipodromo/HipodromoVipGame').then((m) => ({ default: m.HipodromoVipGame })));
const DragonTigerVipGame = lazy(() => import('./components/dragon/DragonTigerVipGame').then((m) => ({ default: m.DragonTigerVipGame })));
const DiamondSpinGame = lazy(() => import('./components/diamond/DiamondSpinGame').then((m) => ({ default: m.DiamondSpinGame })));
const RuedaImperialGame = lazy(() => import('./components/rueda/RuedaImperialGame').then((m) => ({ default: m.RuedaImperialGame })));
import { CreditIcon } from './components/CreditIcon';
import { GoldIcon } from './components/GoldIcon';
import { SLOT_GAMES } from './components/slotsList';
import { DownloadAppButton } from './components/DownloadAppButton';
import { RechargeCelebration } from './components/RechargeCelebration';
import { watchWebUpdate } from './services/webUpdate';
import { confirmRecharges, pendingRecharges, type RechargeNotice } from './utils/rechargeNotice';
import { GameCoverCard } from './components/GameCoverCard';
import { LoadingSplash } from './components/LoadingSplash';
import { PromoterChatBubble } from './components/PromoterChatBubble';
import { Snowfall } from './components/Snowfall';
import { ADMIN_EMAIL, auth } from './firebase';
import { discardGoogleLogin, finishRedirectLogin, loginWithPopup, loginWithRedirect, prepareGoogleLogin } from './services/googleLogin';
import { isNativeApp } from './utils/native';
import {
  addCloudMovement,
  cancelWaitingMatchRoom,
  claimCancelledRoomRefund,
  createMatchRoom,
  DEFAULT_PROMOTER_CONFIG,
  ensureFirebaseUserAccount,
  fetchPromoterConfig,
  fetchPublicProfiles,
  findOrCreateOnlineMatchRoom,
  finishCloudMatchAndClaim,
  joinMatchRoomTransaction,
  lookupPublicProfileById,
  peekMatchRoom,
  publishCloudLiveBet,
  recordCloudHouseCommission,
  settleCloudArcadeRound,
  startCloudArcadeRound,
  subscribeMatchRoom,
  subscribeUserAccount,
  subscribeUserMovements,
  updateCloudLiveBet,
  updateCloudUserFields,
} from './services/firestoreService';
import {
  AppScreen,
  ArcadeGameType,
  BetKind,
  BoardThemeId,
  DiceStyleId,
  FriendInviteTarget,
  GameMode,
  MatchRoom,
  Movement,
  MovementKind,
  MusicTrackId,
  PieceStyleId,
  PlayerCount,
  PromoterConfig,
  PublicProfile,
  TableOpponentMode,
  UserAccount,
  UsersDB,
} from './types';
import {
  BOARD_CATALOG,
  DICE_CATALOG,
  MUSIC_CATALOG,
  PIECE_CATALOG,
  calculateCoinReward,
} from './utils/catalog';
import { maskProfanity } from './utils/chatFilter';
import { startPresence, subscribeOnlinePlayers, type OnlinePlayer } from './services/presenceService';
import {
  removeFriendship,
  respondFriendRequest,
  sendFriendRequest,
  subscribeFriends,
  type FriendRequest,
  type FriendsSnapshot,
} from './services/friendsService';
import { countersOf, dailyStateFor, dayKey, pickDailyMissions, progressOf } from './utils/dailyMissions';
import type { DailyMissionState } from './types';
import { sound } from './utils/sound';
import {
  APP_CFG,
  addMovement,
  formatCoins,
  formatCredits,
  formatCreditsLabel,
  formatDateShort,
  hydrateUserAccount,
  loadDB,
  loadLocalHouseFeePct,
  loadSession,
  recordLocalHouseCommission,
  roundCurrency,
  saveDB,
  saveSession,
} from './utils/storage';

interface ActiveMatch {
  matchId: number;
  playerCount: PlayerCount;
  opponentMode: TableOpponentMode;
  gameMode: GameMode;
  betKind: BetKind;
  stakeAmount: number;
  invitedFriends: FriendInviteTarget[];
  roomId?: string;
  initialRoom?: MatchRoom;
}

const REDIRECT_FLAG = 'homecash.login.redirect';

// Juegos con pantalla propia que aparecen en "Más juegos" (portadas en public/game-art/covers).
const VIP_GAMES: { id: AppScreen; title: string; accent: string }[] = [
  { id: 'rueda', title: 'Rueda Imperial', accent: '#ffd166' },
  { id: 'precision', title: 'Precision Time', accent: '#67e8f9' },
  { id: 'tombola', title: 'Tómbola VIP', accent: '#fcd34d' },
  { id: 'clubes', title: 'Clubes VIP', accent: '#6ee7b7' },
  { id: 'cara', title: 'Cara y Sello VIP', accent: '#c4b5fd' },
  { id: 'hipodromo', title: 'Hipódromo VIP', accent: '#7dd3fc' },
  { id: 'dragon', title: 'Dragón vs. Tigre VIP', accent: '#fdba74' },
];

// Pantallas sin pestaña propia: a dónde vuelve su botón Salir.
const EXIT_TO: Partial<Record<AppScreen, AppScreen>> = {
  play: 'home',
  garra: 'home',
  bingo: 'home',
  dados: 'home',
  slotshub: 'home',
  more: 'home',
  friends: 'home',
  movements: 'home',
  shop: 'play',
  ...Object.fromEntries([...VIP_GAMES, ...MINI_GAMES].map((g) => [g.id, 'more'])),
  ...Object.fromEntries(SLOT_GAMES.map((g) => [g.screen, 'slotshub'])),
};

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [db, setDb] = useState<UsersDB>(() => loadDB());
  // Sin acceso con apodo: la sesión local ya no se usa; el acceso es solo con Google.
  const [sessionUser, setSessionUser] = useState<string | null>(null);
  useEffect(() => {
    saveSession(null);
  }, []);
  const [screen, setScreen] = useState<AppScreen>('home');

  // Botón atrás del celular/navegador: cada pantalla queda en el historial y
  // "atrás" vuelve a la pantalla anterior de la app, no a la página de inicio de sesión.
  useEffect(() => {
    const onPop = (event: PopStateEvent) => {
      const next = (event.state as { screen?: AppScreen } | null)?.screen;
      setScreen(next ?? 'home');
    };
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);
  useEffect(() => {
    const current = (window.history.state as { screen?: AppScreen } | null)?.screen;
    if (current === screen) return;
    window.history.pushState({ screen }, '');
  }, [screen]);
  // Cada pantalla abre desde arriba.
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  // Firebase Google Auth & Cloud Sync state
  const [authReady, setAuthReady] = useState(false);
  const [fbUser, setFbUser] = useState<FirebaseUser | null>(null);
  const [cloudUser, setCloudUser] = useState<UserAccount | null>(null);
  const [cloudUsername, setCloudUsername] = useState<string | null>(null);
  const [cloudMovs, setCloudMovs] = useState<Movement[]>([]);
  const [publicProfiles, setPublicProfiles] = useState<PublicProfile[]>([]);
  const [promoterConfig, setPromoterConfig] = useState<PromoterConfig>(() => ({
    ...DEFAULT_PROMOTER_CONFIG,
    houseFeePct: loadLocalHouseFeePct(),
  }));
  const [authBusy, setAuthBusy] = useState(false);

  // Admin & Promoter Chat Bubble
  const [showAdminConsole, setShowAdminConsole] = useState(false);
  const [promoterChatOpen, setPromoterChatOpen] = useState(false);
  const [promoterChatMode, setPromoterChatMode] = useState<'recarga' | 'retiro'>('recarga');

  const handleSplashFinish = useCallback(() => {
    setShowSplash(false);
  }, []);

  // Auth form state
  const [authErr, setAuthErr] = useState('');

  // Movements filter
  const [movFilter, setMovFilter] = useState<'all' | MovementKind>('all');

  // Toast & Dialogs
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [infoDialog, setInfoDialog] = useState<{ title: string; body: string } | null>(null);
  const [confirmDialog, setConfirmDialog] = useState<{
    title: string;
    body: string;
    confirmLabel: string;
    onConfirm: () => void;
  } | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const [showNotebook, setShowNotebook] = useState(false);
  const [walletTab, setWalletTab] = useState<'deposit' | 'withdraw'>('deposit');
  const [showPauseMenu, setShowPauseMenu] = useState(false);
  const [loadingGame, setLoadingGame] = useState<'ludo' | ArcadeGameType | null>(null);

  const handleOpenLudo = (mode: GameMode) => {
    setLoadingGame('ludo');
    window.setTimeout(() => {
      setLoadingGame(null);
      setSelectedPlayMode(mode);
      setScreen('play');
    }, 550);
  };

  const handleOpenClaw = () => {
    setLoadingGame('claw');
    window.setTimeout(() => {
      setLoadingGame(null);
      setScreen('garra');
    }, 550);
  };

  const handleOpenTaiwanBingo = () => {
    setLoadingGame('taiwan_bingo');
    window.setTimeout(() => {
      setLoadingGame(null);
      setScreen('bingo');
    }, 550);
  };

  const handleOpenDice = () => {
    setLoadingGame('dice');
    window.setTimeout(() => {
      setLoadingGame(null);
      setScreen('dados');
    }, 550);
  };

  const handleOpenWheel = () => {
    setLoadingGame('wheel');
    window.setTimeout(() => {
      setLoadingGame(null);
      setScreen('rueda');
    }, 550);
  };

  // Active Match, Waiting Room & Profile Tabs
  const [selectedPlayMode, setSelectedPlayMode] = useState<GameMode>('classic');
  const [activeMatch, setActiveMatch] = useState<ActiveMatch | null>(null);
  const [waitingRoom, setWaitingRoom] = useState<MatchRoom | null>(null);
  const [roomBusy, setRoomBusy] = useState(false);
  const [preselectedInvites, setPreselectedInvites] = useState<FriendInviteTarget[]>([]);
  const [sfxMuted, setSfxMuted] = useState(() => sound.isMuted());
  const [menuMusicMuted, setMenuMusicMuted] = useState(() => sound.isMusicMuted());
  const [musicVolume, setMusicVolume] = useState(() => sound.getMusicVolume());
  const [audioMenuOpen, setAudioMenuOpen] = useState(false);
  const [accountTab, setAccountTab] = useState<'perfil' | 'logros'>('perfil');
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState('');
  const [nameSaving, setNameSaving] = useState(false);

  // Subscribe to Firebase Auth readiness & standalone redirect fallback result
  useEffect(() => {
    if (!isNativeApp && sessionStorage.getItem(REDIRECT_FLAG)) {
     sessionStorage.removeItem(REDIRECT_FLAG);
     finishRedirectLogin().catch((err) => {
      const code = (err as { code?: string })?.code || '';
      if (code === 'auth/unauthorized-domain') {
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        setAuthErr(`El dominio "${host}" aún no está autorizado en Firebase Authentication.`);
      }
     });
    }

    const unsub = onAuthStateChanged(auth, async (user) => {
      setFbUser(user);
      if (user) {
        try {
          const { account, username } = await ensureFirebaseUserAccount(user);
          setCloudUser(account);
          setCloudUsername(username);
          setSessionUser(username);
          saveSession(null);
          const [cfg, profiles] = await Promise.all([
            fetchPromoterConfig(),
            fetchPublicProfiles(),
          ]);
          setPromoterConfig(cfg);
          setPublicProfiles(profiles);
        } catch (err) {
          console.error('Firebase user init error:', err);
          const code = (err as { code?: string })?.code || '';
          const msg = err instanceof Error ? err.message.slice(0, 80) : '';
          setAuthErr(`No se pudo cargar tu cuenta (${code || msg || 'sin detalle'}). Intenta de nuevo.`);
        }
      } else {
        setCloudUser(null);
        setCloudUsername(null);
        setCloudMovs([]);
        // Conserva la sesión de modo local (sin cuenta de Google) al recargar.
        setSessionUser(null);
        setShowAdminConsole(false);
      }
      setAuthReady(true);
    });
    return unsub;
  }, []);

  // Las páginas de Google solo hacen falta en la pantalla de acceso.
  useEffect(() => {
    if (isNativeApp || !authReady) return;
    if (fbUser) discardGoogleLogin();
    else prepareGoogleLogin();
  }, [authReady, fbUser]);

  // App Android: regreso del inicio de sesión, botón atrás y aviso de nueva versión.
  const [appUpdateUrl, setAppUpdateUrl] = useState<string | null>(null);
  useEffect(() => {
    if (!isNativeApp) return;
    let stop: (() => void) | undefined;
    let cancelled = false;
    void import('./services/nativeApp').then((n) => {
      if (cancelled) return;
      stop = n.initNativeApp({
        onLogin: () => {
          setAuthErr('');
          setScreen('home');
          showToast('👑 ¡Bienvenido a HOME CASH!');
        },
        onUpdate: setAppUpdateUrl,
        onLoginError: (code) => setAuthErr(`No se pudo iniciar sesión (${code}). Intenta de nuevo.`),
      });
    });
    return () => {
      cancelled = true;
      stop?.();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Aviso grande cuando el promotor acredita una recarga. Espera a que termine la ronda en
  // curso para no tapar la jugada, y no se repite una vez que el jugador lo confirma.
  const [roundInPlay, setRoundInPlay] = useState(false);
  useEffect(() => setRoundInPlay(false), [screen]);
  const [rechargeNotice, setRechargeNotice] = useState<RechargeNotice | null>(null);
  useEffect(() => {
    setRechargeNotice(fbUser ? pendingRecharges(fbUser.uid, cloudMovs) : null);
  }, [fbUser, cloudMovs]);
  // Versión nueva de la web: se recarga sola, pero solo en Inicio y sin nada en curso.
  const [webUpdateReady, setWebUpdateReady] = useState(false);
  useEffect(() => (isNativeApp ? undefined : watchWebUpdate(() => setWebUpdateReady(true))), []);
  const canReloadNow =
    screen === 'home' && !activeMatch && !waitingRoom && !roundInPlay && !loadingGame && !showAdminConsole && !showNotebook;
  useEffect(() => {
    if (webUpdateReady && canReloadNow) window.location.reload();
  }, [webUpdateReady, canReloadNow]);

  const handleConfirmRecharge = () => {
    if (fbUser && rechargeNotice) confirmRecharges(fbUser.uid, rechargeNotice);
    setRechargeNotice(null);
  };

  // Con la app ya en pantalla, adelantar en segundo plano lo que más se usa.
  useEffect(() => {
    if (!authReady || !fbUser) return;
    const t = window.setTimeout(() => {
      void import('./components/PlayLobby');
      void import('./components/MiniGames');
      void import('./components/FriendsScreen');
    }, 2500);
    return () => window.clearTimeout(t);
  }, [authReady, fbUser]);

  // Live Firestore listeners once signed in
  useEffect(() => {
    if (!authReady || !fbUser) return;
    const unsubAcc = subscribeUserAccount(fbUser.uid, (acc, uname) => {
      setCloudUser(acc);
      setCloudUsername(uname);
      setSessionUser(uname);
    });
    const unsubMovs = subscribeUserMovements(fbUser.uid, (movs) => {
      setCloudMovs(movs);
    });
    return () => {
      unsubAcc();
      unsubMovs();
    };
  }, [authReady, fbUser]);

  const isCloudMode = Boolean(fbUser && cloudUser);
  const isGoogleAdmin = Boolean(
    fbUser?.emailVerified && fbUser.email?.toLowerCase() === ADMIN_EMAIL.toLowerCase()
  );

  useEffect(() => {
    if (!isGoogleAdmin && showAdminConsole) {
      setShowAdminConsole(false);
    }
  }, [isGoogleAdmin, showAdminConsole]);

  const currentUser: UserAccount | null = useMemo(() => {
    if (isCloudMode && cloudUser) {
      return { ...cloudUser, movs: cloudMovs };
    }
    if (!sessionUser) return null;
    return db.users[sessionUser] ?? null;
  }, [isCloudMode, cloudUser, cloudMovs, sessionUser, db]);

  const effectiveUsername = (isCloudMode ? cloudUsername : sessionUser) || 'Jugador';

  // Presencia en línea (solo en modo nube): quién está conectado ahora.
  const [onlinePlayers, setOnlinePlayers] = useState<OnlinePlayer[]>([]);
  useEffect(() => {
    if (!isCloudMode || !fbUser || !currentUser) return;
    return startPresence(fbUser.uid, currentUser.playerId, effectiveUsername);
    // Solo se reinicia si cambia el jugador; el latido no depende de otros campos.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isCloudMode, fbUser?.uid, currentUser?.playerId, effectiveUsername]);
  useEffect(() => {
    if (!isCloudMode) {
      setOnlinePlayers([]);
      return;
    }
    return subscribeOnlinePlayers(setOnlinePlayers);
  }, [isCloudMode]);


  const showToast = useCallback((msg: string) => {
    setToastMsg(msg);
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    toastTimerRef.current = window.setTimeout(() => setToastMsg(null), 3200);
  }, []);

  const updateDB = useCallback((updater: (draft: UsersDB) => void) => {
    setDb((prev) => {
      const next: UsersDB = structuredClone(prev);
      updater(next);
      saveDB(next);
      return next;
    });
  }, []);

  useEffect(() => {
    if (!isCloudMode && sessionUser && !db.users[sessionUser]) {
      setSessionUser(null);
      saveSession(null);
    }
  }, [isCloudMode, sessionUser, db.users]);

  // Global first-gesture audio unlock & start randomized MP3 soundtrack immediately from splash
  useEffect(() => {
    sound.startBackgroundMusic();
    const unlock = () => sound.unlockAudio();
    window.addEventListener('pointerdown', unlock, { passive: true });
    window.addEventListener('touchstart', unlock, { passive: true });
    // En táctil el permiso de audio llega al soltar el dedo, no al apoyarlo.
    window.addEventListener('pointerup', unlock, { passive: true });
    window.addEventListener('click', unlock, { passive: true });
    window.addEventListener('keydown', unlock, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('touchstart', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('pointerup', unlock);
      window.removeEventListener('click', unlock);
    };
  }, []);

  // Re-sync mute/volume toggles after returning from a match
  useEffect(() => {
    if (!activeMatch) {
      setSfxMuted(sound.isMuted());
      setMenuMusicMuted(sound.isMusicMuted());
      setMusicVolume(sound.getMusicVolume());
    }
  }, [activeMatch]);

  // Keep randomized MP3 soundtrack active across screens (pauses automatically on tab hide / screen off)
  useEffect(() => {
    if (showAdminConsole) {
      sound.stopMusic();
    } else {
      sound.startBackgroundMusic();
    }
  }, [showAdminConsole]);

  const toggleAppSfxMute = () => {
    const next = !sfxMuted;
    sound.setMuted(next);
    setSfxMuted(next);
    if (!next) sound.unlockAudio();
  };

  const toggleAppMusicMute = () => {
    const next = !menuMusicMuted;
    sound.setMusicMuted(next);
    setMenuMusicMuted(next);
    if (!next) {
      if (musicVolume <= 0) {
        sound.setMusicVolume(0.28);
        setMusicVolume(0.28);
      }
      sound.unlockAudio();
    }
  };

  const handleMusicVolumeChange = (nextVol: number) => {
    const clamped = Math.max(0, Math.min(1, nextVol));
    sound.setMusicVolume(clamped);
    setMusicVolume(clamped);
    if (clamped > 0 && menuMusicMuted) {
      sound.setMusicMuted(false);
      setMenuMusicMuted(false);
    }
    if (clamped > 0 && sfxMuted) {
      sound.setMuted(false);
      setSfxMuted(false);
    }
    sound.unlockAudio();
  };

  const handleNextMusicTrack = () => {
    if (menuMusicMuted) {
      sound.setMusicMuted(false);
      setMenuMusicMuted(false);
    }
    if (musicVolume <= 0) {
      sound.setMusicVolume(0.28);
      setMusicVolume(0.28);
    }
    sound.unlockAudio();
    const title = sound.skipBackgroundTrack();
    showToast(`🎵 ${title}`);
  };

  // Auth actions (Google Sign-In primary + standalone mobile redirect fallback)
  const handleGoogleSignIn = async () => {
    setAuthErr('');
    setAuthBusy(true);
    try {
      if (isNativeApp) {
        await (await import('./services/nativeApp')).startNativeLogin();
        return;
      }
      await loginWithPopup();
      setScreen('home');
      showToast('👑 ¡Bienvenido a HOME CASH!');
    } catch (err) {
      const code = (err as { code?: string })?.code || '';
      const msg = err instanceof Error ? err.message : '';

      if (code === 'auth/popup-closed-by-user' || msg.includes('popup-closed-by-user')) {
        return;
      }

      const isStandaloneWindow = typeof window !== 'undefined' && window.self === window.top;
      if (
        isStandaloneWindow &&
        (code === 'auth/popup-blocked' ||
          code === 'auth/operation-not-supported-in-this-environment' ||
          msg.includes('popup-blocked'))
      ) {
        try {
          sessionStorage.setItem(REDIRECT_FLAG, '1');
          await loginWithRedirect();
          return;
        } catch (redirErr) {
          const rCode = (redirErr as { code?: string })?.code || '';
          if (rCode === 'auth/unauthorized-domain') {
            setAuthErr(
              `El dominio "${window.location.hostname}" no está autorizado en Firebase Auth.`
            );
            return;
          }
        }
      }

      if (code === 'auth/unauthorized-domain' || msg.includes('unauthorized-domain')) {
        const host = typeof window !== 'undefined' ? window.location.hostname : 'este dominio';
        setAuthErr(
          `El dominio "${host}" no está autorizado en Firebase Auth (agrégalo en Authorized domains).`
        );
      } else if (code === 'auth/popup-blocked' || msg.includes('popup-blocked')) {
        setAuthErr('Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes e intenta de nuevo.');
      } else if (code === 'auth/network-request-failed') {
        setAuthErr('Sin conexión con Google. Revisa tu internet e intenta de nuevo.');
      } else {
        setAuthErr(`No se pudo conectar con Google (${code || msg.slice(0, 60) || 'sin detalle'}). Intenta de nuevo.`);
      }
    } finally {
      setAuthBusy(false);
    }
  };

  const handleLogout = () => {
    setConfirmDialog({
      title: '¿Cerrar sesión?',
      body: isCloudMode
        ? 'Tu cuenta Google y saldo quedan guardados en la nube.'
        : 'Tus datos quedan guardados en este navegador.',
      confirmLabel: 'Salir',
      onConfirm: () => {
        if (fbUser) {
          void signOut(auth);
        }
        setSessionUser(null);
        saveSession(null);
        setConfirmDialog(null);
      },
    });
  };

  const handleCopyId = useCallback(
    (id: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(id).catch(() => {});
      }
      showToast(`📋 ID copiado: ${id}`);
    },
    [showToast]
  );

  const handleCopyText = useCallback(
    (label: string, val: string) => {
      if (navigator.clipboard?.writeText) {
        navigator.clipboard.writeText(val).catch(() => {});
      }
      showToast(`📋 ${label} copiado: ${val}`);
    },
    [showToast]
  );

  // Amistades reales y solicitudes (solo en modo nube).
  const [friendsSnap, setFriendsSnap] = useState<FriendsSnapshot | null>(null);
  const cloudUid = isCloudMode ? fbUser?.uid ?? null : null;
  useEffect(() => {
    if (!cloudUid) {
      setFriendsSnap(null);
      return;
    }
    return subscribeFriends(cloudUid, setFriendsSnap);
  }, [cloudUid]);

  // Aviso de solicitudes de amistad nuevas (no avisa de las que ya estaban pendientes al entrar).
  const seenIncomingRef = useRef<Set<string> | null>(null);
  useEffect(() => {
    if (!friendsSnap) {
      seenIncomingRef.current = null;
      return;
    }
    if (seenIncomingRef.current === null) {
      seenIncomingRef.current = new Set(friendsSnap.incoming.map((r) => r.id));
      return;
    }
    const seen = seenIncomingRef.current;
    const fresh = friendsSnap.incoming.filter((r) => !seen.has(r.id));
    for (const r of friendsSnap.incoming) seen.add(r.id);
    if (fresh.length === 0) return;
    sound.playGoal();
    if (fresh.length === 1) {
      showToast(`📨 ${fresh[0].from.username} te envió una solicitud de amistad`);
    } else {
      showToast(`📨 Tienes ${fresh.length} solicitudes de amistad nuevas`);
    }
  }, [friendsSnap, showToast]);

  // Combined directory for Friends / PlayLobby / Ranking. In cloud mode it also includes online players,
  // friends and pending requests, so they resolve even when they are not in the top public profiles.
  const directoryUsers: Record<string, UserAccount> = useMemo(() => {
    if (!isCloudMode) return db.users;
    const map: Record<string, UserAccount> = {};
    const addPerson = (uid: string, playerId: string, username: string, wins = 0, played = 0) => {
      if (!username || map[username]) return;
      map[username] = hydrateUserAccount({ uid, playerId, wins, played }, username);
    };
    for (const p of publicProfiles) addPerson(p.uid, p.playerId, p.username, p.wins, p.played);
    for (const p of onlinePlayers) addPerson(p.uid, p.playerId, p.username);
    if (friendsSnap) {
      for (const f of friendsSnap.friends) addPerson(f.person.uid, f.person.playerId, f.person.username);
      for (const r of [...friendsSnap.incoming, ...friendsSnap.outgoing]) {
        addPerson(r.from.uid, r.from.playerId, r.from.username);
        addPerson(r.to.uid, r.to.playerId, r.to.username);
      }
    }
    if (cloudUser && cloudUsername) {
      map[cloudUsername] = { ...cloudUser, movs: cloudMovs };
    }
    return map;
  }, [isCloudMode, db.users, publicProfiles, onlinePlayers, friendsSnap, cloudUser, cloudUsername, cloudMovs]);

  const handleRespondRequest = useCallback(
    (req: FriendRequest, accept: boolean) => {
      respondFriendRequest(req.id, accept)
        .then(() =>
          showToast(accept ? `🤝 Ahora eres amigo de ${req.from.username}` : `Solicitud de ${req.from.username} rechazada`)
        )
        .catch(() => showToast('No se pudo responder la solicitud'));
    },
    [showToast]
  );

  const handleRemoveCloudFriend = useCallback(
    (requestId: string, username: string) => {
      removeFriendship(requestId)
        .then(() => showToast(`Eliminado: ${username}`))
        .catch(() => showToast('No se pudo eliminar'));
    },
    [showToast]
  );

  const handleAddFriend = useCallback(
    (queryStr: string): { ok: boolean; msg: string } => {
      if (!currentUser) return { ok: false, msg: 'Inicia sesión' };
      const rawQ = queryStr.trim().toLowerCase();
      const q = /^[0-9]{6}$/.test(rawQ) ? `lc-${rawQ}` : rawQ;
      const found = Object.entries(directoryUsers).find(
        ([uname, acc]) => uname.toLowerCase() === q || acc.playerId.toLowerCase() === q
      );
      if (!found && isCloudMode && fbUser) {
        // Not in the local directory: look the ID up directly in public profiles.
        const me = { uid: fbUser.uid, playerId: currentUser.playerId, username: effectiveUsername };
        lookupPublicProfileById(queryStr.trim())
          .then((prof) => {
            if (!prof || !prof.uid) {
              showToast('ID o usuario no encontrado.');
              return;
            }
            if (prof.uid === fbUser.uid) {
              showToast('No puedes agregarte a ti mismo.');
              return;
            }
            return sendFriendRequest(me, { uid: prof.uid, playerId: prof.playerId, username: prof.username }).then(
              (r) =>
                showToast(
                  r === 'accepted'
                    ? `🤝 ${prof.username} ya te había enviado solicitud: ahora son amigos`
                    : r === 'already'
                      ? `${prof.username} ya es tu amigo o ya tienes una solicitud pendiente`
                      : `📨 Solicitud enviada a ${prof.username}`
                )
            );
          })
          .catch(() => showToast('No se pudo buscar ni enviar la solicitud.'));
        return { ok: true, msg: 'Buscando jugador…' };
      }
      if (!found) {
        return { ok: false, msg: 'ID o usuario no encontrado.' };
      }
      const [targetName, targetAcc] = found;
      if (targetName === effectiveUsername || targetAcc.playerId === currentUser.playerId) {
        return { ok: false, msg: 'No puedes agregarte a ti mismo.' };
      }
      if (isCloudMode && fbUser) {
        if (!targetAcc.uid) return { ok: false, msg: 'No se pudo identificar a ese jugador.' };
        sendFriendRequest(
          { uid: fbUser.uid, playerId: currentUser.playerId, username: effectiveUsername },
          { uid: targetAcc.uid, playerId: targetAcc.playerId, username: targetName }
        )
          .then((r) =>
            showToast(
              r === 'accepted'
                ? `🤝 ${targetName} ya te había enviado solicitud: ahora son amigos`
                : r === 'already'
                  ? `${targetName} ya es tu amigo o ya tienes una solicitud pendiente`
                  : `📨 Solicitud enviada a ${targetName}`
            )
          )
          .catch(() => showToast('No se pudo enviar la solicitud'));
        return { ok: true, msg: `Solicitud enviada a ${targetName}` };
      }
      if (currentUser.friends.includes(targetName)) {
        return { ok: false, msg: `${targetName} ya está en tus amigos.` };
      }
      const nextFriends = [...currentUser.friends, targetName].slice(0, 50);
      if (isCloudMode && fbUser) {
        void updateCloudUserFields(fbUser.uid, currentUser.playerId, { friends: nextFriends });
      } else if (sessionUser) {
        updateDB((draft) => {
          const u = draft.users[sessionUser];
          if (u && !u.friends.includes(targetName)) {
            u.friends.push(targetName);
          }
        });
      }
      showToast(`🤝 ${targetName} (${targetAcc.playerId}) agregado`);
      return { ok: true, msg: `Agregado: ${targetName} (${targetAcc.playerId})` };
    },
    [currentUser, directoryUsers, effectiveUsername, isCloudMode, fbUser, sessionUser, updateDB, showToast]
  );

  const handleRemoveFriend = useCallback(
    (friendUsername: string) => {
      if (!currentUser) return;
      if (isCloudMode && fbUser) {
        const link = friendsSnap?.friends.find((f) => f.person.username === friendUsername);
        if (link) handleRemoveCloudFriend(link.requestId, friendUsername);
        return;
      }
      const nextFriends = currentUser.friends.filter((f) => f !== friendUsername);
      if (isCloudMode && fbUser) {
        void updateCloudUserFields(fbUser.uid, currentUser.playerId, { friends: nextFriends });
      } else if (sessionUser) {
        updateDB((draft) => {
          const u = draft.users[sessionUser];
          if (!u) return;
          u.friends = u.friends.filter((f) => f !== friendUsername);
        });
      }
      setPreselectedInvites((prev) => prev.filter((f) => f.username !== friendUsername));
      showToast(`Eliminado: ${friendUsername}`);
    },
    [currentUser, isCloudMode, fbUser, friendsSnap, handleRemoveCloudFriend, sessionUser, updateDB, showToast]
  );

  const handleInviteFriend = useCallback(
    (friend: FriendInviteTarget) => {
      setPreselectedInvites((prev) => {
        if (prev.some((x) => x.username === friend.username)) return prev;
        return [...prev.slice(-2), friend];
      });
      setScreen('play');
      showToast(`📩 ${friend.username} listo en tu mesa`);
    },
    [showToast]
  );

  // Live Waiting Room subscription for Online / Friends matchmaking
  useEffect(() => {
    const wId = waitingRoom?.id;
    if (!wId || !currentUser || !fbUser) return;
    const unsub = subscribeMatchRoom(wId, (room) => {
      if (!room || room.status === 'cancelled') {
        setWaitingRoom(null);
        if (room?.status === 'cancelled') {
          if (
            room.betKind !== 'free' &&
            room.stakeAmount > 0 &&
            room.participantUids.includes(fbUser.uid)
          ) {
            void claimCancelledRoomRefund(room.id, fbUser.uid);
          }
          showToast('La sala fue cancelada.');
        }
        return;
      }

      if (room.status === 'playing') {
        setWaitingRoom(null);
        setPreselectedInvites([]);
        setActiveMatch({
          matchId: Date.now(),
          playerCount: room.playerCount,
          opponentMode: room.mode,
          gameMode: room.gameMode,
          betKind: room.betKind,
          stakeAmount: room.stakeAmount,
          invitedFriends: [],
          roomId: room.id,
          initialRoom: room,
        });
        return;
      }

      setWaitingRoom(room);
    });
    return unsub;
  }, [waitingRoom?.id, currentUser, fbUser, showToast]);

  // Start Match (Online/Friends real-time rooms or IA/Local immediate)
  const handleStartMatch = async (opts: {
    gameMode: GameMode;
    betKind: BetKind;
    stakeAmount: number;
    playerCount: PlayerCount;
    opponentMode: TableOpponentMode;
    invitedFriends: FriendInviteTarget[];
  }) => {
    if (!currentUser) return;
    const isLocal = opts.opponentMode === 'local';
    const isBots = opts.opponentMode === 'bots';
    const isRemote = opts.opponentMode === 'online' || opts.opponentMode === 'friends';

    // Strict safeguard: never allow real-money Credits against IA bots or in Local mode
    if (isBots && opts.betKind === 'cash') {
      showToast('Créditos solo disponibles en En línea o Amigos (personas reales).');
      return;
    }

    const effectiveBetKind: BetKind = isLocal ? 'free' : opts.betKind;
    const effectiveStake = isLocal ? 0 : opts.stakeAmount;

    if (opts.gameMode !== 'classic' && effectiveBetKind !== 'free') {
      showToast('Supervivencia se juega sin apuesta.');
      return;
    }

    if (effectiveBetKind === 'cash' && effectiveStake > 0) {
      if (currentUser.excludedUntil > Date.now()) {
        showToast('Tus apuestas están pausadas. Usa 🪙 o Libre.');
        return;
      }
      if (currentUser.balance < effectiveStake) {
        showToast('Créditos insuficientes.');
        return;
      }
    } else if (effectiveBetKind === 'coins' && effectiveStake > 0) {
      if (currentUser.coins < effectiveStake) {
        showToast('Monedas insuficientes.');
        return;
      }
    }

    if (isRemote) {
      if (!isCloudMode || !fbUser) {
        showToast('Inicia sesión con Google para jugar En línea o con Amigos.');
        return;
      }
      // Sala de amigos: hay que invitar exactamente (jugadores - 1) amigos reales.
      let friendInviteUids: string[] = [];
      if (opts.opponentMode === 'friends') {
        const friendUids = new Set((friendsSnap?.friends ?? []).map((f) => f.person.uid));
        friendInviteUids = opts.invitedFriends.map((f) => f.uid ?? '').filter(Boolean);
        if (friendInviteUids.length !== opts.invitedFriends.length || friendInviteUids.length !== opts.playerCount - 1) {
          showToast(`Invita exactamente ${opts.playerCount - 1} amigo(s) para una partida de ${opts.playerCount}.`);
          return;
        }
        if (!friendInviteUids.every((uid) => friendUids.has(uid))) {
          showToast('Solo puedes invitar a tus amigos aceptados.');
          return;
        }
      }
      setRoomBusy(true);
      try {
        const room =
          opts.opponentMode === 'online'
            ? await findOrCreateOnlineMatchRoom({
                gameMode: opts.gameMode,
                betKind: effectiveBetKind,
                stakeAmount: effectiveStake,
                playerCount: opts.playerCount,
                uid: fbUser.uid,
                playerId: currentUser.playerId,
                name: effectiveUsername,
                diceStyle: currentUser.equippedDice,
                boardTheme: currentUser.equippedBoard,
              })
            : await createMatchRoom({
                mode: 'friends',
                gameMode: opts.gameMode,
                betKind: effectiveBetKind,
                stakeAmount: effectiveStake,
                playerCount: opts.playerCount,
                hostUid: fbUser.uid,
                hostPlayerId: currentUser.playerId,
                hostName: effectiveUsername,
                hostDiceStyle: currentUser.equippedDice,
                hostBoardTheme: currentUser.equippedBoard,
                invitedUids: friendInviteUids,
              });
        setWaitingRoom(room);
      } catch (err) {
        const msg = err instanceof Error ? err.message : 'No se pudo abrir la sala.';
        showToast(msg);
      } finally {
        setRoomBusy(false);
      }
      return;
    }

    // Immediate launch for IA Bots or Local Pass-and-Play
    if (effectiveBetKind === 'coins' && effectiveStake > 0) {
      if (isCloudMode && fbUser) {
        void updateCloudUserFields(fbUser.uid, currentUser.playerId, {
          coins: currentUser.coins - effectiveStake,
        });
      } else if (sessionUser) {
        updateDB((draft) => {
          draft.users[sessionUser].coins -= effectiveStake;
        });
      }
    }

    setPreselectedInvites([]);
    setActiveMatch({
      matchId: Date.now(),
      playerCount: opts.playerCount,
      opponentMode: opts.opponentMode,
      gameMode: opts.gameMode,
      betKind: effectiveBetKind,
      stakeAmount: effectiveStake,
      invitedFriends: isLocal ? [] : opts.invitedFriends,
    });
  };

  const handleJoinRoomCode = async (rawCode: string) => {
    if (!currentUser || !isCloudMode || !fbUser) {
      showToast('Inicia sesión con Google para unirte a una sala.');
      return;
    }
    const clean = rawCode.trim().toUpperCase();
    if (!/^[A-Z0-9]{6}$/.test(clean)) {
      showToast('Código inválido. Debe tener 6 caracteres.');
      return;
    }
    setRoomBusy(true);
    try {
      const preview = await peekMatchRoom(clean);
      if (!preview) {
        showToast('Sala no encontrada. Verifica el código.');
        return;
      }
      if (preview.status !== 'waiting' && !preview.participantUids.includes(fbUser.uid)) {
        showToast('Esta sala ya comenzó o fue cancelada.');
        return;
      }
      if (preview.betKind === 'cash' && preview.stakeAmount > 0) {
        if (currentUser.excludedUntil > Date.now()) {
          showToast('Tus apuestas están pausadas.');
          return;
        }
        if (currentUser.balance < preview.stakeAmount) {
          showToast(`Necesitas ${formatCreditsLabel(preview.stakeAmount)} para entrar a esta sala.`);
          return;
        }
      } else if (preview.betKind === 'coins' && preview.stakeAmount > 0) {
        if (currentUser.coins < preview.stakeAmount) {
          showToast(`Necesitas 🪙 ${preview.stakeAmount} monedas para entrar.`);
          return;
        }
      }
      const joined = await joinMatchRoomTransaction({
        roomId: clean,
        uid: fbUser.uid,
        playerId: currentUser.playerId,
        name: effectiveUsername,
        diceStyle: currentUser.equippedDice,
        boardTheme: currentUser.equippedBoard,
      });
      setWaitingRoom(joined);
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'No se pudo entrar a la sala.';
      showToast(msg);
    } finally {
      setRoomBusy(false);
    }
  };

  const handleCancelWaitingRoom = async () => {
    if (!waitingRoom) return;
    const wId = waitingRoom.id;
    const uid = fbUser?.uid;
    setWaitingRoom(null);
    try {
      const refunded = await cancelWaitingMatchRoom(wId, uid);
      if (refunded) {
        showToast('Sala cancelada · apuesta devuelta.');
      }
    } catch {
      // Ignore cleanup errors
    }
  };

  // Finish Match
  const handleFinishGame = useCallback(
    (won: boolean, winnerName: string, reason: string, quitting: boolean) => {
      if (!activeMatch || !currentUser) return;
      const isLocal = activeMatch.opponentMode === 'local';
      const isBots = activeMatch.opponentMode === 'bots';
      const betKind: BetKind = isLocal
        ? 'free'
        : isBots && activeMatch.betKind === 'cash'
          ? 'coins'
          : activeMatch.betKind;
      const stakeAmount = isLocal ? 0 : activeMatch.stakeAmount;
      const { playerCount, gameMode } = activeMatch;
      const cashStake = betKind === 'cash' ? stakeAmount : 0;
      const bonusCoins = isLocal ? 0 : calculateCoinReward(won, playerCount, cashStake, quitting);
      const modeLabel = gameMode === 'timed_5' ? 'Supervivencia 5m' : 'Clásico';

      const nextPlayed = currentUser.played + 1;
      const nextWins = currentUser.wins + (won ? 1 : 0);

      const feePct = Math.max(
        0,
        Math.min(25, Math.round(promoterConfig.houseFeePct ?? APP_CFG.houseFeePct))
      );

      if (isCloudMode && fbUser) {
        let movPayload: Omit<Movement, 'id' | 'date'>;
        let netPrize = 0;
        let totalCoinGain = bonusCoins;

        if (betKind === 'cash' && stakeAmount > 0) {
          const pot = stakeAmount * playerCount;
          const fee = Math.floor((pot * feePct) / 100);
          netPrize = pot - fee;
          if (won) {
            movPayload = {
              kind: 'partida',
              title: `Ganaste ${modeLabel} (${playerCount}P)`,
              detail: `${reason} · ${formatCreditsLabel(stakeAmount)}`,
              amount: netPrize - stakeAmount,
              amount0: 0,
              result: 'ganada',
              status: 'paid',
              coinsEarned: bonusCoins,
            };
          } else {
            movPayload = {
              kind: 'partida',
              title: `Perdiste ${modeLabel} (${playerCount}P)`,
              detail: `Ganó ${winnerName} · ${formatCreditsLabel(stakeAmount)}`,
              amount: -stakeAmount,
              amount0: 0,
              result: 'perdida',
              status: 'paid',
              coinsEarned: bonusCoins,
            };
          }
          void recordCloudHouseCommission({
            uid: fbUser.uid,
            playerId: currentUser.playerId,
            username: effectiveUsername,
            entryType: 'match',
            mode: gameMode,
            playerCount,
            stakeCents: stakeAmount,
            potCents: pot,
            prizeCents: won ? netPrize : 0,
            feeCents: fee,
            feePct,
            won,
          });
        } else if (betKind === 'coins' && stakeAmount > 0) {
          const coinPrize = stakeAmount * playerCount;
          totalCoinGain = (won ? coinPrize : 0) + bonusCoins;
          const coinNet = (won ? coinPrize : 0) - stakeAmount + bonusCoins;
          movPayload = {
            kind: 'partida',
            title: `${won ? 'Ganaste' : 'Perdiste'} ${modeLabel} (${playerCount}P)`,
            detail: `${won ? reason : `Ganó ${winnerName}`} · apuesta 🪙 ${stakeAmount}`,
            amount: 0,
            amount0: 0,
            result: won ? 'ganada' : 'perdida',
            status: 'paid',
            coinsEarned: totalCoinGain,
            coinDelta: coinNet,
          };
        } else {
          movPayload = {
            kind: 'partida',
            title: `${won ? 'Ganaste' : 'Partida'} ${modeLabel} (${playerCount}P)`,
            detail: won ? reason : `Ganó ${winnerName}`,
            amount: 0,
            amount0: 0,
            result: won ? 'ganada' : 'perdida',
            status: 'paid',
            free: true,
            coinsEarned: bonusCoins,
          };
        }

        void finishCloudMatchAndClaim({
          roomId: activeMatch.roomId,
          uid: fbUser.uid,
          playerId: currentUser.playerId,
          won,
          betKind,
          stakeAmount,
          playerCount,
          netPrize,
          totalCoinGain,
        }).then((applied) => {
          if (applied) {
            void addCloudMovement(fbUser.uid, movPayload);
          }
        });
        return;
      }

      if (!sessionUser) return;
      updateDB((draft) => {
        const u = draft.users[sessionUser];
        if (!u) return;
        u.played += 1;
        if (won) u.wins += 1;

        if (betKind === 'cash' && stakeAmount > 0) {
          u.coins = (u.coins || 0) + bonusCoins;
          const pot = stakeAmount * playerCount;
          const fee = Math.floor((pot * feePct) / 100);
          const netPrize = pot - fee;
          if (won) {
            u.balance += netPrize;
            addMovement(u, {
              kind: 'partida',
              title: `Ganaste ${modeLabel} (${playerCount}P)`,
              detail: `${reason} · ${formatCreditsLabel(stakeAmount)}`,
              amount: netPrize - stakeAmount,
              amount0: 0,
              result: 'ganada',
              status: 'paid',
              coinsEarned: bonusCoins,
            });
          } else {
            addMovement(u, {
              kind: 'partida',
              title: `Perdiste ${modeLabel} (${playerCount}P)`,
              detail: `Ganó ${winnerName} · ${formatCreditsLabel(stakeAmount)}`,
              amount: -stakeAmount,
              amount0: 0,
              result: 'perdida',
              status: 'paid',
              coinsEarned: bonusCoins,
            });
          }
          recordLocalHouseCommission({
            uid: sessionUser,
            playerId: u.playerId,
            username: effectiveUsername,
            entryType: 'match',
            mode: gameMode,
            playerCount,
            stakeCents: stakeAmount,
            potCents: pot,
            prizeCents: won ? netPrize : 0,
            feeCents: fee,
            feePct,
            won,
          });
        } else if (betKind === 'coins' && stakeAmount > 0) {
          const coinPrize = stakeAmount * playerCount;
          const totalEarned = (won ? coinPrize : 0) + bonusCoins;
          u.coins = (u.coins || 0) + totalEarned;
          const coinNet = (won ? coinPrize : 0) - stakeAmount + bonusCoins;

          addMovement(u, {
            kind: 'partida',
            title: `${won ? 'Ganaste' : 'Perdiste'} ${modeLabel} (${playerCount}P)`,
            detail: `${won ? reason : `Ganó ${winnerName}`} · apuesta 🪙 ${stakeAmount}`,
            amount: 0,
            amount0: 0,
            result: won ? 'ganada' : 'perdida',
            status: 'paid',
            coinsEarned: totalEarned,
            coinDelta: coinNet,
          });
        } else {
          u.coins = (u.coins || 0) + bonusCoins;
          addMovement(u, {
            kind: 'partida',
            title: `${won ? 'Ganaste' : 'Partida'} ${modeLabel} (${playerCount}P)`,
            detail: won ? reason : `Ganó ${winnerName}`,
            amount: 0,
            amount0: 0,
            result: won ? 'ganada' : 'perdida',
            status: 'paid',
            free: true,
            coinsEarned: bonusCoins,
          });
        }
      });
    },
    [
      activeMatch,
      currentUser,
      promoterConfig.houseFeePct,
      isCloudMode,
      fbUser,
      effectiveUsername,
      sessionUser,
      updateDB,
    ]
  );

  // Shop Actions
  const handleBuyItem = useCallback(
    (category: 'board' | 'piece' | 'dice' | 'music', itemId: string, currency: 'coins' | 'cash') => {
      if (!currentUser) return;
      const catalog =
        category === 'board'
          ? BOARD_CATALOG
          : category === 'piece'
            ? PIECE_CATALOG
            : category === 'dice'
              ? DICE_CATALOG
              : MUSIC_CATALOG;
      const item = catalog.find((x) => x.id === itemId);
      if (!item) return;

      if (currency === 'coins' && currentUser.coins < item.coinPrice) {
        showToast('No tienes suficientes monedas gratis todavía.');
        return;
      }
      if (currency === 'cash' && currentUser.balance < item.cashPriceCents) {
        showToast('Créditos insuficientes. Recarga con el promotor en Caja.');
        return;
      }

      if (isCloudMode && fbUser) {
        const patch: Record<string, unknown> = {};
        if (category === 'board') {
          const bId = itemId as BoardThemeId;
          if (currentUser.unlockedBoards.includes(bId)) return;
          patch.unlockedBoards = [...currentUser.unlockedBoards, bId];
          patch.equippedBoard = bId;
        } else if (category === 'piece') {
          const pId = itemId as PieceStyleId;
          if (currentUser.unlockedPieces.includes(pId)) return;
          patch.unlockedPieces = [...currentUser.unlockedPieces, pId];
          patch.equippedPiece = pId;
        } else if (category === 'dice') {
          const dId = itemId as DiceStyleId;
          if (currentUser.unlockedDice.includes(dId)) return;
          patch.unlockedDice = [...currentUser.unlockedDice, dId];
          patch.equippedDice = dId;
        } else {
          const mId = itemId as MusicTrackId;
          if (currentUser.unlockedMusic.includes(mId)) return;
          patch.unlockedMusic = [...currentUser.unlockedMusic, mId];
          patch.equippedMusic = mId;
        }

        if (currency === 'coins') {
          patch.coins = currentUser.coins - item.coinPrice;
          void addCloudMovement(fbUser.uid, {
            kind: 'tienda',
            title: `Compra: ${item.name}`,
            detail: `Canjeado con ${item.coinPrice} 🪙`,
            amount: 0,
            amount0: 0,
            status: 'paid',
            coinDelta: -item.coinPrice,
          });
        } else {
          patch.balance = currentUser.balance - item.cashPriceCents;
          void addCloudMovement(fbUser.uid, {
            kind: 'tienda',
            title: `Compra: ${item.name}`,
            detail: 'Tienda de personalización',
            amount: -item.cashPriceCents,
            amount0: 0,
            status: 'paid',
          });
          void recordCloudHouseCommission({
            uid: fbUser.uid,
            playerId: currentUser.playerId,
            username: effectiveUsername,
            entryType: 'shop',
            mode: `${category}:${item.id}`,
            playerCount: 1,
            stakeCents: item.cashPriceCents,
            potCents: item.cashPriceCents,
            prizeCents: 0,
            feeCents: item.cashPriceCents,
            feePct: 25,
            won: false,
          });
        }

        void updateCloudUserFields(fbUser.uid, currentUser.playerId, patch);
        if (category === 'music') {
          sound.stopPreview(false);
          sound.startMenuMusic(screen === 'shop', itemId as MusicTrackId);
        }
        sound.playGoal();
        showToast(`✨ ¡${item.name} desbloqueado y equipado!`);
        return;
      }

      if (!sessionUser) return;
      updateDB((draft) => {
        const u = draft.users[sessionUser];
        if (!u) return;

        if (category === 'board') {
          const bId = itemId as BoardThemeId;
          if (u.unlockedBoards.includes(bId)) return;
          u.unlockedBoards.push(bId);
          u.equippedBoard = bId;
        } else if (category === 'piece') {
          const pId = itemId as PieceStyleId;
          if (u.unlockedPieces.includes(pId)) return;
          u.unlockedPieces.push(pId);
          u.equippedPiece = pId;
        } else if (category === 'dice') {
          const dId = itemId as DiceStyleId;
          if (u.unlockedDice.includes(dId)) return;
          u.unlockedDice.push(dId);
          u.equippedDice = dId;
        } else {
          const mId = itemId as MusicTrackId;
          if (!u.unlockedMusic) u.unlockedMusic = ['christmas_menu'];
          if (u.unlockedMusic.includes(mId)) return;
          u.unlockedMusic.push(mId);
          u.equippedMusic = mId;
        }

        if (currency === 'coins') {
          u.coins -= item.coinPrice;
          addMovement(u, {
            kind: 'tienda',
            title: `Compra: ${item.name}`,
            detail: `Canjeado con ${item.coinPrice} 🪙`,
            amount: 0,
            amount0: 0,
            status: 'paid',
            coinDelta: -item.coinPrice,
          });
        } else {
          u.balance -= item.cashPriceCents;
          addMovement(u, {
            kind: 'tienda',
            title: `Compra: ${item.name}`,
            detail: 'Tienda de personalización',
            amount: -item.cashPriceCents,
            amount0: 0,
            status: 'paid',
          });
          recordLocalHouseCommission({
            uid: sessionUser,
            playerId: u.playerId,
            username: effectiveUsername,
            entryType: 'shop',
            mode: `${category}:${item.id}`,
            playerCount: 1,
            stakeCents: item.cashPriceCents,
            potCents: item.cashPriceCents,
            prizeCents: 0,
            feeCents: item.cashPriceCents,
            feePct: 25,
            won: false,
          });
        }
      });

      if (category === 'music') {
        sound.stopPreview(false);
        sound.startMenuMusic(screen === 'shop', itemId as MusicTrackId);
      }
      sound.playGoal();
      showToast(`✨ ¡${item.name} desbloqueado y equipado!`);
    },
    [currentUser, isCloudMode, fbUser, effectiveUsername, sessionUser, screen, updateDB, showToast]
  );

  const handleEquipItem = useCallback(
    (category: 'board' | 'piece' | 'dice' | 'music', itemId: string) => {
      if (!currentUser) return;
      if (isCloudMode && fbUser) {
        const patch: Record<string, unknown> = {};
        if (category === 'board' && currentUser.unlockedBoards.includes(itemId as BoardThemeId)) {
          patch.equippedBoard = itemId as BoardThemeId;
        } else if (category === 'piece' && currentUser.unlockedPieces.includes(itemId as PieceStyleId)) {
          patch.equippedPiece = itemId as PieceStyleId;
        } else if (category === 'dice' && currentUser.unlockedDice.includes(itemId as DiceStyleId)) {
          patch.equippedDice = itemId as DiceStyleId;
        } else if (category === 'music' && currentUser.unlockedMusic.includes(itemId as MusicTrackId)) {
          patch.equippedMusic = itemId as MusicTrackId;
        }
        if (Object.keys(patch).length > 0) {
          void updateCloudUserFields(fbUser.uid, currentUser.playerId, patch);
        }
      } else if (sessionUser) {
        updateDB((draft) => {
          const u = draft.users[sessionUser];
          if (!u) return;
          if (category === 'board' && u.unlockedBoards.includes(itemId as BoardThemeId)) {
            u.equippedBoard = itemId as BoardThemeId;
          } else if (category === 'piece' && u.unlockedPieces.includes(itemId as PieceStyleId)) {
            u.equippedPiece = itemId as PieceStyleId;
          } else if (category === 'dice' && u.unlockedDice.includes(itemId as DiceStyleId)) {
            u.equippedDice = itemId as DiceStyleId;
          } else if (
            category === 'music' &&
            (u.unlockedMusic || ['christmas_menu']).includes(itemId as MusicTrackId)
          ) {
            u.equippedMusic = itemId as MusicTrackId;
          }
        });
      }
      if (category === 'music') {
        sound.stopPreview(false);
        sound.startMenuMusic(screen === 'shop', itemId as MusicTrackId);
        sound.playChatPop();
        showToast('🎵 ¡Música equipada!');
      } else {
        sound.playChatPop();
        showToast('✅ Diseño equipado para tu próxima partida.');
      }
    },
    [currentUser, isCloudMode, fbUser, sessionUser, screen, updateDB, showToast]
  );

  // Self-exclusion
  const handleExclude = (days: number) => {
    if (!currentUser) return;
    setConfirmDialog({
      title: `¿Pausar apuestas por ${days} ${days === 1 ? 'día' : 'días'}?`,
      body: 'Durante este tiempo podrás jugar gratis, pero no apostar saldo. No se puede acortar después.',
      confirmLabel: 'Confirmar pausa',
      onConfirm: () => {
        const until = Math.max(currentUser.excludedUntil, Date.now() + days * 86400000);
        if (isCloudMode && fbUser) {
          void updateCloudUserFields(fbUser.uid, currentUser.playerId, { excludedUntil: until });
        } else if (sessionUser) {
          updateDB((draft) => {
            const u = draft.users[sessionUser];
            u.excludedUntil = until;
          });
        }
        setConfirmDialog(null);
        showToast('Apuestas pausadas.');
      },
    });
  };

  const handleChangeUsername = async () => {
    if (!currentUser || nameSaving) return;
    const raw = nameDraft.trim().replace(/\s+/g, ' ');
    const clean = maskProfanity(raw).slice(0, 24).trim();
    if (clean.length < 2) {
      showToast('El nombre debe tener al menos 2 caracteres.');
      return;
    }
    if (clean === effectiveUsername) {
      setEditingName(false);
      return;
    }

    const used = currentUser.nameChangesUsed ?? 0;
    const isFree = used < APP_CFG.freeNameChanges;
    if (!isFree && currentUser.balance < APP_CFG.nameChangeCostCents) {
      showToast(`Necesitas ${formatCreditsLabel(APP_CFG.nameChangeCostCents)} para cambiar tu nombre.`);
      return;
    }

    const nextUsed = used + 1;
    const nextBalance = isFree
      ? currentUser.balance
      : currentUser.balance - APP_CFG.nameChangeCostCents;

    setNameSaving(true);
    try {
      if (isCloudMode && fbUser) {
        await updateCloudUserFields(
          fbUser.uid,
          currentUser.playerId,
          {
            username: clean,
            nameChangesUsed: nextUsed,
            balance: nextBalance,
          },
          { username: clean }
        );
        if (!isFree) {
          void addCloudMovement(fbUser.uid, {
            kind: 'tienda',
            title: 'Cambio de nombre',
            detail: `Nuevo nombre: ${clean}`,
            amount: -APP_CFG.nameChangeCostCents,
            amount0: 0,
            status: 'paid',
          });
          void recordCloudHouseCommission({
            uid: fbUser.uid,
            playerId: currentUser.playerId,
            username: clean,
            entryType: 'shop',
            mode: 'rename',
            playerCount: 1,
            stakeCents: APP_CFG.nameChangeCostCents,
            potCents: APP_CFG.nameChangeCostCents,
            prizeCents: 0,
            feeCents: APP_CFG.nameChangeCostCents,
            feePct: 25,
            won: false,
          });
        }
        setCloudUsername(clean);
        setSessionUser(clean);
      } else if (sessionUser) {
        if (db.users[clean] && clean !== sessionUser) {
          showToast('Ese nombre ya está ocupado en este navegador.');
          return;
        }
        updateDB((draft) => {
          const oldAcc = draft.users[sessionUser];
          if (!oldAcc) return;
          const updatedAcc: UserAccount = {
            ...oldAcc,
            nameChangesUsed: nextUsed,
            balance: nextBalance,
          };
          if (!isFree) {
            addMovement(updatedAcc, {
              kind: 'tienda',
              title: 'Cambio de nombre',
              detail: `Nuevo nombre: ${clean}`,
              amount: -APP_CFG.nameChangeCostCents,
              amount0: 0,
              status: 'paid',
            });
            recordLocalHouseCommission({
              uid: clean,
              playerId: updatedAcc.playerId,
              username: clean,
              entryType: 'shop',
              mode: 'rename',
              playerCount: 1,
              stakeCents: APP_CFG.nameChangeCostCents,
              potCents: APP_CFG.nameChangeCostCents,
              prizeCents: 0,
              feeCents: APP_CFG.nameChangeCostCents,
              feePct: 25,
              won: false,
            });
          }
          delete draft.users[sessionUser];
          draft.users[clean] = updatedAcc;
        });
        saveSession(clean);
        setSessionUser(clean);
      }

      setEditingName(false);
      showToast(
        isFree
          ? `✅ Nombre actualizado (${Math.max(0, APP_CFG.freeNameChanges - nextUsed)} gratis restantes)`
          : `✅ Nombre actualizado (-${formatCreditsLabel(APP_CFG.nameChangeCostCents)})`
      );
    } catch (err) {
      const detail = (err as { code?: string })?.code || (err instanceof Error ? err.message.slice(0, 80) : '');
      showToast(`No se pudo actualizar el nombre${detail ? ` (${detail})` : ''}.`);
    } finally {
      setNameSaving(false);
    }
  };

  const startArcadeRound = useCallback(
    async (
      gameType: ArcadeGameType,
      params: { betKind: 'coins' | 'cash'; stakeAmount: number; summary: string }
    ): Promise<string | null> => {
      if (!currentUser) return null;
      const stake = Math.round(params.stakeAmount);
      if (isCloudMode && fbUser) {
        const gameId = await startCloudArcadeRound({
          uid: fbUser.uid,
          gameType,
          betKind: params.betKind,
          stakeAmount: stake,
          summary: params.summary,
        });
        void publishCloudLiveBet({
          betId: gameId,
          uid: fbUser.uid,
          username: effectiveUsername,
          gameType,
          betKind: params.betKind,
          stakeAmount: stake,
          detail: params.summary,
        });
        return gameId;
      }
      if (!sessionUser) return null;
      if (params.betKind === 'cash') {
        if (currentUser.excludedUntil > Date.now()) {
          throw new Error('Tus apuestas en Créditos están pausadas.');
        }
        if (Math.floor(currentUser.balance) < stake) {
          throw new Error('Créditos insuficientes.');
        }
      } else if (Math.floor(currentUser.coins) < stake) {
        throw new Error('Monedas insuficientes.');
      }
      updateDB((draft) => {
        const u = draft.users[sessionUser];
        if (!u) return;
        if (params.betKind === 'cash') {
          u.balance = Math.max(0, Math.floor(u.balance) - stake);
        } else {
          u.coins = Math.max(0, Math.floor(u.coins) - stake);
        }
      });
      return `LARC-${Date.now()}`;
    },
    [currentUser, isCloudMode, fbUser, effectiveUsername, sessionUser, updateDB]
  );

  const settleArcadeRound = useCallback(
    async (
      gameType: ArcadeGameType,
      params: {
        roundId: string;
        betKind: 'coins' | 'cash';
        stakeAmount: number;
        outcome: 'won' | 'lost';
        multiplierBps: number;
        payoutAmount: number;
        coinReward?: number;
        summary: string;
      }
    ): Promise<void> => {
      if (!currentUser) return;
      const stake = Math.round(params.stakeAmount);
      const label =
        ({
          claw: 'Garra Gold',
          taiwan_bingo: 'Bingo Taiwanés',
          dice: 'Dados de Oro',
          wheel: 'Rueda Imperial',
          precision_time: 'Precision Time',
          tombola_vip: 'Tómbola VIP',
          clubes_vip: 'Clubes VIP',
          cara_sello_vip: 'Cara y Sello VIP',
          hipodromo_vip: 'Hipódromo VIP',
          dragon_tiger_vip: 'Dragón vs. Tigre VIP',
          slots: 'Tragamonedas',
          scratch: 'Rasca y Gana',
          coinflip: 'Cara o Cruz',
          fishing: 'Pesca Dorada',
          chest: 'Cofres',
        } as Record<ArcadeGameType, string>)[gameType];

      if (isCloudMode && fbUser) {
        const res = await settleCloudArcadeRound({
          gameId: params.roundId,
          uid: fbUser.uid,
          playerId: currentUser.playerId,
          outcome: params.outcome,
          multiplierBps: params.multiplierBps,
          payoutAmount: params.payoutAmount,
          coinReward: params.coinReward,
          summary: params.summary,
        });
        const actualPayout = Math.round(res.payoutAmount);
        const actualCoinReward = Math.round(res.coinReward || 0);
        const wonAny = actualPayout > 0 || actualCoinReward > 0;
        const multInt = Math.max(1, Math.round(res.multiplierBps / 100));
        const multTxt = `${multInt}×`;

        void updateCloudLiveBet({
          betId: params.roundId,
          status: wonAny ? 'won' : 'lost',
          multiplierBps: wonAny ? res.multiplierBps : 0,
          payoutAmount: actualPayout > 0 ? actualPayout : actualCoinReward,
          detail: params.summary,
        });

        if (params.betKind === 'cash') {
          if (actualCoinReward > 0) {
            void addCloudMovement(fbUser.uid, {
              kind: 'partida',
              title: `${label} (+${formatCoins(actualCoinReward)} 🪙)`,
              detail: `${params.summary} · jugada ${formatCreditsLabel(stake)}`,
              amount: -stake,
              amount0: 0,
              result: 'ganada',
              status: 'paid',
              coinsEarned: actualCoinReward,
              coinDelta: actualCoinReward,
            });
          } else {
            void addCloudMovement(fbUser.uid, {
              kind: 'partida',
              title: wonAny ? `${label} (${multTxt})` : label,
              detail: params.summary,
              amount: wonAny ? actualPayout - stake : -stake,
              amount0: 0,
              result: wonAny ? 'ganada' : 'perdida',
              status: 'paid',
            });
          }
          void recordCloudHouseCommission({
            uid: fbUser.uid,
            playerId: currentUser.playerId,
            username: effectiveUsername,
            entryType: gameType,
            mode: gameType,
            playerCount: 1,
            stakeCents: stake,
            potCents: stake,
            prizeCents: actualPayout,
            feeCents: Math.round((stake * 3) / 100),
            feePct: 3,
            won: wonAny,
          });
        } else {
          const deltaCoins = (wonAny ? actualPayout : 0) - stake;
          void addCloudMovement(fbUser.uid, {
            kind: 'partida',
            title: wonAny ? `${label} (${multTxt})` : label,
            detail: `${params.summary} · apuesta 🪙 ${formatCoins(stake)}`,
            amount: 0,
            amount0: 0,
            result: wonAny ? 'ganada' : 'perdida',
            status: 'paid',
            coinsEarned: wonAny ? actualPayout : 0,
            coinDelta: deltaCoins,
          });
        }
        return;
      }

      if (!sessionUser) return;
      const cleanPayout = params.outcome === 'won' ? Math.round(params.payoutAmount) : 0;
      const cleanCoinReward =
        params.outcome === 'won'
          ? Math.round(params.coinReward || 0)
          : 0;
      const wonAny = cleanPayout > 0 || cleanCoinReward > 0;
      const multInt = Math.max(1, Math.round(params.multiplierBps / 100));
      const multTxt = `${multInt}×`;

      updateDB((draft) => {
        const u = draft.users[sessionUser];
        if (!u) return;
        u.played += 1;
        if (wonAny) u.wins += 1;
        if (gameType === 'claw') u.clawPlayed = (u.clawPlayed || 0) + 1;
        else if (gameType === 'taiwan_bingo') u.bingoPlayed = (u.bingoPlayed || 0) + 1;
        else u.arcadePlayed = (u.arcadePlayed || 0) + 1;
        if (params.betKind === 'cash' && params.stakeAmount > 0) {
          u.creditsSpent = (u.creditsSpent || 0) + Math.round(params.stakeAmount);
        }

        if (params.betKind === 'cash') {
          if (cleanPayout > 0) u.balance = Math.floor(u.balance) + cleanPayout;
          if (cleanCoinReward > 0) u.coins = Math.floor(u.coins || 0) + cleanCoinReward;

          addMovement(u, {
            kind: 'partida',
            title:
              cleanCoinReward > 0
                ? `${label} (+${formatCoins(cleanCoinReward)} 🪙)`
                : wonAny
                  ? `${label} (${multTxt})`
                  : label,
            detail: params.summary,
            amount: cleanPayout > 0 ? cleanPayout - stake : -stake,
            amount0: 0,
            result: wonAny ? 'ganada' : 'perdida',
            status: 'paid',
            ...(cleanCoinReward > 0
              ? { coinsEarned: cleanCoinReward, coinDelta: cleanCoinReward }
              : {}),
          });
          recordLocalHouseCommission({
            uid: sessionUser,
            playerId: u.playerId,
            username: effectiveUsername,
            entryType: gameType,
            mode: gameType,
            playerCount: 1,
            stakeCents: stake,
            potCents: stake,
            prizeCents: cleanPayout,
            feeCents: Math.round((stake * 3) / 100),
            feePct: 3,
            won: wonAny,
          });
        } else {
          if (cleanPayout > 0) u.coins = Math.floor(u.coins || 0) + cleanPayout;
          const deltaCoins = cleanPayout - stake;
          addMovement(u, {
            kind: 'partida',
            title: wonAny ? `${label} (${multTxt})` : label,
            detail: `${params.summary} · apuesta 🪙 ${formatCoins(stake)}`,
            amount: 0,
            amount0: 0,
            result: wonAny ? 'ganada' : 'perdida',
            status: 'paid',
            coinsEarned: cleanPayout,
            coinDelta: deltaCoins,
          });
        }
      });
    },
    [currentUser, isCloudMode, fbUser, effectiveUsername, sessionUser, updateDB]
  );

  const handleStartArcadeRound = async (...args: Parameters<typeof startArcadeRound>) => {
    setRoundInPlay(true);
    try {
      const id = await startArcadeRound(...args);
      if (!id) setRoundInPlay(false);
      return id;
    } catch (err) {
      setRoundInPlay(false);
      throw err;
    }
  };
  const handleSettleArcadeRound = async (...args: Parameters<typeof settleArcadeRound>) => {
    try {
      await settleArcadeRound(...args);
    } finally {
      setRoundInPlay(false);
    }
  };

  const handleClaimMission = useCallback(
    async (missionId: string, rewardCoins: number, title: string) => {
      if (!currentUser) return;
      const today = dayKey();
      const state = dailyStateFor(currentUser, today);
      if (state.claimed.includes(missionId)) return;
      const def = pickDailyMissions(today).find((m) => m.id === missionId);
      if (!def || progressOf(def, currentUser, state) < def.target) {
        showToast('Aún no completas esta misión.');
        return;
      }
      const reward = Math.max(1, Math.min(500, Math.round(rewardCoins)));

      if (isCloudMode && fbUser) {
        const nextState: DailyMissionState = {
          day: today,
          base: state.base,
          claimed: [...state.claimed, missionId],
        };
        try {
          await updateCloudUserFields(fbUser.uid, currentUser.playerId, {
            dailyMissions: nextState,
            coins: Math.floor(currentUser.coins || 0) + reward,
          });
        } catch {
          showToast('No se pudo reclamar la misión. Intenta de nuevo.');
          return;
        }
        void addCloudMovement(fbUser.uid, {
          kind: 'mision',
          title: `Misión: ${title}`,
          detail: 'Recompensa completada',
          amount: 0,
          amount0: 0,
          status: 'paid',
          coinsEarned: reward,
          coinDelta: reward,
        });
      } else {
        if (!sessionUser) return;
        updateDB((draft) => {
          const u = draft.users[sessionUser];
          if (!u) return;
          const st = dailyStateFor(u, today);
          if (st.claimed.includes(missionId) || progressOf(def, u, st) < def.target) return;
          u.dailyMissions = { day: today, base: st.base, claimed: [...st.claimed, missionId] };
          u.coins = Math.floor(u.coins || 0) + reward;
          addMovement(u, {
            kind: 'mision',
            title: `Misión: ${title}`,
            detail: 'Recompensa completada',
            amount: 0,
            amount0: 0,
            status: 'paid',
            coinsEarned: reward,
            coinDelta: reward,
          });
        });
      }
      sound.playWin();
      showToast(`🎁 ¡Reclamaste +${formatCoins(reward)} 🪙!`);
    },
    [currentUser, isCloudMode, fbUser, sessionUser, updateDB, showToast]
  );

  // Al empezar un día nuevo, guarda la base de progreso (los contadores de hoy comienzan en 0).
  useEffect(() => {
    if (!currentUser) return;
    const today = dayKey();
    if (currentUser.dailyMissions?.day === today) return;
    if (isCloudMode && fbUser) {
      const next: DailyMissionState = { day: today, base: countersOf(currentUser), claimed: [] };
      void updateCloudUserFields(fbUser.uid, currentUser.playerId, { dailyMissions: next }).catch(() => {});
      return;
    }
    if (!sessionUser) return;
    updateDB((draft) => {
      const u = draft.users[sessionUser];
      if (!u || u.dailyMissions?.day === today) return;
      u.dailyMissions = { day: today, base: countersOf(u), claimed: [] };
    });
    // Se depende solo del id y del día guardado para no repetir la escritura en cada render.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentUser?.playerId, currentUser?.dailyMissions?.day, isCloudMode, fbUser, sessionUser]);

  const sidebarGamesNav: { id: AppScreen; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Inicio', icon: <Home className="h-5.5 w-5.5" /> },
    { id: 'garra', label: 'Garra Gold', icon: <Hand className="h-5.5 w-5.5" /> },
    { id: 'bingo', label: 'Bingo Taiwanés', icon: <Target className="h-5.5 w-5.5" /> },
    { id: 'dados', label: 'Dados de Oro', icon: <Dices className="h-5.5 w-5.5" /> },
    { id: 'slotshub', label: 'Slots', icon: <Cherry className="h-5.5 w-5.5" /> },
    { id: 'rueda', label: 'Rueda Imperial', icon: <Disc3 className="h-5.5 w-5.5" /> },
    { id: 'precision', label: 'Precision Time', icon: <Timer className="h-5.5 w-5.5" /> },
    { id: 'tombola', label: 'Tómbola VIP', icon: <Disc3 className="h-5.5 w-5.5" /> },
    { id: 'clubes', label: 'Clubes VIP', icon: <Trophy className="h-5.5 w-5.5" /> },
    { id: 'cara', label: 'Cara y Sello VIP', icon: <Coins className="h-5.5 w-5.5" /> },
    { id: 'hipodromo', label: 'Hipódromo VIP', icon: <Flag className="h-5.5 w-5.5" /> },
    { id: 'dragon', label: 'Dragón vs. Tigre VIP', icon: <Swords className="h-5.5 w-5.5" /> },
    { id: 'play', label: 'Ludo Gold', icon: <Crown className="h-5.5 w-5.5" /> },
  ];

  const sidebarClubNav: { id: AppScreen; label: string; icon: React.ReactNode }[] = [
    { id: 'wallet', label: 'Billetera', icon: <Wallet className="h-5.5 w-5.5" /> },
    { id: 'friends', label: 'Amigos', icon: <Users className="h-5.5 w-5.5" /> },
    { id: 'rank', label: 'Ranking', icon: <Trophy className="h-5.5 w-5.5" /> },
    { id: 'movements', label: 'Movimientos', icon: <ClipboardList className="h-5.5 w-5.5" /> },
    { id: 'account', label: 'Cuenta', icon: <User className="h-5.5 w-5.5" /> },
  ];

  const mobileBottomNav: { id: AppScreen; label: string; icon: React.ReactNode }[] = [
    { id: 'home', label: 'Inicio', icon: <Home className="h-7 w-7" /> },
    { id: 'wallet', label: 'Caja', icon: <Wallet className="h-7 w-7" /> },
    { id: 'rank', label: 'Top', icon: <Trophy className="h-7 w-7" /> },
    { id: 'account', label: 'Cuenta', icon: <User className="h-7 w-7" /> },
  ];

  const rankedUsers = useMemo(() => {
    return Object.entries(directoryUsers).sort(
      (a, b) => b[1].wins - a[1].wins || a[1].played - b[1].played
    );
  }, [directoryUsers]);

  // En la nube los amigos vienen con su uid, necesario para invitarlos a una sala.
  const ludoFriends: FriendInviteTarget[] = useMemo(() => {
    if (isCloudMode) {
      return (friendsSnap?.friends ?? []).map(({ person }) => ({
        username: person.username,
        playerId: person.playerId,
        uid: person.uid,
      }));
    }
    return (currentUser?.friends ?? []).flatMap((name) => {
      const acc = directoryUsers[name];
      return acc ? [{ username: name, playerId: acc.playerId }] : [];
    });
  }, [isCloudMode, friendsSnap, currentUser?.friends, directoryUsers]);
  const exitTo = EXIT_TO[screen];

  const communityNames = useMemo(() => {
    return Object.keys(directoryUsers);
  }, [directoryUsers]);

  const loadingGameMeta = useMemo(() => {
    switch (loadingGame) {
      case 'claw':
        return { title: 'CARGANDO GARRA GOLD…', emoji: '🪝', img: '/game-art/covers/garra-sm.webp', alt: 'Garra Gold' };
      case 'taiwan_bingo':
        return {
          title: 'CARGANDO BINGO TAIWANÉS…',
          emoji: '🍒',
          img: '/game-art/covers/bingo-sm.webp',
          alt: 'Bingo Taiwanés',
        };
      case 'dragon_tiger_vip':
        return { title: 'CARGANDO DRAGÓN VS. TIGRE…', emoji: '🐉', img: '/game-art/covers/dragon-sm.webp', alt: 'Dragón vs. Tigre VIP' };
      case 'hipodromo_vip':
        return { title: 'CARGANDO HIPÓDROMO VIP…', emoji: '🏇', img: '/game-art/covers/hipodromo-sm.webp', alt: 'Hipódromo VIP' };
      case 'cara_sello_vip':
        return { title: 'CARGANDO CARA Y SELLO VIP…', emoji: '🪙', img: '/game-art/covers/cara-sm.webp', alt: 'Cara y Sello VIP' };
      case 'clubes_vip':
        return { title: 'CARGANDO CLUBES VIP…', emoji: '🏆', img: '/game-art/covers/clubes-sm.webp', alt: 'Clubes VIP' };
      case 'tombola_vip':
        return { title: 'CARGANDO TÓMBOLA VIP…', emoji: '🎱', img: '/game-art/covers/tombola-sm.webp', alt: 'Tómbola VIP' };
      case 'precision_time':
        return { title: 'CARGANDO PRECISION TIME…', emoji: '⏱️', img: '/game-art/covers/precision-sm.webp', alt: 'Precision Time' };
      case 'dice':
        return { title: 'CARGANDO DADOS DE ORO…', emoji: '🎲', img: '/game-art/covers/dados-sm.webp', alt: 'Dados de Oro' };
      case 'wheel':
        return {
          title: 'CARGANDO RUEDA IMPERIAL…',
          emoji: '🎡',
          img: '/game-art/covers/rueda-sm.webp',
          alt: 'Rueda Imperial',
        };
      case 'ludo':
      default:
        return {
          title: 'CARGANDO LUDO GOLD…',
          emoji: '👑',
          img: ludoCoverImg,
          alt: 'Ludo Gold',
        };
    }
  }, [loadingGame]);

  return (
    <div className="relative min-h-screen">
      <Suspense fallback={null}>
      {showSplash && <LoadingSplash onFinish={handleSplashFinish} ready={authReady} />}
      {loadingGame && (
        <div className="fixed inset-0 z-[150] flex flex-col items-center justify-center bg-[#020b22]/95 px-4 text-center backdrop-blur-md">
          <div className="relative mb-4 flex h-36 w-36 items-center justify-center overflow-hidden rounded-3xl border-2 border-[#ffd166] bg-gradient-to-b from-[#0d0d3b] to-[#05051a] shadow-2xl animate-pulse">
            {loadingGameMeta.img ? (
              <img
                src={loadingGameMeta.img}
                alt={loadingGameMeta.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <span className="text-6xl drop-shadow-[0_4px_12px_rgba(255,209,102,0.5)]">
                {loadingGameMeta.emoji}
              </span>
            )}
          </div>
          <div className="text-2xl font-black tracking-wide text-[#ffd166]">
            {loadingGameMeta.title}
          </div>
          <p className="mt-2 text-xs text-[#bfe0cd]">Preparando mesa en tiempo real…</p>
          <div className="mt-5 h-3 w-60 overflow-hidden rounded-full border border-[#ffd166]/40 bg-black/50 p-0.5">
            <div className="h-full w-4/5 rounded-full bg-gradient-to-r from-[#d99b1e] via-[#ffd166] to-[#fff1b8] animate-pulse" />
          </div>
        </div>
      )}
      {appUpdateUrl && !activeMatch && !roundInPlay && !showSplash && (
        <div className="fixed inset-0 z-[95] flex items-center justify-center bg-[#02061a]/85 p-4 backdrop-blur-sm" role="dialog" aria-modal="true" aria-labelledby="version-titulo">
          <div className="w-full max-w-[380px] rounded-[28px] border-2 border-[#ffd166] bg-gradient-to-b from-[#14206e] to-[#05061f] p-6 text-center shadow-2xl">
            <img src="/icons/icon-192.png" alt="" className="mx-auto h-20 w-20 rounded-2xl" />
            <h2 id="version-titulo" className="mt-4 font-display text-2xl font-black text-[#ffd166]">Nueva versión disponible</h2>
            <p className="mt-2 text-sm font-semibold text-[#bfe0cd]">
              Descárgala y ábrela para instalarla encima de la actual. No pierdes tu cuenta ni tu saldo.
            </p>
            <a
              href={appUpdateUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-5 flex min-h-[54px] w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#d99b1e] text-lg font-black text-[#2a1b00] no-underline"
            >
              Actualizar ahora
            </a>
            <button type="button" onClick={() => setAppUpdateUrl(null)} className="mt-2 min-h-[44px] w-full text-sm font-bold text-white/70 cursor-pointer">
              Más tarde
            </button>
          </div>
        </div>
      )}
      {rechargeNotice && currentUser && !activeMatch && !roundInPlay && !loadingGame && !showSplash && !showAdminConsole && (
        <RechargeCelebration
          key={rechargeNotice.ids.join()}
          notice={rechargeNotice}
          balance={currentUser.balance}
          coins={currentUser.coins}
          onConfirm={handleConfirmRecharge}
        />
      )}
      <div className="garland-lights" />
      {!showAdminConsole && !activeMatch && <Snowfall zClass="z-[2]" />}

      {/* AUTH VIEW (Google Sign-In Primary + Admin & Demo shortcuts) */}
      {!currentUser ? (
        <div className="relative z-10 mx-auto max-w-[420px] px-4 pb-12 pt-12">
          <div className="relative overflow-hidden rounded-[26px] border-2 border-[#ffd166]/80 bg-gradient-to-b from-[#141428]/95 via-[#070726]/95 to-[#2b0910]/95 p-7 text-center shadow-[0_20px_60px_rgba(0,0,0,0.65)] backdrop-blur-md">
            <div className="pointer-events-none absolute -right-8 -top-8 h-32 w-32 rounded-full bg-[#ffd166]/20 blur-2xl" />
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#b8760b] text-[#2a1b00] shadow-lg">
              <Crown className="h-8 w-8" />
            </div>
            <div className="mt-3 flex items-center justify-center gap-2">
              <h1 className="bg-gradient-to-r from-[#fff3c4] via-[#ffd166] to-[#e59a18] bg-clip-text text-3xl font-black tracking-wide text-transparent">
                HOME CASH
              </h1>
              <span className="rounded-md bg-gradient-to-r from-[#ffe89e] to-[#b8760b] px-1.5 py-0.5 text-[10px] font-black tracking-wider text-[#2a1b00]">
                GOLD
              </span>
            </div>
            <p className="mt-1.5 text-xs text-[#bfe0cd]">
              Clásico · Supervivencia 5m · 2–4 jugadores
            </p>

            <div className="mt-6 space-y-2.5">
              <button
                type="button"
                disabled={authBusy}
                onClick={handleGoogleSignIn}
                className="flex min-h-[50px] w-full items-center justify-center gap-2.5 rounded-2xl bg-white px-4 text-sm font-extrabold text-[#1f2937] shadow-[0_5px_0_#cbd5e1] transition active:translate-y-0.5 disabled:opacity-60 cursor-pointer"
              >
                <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    fill="#4285F4"
                    d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
                  />
                  <path
                    fill="#3434a8"
                    d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                  />
                  <path
                    fill="#FBBC05"
                    d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                  />
                  <path
                    fill="#EA4335"
                    d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                  />
                </svg>
                <span>{authBusy ? 'Conectando…' : 'Continuar con Google'}</span>
              </button>
            </div>
            <DownloadAppButton className="mt-5" />
            {authErr && <p className="mt-3 text-xs font-medium text-[#ff8a8a]">{authErr}</p>}
          </div>
        </div>
      ) : !activeMatch ? (
        /* APP SHELL */
        <div className={`relative z-10 min-h-screen pt-5 lg:pb-10 lg:pl-[248px] ${!exitTo || screen === 'more' || screen === 'slotshub' ? 'pb-48' : 'pb-28'}`}>
          {/* Desktop Sidebar (Clean Two-Section Organization) */}
          <aside className="fixed bottom-4 left-4 top-5 z-20 hidden w-[216px] flex-col rounded-[24px] border-2 border-[#ffd166]/80 bg-[#04041e]/95 p-3.5 backdrop-blur-md lg:flex">
            <div className="mb-3 flex items-center gap-2.5 border-b border-white/15 px-1.5 pb-3">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00] shadow">
                <Crown className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="font-display text-base font-black tracking-wide text-[#ffd166] leading-tight">
                  HOME CASH
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyId(currentUser.playerId)}
                  className="mt-0.5 inline-flex items-center gap-1 font-mono text-[11px] font-bold text-[#bfe0cd] hover:text-[#ffd166] cursor-pointer"
                >
                  <span>{currentUser.playerId}</span>
                  <Copy className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto pr-0.5">
              <div>
                <div className="px-2 pb-1 text-[10px] font-black tracking-wider text-[#ffd166]/80 uppercase">
                  Juegos
                </div>
                <nav className="space-y-1">
                  {sidebarGamesNav.map((item) => {
                    const active = screen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setScreen(item.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-extrabold transition-colors cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#ffe89e] to-[#d99b1e] text-[#2a1b00]'
                            : 'text-[#bfe0cd] hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="border-t border-white/10 pt-2">
                <div className="px-2 pb-1 text-[10px] font-black tracking-wider text-[#bfe0cd]/75 uppercase">
                  Club y Billetera
                </div>
                <nav className="space-y-1">
                  {sidebarClubNav.map((item) => {
                    const active = screen === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setScreen(item.id)}
                        className={`flex w-full items-center gap-2.5 rounded-xl px-3 py-2 text-left text-xs font-extrabold transition-colors cursor-pointer ${
                          active
                            ? 'bg-gradient-to-r from-[#ffe89e] to-[#d99b1e] text-[#2a1b00]'
                            : 'text-[#bfe0cd] hover:bg-white/10 hover:text-white'
                        }`}
                      >
                        {item.icon}
                        <span className="truncate">{item.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>
            </div>

            <div className="mt-3 space-y-2 rounded-xl border border-[#ffd166]/30 bg-black/30 p-3 text-xs text-[#bfe0cd]">
              <div className="flex items-center justify-between">
                <span>Créditos</span>
                <span className="flex items-center gap-1 text-sm font-extrabold text-[#ffd166] tabular-nums">
                  <CreditIcon className="h-5 w-5" />
                  <span>{formatCredits(currentUser.balance)}</span>
                </span>
              </div>
              <div className="flex items-center justify-between border-t border-white/10 pt-2">
                <span>Monedas</span>
                <span className="inline-flex items-center gap-1.5 font-extrabold text-[#ffd166] tabular-nums">
                  <GoldIcon className="h-6 w-6" /> {formatCoins(currentUser.coins)}
                </span>
              </div>
              <div className="space-y-2 border-t border-white/10 pt-2">
                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={toggleAppMusicMute}
                    className={`flex items-center justify-center gap-1 rounded-lg border py-1 text-[11px] font-bold cursor-pointer ${
                      menuMusicMuted || sfxMuted || musicVolume <= 0
                        ? 'border-white/15 bg-white/5 text-white/45'
                        : 'border-[#ffd166]/45 bg-[#ffd166]/15 text-[#ffd166]'
                    }`}
                  >
                    <Music className="h-4.5 w-4.5" />
                    <span>Música</span>
                  </button>
                  <button
                    type="button"
                    onClick={toggleAppSfxMute}
                    className={`flex items-center justify-center gap-1 rounded-lg border py-1 text-[11px] font-bold cursor-pointer ${
                      sfxMuted
                        ? 'border-white/15 bg-white/5 text-[#ff8a8a]'
                        : 'border-[#5ee69a]/40 bg-[#5ee69a]/15 text-[#5ee69a]'
                    }`}
                  >
                    {sfxMuted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                    <span>Audio</span>
                  </button>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-[#bfe0cd]">
                    <span>Vol. música</span>
                    <div className="flex items-center gap-1.5">
                      <span className="tabular-nums text-[#ffd166]">
                        {menuMusicMuted || sfxMuted ? '0%' : `${Math.round(musicVolume * 100)}%`}
                      </span>
                      <button
                        type="button"
                        onClick={handleNextMusicTrack}
                        title="Cambiar canción aleatoria"
                        className="flex h-5 w-5 items-center justify-center rounded bg-white/10 text-[#ffd166] hover:bg-white/20 cursor-pointer"
                      >
                        <SkipForward className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={2}
                    value={menuMusicMuted || sfxMuted ? 0 : Math.round(musicVolume * 100)}
                    onChange={(e) => handleMusicVolumeChange(Number(e.target.value) / 100)}
                    aria-label="Volumen de la música"
                    className="h-1.5 w-full cursor-pointer accent-[#ffd166]"
                  />
                </div>
              </div>
            </div>
          </aside>

          {/* Main Content Container */}
          <div className="mx-auto max-w-[1060px] px-4">
            {/* Cabecera móvil: foto, saldos grandes y música */}
            <header
              className={`mb-4 flex items-center gap-2 lg:hidden ${
                exitTo ? 'sticky top-0 z-40 -mx-4 bg-[#08083a]/95 px-4 py-2 shadow-lg' : 'relative'
              }`}
            >
              {exitTo && (
                <button
                  type="button"
                  onClick={() => setScreen(exitTo)}
                  className="flex h-12 w-14 shrink-0 flex-col items-center justify-center rounded-2xl border-2 border-[#ff8a98] bg-gradient-to-b from-[#e0263f] to-[#a00d22] text-white shadow cursor-pointer"
                >
                  <ArrowLeft className="h-6 w-6" strokeWidth={3} />
                  <span className="text-[11px] font-black leading-none">Salir</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setScreen('account')}
                aria-label={`Mi cuenta: ${effectiveUsername}`}
                className={`hidden h-12 w-12 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#ffd166] bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00] shadow cursor-pointer ${exitTo ? '' : 'min-[350px]:flex'}`}
              >
                {currentUser.photoURL ? (
                  <img src={currentUser.photoURL} alt="" referrerPolicy="no-referrer" className="h-full w-full object-cover" />
                ) : (
                  <Crown className="h-7 w-7" />
                )}
              </button>
              {[
                {
                  id: 'oro',
                  name: 'Monedas de Oro',
                  text: formatCoins(currentUser.coins),
                  icon: <GoldIcon className="h-8 w-8 min-[400px]:h-10 min-[400px]:w-10" />,
                  style: 'border-[#ffd166]/70 bg-[#0b0b3b] text-[#ffd166]',
                },
                {
                  id: 'creditos',
                  name: 'Créditos',
                  text: formatCredits(currentUser.balance),
                  icon: <CreditIcon className="h-8 w-8 min-[400px]:h-10 min-[400px]:w-10" />,
                  style: 'border-[#7dd3fc]/70 bg-[#06263f] text-white',
                },
              ].map((w) => (
                <button
                  key={w.id}
                  type="button"
                  onClick={() => setScreen('wallet')}
                  aria-label={`${w.name}: ${w.text}`}
                  className={`flex h-12 min-w-0 flex-1 items-center justify-center gap-1.5 whitespace-nowrap rounded-full border-2 pl-1 pr-2 font-black tabular-nums shadow-lg cursor-pointer ${w.style} ${
                    w.text.length > 9 ? 'text-[11px]' : w.text.length > 7 ? 'text-sm' : 'text-base min-[400px]:text-xl'
                  }`}
                >
                  {w.icon}
                  <span>{w.text}</span>
                </button>
              ))}
              <button
                type="button"
                onClick={() => setAudioMenuOpen((v) => !v)}
                aria-label="Control de música y volumen"
                className={`flex h-12 w-10 shrink-0 items-center justify-center rounded-full cursor-pointer ${
                  menuMusicMuted || sfxMuted || musicVolume <= 0 ? 'text-white/45' : 'text-[#ffd166]'
                }`}
              >
                <Music className="h-7 w-7" />
              </button>

              {audioMenuOpen && (
                <div className="absolute right-0 top-14 z-40 w-64 rounded-2xl border border-[#ffd166]/45 bg-[#060622]/95 p-3 shadow-2xl backdrop-blur-md space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black text-[#ffd166]">Música y Volumen</span>
                    <button
                      type="button"
                      onClick={() => setAudioMenuOpen(false)}
                      className="flex h-6 w-6 items-center justify-center rounded-lg bg-white/10 text-white/75 cursor-pointer"
                      aria-label="Cerrar panel de audio"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  <div className="space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-bold text-[#bfe0cd]">
                      <span>Volumen música</span>
                      <span className="tabular-nums text-[#ffd166]">
                        {menuMusicMuted || sfxMuted ? '0%' : `${Math.round(musicVolume * 100)}%`}
                      </span>
                    </div>
                    <input
                      type="range"
                      min={0}
                      max={100}
                      step={2}
                      value={menuMusicMuted || sfxMuted ? 0 : Math.round(musicVolume * 100)}
                      onChange={(e) => handleMusicVolumeChange(Number(e.target.value) / 100)}
                      aria-label="Volumen de la música"
                      className="h-2 w-full cursor-pointer accent-[#ffd166]"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-1.5">
                    <button
                      type="button"
                      onClick={toggleAppMusicMute}
                      className={`flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-bold cursor-pointer ${
                        menuMusicMuted || sfxMuted || musicVolume <= 0
                          ? 'border-white/15 bg-white/5 text-white/55'
                          : 'border-[#ffd166]/45 bg-[#ffd166]/15 text-[#ffd166]'
                      }`}
                    >
                      <Music className="h-4.5 w-4.5" />
                      <span>{menuMusicMuted ? 'Off' : 'On'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={toggleAppSfxMute}
                      className={`flex items-center justify-center gap-1 rounded-xl border py-1.5 text-[11px] font-bold cursor-pointer ${
                        sfxMuted
                          ? 'border-white/15 bg-white/5 text-[#ff8a8a]'
                          : 'border-[#5ee69a]/40 bg-[#5ee69a]/15 text-[#5ee69a]'
                      }`}
                    >
                      {sfxMuted ? <VolumeX className="h-4.5 w-4.5" /> : <Volume2 className="h-4.5 w-4.5" />}
                      <span>SFX</span>
                    </button>
                    <button
                      type="button"
                      onClick={handleNextMusicTrack}
                      className="flex items-center justify-center gap-1 rounded-xl border border-white/15 bg-white/10 py-1.5 text-[11px] font-bold text-[#ffd166] hover:bg-white/20 cursor-pointer"
                    >
                      <SkipForward className="h-4.5 w-4.5" />
                      <span>Otra</span>
                    </button>
                  </div>
                </div>
              )}
            </header>

            {exitTo && (
              <button
                type="button"
                onClick={() => setScreen(exitTo)}
                className="mb-4 hidden h-11 items-center gap-2 rounded-2xl border-2 border-[#ff8a98] bg-gradient-to-b from-[#e0263f] to-[#a00d22] px-5 text-base font-black text-white cursor-pointer lg:inline-flex"
              >
                <ArrowLeft className="h-5 w-5" strokeWidth={3} />
                Salir
              </button>
            )}

            {/* HOME (Clean Ordered Visual 4-Game Gallery, Minimal Buttons) */}
            {screen === 'home' && (
              <div className="mx-auto max-w-[920px] space-y-5">
                {/* Compact Player Greeting Strip */}
                <div className="hidden items-center justify-between gap-3 rounded-[22px] border border-[#ffd166]/35 bg-gradient-to-r from-[#0d0d3b]/95 lg:flex via-[#070726]/95 to-[#05051a]/95 px-4 py-3 shadow-lg">
                  <div className="flex min-w-0 flex-1 items-center gap-3">
                    {currentUser.photoURL ? (
                      <img
                        src={currentUser.photoURL}
                        alt={effectiveUsername}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-2xl border-2 border-[#ffd166] object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00] shadow">
                        <Crown className="h-5 w-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <div className="truncate text-sm font-black text-white">
                        Hola, {effectiveUsername}
                      </div>
                      <div className="flex items-center gap-2 text-[11px] font-bold text-[#bfe0cd] tabular-nums">
                        <span className="text-[#ffd166]">🏆 {currentUser.wins} victorias</span>
                        <span>·</span>
                        <span>{currentUser.played} jugadas</span>
                      </div>
                    </div>
                  </div>
                  <a
                    href="https://chat.whatsapp.com/K2vKoHi5NYtHbUDI2yt68B"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 rounded-xl border border-[#25d366]/50 bg-[#25d366]/15 px-3 py-2 text-xs font-bold text-white no-underline cursor-pointer"
                  >
                    <span className="font-black text-[#5ee69a]">W</span>
                    <span>Comunidad</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setShowNotebook(true)}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-white/15 bg-black/35 px-3 py-2 text-xs font-bold text-[#bfe0cd] hover:bg-black/55 hover:text-white cursor-pointer"
                  >
                    <BookOpen className="h-4.5 w-4.5 text-[#ffd166]" />
                    <span>Guía</span>
                  </button>
                </div>

                <DownloadAppButton />

                {/* Ordered 5-Game Visual Showcase (Zero Decimals, Integer-Only) */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="font-display text-sm font-black tracking-wide text-[#ffd166] uppercase">
                      Salas de Juego
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                    {/* 5. Ludo Gold */}
                    <button
                      type="button"
                      onClick={() => handleOpenLudo('classic')}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-[#34d399]/50 bg-[#040418] text-left shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffd166] sm:col-span-2 sm:aspect-[21/9] cursor-pointer"
                    >
                      <img
                        src={ludoCoverImg}
                        alt="LUDO GOLD"
                        referrerPolicy="no-referrer"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030313]/95 via-[#030313]/30 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <div className="font-display text-2xl font-black leading-tight text-white drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
                            LUDO GOLD
                          </div>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#ffd166] px-4 py-2 text-base font-black text-[#2a1b00] shadow-md transition-transform group-hover:scale-105">
                          Jugar
                        </span>
                      </div>
                    </button>
                    {/* Slots */}
                    <button
                      type="button"
                      onClick={() => setScreen('slotshub')}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-[#f472b6]/60 bg-gradient-to-b from-[#072b4d] via-[#04172b] to-[#020d1a] text-left shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffd166] cursor-pointer"
                    >
                      <img src="/game-art/covers/slots.webp" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020e1c]/95 via-[#020e1c]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <div className="font-display text-2xl font-black leading-tight text-white drop-shadow">
                            SLOTS
                          </div>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#ffd166] px-4 py-2 text-base font-black text-[#2a1b00] shadow-md transition-transform group-hover:scale-105">
                          Jugar
                        </span>
                      </div>
                    </button>

                    {/* 1. Garra Gold */}
                    <button
                      type="button"
                      onClick={handleOpenClaw}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-[#38bdf8]/55 bg-gradient-to-b from-[#072b4d] via-[#04172b] to-[#020d1a] text-left shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffd166] cursor-pointer"
                    >
                      <img src="/game-art/covers/garra.webp" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#020e1c]/95 via-[#020e1c]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <div className="font-display text-2xl font-black leading-tight text-white drop-shadow">
                            GARRA GOLD
                          </div>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#ffd166] px-4 py-2 text-base font-black text-[#2a1b00] shadow-md transition-transform group-hover:scale-105">
                          Jugar
                        </span>
                      </div>
                    </button>

                    {/* 2. Bingo Taiwanés — Perla del Oriente */}
                    <button
                      type="button"
                      onClick={handleOpenTaiwanBingo}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-[#f43f5e]/55 bg-gradient-to-b from-[#6d0b1d] via-[#340611] to-[#1a0309] text-left shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffd166] cursor-pointer"
                    >
                      <img src="/game-art/covers/bingo.webp" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1f040a]/95 via-[#1f040a]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <div className="font-display text-2xl font-black leading-tight text-white drop-shadow">
                            BINGO TAIWANÉS
                          </div>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#ffd166] px-4 py-2 text-base font-black text-[#2a1b00] shadow-md transition-transform group-hover:scale-105">
                          Jugar
                        </span>
                      </div>
                    </button>

                    {/* 3. Dados de Oro */}
                    <button
                      type="button"
                      onClick={handleOpenDice}
                      className="group relative aspect-[4/3] w-full overflow-hidden rounded-[24px] border-2 border-[#ffd166]/55 bg-gradient-to-b from-[#13134e] via-[#070726] to-[#040414] text-left shadow-[0_14px_32px_rgba(0,0,0,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#ffd166] cursor-pointer"
                    >
                      <img src="/game-art/covers/dados.webp" alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#030313]/95 via-[#030313]/20 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 p-4">
                        <div className="min-w-0">
                          <div className="font-display text-2xl font-black leading-tight text-white drop-shadow">
                            DADOS DE ORO
                          </div>
                        </div>
                        <span className="shrink-0 rounded-xl bg-[#ffd166] px-4 py-2 text-base font-black text-[#2a1b00] shadow-md transition-transform group-hover:scale-105">
                          Jugar
                        </span>
                      </div>
                    </button>

                    {/* Más juegos */}
                    <button
                      type="button"
                      onClick={() => setScreen('more')}
                      className="group relative flex min-h-[120px] w-full sm:col-span-2 flex-col items-center justify-center gap-2 overflow-hidden rounded-[24px] border-2 border-dashed border-[#ffd166]/60 bg-black/30 text-center transition hover:border-[#ffd166] cursor-pointer"
                    >
                      <span className="text-4xl">🎮</span>
                      <span className="font-display text-2xl font-black text-[#ffd166]">Más juegos</span>
                    </button>
                  </div>
                </section>

                {/* Minimal Utility Strip (No Cluttered Extra Buttons) */}
                <div className="grid gap-2.5 lg:grid-cols-3">
                  <button
                    type="button"
                    onClick={() => setScreen('wallet')}
                    className="hidden min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-[#ffd166]/40 bg-black/35 px-3 text-xs font-extrabold text-[#ffd166] hover:bg-black/55 cursor-pointer lg:flex"
                  >
                    <Wallet className="h-5 w-5" />
                    <span>Caja</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('friends')}
                    className="flex min-h-[56px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-black/35 px-3 text-base font-extrabold text-white hover:bg-black/55 cursor-pointer"
                  >
                    <Users className="h-7 w-7 text-[#bfe0cd]" />
                    <span>Amigos</span>
                    {friendsSnap && friendsSnap.incoming.length > 0 && (
                      <span className="rounded-full bg-[#e0263f] px-1.5 text-[10px] font-black text-white">
                        {friendsSnap.incoming.length}
                      </span>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => setScreen('rank')}
                    className="hidden min-h-[48px] items-center justify-center gap-2 rounded-2xl border border-white/15 bg-black/35 px-3 text-xs font-extrabold text-white hover:bg-black/55 cursor-pointer lg:flex"
                  >
                    <Trophy className="h-5 w-5 text-[#ffd166]" />
                    <span>Ranking</span>
                  </button>
                </div>
              </div>
            )}

            {/* PLAY LOBBY */}
            {screen === 'play' && (
              <PlayLobby
                user={currentUser}
                friendTargets={ludoFriends}
                isCloudMode={isCloudMode}
                roomBusy={roomBusy}
                preselectedInvites={preselectedInvites}
                initialGameMode={selectedPlayMode}
                onGoFriends={() => setScreen('friends')}
                onGoShop={() => setScreen('shop')}
                onJoinRoomCode={handleJoinRoomCode}
                onStartMatch={handleStartMatch}
              />
            )}

            {/* GARRA GOLD */}
            {screen === 'garra' && (
              <GarraGoldGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('claw', p)}
                onSettleRound={(p) => handleSettleArcadeRound('claw', p)}
                onToast={showToast}
              />
            )}

            {/* BINGO TAIWANÉS — PERLA DEL ORIENTE */}
            {screen === 'bingo' && (
              <BingoTaiwanesGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('taiwan_bingo', p)}
                onSettleRound={(p) => handleSettleArcadeRound('taiwan_bingo', p)}
                onToast={showToast}
              />
            )}

            {/* DADOS DE ORO */}
            {screen === 'dados' && (
              <DiceBetGameView
                user={currentUser}
                username={effectiveUsername}
                communityNames={communityNames}
                isCloudMode={isCloudMode}
                onStartRound={(p) => handleStartArcadeRound('dice', p)}
                onSettleRound={(p) => handleSettleArcadeRound('dice', p)}
                onToast={showToast}
              />
            )}

            {screen === 'diamond' && (
              <DiamondSpinGame
                user={currentUser}
                onStartRound={(p) => handleStartArcadeRound('slots', p)}
                onSettleRound={(p) => handleSettleArcadeRound('slots', p)}
                onToast={showToast}
              />
            )}

            {/* SECCIÓN SLOTS */}
            {screen === 'slotshub' && (
              <div className="mx-auto max-w-[520px] space-y-3">
                <h2 className="text-center font-display text-2xl font-black text-[#ffd166]">Slots</h2>
                <div className="grid grid-cols-2 gap-3">
                  {SLOT_GAMES.map((g) => (
                    <GameCoverCard key={g.screen} cover={g.cover} title={g.title} accent={g.accent} onClick={() => setScreen(g.screen)} />
                  ))}
                  <div className="flex aspect-[4/3.4] flex-col items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-white/25 bg-black/25 text-center text-white/70">
                    <span className="text-4xl">🎰</span>
                    <span className="px-3 text-sm font-black">Más slots muy pronto</span>
                  </div>
                </div>
              </div>
            )}

            {/* MÁS JUEGOS */}
            {screen === 'more' && (
              <div className="mx-auto max-w-[520px] space-y-3">
                <h2 className="text-center font-display text-2xl font-black text-[#ffd166]">Más juegos</h2>
                <div className="grid grid-cols-2 gap-3">
                  {VIP_GAMES.map((g) => (
                    <GameCoverCard
                      key={g.id}
                      cover={g.id}
                      title={g.title}
                      accent={g.accent}
                      onClick={() => setScreen(g.id)}
                    />
                  ))}
                  {MINI_GAMES.filter((g) => !SLOT_GAMES.some((x) => x.screen === g.id)).map((g) => (
                    <GameCoverCard
                      key={g.id}
                      cover={g.id}
                      title={g.title}
                      accent={g.accent}
                      onClick={() => setScreen(g.id)}
                    />
                  ))}
                </div>
              </div>
            )}

            {MINI_GAMES.map((g) =>
              screen === g.id ? (
                <MiniGame
                  key={g.id}
                  game={g.id as MiniGameId}
                  user={currentUser}
                  onGoWallet={() => setScreen('wallet')}
                  onStartRound={(p) => handleStartArcadeRound(g.id, p)}
                  onSettleRound={(p) => handleSettleArcadeRound(g.id, p)}
                  onToast={showToast}
                />
              ) : null
            )}

            {screen === 'precision' && (
              <PrecisionTimeGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('precision_time', p)}
                onSettleRound={(p) => handleSettleArcadeRound('precision_time', p)}
                onToast={showToast}
              />
            )}

            {screen === 'dragon' && (
              <DragonTigerVipGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('dragon_tiger_vip', p)}
                onSettleRound={(p) => handleSettleArcadeRound('dragon_tiger_vip', p)}
                onToast={showToast}
              />
            )}

            {screen === 'hipodromo' && (
              <HipodromoVipGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('hipodromo_vip', p)}
                onSettleRound={(p) => handleSettleArcadeRound('hipodromo_vip', p)}
                onToast={showToast}
              />
            )}

            {screen === 'cara' && (
              <CaraSelloVipGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('cara_sello_vip', p)}
                onSettleRound={(p) => handleSettleArcadeRound('cara_sello_vip', p)}
                onToast={showToast}
              />
            )}

            {screen === 'clubes' && (
              <ClubesVipGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('clubes_vip', p)}
                onSettleRound={(p) => handleSettleArcadeRound('clubes_vip', p)}
                onToast={showToast}
              />
            )}

            {screen === 'tombola' && (
              <TombolaVipGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('tombola_vip', p)}
                onSettleRound={(p) => handleSettleArcadeRound('tombola_vip', p)}
                onToast={showToast}
              />
            )}

            {screen === 'rueda' && (
              <RuedaImperialGame
                user={currentUser}
                onGoWallet={() => setScreen('wallet')}
                onStartRound={(p) => handleStartArcadeRound('wheel', p)}
                onSettleRound={(p) => handleSettleArcadeRound('wheel', p)}
                onToast={showToast}
              />
            )}

            {/* SHOP (Ludo-only Shop) */}
            {screen === 'shop' && (
              <ShopScreen
                user={currentUser}
                onBuyItem={handleBuyItem}
                onEquipItem={handleEquipItem}
              />
            )}

            {/* FRIENDS */}
            {screen === 'friends' && (
              <FriendsScreen
                username={effectiveUsername}
                user={currentUser}
                allUsers={directoryUsers}
                onAddFriend={handleAddFriend}
                onRemoveFriend={handleRemoveFriend}
                onInviteFriend={handleInviteFriend}
                onCopyId={handleCopyId}
                onlineUsernames={isCloudMode ? onlinePlayers.map((p) => p.username) : null}
                cloud={
                  isCloudMode && friendsSnap
                    ? {
                        friends: friendsSnap.friends.map((f) => ({ person: f.person, requestId: f.requestId })),
                        incoming: friendsSnap.incoming,
                        outgoing: friendsSnap.outgoing,
                        onRespond: handleRespondRequest,
                        onRemove: handleRemoveCloudFriend,
                      }
                    : null
                }
              />
            )}

            {/* WALLET (Promoter-assisted Yape Recargar / Retirar) */}
            {screen === 'wallet' && (
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/15 bg-black/30 p-1">
                  <button
                    type="button"
                    onClick={() => setWalletTab('deposit')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                      walletTab === 'deposit'
                        ? 'bg-gradient-to-b from-[#e0263f] to-[#c8102e] text-white shadow'
                        : 'text-[#bfe0cd] hover:text-white'
                    }`}
                  >
                    <span>➕</span>
                    <span>Recargar</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setWalletTab('withdraw')}
                    className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-extrabold transition-all cursor-pointer ${
                      walletTab === 'withdraw'
                        ? 'bg-gradient-to-b from-[#1d1d7a] to-[#0f0f51] text-white shadow'
                        : 'text-[#bfe0cd] hover:text-white'
                    }`}
                  >
                    <span>➖</span>
                    <span>Retirar</span>
                  </button>
                </div>

                {walletTab === 'deposit' ? (
                  <div className="space-y-3 rounded-[20px] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[#ffd166]">
                        Recarga de Créditos vía Yape
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopyId(currentUser.playerId)}
                        className="inline-flex items-center gap-1 rounded-full bg-black/35 px-2.5 py-0.5 font-mono text-[11px] font-bold text-white cursor-pointer"
                      >
                        <span>{currentUser.playerId}</span>
                        <Copy className="h-4 w-4 text-[#ffd166]" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 text-center text-[11px]">
                      <div className="rounded-xl bg-black/25 p-2">
                        <div className="text-base">📱</div>
                        <div className="mt-0.5 font-bold text-white">1. Yapea</div>
                      </div>
                      <div className="rounded-xl bg-black/25 p-2">
                        <div className="text-base">📸</div>
                        <div className="mt-0.5 font-bold text-white">2. Captura + ID</div>
                      </div>
                      <div className="rounded-xl bg-black/25 p-2">
                        <div className="mx-auto flex h-6 items-center justify-center">
                          <CreditIcon className="h-5 w-5" />
                        </div>
                        <div className="mt-0.5 font-bold text-white">3. Créditos</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between rounded-xl border border-[#ffd166]/40 bg-black/30 px-3 py-2.5 text-xs">
                      <div>
                        <div className="text-[10px] text-[#bfe0cd]">
                          Yape ({promoterConfig.yapeHolder})
                        </div>
                        <div className="font-mono text-sm font-extrabold text-[#ffd166]">
                          {promoterConfig.yapeNumber}
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText('Yape', promoterConfig.yapeNumber)}
                        className="inline-flex items-center gap-1 rounded-lg bg-[#ffd166] px-2.5 py-1.5 text-[11px] font-extrabold text-[#2a1b00] cursor-pointer"
                      >
                        <Copy className="h-4 w-4" />
                        <span>Copiar</span>
                      </button>
                    </div>

                    <a
                      href={`https://wa.me/${promoterConfig.promoterPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Hola ${promoterConfig.promoterName}, soy ${effectiveUsername} (ID: ${currentUser.playerId}). Te envío la captura de mi Yape para recargar Créditos en HOME CASH.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-xs font-extrabold text-[#050529] shadow-[0_4px_0_#151580] active:translate-y-0.5"
                    >
                      <span>Enviar captura por WhatsApp</span>
                      <ExternalLink className="h-5 w-5" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setPromoterChatMode('recarga');
                        setPromoterChatOpen(true);
                      }}
                      className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 text-xs font-bold text-white hover:bg-white/15 cursor-pointer"
                    >
                      <MessageCircle className="h-5 w-5 text-[#ffd166]" />
                      <span>Ver burbuja del Promotor ({promoterConfig.promoterPhone})</span>
                    </button>
                  </div>
                ) : (
                  <div className="space-y-3 rounded-[20px] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-[#bfe0cd]">Créditos disponibles</span>
                      <span className="inline-flex items-center gap-1.5 text-lg font-extrabold text-[#ffd166] tabular-nums">
                        <CreditIcon className="h-5 w-5" />
                        <span>{formatCreditsLabel(currentUser.balance)}</span>
                      </span>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[#bfe0cd]">
                      Solicita tu retiro por WhatsApp indicando tu ID (<b className="text-white">{currentUser.playerId}</b>) y tu Yape (10 Créditos = S/ 1.00). El promotor descontará los Créditos y enviará tu Yape.
                    </p>
                    <a
                      href={`https://wa.me/${promoterConfig.promoterPhone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(
                        `Hola ${promoterConfig.promoterName}, soy ${effectiveUsername} (ID: ${currentUser.playerId}). Quiero retirar mis Créditos (${formatCreditsLabel(
                          currentUser.balance
                        )}) a mi Yape.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[46px] w-full items-center justify-center gap-2 rounded-2xl bg-[#25D366] text-xs font-extrabold text-[#050529] shadow-[0_4px_0_#151580] active:translate-y-0.5"
                    >
                      <span>Solicitar retiro por WhatsApp</span>
                      <ExternalLink className="h-5 w-5" />
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setPromoterChatMode('retiro');
                        setPromoterChatOpen(true);
                      }}
                      className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 text-xs font-bold text-white hover:bg-white/15 cursor-pointer"
                    >
                      <MessageCircle className="h-5 w-5 text-[#ffd166]" />
                      <span>Ver contacto del Promotor</span>
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* MOVEMENTS */}
            {screen === 'movements' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">Mis movimientos</h2>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-3.5">
                    <div className="text-xs text-[#bfe0cd]">Ganado</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-[#5ee69a] tabular-nums">
                      <CreditIcon className="h-5 w-5" />
                      <span>
                        {formatCreditsLabel(
                          currentUser.movs
                            .filter((m) => m.result === 'ganada')
                            .reduce((s, m) => s + Math.max(0, m.amount), 0)
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-3.5">
                    <div className="text-xs text-[#bfe0cd]">Perdido</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-[#ff8a8a] tabular-nums">
                      <CreditIcon className="h-5 w-5" />
                      <span>
                        {formatCreditsLabel(
                          currentUser.movs
                            .filter((m) => m.result === 'perdida')
                            .reduce((s, m) => s + Math.abs(m.amount), 0)
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-3.5">
                    <div className="text-xs text-[#bfe0cd]">Recargado</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-white tabular-nums">
                      <CreditIcon className="h-5 w-5" />
                      <span>
                        {formatCreditsLabel(
                          currentUser.movs
                            .filter((m) => m.kind === 'recarga' && m.status === 'paid')
                            .reduce((s, m) => s + m.amount, 0)
                        )}
                      </span>
                    </div>
                  </div>
                  <div className="rounded-2xl border border-white/15 bg-white/[0.08] p-3.5">
                    <div className="text-xs text-[#bfe0cd]">Retirado</div>
                    <div className="mt-1 flex items-center gap-1.5 text-xl font-extrabold text-white tabular-nums">
                      <CreditIcon className="h-5 w-5" />
                      <span>
                        {formatCreditsLabel(
                          currentUser.movs
                            .filter((m) => m.kind === 'retiro' && m.status === 'paid')
                            .reduce((s, m) => s + Math.abs(m.amount), 0)
                        )}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'all', label: 'Todo' },
                      { id: 'partida', label: 'Partidas' },
                      { id: 'mision', label: 'Misiones' },
                      { id: 'tienda', label: 'Tienda' },
                      { id: 'recarga', label: 'Recargas' },
                      { id: 'retiro', label: 'Retiros' },
                    ] as const
                  ).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => setMovFilter(f.id)}
                      className={`rounded-full border px-4 py-1.5 text-sm font-bold cursor-pointer ${
                        movFilter === f.id
                          ? 'border-[#ffd166] bg-[#ffd166] text-[#3a2600]'
                          : 'border-white/15 bg-white/10 text-white'
                      }`}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>

                <div className="divide-y divide-white/10 rounded-[20px] border border-white/15 bg-white/[0.08] px-4 backdrop-blur-sm">
                  {currentUser.movs.filter((m) => movFilter === 'all' || m.kind === movFilter)
                    .length === 0 ? (
                    <div className="py-10 text-center text-sm text-[#bfe0cd]">
                      Todavía no tienes movimientos en esta categoría. 🎲
                    </div>
                  ) : (
                    currentUser.movs
                      .filter((m) => movFilter === 'all' || m.kind === movFilter)
                      .map((m) => {
                        const icon =
                          m.kind === 'partida'
                            ? m.result === 'ganada'
                              ? '🏆'
                              : '🎲'
                            : m.kind === 'mision'
                              ? '🎯'
                              : m.kind === 'tienda'
                                ? '🛍️'
                                : m.kind === 'recarga'
                                  ? '💎'
                                  : '🎁';
                        const amtText =
                          m.kind === 'recarga' && m.status !== 'paid'
                            ? '—'
                            : m.amount === 0
                              ? '—'
                              : `${m.amount > 0 ? '+ ' : '− '}${formatCreditsLabel(Math.abs(m.amount))}`;
                        return (
                          <div key={m.id} className="flex items-center gap-3 py-3.5">
                            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg">
                              {icon}
                            </span>
                            <div className="min-w-0 flex-1">
                              <div className="truncate font-bold text-white">{m.title}</div>
                              <div className="truncate text-xs text-[#bfe0cd]">
                                {m.detail} · {formatDateShort(m.date)}
                                {m.status === 'pending' && ' · Esperando'}
                                {m.status === 'requested' && ' · En revisión'}
                                {m.status === 'approved' && ' · Aprobado'}
                              </div>
                            </div>
                            <div className="text-right">
                              <span
                                className={`block text-sm font-extrabold tabular-nums ${
                                  m.amount > 0
                                    ? 'text-[#5ee69a]'
                                    : m.amount < 0
                                      ? 'text-[#ff8a8a]'
                                      : 'text-[#bfe0cd]'
                                }`}
                              >
                                {amtText}
                              </span>
                              {typeof m.coinDelta === 'number' && m.coinDelta !== 0 ? (
                                <span
                                  className={`text-[11px] font-bold tabular-nums ${
                                    m.coinDelta > 0 ? 'text-[#ffd166]' : 'text-[#ff8a8a]'
                                  }`}
                                >
                                  {m.coinDelta > 0 ? `+${formatCoins(m.coinDelta)}` : `-${formatCoins(Math.abs(m.coinDelta))}`} 🪙
                                </span>
                              ) : m.coinsEarned && m.coinsEarned > 0 ? (
                                <span className="text-[11px] font-bold text-[#ffd166] tabular-nums">
                                  +{formatCoins(m.coinsEarned)} 🪙
                                </span>
                              ) : null}
                            </div>
                          </div>
                        );
                      })
                  )}
                </div>
              </div>
            )}

            {/* RANKING */}
            {screen === 'rank' && (
              <div className="space-y-4">
                <h2 className="text-2xl font-bold text-white">🏆 Ranking</h2>
                <div className="divide-y divide-white/10 rounded-[20px] border border-white/15 bg-white/[0.08] px-4 backdrop-blur-sm">
                  {rankedUsers.map(([name, acc], idx) => (
                    <div key={name} className="flex items-center gap-3 py-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-lg">
                        {['🥇', '🥈', '🥉'][idx] || idx + 1}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="truncate font-bold text-white">
                          {name}
                          {name === sessionUser ? ' (tú)' : ''}
                        </div>
                        <div className="text-xs text-[#bfe0cd] tabular-nums">
                          {acc.playerId} · {acc.played} jugadas
                        </div>
                      </div>
                      <span className="font-extrabold text-[#ffd166] tabular-nums">
                        {acc.wins}🏆
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* ACCOUNT / PROFILE & ACHIEVEMENTS */}
            {screen === 'account' && (() => {
              const xpTotal = currentUser.wins * 40 + currentUser.played * 15;
              const playerLevel = Math.floor(xpTotal / 100) + 1;
              const xpInLevel = xpTotal % 100;
              const winRate =
                currentUser.played > 0
                  ? Math.round((currentUser.wins / currentUser.played) * 100)
                  : 0;
              const totalCreditsWon = currentUser.movs
                .filter((m) => m.result === 'ganada')
                .reduce((s, m) => s + Math.max(0, m.amount), 0);
              const collectionCount =
                currentUser.unlockedBoards.length +
                currentUser.unlockedPieces.length +
                currentUser.unlockedDice.length;
              const usedNames = currentUser.nameChangesUsed ?? 0;
              const freeNamesLeft = Math.max(0, APP_CFG.freeNameChanges - usedNames);

              const today = dayKey();
              const dailyState = dailyStateFor(currentUser, today);
              const claimedMissions = dailyState.claimed;
              const missions = pickDailyMissions(today).map((m) => ({
                id: m.id,
                icon: m.icon,
                title: m.title,
                desc: m.desc,
                val: Math.min(m.target, progressOf(m, currentUser, dailyState)),
                target: m.target,
                rewardCoins: m.rewardCoins,
              }));

              const claimableCount = missions.filter(
                (m) => m.val >= m.target && !claimedMissions.includes(m.id)
              ).length;

              return (
                <div className="mx-auto max-w-[740px] space-y-3">
                  {/* Profile | Misiones Segmented Bar */}
                  <div className="grid grid-cols-2 gap-1.5 rounded-2xl border border-white/15 bg-black/35 p-1">
                    {(
                      [
                        { id: 'perfil', label: 'Perfil', icon: <User className="h-5 w-5" />, badge: 0 },
                        {
                          id: 'logros',
                          label: 'Misiones',
                          icon: <Award className="h-5 w-5" />,
                          badge: claimableCount,
                        },
                      ] as const
                    ).map((t) => {
                      const active = accountTab === t.id;
                      return (
                        <button
                          key={t.id}
                          type="button"
                          onClick={() => setAccountTab(t.id)}
                          className={`flex min-h-[42px] items-center justify-center gap-1.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                            active
                              ? 'bg-gradient-to-b from-[#ffe89e] to-[#d99b1e] text-[#2a1b00] shadow'
                              : 'text-[#bfe0cd] hover:text-white'
                          }`}
                        >
                          {t.icon}
                          <span>{t.label}</span>
                          {t.badge > 0 && (
                            <span className="rounded-full bg-[#e0263f] px-1.5 py-0.2 text-[10px] font-black text-white">
                              {t.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {accountTab === 'perfil' ? (
                    <div className="grid grid-cols-1 gap-3 lg:grid-cols-2">
                      {/* Resumen: saldos y partidas por juego */}
                      <div className="space-y-3 rounded-[22px] border border-[#ffd166]/35 bg-gradient-to-b from-[#1b1f4f]/95 to-[#0a0c24]/95 p-4 shadow-xl lg:col-span-2">
                        <div className="grid grid-cols-2 gap-2">
                          <div className="rounded-2xl border border-[#ffd166]/40 bg-black/30 p-3">
                            <div className="text-[11px] font-bold text-[#bfe0cd]">Oro</div>
                            <div className="mt-1 flex items-center gap-2 text-xl font-black text-[#ffd166]"><GoldIcon className="h-9 w-9" />{formatCoins(currentUser.coins)}</div>
                          </div>
                          <div className="rounded-2xl border border-[#7dd3fc]/40 bg-black/30 p-3">
                            <div className="text-[11px] font-bold text-[#bfe0cd]">Créditos</div>
                            <div className="mt-1 flex items-center gap-2 text-xl font-black text-[#7dd3fc]"><CreditIcon className="h-9 w-9" />{formatCredits(currentUser.balance)}</div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                          {[
                            { label: 'Garra Gold', value: currentUser.clawPlayed || 0, img: '/game-art/covers/garra-sm.webp' },
                            { label: 'Bingo', value: currentUser.bingoPlayed || 0, img: '/game-art/covers/bingo-sm.webp' },
                            { label: 'Dados, rueda y minijuegos', value: currentUser.arcadePlayed || 0, img: '/game-art/covers/slots-sm.webp' },
                            {
                              label: 'Ludo Gold',
                              value: Math.max(
                                0,
                                currentUser.played -
                                  (currentUser.clawPlayed || 0) -
                                  (currentUser.bingoPlayed || 0) -
                                  (currentUser.arcadePlayed || 0)
                              ),
                              img: ludoCoverImg,
                            },
                          ].map((g) => (
                            <div key={g.label} className="overflow-hidden rounded-2xl border border-white/15 bg-black/35">
                              <img src={g.img} alt="" className="h-20 w-full object-cover" />
                              <div className="p-2">
                                <div className="text-[10px] font-bold text-[#bfe0cd]">{g.label}</div>
                                <div className="text-lg font-black text-white">{g.value}</div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                      {/* Left Column: Avatar, Name, Reference ID, Level & Stats */}
                      <div className="space-y-3 rounded-[22px] border border-[#ffd166]/35 bg-gradient-to-b from-[#0d0d3b]/95 to-[#06061e]/95 p-4 shadow-xl">
                        {/* Player Hero Header */}
                        <div className="flex items-center gap-3.5">
                          <div className="relative h-16 w-16 shrink-0">
                            {currentUser.photoURL ? (
                              <img
                                src={currentUser.photoURL}
                                alt={effectiveUsername}
                                referrerPolicy="no-referrer"
                                className="h-16 w-16 rounded-2xl border-2 border-[#ffd166] object-cover shadow-md"
                              />
                            ) : (
                              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border-2 border-[#ffd166] bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00] shadow-md">
                                <Crown className="h-8 w-8" />
                              </div>
                            )}
                            <span
                              title="Perú"
                              className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border border-white/40 bg-[#080825] text-xs shadow"
                            >
                              🇵🇪
                            </span>
                          </div>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center gap-1.5">
                              <h2 className="truncate text-lg font-black text-white">
                                {effectiveUsername}
                              </h2>
                              <button
                                type="button"
                                onClick={() => {
                                  setNameDraft(effectiveUsername);
                                  setEditingName((v) => !v);
                                }}
                                aria-label="Editar nombre"
                                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-white/10 text-[#ffd166] hover:bg-white/20 cursor-pointer"
                              >
                                <Edit3 className="h-4.5 w-4.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => handleCopyId(currentUser.playerId)}
                              className="mt-1 inline-flex items-center gap-1.5 rounded-lg bg-black/35 px-2 py-0.5 font-mono text-[11px] font-bold text-[#ffd166] hover:bg-black/50 cursor-pointer"
                            >
                              <span className="text-[#bfe0cd]">Ref:</span>
                              <span>{currentUser.playerId}</span>
                              <Copy className="h-4 w-4" />
                            </button>
                          </div>
                        </div>

                        {/* Inline Name Editor (2 free, then 20 Cr) */}
                        {editingName && (
                          <div className="space-y-2 rounded-2xl border border-[#ffd166]/45 bg-black/40 p-3">
                            <div className="flex items-center justify-between gap-2 text-[11px]">
                              <span className="font-bold text-white">Cambiar nombre</span>
                              {freeNamesLeft > 0 ? (
                                <span className="rounded-full bg-[#5ee69a]/15 px-2 py-0.5 font-extrabold text-[#5ee69a]">
                                  Gratis ({freeNamesLeft}/2)
                                </span>
                              ) : (
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#ffd166]/15 px-2 py-0.5 font-extrabold text-[#ffd166]">
                                  <CreditIcon className="h-4 w-4" />
                                  <span>{formatCreditsLabel(APP_CFG.nameChangeCostCents)}</span>
                                </span>
                              )}
                            </div>
                            <div className="flex items-center gap-1.5">
                              <input
                                type="text"
                                maxLength={24}
                                value={nameDraft}
                                onChange={(e) => setNameDraft(e.target.value)}
                                placeholder="Nuevo nombre..."
                                className="min-h-[38px] flex-1 rounded-xl border border-white/15 bg-black/45 px-3 text-xs font-bold text-white outline-none focus:border-[#ffd166]"
                              />
                              <button
                                type="button"
                                disabled={nameSaving}
                                onClick={handleChangeUsername}
                                className="flex min-h-[38px] items-center gap-1 rounded-xl bg-gradient-to-b from-[#34d399] to-[#151580] px-3 text-xs font-black text-white disabled:opacity-50 cursor-pointer"
                              >
                                <Check className="h-4.5 w-4.5" />
                                <span>Guardar</span>
                              </button>
                            </div>
                          </div>
                        )}

                        {/* Level & XP Bar */}
                        <div className="rounded-2xl border border-white/10 bg-black/30 p-3">
                          <div className="flex items-center justify-between text-xs font-extrabold">
                            <span className="inline-flex items-center gap-1 text-[#ffd166]">
                              <span>★</span>
                              <span>Nivel {playerLevel}</span>
                            </span>
                            <span className="text-[#bfe0cd] tabular-nums">{xpInLevel} / 100 XP</span>
                          </div>
                          <div className="mt-1.5 h-2.5 overflow-hidden rounded-full bg-black/50">
                            <div
                              className="h-full rounded-full bg-gradient-to-r from-[#34d399] via-[#ffd166] to-[#f59e0b]"
                              style={{ width: `${Math.max(8, xpInLevel)}%` }}
                            />
                          </div>
                        </div>

                        {/* Estadísticas Card */}
                        <div>
                          <div className="mb-2 flex items-center justify-between">
                            <span className="text-xs font-black tracking-wide text-[#ffd166] uppercase">
                              Estadísticas
                            </span>
                            <span className="text-[11px] font-bold text-[#bfe0cd]">
                              Colección: {collectionCount} diseños
                            </span>
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div className="rounded-xl bg-black/30 p-2.5">
                              <div className="text-[10px] text-[#bfe0cd]">Ganancias totales</div>
                              <div className="mt-0.5 flex items-center gap-1 text-sm font-black text-[#5ee69a] tabular-nums">
                                <CreditIcon className="h-4.5 w-4.5" />
                                <span>{formatCreditsLabel(totalCreditsWon)}</span>
                              </div>
                            </div>
                            <div className="rounded-xl bg-black/30 p-2.5">
                              <div className="text-[10px] text-[#bfe0cd]">Proporción victorias</div>
                              <div className="mt-0.5 text-sm font-black text-[#ffd166] tabular-nums">
                                {winRate}%
                              </div>
                            </div>
                            <div className="rounded-xl bg-black/30 p-2.5">
                              <div className="text-[10px] text-[#bfe0cd]">Partidas ganadas</div>
                              <div className="mt-0.5 text-sm font-black text-white tabular-nums">
                                🏆 {currentUser.wins}
                              </div>
                            </div>
                            <div className="rounded-xl bg-black/30 p-2.5">
                              <div className="text-[10px] text-[#bfe0cd]">Partidas jugadas</div>
                              <div className="mt-0.5 text-sm font-black text-white tabular-nums">
                                🎲 {currentUser.played}
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Right Column: KYC, Limits, Admin & Logout */}
                      <div className="space-y-3">
                        <a
                          href="https://chat.whatsapp.com/K2vKoHi5NYtHbUDI2yt68B"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-3 rounded-[20px] border border-[#25d366]/40 bg-[#25d366]/10 p-4 text-left no-underline transition hover:bg-[#25d366]/20"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#25d366] text-lg font-black text-white">W</span>
                          <span className="min-w-0 flex-1">
                            <span className="block text-sm font-black text-white">Comunidad Home Cash</span>
                            <span className="block text-[11px] text-[#bfe0cd]">Únete al grupo para ver las novedades del sistema</span>
                          </span>
                          <span className="text-xs font-bold text-[#5ee69a]">Unirme</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => setShowNotebook(true)}
                          className="flex w-full items-center gap-3 rounded-[20px] border border-[#ffd166]/40 bg-[#ffd166]/10 p-4 text-left cursor-pointer"
                        >
                          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#ffd166] text-[#2a1b00]">
                            <BookOpen className="h-6 w-6" />
                          </span>
                          <span className="text-sm font-black text-white">Guía y novedades</span>
                        </button>
                        <div className="rounded-[20px] border border-white/15 bg-white/[0.08] p-4 backdrop-blur-sm">
                          <div className="flex items-center justify-between gap-2">
                            <div className="text-xs">
                              <div className="font-bold text-white">Pausar apuestas</div>
                              <div className="text-[11px] text-[#bfe0cd]">
                                {currentUser.excludedUntil > Date.now()
                                  ? `Hasta ${new Date(currentUser.excludedUntil).toLocaleDateString('es-PE')}`
                                  : 'Límite recarga: 10,000 Cr/día'}
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => setShowPauseMenu((v) => !v)}
                              className="inline-flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-bold text-[#ffd166] hover:bg-white/20 cursor-pointer"
                            >
                              <PauseCircle className="h-4.5 w-4.5" />
                              <span>{showPauseMenu ? 'Ocultar' : 'Pausar'}</span>
                            </button>
                          </div>
                          {showPauseMenu && (
                            <div className="mt-3 grid grid-cols-3 gap-2">
                              {[1, 7, 30].map((d) => (
                                <button
                                  key={d}
                                  type="button"
                                  onClick={() => handleExclude(d)}
                                  className="rounded-xl border border-white/15 bg-white/10 py-1.5 text-xs font-bold text-white hover:bg-white/20 cursor-pointer"
                                >
                                  {d}d
                                </button>
                              ))}
                            </div>
                          )}
                        </div>

                        {isGoogleAdmin && (
                          <button
                            type="button"
                            onClick={() => setShowAdminConsole(true)}
                            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-2xl border border-white/20 bg-black/45 text-xs font-bold text-[#ffd166] hover:bg-black/65 cursor-pointer"
                          >
                            <ShieldCheck className="h-5 w-5" />
                            <span>Panel Admin (Promotor)</span>
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={handleLogout}
                          className="flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xs font-bold text-white hover:bg-white/15 cursor-pointer"
                        >
                          Cerrar sesión
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Misiones Tab (Claimable Integer Coin Rewards) */
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                      {missions.map((m) => {
                        const unlocked = m.val >= m.target;
                        const claimed = claimedMissions.includes(m.id);
                        const pct = Math.min(100, Math.round((m.val / m.target) * 100));
                        return (
                          <div
                            key={m.id}
                            className={`flex flex-col justify-between gap-2.5 rounded-2xl border p-3.5 ${
                              claimed
                                ? 'border-[#5ee69a]/50 bg-[#0b0b2e]/80'
                                : unlocked
                                  ? 'border-[#ffd166] bg-gradient-to-r from-[#1f1f4a]/95 to-[#0e0e32]/95 shadow-lg'
                                  : 'border-white/12 bg-black/35 opacity-85'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span
                                className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-2xl ${
                                  unlocked ? 'bg-[#ffd166]/20 ring-1 ring-[#ffd166]' : 'bg-white/10'
                                }`}
                              >
                                {m.icon}
                              </span>
                              <div className="min-w-0 flex-1">
                                <div className="flex items-center justify-between gap-2">
                                  <span className="truncate text-sm font-black text-white">
                                    {m.title}
                                  </span>
                                  <span className="text-[11px] font-extrabold text-[#ffd166] tabular-nums">
                                    {Math.min(m.val, m.target)}/{m.target}
                                  </span>
                                </div>
                                <div className="text-[11px] text-[#bfe0cd]">{m.desc}</div>
                                <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-black/50">
                                  <div
                                    className={`h-full rounded-full ${
                                      unlocked ? 'bg-[#5ee69a]' : 'bg-[#ffd166]'
                                    }`}
                                    style={{ width: `${pct}%` }}
                                  />
                                </div>
                              </div>
                            </div>

                            <div className="flex items-center justify-between border-t border-white/10 pt-2">
                              <span className="font-mono text-xs font-black text-[#ffd166]">
                                Recompensa: +{m.rewardCoins} 🪙
                              </span>
                              {claimed ? (
                                <span className="inline-flex items-center gap-1 rounded-xl bg-[#5ee69a]/15 px-2.5 py-1 text-[11px] font-black text-[#5ee69a]">
                                  <Check className="h-4.5 w-4.5" />
                                  Reclamada
                                </span>
                              ) : unlocked ? (
                                <button
                                  type="button"
                                  onClick={() =>
                                    void handleClaimMission(m.id, m.rewardCoins, m.title)
                                  }
                                  className="rounded-xl bg-gradient-to-b from-[#ffe89e] to-[#d99b1e] px-3 py-1.5 text-xs font-black text-[#2a1b00] shadow cursor-pointer"
                                >
                                  Reclamar +{m.rewardCoins} 🪙
                                </button>
                              ) : (
                                <span className="text-[11px] font-bold text-white/45">
                                  En progreso
                                </span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })()}
          </div>

          {/* Mobile Bottom Navigation (Compact 5-tab bar) */}
          <nav className="fixed bottom-0 left-0 right-0 z-20 flex h-[68px] items-center justify-around border-t border-[#ffd166]/60 bg-[#04041e]/95 backdrop-blur-md lg:hidden">
            {mobileBottomNav.map((item) => {
              const active = screen === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setScreen(item.id)}
                  className={`flex flex-1 flex-col items-center justify-center gap-0.5 text-xs font-bold cursor-pointer ${
                    active ? 'text-[#ffd166]' : 'text-[#bfe0cd]'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      ) : null}

      {/* ACTIVE GAME OVERLAY */}
      {currentUser && activeMatch && (
        <GameView
          key={activeMatch.matchId}
          playerName={effectiveUsername}
          hostPlayerId={currentUser.playerId}
          currentUid={fbUser?.uid}
          roomId={activeMatch.roomId}
          initialRoom={activeMatch.initialRoom}
          playerCount={activeMatch.playerCount}
          opponentMode={activeMatch.opponentMode}
          gameMode={activeMatch.gameMode}
          betKind={activeMatch.betKind}
          stakeAmount={activeMatch.stakeAmount}
          houseFeePct={promoterConfig.houseFeePct ?? APP_CFG.houseFeePct}
          invitedFriends={activeMatch.invitedFriends}
          boardTheme={currentUser.equippedBoard}
          pieceStyle={currentUser.equippedPiece}
          diceStyle={currentUser.equippedDice}
          equippedMusic={currentUser.equippedMusic}
          onFinishGame={handleFinishGame}
          onPlayAgain={() => {
            setActiveMatch(null);
            setScreen('play');
          }}
          onGoHome={() => {
            setActiveMatch(null);
            setScreen('home');
          }}
        />
      )}

      {/* REAL-TIME WAITING ROOM MODAL */}
      {waitingRoom && !activeMatch && (
        <div className="fixed inset-0 z-[75] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[410px] space-y-4 rounded-[26px] border-2 border-[#ffd166] bg-gradient-to-b from-[#13134e] to-[#080824] p-6 text-center shadow-2xl">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#ffd166]/20 text-[#ffd166]">
              {waitingRoom.mode === 'friends' ? (
                <Users className="h-6 w-6" />
              ) : (
                <Globe className="h-6 w-6 animate-pulse" />
              )}
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                {waitingRoom.mode === 'friends' ? 'Sala Privada de Amigos' : 'Buscando Jugadores...'}
              </h2>
              <p className="mt-1 text-xs text-[#bfe0cd]">
                {waitingRoom.gameMode === 'timed_5' ? 'Supervivencia 5m' : 'Clásico'}{' '}
                · {waitingRoom.playerCount}P ·{' '}
                {waitingRoom.betKind === 'cash'
                  ? formatCreditsLabel(waitingRoom.stakeAmount)
                  : waitingRoom.betKind === 'coins'
                    ? `🪙 ${waitingRoom.stakeAmount}`
                    : 'Libre'}
              </p>
            </div>

            <div className="rounded-2xl border border-[#ffd166]/45 bg-black/40 p-3">
              <div className="text-[10px] font-bold tracking-wider text-[#bfe0cd] uppercase">
                Código de sala
              </div>
              <div className="mt-1 flex items-center justify-center gap-2">
                <span className="font-mono text-2xl font-black tracking-[0.2em] text-[#ffd166]">
                  {waitingRoom.roomCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyText('Código de sala', waitingRoom.roomCode)}
                  className="inline-flex items-center gap-1 rounded-xl bg-[#ffd166] px-2.5 py-1 text-[11px] font-black text-[#2a1b00] cursor-pointer"
                >
                  <Copy className="h-4 w-4" />
                  <span>Copiar</span>
                </button>
              </div>
            </div>

            <div className="space-y-1.5 text-left">
              {Array.from({ length: waitingRoom.playerCount }).map((_, idx) => {
                const seat = waitingRoom.seats[idx];
                return (
                  <div
                    key={idx}
                    className={`flex items-center justify-between rounded-xl px-3 py-2 text-xs font-bold ${
                      seat ? 'bg-white/12 text-white' : 'border border-dashed border-white/20 bg-black/25 text-white/50'
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <span>{seat ? seat.avatar : '⏳'}</span>
                      <span>{seat ? seat.name : `Esperando jugador ${idx + 1}...`}</span>
                    </span>
                    {!seat && <Loader2 className="h-4.5 w-4.5 animate-spin text-[#ffd166]" />}
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={handleCancelWaitingRoom}
              className="flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-xs font-bold text-white hover:bg-white/15 cursor-pointer"
            >
              Cancelar y salir
            </button>
          </div>
        </div>
      )}

      {/* Toast */}
      {toastMsg && (
        <div className="fixed bottom-24 left-1/2 z-[100] max-w-[90vw] -translate-x-1/2 rounded-2xl border-2 border-[#ffd166] bg-[#0b0b2e] px-4 py-2.5 text-sm font-semibold text-white shadow-2xl">
          {toastMsg}
        </div>
      )}

      {/* Info Dialog */}
      {infoDialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[400px] rounded-[24px] border-2 border-[#ffd166] bg-gradient-to-b from-[#141460] to-[#0a0a3a] p-6 text-center shadow-2xl">
            <h2 className="text-2xl font-bold text-white">{infoDialog.title}</h2>
            <p className="mt-2 text-sm text-[#e4f7ea]">{infoDialog.body}</p>
            <button
              type="button"
              onClick={() => setInfoDialog(null)}
              className="mt-5 flex min-h-[46px] w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#e0263f] to-[#c8102e] font-bold text-white shadow-[0_4px_0_#8e0c20] cursor-pointer"
            >
              Entendido
            </button>
          </div>
        </div>
      )}

      {/* Confirm Dialog */}
      {confirmDialog && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="w-full max-w-[400px] rounded-[24px] border-2 border-[#ffd166] bg-gradient-to-b from-[#141460] to-[#0a0a3a] p-6 text-center shadow-2xl">
            <h2 className="text-xl font-bold text-white">{confirmDialog.title}</h2>
            <p className="mt-2 text-sm text-[#e4f7ea]">{confirmDialog.body}</p>
            <div className="mt-5 space-y-2.5">
              <button
                type="button"
                onClick={confirmDialog.onConfirm}
                className="flex min-h-[46px] w-full items-center justify-center rounded-2xl bg-gradient-to-b from-[#e0263f] to-[#c8102e] font-bold text-white shadow-[0_4px_0_#8e0c20] cursor-pointer"
              >
                {confirmDialog.confirmLabel}
              </button>
              <button
                type="button"
                onClick={() => setConfirmDialog(null)}
                className="flex min-h-[44px] w-full items-center justify-center rounded-2xl border border-white/20 bg-white/10 font-bold text-white hover:bg-white/15 cursor-pointer"
              >
                Cancelar
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Cuadernito de Novedades Modal */}
      {showNotebook && (
        <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/65 p-4 backdrop-blur-sm">
          <div className="relative w-full max-w-[440px] overflow-hidden rounded-[24px] border-2 border-[#d99b1e] bg-[#fff9eb] text-[#2d1e0f] shadow-2xl">
            {/* Spiral binding header */}
            <div className="flex items-center justify-between border-b-2 border-[#e8d5a7] bg-gradient-to-r from-[#8e0c20] to-[#0f0f51] px-5 py-3.5 text-white">
              <div className="flex items-center gap-2">
                <BookOpen className="h-5 w-5 text-[#ffd166]" />
                <h2 className="font-display text-lg font-bold">Cuadernito de novedades</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowNotebook(false)}
                aria-label="Cerrar cuadernito"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-white/15 text-white hover:bg-white/25 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="max-h-[65vh] divide-y divide-[#e8d5a7] overflow-y-auto px-5 py-2 text-sm">
              <div className="flex items-start gap-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#c8102e] text-xs font-extrabold text-white">
                  1
                </span>
                <div>
                  <b className="text-[#1f1409]">Garra Gold y Bingo Taiwanés</b>
                  <p className="text-xs text-[#5c4328]">
                    Atrapa peluches de oro o cápsulas con Créditos en la Garra Gold y lanza 4 bolitas en Perla del Oriente (Bingo Taiwanés).
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#0f0f51] text-xs font-extrabold text-white">
                  2
                </span>
                <div>
                  <b className="text-[#1f1409]">Dados de Oro, Rueda Imperial y Ludo Gold</b>
                  <p className="text-xs text-[#5c4328]">
                    Apuestas enteras sin decimales, mesas en vivo y partidas de Ludo 2–4 jugadores.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#d97706] text-xs font-extrabold text-white">
                  3
                </span>
                <div>
                  <b className="text-[#1f1409]">Misiones y Recompensas</b>
                  <p className="text-xs text-[#5c4328]">
                    Completa las 3 misiones del día en tu Cuenta para reclamar Oro. Cada día hay misiones nuevas.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-3 py-2.5">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#7c3aed] text-xs font-extrabold text-white">
                  4
                </span>
                <div>
                  <b className="text-[#1f1409]">Tienda Temática de Ludo</b>
                  <p className="text-xs text-[#5c4328]">
                    Personaliza tableros, fichas y dados 3D dentro de la sala de Ludo Gold.
                  </p>
                </div>
              </div>
            </div>

            <div className="border-t border-[#e8d5a7] bg-[#fdf3dc] px-5 py-3">
              <button
                type="button"
                onClick={() => setShowNotebook(false)}
                className="flex min-h-[42px] w-full items-center justify-center rounded-xl bg-gradient-to-b from-[#1d1d7a] to-[#0f0f51] font-bold text-white shadow-[0_4px_0_#0a0a3a] active:translate-y-0.5 cursor-pointer"
              >
                Cerrar
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Promoter Chat Bubble (Hidden inside active games so buttons never overlap) */}
      {currentUser &&
        !activeMatch &&
        !showAdminConsole &&
        // Dentro de un juego taparía los botones.
        (!exitTo || screen === 'more' || screen === 'slotshub') && (
          <PromoterChatBubble
            open={promoterChatOpen}
            onToggle={setPromoterChatOpen}
            playerId={currentUser.playerId}
            username={effectiveUsername}
            balanceCents={currentUser.balance}
            promoter={promoterConfig}
            initialMode={promoterChatMode}
            onCopyText={handleCopyText}
          />
        )}

      {/* iOS-Style Admin Console (Black / White / Cream RGBA — Authorized Google Admin Only) */}
      {showAdminConsole && isGoogleAdmin && (
        <AdminConsole
          firebaseEmail={fbUser?.email || null}
          firebaseVerified={Boolean(fbUser?.emailVerified)}
          onGoogleAdminSignIn={handleGoogleSignIn}
          promoterConfig={promoterConfig}
          onPromoterConfigSaved={setPromoterConfig}
          localDB={db}
          onUpdateLocalDB={updateDB}
          onExit={() => setShowAdminConsole(false)}
          initialUnlocked={isGoogleAdmin}
        />
      )}
      </Suspense>
    </div>
  );
}
