import React, { useEffect, useRef, useState } from 'react';

interface CasinoDieProps {
  value: number;
  /** Cambia en cada lanzamiento: dispara el giro. */
  rollId: number;
  durationMs: number;
  tone: 'gold' | 'ruby';
}

// Giro que deja cada cara mirando al frente.
const FACE_ROTATION: Record<number, [number, number]> = {
  1: [0, 0],
  2: [-90, 0],
  3: [0, -90],
  4: [0, 90],
  5: [90, 0],
  6: [0, 180],
};
const PIPS: Record<number, number[]> = {
  1: [4],
  2: [0, 8],
  3: [0, 4, 8],
  4: [0, 2, 6, 8],
  5: [0, 2, 4, 6, 8],
  6: [0, 2, 3, 5, 6, 8],
};

// Dado 3D: rueda varias vueltas en el aire y cae mostrando `value`.
export const CasinoDie: React.FC<CasinoDieProps> = ({ value, rollId, durationMs, tone }) => {
  const [angle, setAngle] = useState<[number, number]>(FACE_ROTATION[value]);
  const lastRoll = useRef(rollId);

  useEffect(() => {
    if (lastRoll.current === rollId) return;
    lastRoll.current = rollId;
    const [x, y] = FACE_ROTATION[value];
    const turns = tone === 'gold' ? 3 : 4;
    // Siempre avanza vueltas completas desde el ángulo actual para no girar hacia atrás.
    setAngle(([px, py]) => [
      (Math.ceil(px / 360) + turns) * 360 + x,
      (Math.ceil(py / 360) + (tone === 'gold' ? 4 : 3)) * 360 + y,
    ]);
  }, [rollId, value, tone]);

  // Se alterna entre dos animaciones iguales para que cada lanzamiento la reinicie.
  const lap = rollId === 0 ? '' : rollId % 2 ? 'a' : 'b';
  const time = { animationDuration: `${durationMs}ms` };
  return (
    <div className={`casino-die casino-die-${tone}`} role="img" aria-label={`Dado: ${value}`}>
      <div className={`casino-die-shadow ${lap && `casino-shadow-${lap}`}`} style={time} />
      <div className={`casino-die-hop ${lap && `casino-hop-${lap}`}`} style={time}>
        <DieCube angle={angle} durationMs={durationMs} />
      </div>
    </div>
  );
};

const DieCube: React.FC<{ angle: [number, number]; durationMs: number }> = ({ angle, durationMs }) => (
  <div className="casino-die-tilt">
    <div
      className="casino-die-cube"
      style={{ transform: `rotateX(${angle[0]}deg) rotateY(${angle[1]}deg)`, transitionDuration: `${durationMs}ms` }}
    >
      {[1, 2, 3, 4, 5, 6].map((n) => (
        <div key={n} className={`casino-die-face casino-die-f${n}`}>
          {Array.from({ length: 9 }, (_, i) => (
            <i key={i} className={PIPS[n].includes(i) ? 'on' : ''} />
          ))}
        </div>
      ))}
    </div>
  </div>
);
