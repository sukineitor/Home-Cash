import {
  collection,
  deleteDoc,
  doc,
  getDoc,
  onSnapshot,
  type QuerySnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db } from '../firebase';

// Solicitudes de amistad. Cada par tiene un solo documento: friendRequests/{fromUid}_{toUid}.
// status: 'pending' | 'accepted' | 'rejected'. Una amistad aceptada existe en cualquier sentido.

export type FriendRequestStatus = 'pending' | 'accepted' | 'rejected';

export interface FriendPerson {
  uid: string;
  playerId: string;
  username: string;
}

export interface FriendRequest {
  id: string;
  from: FriendPerson;
  to: FriendPerson;
  status: FriendRequestStatus;
}

export interface FriendsSnapshot {
  incoming: FriendRequest[]; // pendientes que me enviaron
  outgoing: FriendRequest[]; // pendientes que yo envié
  friends: { person: FriendPerson; requestId: string }[]; // amistades aceptadas (ambos sentidos)
}

const requestId = (fromUid: string, toUid: string) => `${fromUid}_${toUid}`;

function mapRequest(id: string, data: Record<string, unknown>): FriendRequest | null {
  const from = data.from as Record<string, unknown> | undefined;
  const to = data.to as Record<string, unknown> | undefined;
  if (!from || !to) return null;
  const status = data.status;
  if (status !== 'pending' && status !== 'accepted' && status !== 'rejected') return null;
  return {
    id,
    status,
    from: {
      uid: String(from.uid ?? ''),
      playerId: String(from.playerId ?? ''),
      username: String(from.username ?? ''),
    },
    to: {
      uid: String(to.uid ?? ''),
      playerId: String(to.playerId ?? ''),
      username: String(to.username ?? ''),
    },
  };
}

/**
 * Envía una solicitud. Si la otra persona ya te envió una pendiente, la acepta directamente.
 * Si tu solicitud anterior fue rechazada, la vuelve a dejar pendiente.
 */
export async function sendFriendRequest(me: FriendPerson, target: FriendPerson): Promise<'sent' | 'accepted' | 'already'> {
  if (me.uid === target.uid) throw new Error('No puedes agregarte a ti mismo.');

  const reverseRef = doc(db, 'friendRequests', requestId(target.uid, me.uid));
  const reverseSnap = await getDoc(reverseRef);
  if (reverseSnap.exists()) {
    const data = reverseSnap.data() as Record<string, unknown>;
    if (data.status === 'pending') {
      await updateDoc(reverseRef, { status: 'accepted', updatedAt: serverTimestamp() });
      return 'accepted';
    }
    if (data.status === 'accepted') return 'already';
  }

  const ref = doc(db, 'friendRequests', requestId(me.uid, target.uid));
  const mine = await getDoc(ref);
  if (mine.exists()) {
    const status = (mine.data() as Record<string, unknown>).status;
    if (status === 'pending' || status === 'accepted') return 'already';
    await updateDoc(ref, { status: 'pending', updatedAt: serverTimestamp() });
    return 'sent';
  }

  await setDoc(ref, {
    from: { uid: me.uid, playerId: me.playerId, username: me.username },
    to: { uid: target.uid, playerId: target.playerId, username: target.username },
    status: 'pending',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return 'sent';
}

/** El destinatario acepta o rechaza una solicitud pendiente. */
export async function respondFriendRequest(requestDocId: string, accept: boolean): Promise<void> {
  await updateDoc(doc(db, 'friendRequests', requestDocId), {
    status: accept ? 'accepted' : 'rejected',
    updatedAt: serverTimestamp(),
  });
}

/** Cancela una solicitud que envié, o elimina una amistad (cualquiera de las dos partes). */
export async function removeFriendship(requestDocId: string): Promise<void> {
  await deleteDoc(doc(db, 'friendRequests', requestDocId));
}

/** Escucha mis solicitudes (entrantes y salientes) y amistades aceptadas. */
export function subscribeFriends(uid: string, cb: (snap: FriendsSnapshot) => void): () => void {
  const byId = new Map<string, FriendRequest>();

  const emit = () => {
    const all = Array.from(byId.values());
    cb({
      incoming: all.filter((r) => r.status === 'pending' && r.to.uid === uid),
      outgoing: all.filter((r) => r.status === 'pending' && r.from.uid === uid),
      friends: all
        .filter((r) => r.status === 'accepted')
        .map((r) => ({ person: r.from.uid === uid ? r.to : r.from, requestId: r.id })),
    });
  };

  const col = collection(db, 'friendRequests');
  const replaceSide = (side: 'from' | 'to') => (snap: QuerySnapshot) => {
    for (const [key, value] of Array.from(byId.entries())) {
      if (value[side].uid === uid) byId.delete(key);
    }
    snap.forEach((d) => {
      const mapped = mapRequest(d.id, d.data() as Record<string, unknown>);
      if (mapped) byId.set(d.id, mapped);
    });
    emit();
  };

  const unsubFrom = onSnapshot(query(col, where('from.uid', '==', uid)), replaceSide('from'), () => {});
  const unsubTo = onSnapshot(query(col, where('to.uid', '==', uid)), replaceSide('to'), () => {});

  return () => {
    unsubFrom();
    unsubTo();
  };
}
