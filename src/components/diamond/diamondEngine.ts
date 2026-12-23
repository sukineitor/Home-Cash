// Diamond Spin VIP: motor de premios (funciones puras).
// Rodillos 5×4 con 40 líneas. El diamante es comodín.
// - Cada premio de línea se paga según la tabla que ve el jugador.
// - Todo premio es mayor que la apuesta: nunca se festeja una jugada en la que se pierde.
// - Bóveda: si caen 4 diamantes o más se enciende un espacio; con 5 se cobra el Premio Mayor.
import { winRateFor } from '../../utils/odds';

export type Currency = 'coins' | 'cash';
export type SymbolId = 'diamond' | 'bell' | 'watermelon' | 'grapes' | 'plum' | 'orange' | 'lemon' | 'cherry';
export type Grid = SymbolId[][]; // [rodillo][fila]

export const REELS = 5;
export const ROWS = 4;
export const LINE_COUNT = 40;
export const VAULT_SIZE = 5;
export const VAULT_DIAMONDS = 4;
/** Premio Mayor = apuesta × este número. La bóveda se guarda por separado para cada apuesta. */
export const VAULT_MULT = 25;
/** Tope de las reglas de Firestore: una ronda paga como máximo 50× la apuesta. */
export const MAX_LINE_MULT = 20;

export const SYMBOLS: Record<SymbolId, { name: string; pays: [number, number, number]; weight: number }> = {
  diamond: { name: 'Diamante', pays: [40, 180, 800], weight: 4 },
  bell: { name: 'Campana', pays: [24, 80, 320], weight: 7 },
  watermelon: { name: 'Sandía', pays: [18, 56, 200], weight: 9 },
  grapes: { name: 'Uvas', pays: [14, 44, 150], weight: 11 },
  plum: { name: 'Ciruela', pays: [10, 32, 100], weight: 13 },
  orange: { name: 'Naranja', pays: [8, 24, 80], weight: 15 },
  lemon: { name: 'Limón', pays: [6, 18, 60], weight: 17 },
  cherry: { name: 'Cerezas', pays: [5, 15, 50], weight: 19 },
};
export const SYMBOL_IDS = Object.keys(SYMBOLS) as SymbolId[];

export const PAYLINES: number[][] = [
  [0,0,0,0,0],[1,1,1,1,1],[2,2,2,2,2],[3,3,3,3,3],
  [0,1,2,1,0],[3,2,1,2,3],[1,2,3,2,1],[2,1,0,1,2],[0,1,2,3,2],[3,2,1,0,1],
  [0,0,1,0,0],[1,1,2,1,1],[2,2,3,2,2],[3,3,2,3,3],[2,2,1,2,2],[1,1,0,1,1],
  [0,1,0,1,0],[1,0,1,0,1],[1,2,1,2,1],[2,1,2,1,2],[2,3,2,3,2],[3,2,3,2,3],
  [0,0,1,2,2],[3,3,2,1,1],[1,1,2,3,3],[2,2,1,0,0],[0,1,1,1,0],[3,2,2,2,3],
  [1,2,2,2,1],[2,1,1,1,2],[0,2,0,2,0],[3,1,3,1,3],[1,3,1,3,1],[2,0,2,0,2],
  [0,0,2,0,0],[3,3,1,3,3],[1,0,0,0,1],[2,3,3,3,2],[0,2,3,2,0],[3,1,0,1,3],
];

export interface LineWin { line: number; symbol: SymbolId; count: number; payout: number }
export interface SpinResult { grid: Grid; lines: LineWin[]; lineWin: number; diamonds: number }

/** Pago de una línea en unidades enteras (créditos u oro). */
export function linePay(symbol: SymbolId, count: number, bet: number): number {
  if (count < 3) return 0;
  return Math.max(1, Math.round((bet / LINE_COUNT) * SYMBOLS[symbol].pays[count - 3]));
}

