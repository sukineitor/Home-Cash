import React, { useEffect, useRef, useState } from 'react';

export type AutoSpeed = 1 | 1.5 | 2;

// Juega varias rondas seguidas. `playRound` debe resolver true si la ronda empezó.
// `roundMs` es la duración de una ronda a velocidad x1; la pausa entre rondas se acorta con la velocidad.
export function useAutoPlay(playRound: () => Promise<boolean>, roundMs: number) {
  const [speed, setSpeed] = useState<AutoSpeed>(1);
  const [autoRunning, setAutoRunning] = useState(false);
  const [autoLeft, setAutoLeft] = useState(0);
  const runRef = useRef(false);
  const speedRef = useRef<number>(1);
  const playRef = useRef(playRound);
  speedRef.current = speed;
  playRef.current = playRound;

  useEffect(
    () => () => {
      runRef.current = false;
    },
    []
  );

  const startAuto = async (total: number) => {
    if (runRef.current) return;
    runRef.current = true;
    setAutoRunning(true);
    for (let k = total; k > 0; k--) {
      if (!runRef.current) break;
      setAutoLeft(k);
      const started = await playRef.current();
      if (!started || !runRef.current) break;
      await new Promise<void>((res) => {
        window.setTimeout(res, roundMs / speedRef.current);
      });
    }
    runRef.current = false;
    setAutoRunning(false);
    setAutoLeft(0);
  };

  const stopAuto = () => {
    runRef.current = false;
  };

  return { speed, setSpeed, speedRef, autoRunning, autoLeft, startAuto, stopAuto };
}

type AutoState = ReturnType<typeof useAutoPlay>;

export const AutoPlayControls: React.FC<{ auto: AutoState; canAfford: boolean; busy: boolean }> = ({
  auto,
  canAfford,
  busy,
}) => (
  <div className="space-y-2.5 rounded-2xl border border-white/10 bg-black/30 p-3">
    <div className="flex items-center justify-between gap-2">
      <p className="text-xs font-black text-white">🤖 Jugar automáticamente</p>
      {auto.autoRunning && <span className="text-xs font-bold text-[#fde68a]">Faltan {auto.autoLeft}</span>}
    </div>
    {auto.autoRunning ? (
      <button
        type="button"
        onClick={auto.stopAuto}
        className="h-10 w-full rounded-xl bg-[#ef4444] text-sm font-black text-white cursor-pointer"
      >
        ■ Detener
      </button>
    ) : (
      <div className="grid grid-cols-3 gap-2">
        {[10, 20, 30].map((n) => (
          <button
            key={n}
            type="button"
            disabled={!canAfford || busy}
            onClick={() => void auto.startAuto(n)}
            className="min-h-[40px] rounded-xl bg-white/10 text-xs font-black text-white cursor-pointer disabled:opacity-40"
          >
            ▶ {n} veces
          </button>
        ))}
      </div>
    )}
    <div>
      <p className="mb-1 text-[11px] font-bold text-white/60">Velocidad</p>
      <div className="grid grid-cols-3 gap-2">
        {([1, 1.5, 2] as const).map((v) => (
          <button
            key={v}
            type="button"
            onClick={() => auto.setSpeed(v)}
            className={`min-h-[36px] rounded-xl text-xs font-black cursor-pointer ${
              auto.speed === v ? 'bg-[#ffd166] text-[#2a1b00]' : 'bg-white/10 text-white/80'
            }`}
          >
            x{v}
          </button>
        ))}
      </div>
    </div>
  </div>
);
