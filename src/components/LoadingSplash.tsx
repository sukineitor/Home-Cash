import React, { useEffect, useRef, useState } from 'react';
import { Coins, Crown, Dices, Sparkles } from 'lucide-react';
import { sound } from '../utils/sound';

interface LoadingSplashProps {
  onFinish: () => void;
  /** true cuando la sesión ya se resolvió y la app puede mostrarse. */
  ready: boolean;
}

const SPLASH_IMAGE = '/assets/home-cash-splash-m.webp';

export const LoadingSplash: React.FC<LoadingSplashProps> = ({ onFinish, ready }) => {
  const [progress, setProgress] = useState(0);
  const [imgFailed, setImgFailed] = useState(false);
  const [exiting, setExiting] = useState(false);
  const readyRef = useRef(ready);
  readyRef.current = ready;

  useEffect(() => {
    sound.startBackgroundMusic();
    const start = performance.now();
    const minMs = 700; // lo justo para que el logo no parpadee
    const maxMs = 8000; // con internet muy lento, no bloquear más que esto
    let rafId = 0;
    let exitTimer = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const done = (readyRef.current && elapsed >= minMs) || elapsed >= maxMs;
      setProgress(done ? 100 : Math.round(92 * (1 - Math.exp(-elapsed / 900))));

      if (!done) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        setExiting(true);
        exitTimer = window.setTimeout(() => {
          onFinish();
        }, 220);
      }
    };

    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      if (exitTimer) window.clearTimeout(exitTimer);
    };
  }, [onFinish]);

  const handleSkip = () => {
    sound.unlockAudio();
    if (exiting) return;
    setProgress(100);
    setExiting(true);
    window.setTimeout(onFinish, 260);
  };

  const activeStage = progress < 35 ? 0 : progress < 70 ? 1 : progress < 96 ? 2 : 3;

  return (
    <div
      onPointerDown={() => sound.unlockAudio()}
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#030e2c] px-4 py-6 transition-opacity duration-300 ${
        exiting ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      role="status"
      aria-live="polite"
      aria-label="Cargando HOME CASH"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 38%, rgba(28, 108, 255, 0.34) 0%, rgba(5, 22, 68, 0.92) 55%, #02091d 100%)',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#ffd166]/15 blur-3xl"
      />

      <button
        type="button"
        onClick={handleSkip}
        className="absolute right-4 top-4 z-20 rounded-xl border border-white/15 bg-black/35 px-3 py-1.5 text-xs font-semibold text-white/80 backdrop-blur-sm transition hover:border-[#ffd166]/60 hover:text-[#ffd166] active:scale-95 cursor-pointer"
      >
        Omitir
      </button>

      <div className="relative z-10 flex w-full max-w-[400px] flex-col items-center">
        <div className="relative flex w-full items-center justify-center overflow-hidden rounded-[28px] border-2 border-[#ffd166]/65 bg-[#04143d] shadow-[0_24px_64px_rgba(0,0,0,0.75)]">
          {!imgFailed ? (
            <img
              src={SPLASH_IMAGE}
              alt="HOME CASH Arcade y Casino"
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="max-h-[64vh] w-full object-cover object-center select-none"
            />
          ) : (
            <div className="flex aspect-[3/4] w-full flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0b2a78] to-[#041033] p-8 text-center">
              <div className="flex h-20 w-20 items-center justify-center rounded-3xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#b8760b] text-[#2a1b00] shadow-xl">
                <Crown className="h-11 w-11" />
              </div>
              <div className="bg-gradient-to-r from-[#fff3c4] via-[#ffd166] to-[#e59a18] bg-clip-text text-4xl font-black tracking-wide text-transparent">
                HOME CASH
              </div>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#020a21]/90 via-[#020a21]/35 to-transparent"
          />
        </div>

        <div className="mt-5 w-full max-w-[320px] space-y-2.5">
          <div className="flex items-center justify-between px-1 text-[#bfe0cd]">
            <div className="flex items-center gap-2">
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-transform duration-200 ${
                  activeStage >= 0
                    ? 'scale-105 border-[#ffd166]/60 bg-[#ffd166]/20 text-[#ffd166]'
                    : 'border-white/10 bg-white/5 text-white/40'
                }`}
                title="Dados"
              >
                <Dices className="h-4 w-4" />
              </span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-transform duration-200 ${
                  activeStage >= 1
                    ? 'scale-105 border-[#ffd166]/60 bg-[#ffd166]/20 text-[#ffd166]'
                    : 'border-white/10 bg-white/5 text-white/40'
                }`}
                title="Monedas"
              >
                <Coins className="h-4 w-4" />
              </span>
              <span
                className={`flex h-7 w-7 items-center justify-center rounded-lg border transition-transform duration-200 ${
                  activeStage >= 2
                    ? 'scale-105 border-[#ffd166]/60 bg-[#ffd166]/20 text-[#ffd166]'
                    : 'border-white/10 bg-white/5 text-white/40'
                }`}
                title="Corona"
              >
                <Crown className="h-4 w-4" />
              </span>
              {activeStage >= 3 && (
                <Sparkles className="h-4 w-4 text-[#ffd166]" aria-hidden="true" />
              )}
            </div>

            <span className="font-mono-num text-sm font-black text-[#ffd166] tabular-nums">
              {progress}%
            </span>
          </div>

          <div className="h-3.5 w-full overflow-hidden rounded-full border border-[#ffd166]/45 bg-[#081b4d] p-0.5 shadow-inner">
            <div
              className="relative h-full w-full origin-left rounded-full bg-gradient-to-r from-[#d99b1e] via-[#ffd166] to-[#fff1b8] transition-transform duration-75"
              style={{ transform: `scaleX(${Math.max(0.03, progress / 100)})` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
