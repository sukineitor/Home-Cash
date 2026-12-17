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

// --- Rasca y gana: 3 casillas, premio si coinciden ---
export const SCRATCH_SYMBOLS = [
  { id: 'moneda', emoji: '🪙', w: 40 },
  { id: 'gema', emoji: '💠', w: 26 },
  { id: 'corona', emoji: '👑', w: 16 },
  { id: 'dragon', emoji: '🐉', w: 9 },
  { id: 'trebol', emoji: '🍀', w: 9 },
];

export const SCRATCH_TRIPLE_TABLE: Record<string, number> = { moneda: 6, gema: 12, corona: 30, dragon: 90, trebol: 150 };

export function scratchCard(rnd = Math.random): { cells: string[]; outcome: MiniOutcome } {
  const cells = [pick(SCRATCH_SYMBOLS, rnd), pick(SCRATCH_SYMBOLS, rnd), pick(SCRATCH_SYMBOLS, rnd)];
  const ids = cells.map((c) => c.id);
  let mult = 0;
  let label = 'Sin premio';
  if (ids[0] === ids[1] && ids[1] === ids[2]) {
    mult = SCRATCH_TRIPLE_TABLE[ids[0]];
    label = `Tres ${cells[0].emoji} · ${mult}×`;
  }
  return { cells: cells.map((c) => c.emoji), outcome: { mult, label } };
}

// --- Cara o cruz: acierta el lado y gana casi el doble ---
export function flipCoin(rnd = Math.random): { side: 'cara' | 'cruz'; outcome: MiniOutcome } {
  const side = rnd() < 0.5 ? 'cara' : 'cruz';
  // La casa se queda con una parte: solo el 47% de las veces acierta.
  const hit = rnd() < 0.47;
  const mult = hit ? 1.9 : 0;
  return { side, outcome: { mult, label: hit ? 'Acertaste · 1.9×' : 'Fallaste' } };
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
