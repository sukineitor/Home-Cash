// Probabilidad de ganar una jugada, por moneda.
// Oro: ganar es frecuente, para que los jugadores acumulen oro.
// Créditos (dinero real): 60% gana la casa, 40% gana el jugador.
export type OddsCurrency = 'coins' | 'cash' | 'oro' | 'creditos';

export const WIN_RATE_ORO = 0.7;
export const WIN_RATE_CREDITOS = 0.4;

export function winRateFor(currency: OddsCurrency): number {
  return currency === 'coins' || currency === 'oro' ? WIN_RATE_ORO : WIN_RATE_CREDITOS;
}

// Repite el sorteo hasta que el resultado coincida con wantWin.
// Así la probabilidad de ganar es exacta y el resultado sigue su tabla de premios.
export function drawWithOutcome<T>(draw: () => T, isWin: (value: T) => boolean, wantWin: boolean, maxTries = 5000): T {
  let last = draw();
  for (let i = 1; isWin(last) !== wantWin && i < maxTries; i++) last = draw();
  return last;
}
