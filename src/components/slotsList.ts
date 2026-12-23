import type { AppScreen } from '../types';

export interface SlotGameDef {
  /** Pantalla que abre el slot. */
  screen: AppScreen;
  title: string;
  /** Portada en public/game-art/covers (sin extensión). */
  cover: string;
  accent: string;
}

// Sección Slots. Para sumar una máquina: agregar su pantalla en AppScreen, su portada y una fila aquí.
// Todas registran sus jugadas con el tipo 'slots', así que no hace falta cambiar las reglas de Firestore.
export const SLOT_GAMES: SlotGameDef[] = [
  { screen: 'slots', title: 'Imperium Slots', cover: 'slots', accent: '#f472b6' },
  { screen: 'diamond', title: 'Diamond Spin VIP', cover: 'diamond', accent: '#7dd3fc' },
];
