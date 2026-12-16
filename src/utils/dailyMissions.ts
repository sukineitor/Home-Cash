import type { DailyCounters, DailyMissionState, UserAccount } from '../types';

// Misiones diarias: cada día se eligen 3 misiones (siempre 1 que pide gastar Créditos).
// El progreso se mide desde una "base" guardada al inicio del día: progreso = actual - base.

export type MissionMetric = keyof DailyCounters;

export interface DailyMissionDef {
  id: string;
  icon: string;
  title: string;
  desc: string;
  metric: MissionMetric;
  target: number;
  rewardCoins: number;
}

export const DAILY_MISSION_POOL: DailyMissionDef[] = [
  { id: 'd_play5', icon: '🎯', title: 'Jugador del día', desc: 'Juega 5 partidas hoy', metric: 'played', target: 5, rewardCoins: 60 },
  { id: 'd_win2', icon: '🏆', title: 'Racha ganadora', desc: 'Gana 2 partidas hoy', metric: 'wins', target: 2, rewardCoins: 80 },
  { id: 'd_claw3', icon: '🪝', title: 'Garra del día', desc: 'Juega 3 turnos en Garra Gold', metric: 'clawPlayed', target: 3, rewardCoins: 60 },
  { id: 'd_bingo2', icon: '🍒', title: 'Bingo de hoy', desc: 'Lanza 2 rondas en Bingo Taiwanés', metric: 'bingoPlayed', target: 2, rewardCoins: 70 },
  { id: 'd_arcade4', icon: '🎲', title: 'Azar diario', desc: 'Completa 4 rondas en Dados, Rueda o minijuegos', metric: 'arcadePlayed', target: 4, rewardCoins: 70 },
  { id: 'c_spend20', icon: '💠', title: 'Primera apuesta', desc: 'Gasta 20 Créditos en partidas hoy', metric: 'creditsSpent', target: 2000, rewardCoins: 80 },
  { id: 'c_spend50', icon: '💠', title: 'Apostador', desc: 'Gasta 50 Créditos en partidas hoy', metric: 'creditsSpent', target: 5000, rewardCoins: 120 },
  { id: 'c_spend150', icon: '💎', title: 'Gran apostador', desc: 'Gasta 150 Créditos en partidas hoy', metric: 'creditsSpent', target: 15000, rewardCoins: 200 },
];

/** Clave de día local, por ejemplo "2026-12-16". */
export function dayKey(ms: number = Date.now()): string {
  const d = new Date(ms);
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

export function countersOf(u: UserAccount): DailyCounters {
  return {
    played: u.played || 0,
    wins: u.wins || 0,
    clawPlayed: u.clawPlayed || 0,
    bingoPlayed: u.bingoPlayed || 0,
    arcadePlayed: u.arcadePlayed || 0,
    creditsSpent: u.creditsSpent || 0,
  };
}

/** Estado de misiones del día: si el guardado es de otro día, empieza uno nuevo. */
export function dailyStateFor(u: UserAccount, today: string): DailyMissionState {
  const st = u.dailyMissions;
  if (st && st.day === today) return st;
  return { day: today, base: countersOf(u), claimed: [] };
}

export function progressOf(def: DailyMissionDef, u: UserAccount, state: DailyMissionState): number {
  const current = countersOf(u)[def.metric];
  const base = state.base[def.metric] ?? 0;
  return Math.max(0, current - base);
}

function hashString(s: string): number {
  let h = 5381;
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) >>> 0;
  return h;
}

function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Elige 3 misiones del día: 1 de Créditos y 2 de juego. Igual para todos los jugadores ese día. */
export function pickDailyMissions(day: string): DailyMissionDef[] {
  const rnd = mulberry32(hashString(day));
  const shuffle = <T,>(arr: T[]): T[] => {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(rnd() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  };
  const credit = shuffle(DAILY_MISSION_POOL.filter((m) => m.metric === 'creditsSpent'));
  const play = shuffle(DAILY_MISSION_POOL.filter((m) => m.metric !== 'creditsSpent'));
  return shuffle([credit[0], play[0], play[1]]);
}

/** Normaliza el estado de misiones leído de local o de Firestore. */
export function normalizeDailyMissions(raw: unknown): DailyMissionState | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const x = raw as Record<string, unknown>;
  const base = (x.base && typeof x.base === 'object' ? x.base : {}) as Record<string, unknown>;
  const num = (v: unknown) => Math.max(0, Math.floor(Number(v) || 0));
  return {
    day: String(x.day || ''),
    base: {
      played: num(base.played),
      wins: num(base.wins),
      clawPlayed: num(base.clawPlayed),
      bingoPlayed: num(base.bingoPlayed),
      arcadePlayed: num(base.arcadePlayed),
      creditsSpent: num(base.creditsSpent),
    },
    claimed: Array.isArray(x.claimed) ? x.claimed.map(String).slice(0, 10) : [],
  };
}
