// Un rodillo físico: gira libre mientras se registra la apuesta y luego aterriza en su columna.
import { ROWS, randomSymbol, type SymbolId } from './diamondEngine';

export const artOf = (id: SymbolId) => `/game-art/diamond/${id}.webp`;
const LOOP = 12;

function tile(id: SymbolId): HTMLDivElement {
  const el = document.createElement('div');
  el.className = 'ds-tile';
  const img = document.createElement('img');
  img.src = artOf(id);
  img.alt = '';
  img.draggable = false;
  el.appendChild(img);
  return el;
}

export class Reel {
  private strip: HTMLDivElement;
  private mode: 'idle' | 'free' | 'land' = 'idle';
  private symbols: SymbolId[] = [];
  private pos = 0; // casillas que quedan por encima de la ventana
  private from = 0;
  private start = 0;
  private duration = 0;
  private speed = 22; // casillas por segundo
  private target: SymbolId[] = [];
  private onStop: (() => void) | null = null;

  constructor(private host: HTMLDivElement, private index: number) {
    this.strip = document.createElement('div');
    this.strip.className = 'ds-strip';
    host.replaceChildren(this.strip);
  }

  get spinning() { return this.mode !== 'idle'; }

  private fill(symbols: SymbolId[]) {
    this.symbols = symbols;
    this.strip.replaceChildren(...symbols.map(tile));
  }
  private place() {
    // Cada casilla mide 1/4 de la ventana, así no hay que medir en píxeles.
    this.strip.style.transform = `translate3d(0,${(-this.pos * 100) / this.symbols.length}%,0)`;
  }

  show(col: SymbolId[], wins?: Set<number>) {
    this.mode = 'idle';
    this.pos = 0;
    this.fill(col);
    this.place();
    [...this.strip.children].forEach((el, row) => {
      if (wins?.has(row)) el.classList.add('ds-win');
      if (col[row] === 'diamond') el.classList.add('ds-gem');
    });
  }
  mark(rows: Set<number>) {
    [...this.strip.children].forEach((el, row) => el.classList.toggle('ds-win', rows.has(row)));
  }

  free(now: number, turbo: boolean) {
    const loop = Array.from({ length: LOOP - ROWS }, () => randomSymbol());
    const head = this.symbols.slice(0, ROWS);
    this.fill([...head, ...loop, ...head]);
    this.speed = turbo ? 34 : 22;
    this.start = now + (turbo ? 0 : this.index * 45);
    this.pos = LOOP;
    this.mode = 'free';
    this.host.classList.remove('ds-landed');
    this.place();
  }

  land(now: number, target: SymbolId[], cells: number, onStop: () => void) {
    this.frame(now);
    const top = Math.floor(this.pos);
    const seen = Array.from({ length: ROWS + 1 }, (_, i) => this.symbols[(top + i) % this.symbols.length]);
    const frac = this.pos - top;
    this.target = target;
    this.onStop = onStop;
    this.fill([...target, ...Array.from({ length: cells }, () => randomSymbol()), ...seen]);
    this.from = ROWS + cells + frac;
    this.pos = this.from;
    this.start = now;
    this.duration = (1.6 * this.from * 1000) / this.speed;
    this.mode = 'land';
    this.place();
  }

  /** El botón STOP: termina enseguida desde donde va. */
  slam(now: number) {
    if (this.mode !== 'land') return;
    this.from = this.pos;
    this.start = now;
    this.duration = Math.min(this.duration, 200 + this.index * 70);
  }

  finish() {
    if (this.mode !== 'land') return;
    this.show(this.target);
    this.host.classList.add('ds-landed');
    const cb = this.onStop;
    this.onStop = null;
    cb?.();
  }

  /** Devuelve true cuando pasa a una casilla nueva (para el sonido). */
  frame(now: number): boolean {
    const before = Math.floor(this.pos);
    if (this.mode === 'free') {
      const t = Math.max(0, now - this.start) / 1000;
      const run = t < 0.18 ? (this.speed * t * t) / 0.36 : this.speed * (t - 0.09);
      this.pos = LOOP - (run % LOOP);
    } else if (this.mode === 'land') {
      const u = Math.min(1, (now - this.start) / this.duration);
      this.pos = this.from * Math.pow(1 - Math.max(0, u), 1.6);
      if (u >= 1) { this.finish(); return false; }
    } else return false;
    this.place();
    return Math.floor(this.pos) !== before;
  }
}
