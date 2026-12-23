import type { Movement } from '../types';

export interface RechargeNotice {
  ids: string[];
  cents: number;
  coins: number;
  /** Fecha de la recarga más reciente incluida. */
  at: number;
}

interface SeenState {
  at: number;
  ids: string[];
}

const keyFor = (uid: string) => `homecash.recargas.vistas.${uid}`;
// En un teléfono nuevo no se anuncian recargas viejas, solo las de la última hora.
const FIRST_RUN_WINDOW_MS = 60 * 60 * 1000;

function readSeen(uid: string): SeenState {
  try {
    const raw = localStorage.getItem(keyFor(uid));
    if (raw) return JSON.parse(raw) as SeenState;
  } catch {
    // Dato ilegible o almacenamiento bloqueado: se trata como primera vez.
  }
  const first: SeenState = { at: Date.now() - FIRST_RUN_WINDOW_MS, ids: [] };
  writeSeen(uid, first);
  return first;
}

function writeSeen(uid: string, state: SeenState): void {
  try {
    localStorage.setItem(keyFor(uid), JSON.stringify(state));
  } catch {
    // Sin almacenamiento, el aviso podría repetirse al reabrir; no es grave.
  }
}

/** Reúne las recargas acreditadas que el jugador todavía no confirmó haber visto. */
export function pendingRecharges(uid: string, movs: Movement[]): RechargeNotice | null {
  const seen = readSeen(uid);
  const fresh = movs.filter(
    (m) => m.kind === 'recarga' && m.status === 'paid' && m.date > seen.at && !seen.ids.includes(m.id)
  );
  if (fresh.length === 0) return null;
  return {
    ids: fresh.map((m) => m.id),
    cents: fresh.reduce((sum, m) => sum + Math.max(0, m.amount), 0),
    coins: fresh.reduce((sum, m) => sum + Math.max(0, m.coinDelta || 0), 0),
    at: Math.max(...fresh.map((m) => m.date)),
  };
}

export function confirmRecharges(uid: string, notice: RechargeNotice): void {
  const seen = readSeen(uid);
  writeSeen(uid, { at: Math.max(seen.at, notice.at), ids: [...notice.ids, ...seen.ids].slice(0, 40) });
}
