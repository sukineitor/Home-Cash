// Resultados aleatorios de los minijuegos. Son funciones puras: el multiplicador
// que devuelve se multiplica por la apuesta. La casa siempre tiene ventaja
// (retorno medio < 1), y los premios grandes son raros.

export type MiniGameId = 'slots' | 'scratch' | 'coinflip' | 'fishing' | 'chest';

export interface MiniOutcome {
  mult: number;
  label: string; // resumen corto para mostrar
}

function pick<T extends { w: number }>(items: T[], rnd = Math.random): T {
  const total = items.reduce((s, it) => s + it.w, 0);
  let r = rnd() * total;
  for (const it of items) {
    r -= it.w;
    if (r < 0) return it;
  }
  return items[items.length - 1];
}

// --- Tragamonedas: 3 carretes, premios por combinación ---
export const SLOT_SYMBOLS = [
  { id: 'cereza', emoji: '🍒', w: 34 },
  { id: 'campana', emoji: '🔔', w: 26 },
  { id: 'estrella', emoji: '⭐', w: 20 },
  { id: 'diamante', emoji: '💎', w: 12 },
  { id: 'siete', emoji: '7️⃣', w: 8 },
];

export const SLOT_TRIPLE_TABLE: Record<string, number> = { cereza: 6, campana: 10, estrella: 20, diamante: 60, siete: 150 };
export const SLOT_TWO_CHERRIES_MULT = 0.8;

export function spinSlots(rnd = Math.random): { symbols: string[]; outcome: MiniOutcome } {
  const reels = [pick(SLOT_SYMBOLS, rnd), pick(SLOT_SYMBOLS, rnd), pick(SLOT_SYMBOLS, rnd)];
  const ids = reels.map((r) => r.id);
  const triple = ids[0] === ids[1] && ids[1] === ids[2];
  const cherries = ids.filter((id) => id === 'cereza').length;
  let mult = 0;
  let label = 'Sin premio';
  if (triple) {
    mult = SLOT_TRIPLE_TABLE[ids[0]];
    label = `Tres ${reels[0].emoji} · ${mult}×`;
  } else if (cherries === 2) {
    mult = SLOT_TWO_CHERRIES_MULT;
    label = `Dos cerezas · ${SLOT_TWO_CHERRIES_MULT}×`;
  }
  return { symbols: reels.map((r) => r.emoji), outcome: { mult, label } };
}

// --- Rasca y gana: boleto de 3 casillas (tabla y reglas del diseño Rasca y Gana) ---
export const TICKET_SYMBOLS = {
  DIAMOND: { name: 'Diamante Supremo', short: 'Diamante', mult3: 16.8, pair: 0.34 },
  STAR: { name: 'Estrella Comodín', short: 'Comodín', mult3: 10.08, pair: 0 },
  CROWN: { name: 'Corona Real', short: 'Corona', mult3: 8.4, pair: 0.27 },
  SEVEN: { name: 'Triple Siete', short: '777', mult3: 5.04, pair: 0.2 },
  CHEST: { name: 'Cofre del Tesoro', short: 'Tesoro', mult3: 2.69, pair: 0.17 },
  CLOVER: { name: 'Trébol Esmeralda', short: 'Trébol', mult3: 1.34, pair: 0 },
  BELL: { name: 'Campana Dorada', short: 'Campana', mult3: 0.84, pair: 0 },
  COIN: { name: 'Moneda de Oro', short: 'Moneda', mult3: 0.5, pair: 0 },
} as const;
export type TicketSym = keyof typeof TICKET_SYMBOLS;

const TICKET_ALL: TicketSym[] = ['DIAMOND', 'CROWN', 'SEVEN', 'CHEST', 'CLOVER', 'BELL', 'COIN'];
const TICKET_BIG: TicketSym[] = ['DIAMOND', 'CROWN', 'SEVEN', 'CHEST'];

// Racha: cuantas victorias seguidas multiplican el premio.
export function streakBoost(streak: number): number {
  return streak >= 4 ? 2 : streak === 3 ? 1.5 : streak === 2 ? 1.25 : 1;
}

function pickOne<T>(arr: T[], rnd: () => number): T {
  return arr[Math.floor(rnd() * arr.length)];
}

function shuffleTake3<T>(arr: T[], rnd: () => number): [T, T, T] {
  const a = [...arr];
  for (let t = a.length - 1; t > 0; t--) {
    const l = Math.floor(rnd() * (t + 1));
    [a[t], a[l]] = [a[l], a[t]];
  }
  return [a[0], a[1], a[2]];
}