export function evaluate(grid: Grid, bet: number): SpinResult {
  const lines: LineWin[] = [];
  let lineWin = 0;
  for (let i = 0; i < PAYLINES.length; i++) {
    const p = PAYLINES[i];
    let wilds = 0;
    while (wilds < REELS && grid[wilds][p[wilds]] === 'diamond') wilds++;
    let symbol: SymbolId = 'diamond';
    let count = wilds;
    let payout = linePay('diamond', wilds, bet);
    if (wilds < REELS) {
      const s = grid[wilds][p[wilds]];
      let n = wilds;
      while (n < REELS && (grid[n][p[n]] === s || grid[n][p[n]] === 'diamond')) n++;
      const pay = linePay(s, n, bet);
      if (pay > payout) { symbol = s; count = n; payout = pay; }
    }
    if (payout > 0) { lines.push({ line: i, symbol, count, payout }); lineWin += payout; }
  }
  lines.sort((a, b) => b.payout - a.payout);
  const diamonds = grid.reduce((t, c) => t + c.filter((s) => s === 'diamond').length, 0);
  return { grid, lines, lineWin, diamonds };
}

const POOL: SymbolId[] = SYMBOL_IDS.flatMap((id) => Array<SymbolId>(SYMBOLS[id].weight).fill(id));
export const randomSymbol = (rnd = Math.random): SymbolId => POOL[Math.floor(rnd() * POOL.length)];

// Reparto del premio cuando se gana: [desde, hasta) en veces la apuesta, y su peso.
const BANDS: Record<Currency, [number, number, number][]> = {
  cash: [[1, 1.5, 60], [1.5, 2.5, 28], [2.5, 5, 9.5], [5, 10, 2.2], [10, MAX_LINE_MULT, 0.3]],
  coins: [[1, 1.5, 60], [1.5, 2.5, 27], [2.5, 5, 10], [5, 10, 2.5], [10, MAX_LINE_MULT, 0.5]],
};
/** Probabilidad por giro de que caigan 4 diamantes o más. */
export const VAULT_CHANCE: Record<Currency, number> = { cash: 0.02, coins: 0.05 };

function pickBand(currency: Currency, rnd: () => number) {
  const bands = BANDS[currency];
  let r = rnd() * bands.reduce((t, b) => t + b[2], 0);
  for (const b of bands) if ((r -= b[2]) < 0) return b;
  return bands[0];
}

function drawGrid(charge: boolean, rnd: () => number, stack: number): Grid {
  const g: Grid = Array.from({ length: REELS }, () => Array.from({ length: ROWS }, () => randomSymbol(rnd)));
  // Rodillos con símbolos apilados: acercan los premios grandes.
  if (stack > 0) {
    const s = randomSymbol(rnd);
    for (let r = 0; r < REELS; r++) if (r < 3 || rnd() < stack) {
      const a = Math.floor(rnd() * ROWS);
      g[r][a] = s;
      if (rnd() < 0.5) g[r][(a + 1) % ROWS] = s;
    }
  }
  if (charge) {
    // Mayoría en los rodillos 4 y 5, donde no forman premio por sí solos.
    let need = VAULT_DIAMONDS - g.flat().filter((s) => s === 'diamond').length;
    for (let i = 0; need > 0 && i < 60; i++) {
      const r = rnd() < 0.8 ? 3 + Math.floor(rnd() * 2) : Math.floor(rnd() * 3);
      const row = Math.floor(rnd() * ROWS);
      if (g[r][row] !== 'diamond') { g[r][row] = 'diamond'; need--; }
    }
  }
  return g;
}

/** Tirada completa. `bet` va en unidades enteras de la moneda. */
export function spin(bet: number, currency: Currency, rnd = Math.random): SpinResult {
  const charge = rnd() < VAULT_CHANCE[currency];
  const band = rnd() < winRateFor(currency) ? pickBand(currency, rnd) : null;
  const fits = (r: SpinResult) =>
    r.diamonds >= VAULT_DIAMONDS === charge &&
    (band ? r.lineWin > band[0] * bet && r.lineWin <= band[1] * bet : r.lineWin === 0);
  for (let i = 0; i < 20000; i++) {
    const stack = band ? (i % 3 ? 0.2 + 0.6 * rnd() : 0) : 0;
    const r = evaluate(drawGrid(charge, rnd, stack), bet);
    if (fits(r)) return r;
  }
  return evaluate(deadGrid(rnd), bet);
}

/** Tablero sin premio: los rodillos 1 y 2 no comparten símbolos. */
export function deadGrid(rnd = Math.random): Grid {
  const a: SymbolId[] = ['cherry', 'orange', 'grapes'];
  const b: SymbolId[] = ['lemon', 'plum', 'bell'];
  const all = [...a, ...b];
  const col = (l: SymbolId[]) => Array.from({ length: ROWS }, () => l[Math.floor(rnd() * l.length)]);
  return [col(a), col(b), col(all), col(all), col(all)];
}
