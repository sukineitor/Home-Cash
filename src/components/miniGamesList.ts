import type { MiniGameId } from '../utils/miniOutcomes';

export interface MiniGameDef {
  id: MiniGameId;
  title: string;
  emoji: string;
  tagline: string;
  accent: string; // color principal
}

export const MINI_GAMES: MiniGameDef[] = [
  { id: 'slots', title: 'Imperium Slots', emoji: '🎰', tagline: 'Tres carretes', accent: '#f472b6' },
  { id: 'scratch', title: 'Rasca y Gana', emoji: '🎟️', tagline: 'Tres casillas iguales', accent: '#a3e635' },
  { id: 'coinflip', title: 'Cara o Cruz', emoji: '🪙', tagline: 'Adivina el lado', accent: '#fbbf24' },
  { id: 'fishing', title: 'Pesca Dorada', emoji: '🎣', tagline: 'Lanza el anzuelo', accent: '#38bdf8' },
  { id: 'chest', title: 'Cofres', emoji: '🧰', tagline: 'Elige un cofre', accent: '#fb923c' },
];