export function scratchTicket(
  streak: number,
  rnd = Math.random
): { cells: TicketSym[]; outcome: MiniOutcome; winIdx: number[] } {
  const roll = rnd();
  let u: [TicketSym, TicketSym, TicketSym];
  if (roll < 0.008) u = ['DIAMOND', 'DIAMOND', 'DIAMOND'];
  else if (roll < 0.015) u = ['STAR', 'STAR', 'STAR'];
  else if (roll < 0.028) u = ['CROWN', 'CROWN', 'CROWN'];
  else if (roll < 0.046) u = ['SEVEN', 'SEVEN', 'SEVEN'];
  else if (roll < 0.072) {
    const o = pickOne(['CHEST', 'CLOVER', 'BELL', 'COIN', 'SEVEN'], rnd) as TicketSym;
    u = shuffleTake3([o, o, 'STAR'] as TicketSym[], rnd);
  } else if (roll < 0.115) u = ['CHEST', 'CHEST', 'CHEST'];
  else if (roll < 0.178) u = ['CLOVER', 'CLOVER', 'CLOVER'];
  else if (roll < 0.255) u = ['BELL', 'BELL', 'BELL'];
  else if (roll < 0.345) u = ['COIN', 'COIN', 'COIN'];
  else if (roll < 0.44) {
    const o = pickOne(TICKET_BIG, rnd);
    const rest = TICKET_ALL.filter((d) => d !== o);
    u = shuffleTake3([o, o, pickOne(rest, rnd)], rnd);
  } else if (rnd() < 0.58) {
    const o = pickOne(['CLOVER', 'BELL', 'COIN'], rnd) as TicketSym;
    const rest = TICKET_ALL.filter((d) => d !== o);
    u = shuffleTake3([o, o, pickOne(rest, rnd)], rnd);
  } else {
    u = shuffleTake3(TICKET_ALL, rnd);
  }

  const f = streakBoost(streak);
  const [a, b, c] = u;
  let mult = 0;
  let label = 'Sin premio · ¡inténtalo de nuevo!';
  let winIdx: number[] = [];
  if (a === b && b === c) {
    mult = TICKET_SYMBOLS[a].mult3 * f;
    label = `Tres ${TICKET_SYMBOLS[a].short}`;
    winIdx = [0, 1, 2];
  } else {
    const stars = u.filter((x) => x === 'STAR').length;
    const rest = u.filter((x) => x !== 'STAR');
    if (stars === 1 && rest.length === 2 && rest[0] === rest[1]) {
      mult = TICKET_SYMBOLS[rest[0]].mult3 * 2 * f;
      label = `Comodín ×2 con ${TICKET_SYMBOLS[rest[0]].short}`;
      winIdx = [0, 1, 2];
    } else if (stars === 2 && rest.length === 1) {
      mult = TICKET_SYMBOLS[rest[0]].mult3 * f;
      label = `Doble Comodín ${TICKET_SYMBOLS[rest[0]].short}`;
      winIdx = [0, 1, 2];
    } else {
      const pairs: [number, number][] = [[0, 1], [0, 2], [1, 2]];
      for (const [h, k] of pairs) {
        if (u[h] === u[k] && TICKET_SYMBOLS[u[h]].pair > 0) {
          mult = TICKET_SYMBOLS[u[h]].pair * f;
          label = `Doble suerte · ${TICKET_SYMBOLS[u[h]].short}`;
          winIdx = [h, k];
          break;
        }
      }
    }
  }
  mult = Math.round(mult * 100) / 100;
  return { cells: [...u], outcome: { mult, label: mult > 0 ? `${label} · ${mult}×` : label }, winIdx };
}

// --- Cara o cruz: acierta el lado y gana casi el doble ---
// Cara o Cruz: 50/50 en cada lanzamiento. La racha sube el pago (3+ aciertos seguidos).
export const CRUZ_TIERS = [
  { minStreak: 1, label: 'Base', mult: 1.9 },
  { minStreak: 3, label: 'Racha Caliente', mult: 2 },
  { minStreak: 4, label: 'Racha Épica', mult: 2.15 },
  { minStreak: 5, label: 'Racha Legendaria', mult: 2.35 },
] as const;

export function cruzTier(streak: number): (typeof CRUZ_TIERS)[number] {
  let tier: (typeof CRUZ_TIERS)[number] = CRUZ_TIERS[0];
  for (const t of CRUZ_TIERS) if (streak >= t.minStreak) tier = t;
  return tier;
}

// El pago depende de la racha ANTES de lanzar. Un fallo deja la racha en 0.
export function flipCoin(
  pick: 'cara' | 'cruz',
  streak: number,
  rnd = Math.random
): { side: 'cara' | 'cruz'; won: boolean; outcome: MiniOutcome } {
  const side = rnd() < 0.5 ? 'cara' : 'cruz';
  const won = side === pick;
  const tier = cruzTier(streak);
  const mult = won ? tier.mult : 0;
  return { side, won, outcome: { mult, label: won ? `Acertaste · ${tier.mult}×` : 'Fallaste' } };
}

// --- Pesca: lanza el anzuelo, lo que sale tiene premios distintos ---
export const FISH = [
  { id: 'nada', name: 'Nada', emoji: '🌊', mult: 0, w: 63.6 },
  { id: 'pez', name: 'Pez', emoji: '🐟', mult: 1.2, w: 25 },
  { id: 'tiburon', name: 'Tiburón', emoji: '🦈', mult: 3, w: 8 },
  { id: 'pez_dorado', name: 'Pez dorado', emoji: '🐠', mult: 8, w: 3 },
  { id: 'cofre_mar', name: 'Cofre del mar', emoji: '🏴‍☠️', mult: 40, w: 0.4 },
];

export function castFishing(rnd = Math.random): { fish: (typeof FISH)[number]; outcome: MiniOutcome } {
  const fish = pick(FISH, rnd);
  const label = fish.mult > 0 ? `${fish.name} · ${fish.mult}×` : 'Nada hoy';
  return { fish, outcome: { mult: fish.mult, label } };
}

// --- Cofres: elige uno de 5, cada uno esconde un premio ---
export const CHEST_PRIZES = [
  { mult: 0, w: 52 },
  { mult: 0.5, w: 25 },
  { mult: 2, w: 14 },
  { mult: 5, w: 8 },
  { mult: 25, w: 0.5 },
];

export function openChest(rnd = Math.random): { prizes: number[]; picked: number; outcome: MiniOutcome } {
  const prizes = Array.from({ length: 5 }, () => pick(CHEST_PRIZES, rnd).mult);
  const picked = Math.floor(rnd() * 5);
  const mult = prizes[picked];
  return {
    prizes,
    picked,
    outcome: { mult, label: mult > 0 ? `${mult}× ganado` : 'Cofre vacío' },
  };
}
