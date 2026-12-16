import { collection, doc, onSnapshot, query, serverTimestamp, setDoc, where } from 'firebase/firestore';
import { db } from '../firebase';

// Presencia: cada jugador conectado escribe presence/{uid} con latidos periódicos.
// Se considera en línea si online=true y su última señal tiene menos de PRESENCE_STALE_MS.
export const PRESENCE_STALE_MS = 90_000;
const HEARTBEAT_MS = 30_000;

export interface OnlinePlayer {
  uid: string;
  playerId: string;
  username: string;
}

/** Marca al jugador como en línea y mantiene el latido. Devuelve la función para detenerlo. */
export function startPresence(uid: string, playerId: string, username: string): () => void {
  const ref = doc(db, 'presence', uid);
  const write = (online: boolean) => {
    void setDoc(ref, {
      uid,
      playerId,
      username,
      online,
      lastSeen: serverTimestamp(),
    }).catch(() => {});
  };

  write(true);
  const timer = window.setInterval(() => {
    if (document.visibilityState === 'visible') write(true);
  }, HEARTBEAT_MS);
  const onVisibility = () => write(document.visibilityState === 'visible');
  const onPageHide = () => write(false);
  document.addEventListener('visibilitychange', onVisibility);
  window.addEventListener('pagehide', onPageHide);

  return () => {
    window.clearInterval(timer);
    document.removeEventListener('visibilitychange', onVisibility);
    window.removeEventListener('pagehide', onPageHide);
    write(false);
  };
}

/** Escucha a los jugadores en línea (presencia reciente). Devuelve la función para dejar de escuchar. */
export function subscribeOnlinePlayers(cb: (players: OnlinePlayer[]) => void): () => void {
  let docs: { data: () => Record<string, unknown> }[] = [];
  const emit = () => {
    const now = Date.now();
    const players = docs
      .map((d) => d.data())
      .filter((x) => {
        const ts = x.lastSeen as { toMillis?: () => number } | undefined;
        const ms = ts && typeof ts.toMillis === 'function' ? ts.toMillis() : 0;
        return x.online === true && now - ms < PRESENCE_STALE_MS;
      })
      .map((x) => ({
        uid: String(x.uid || ''),
        playerId: String(x.playerId || ''),
        username: String(x.username || 'Jugador'),
      }));
    cb(players);
  };
  const unsub = onSnapshot(
    query(collection(db, 'presence'), where('online', '==', true)),
    (snap) => {
      docs = snap.docs;
      emit();
    },
    () => cb([])
  );
  // Recalcula cada 20 s para que alguien que dejó de dar señales salga de la lista.
  const timer = window.setInterval(emit, 20_000);
  return () => {
    window.clearInterval(timer);
    unsub();
  };
}
