import React, { useEffect, useRef } from 'react';
import { GoldIcon } from './GoldIcon';
import { CheckCircle2 } from 'lucide-react';
import type { RechargeNotice } from '../utils/rechargeNotice';
import { formatCoins, formatCredits } from '../utils/storage';
import { sound } from '../utils/sound';
import { CreditIcon } from './CreditIcon';

interface RechargeCelebrationProps {
  notice: RechargeNotice;
  balance: number;
  coins: number;
  onConfirm: () => void;
}

const RAIN = Array.from({ length: 16 }, (_, i) => ({
  left: `${(i * 6.3 + (i % 3) * 2.1) % 97}%`,
  delay: `${(i * 0.37) % 2.6}s`,
  duration: `${2.6 + (i % 5) * 0.35}s`,
  size: 22 + (i % 4) * 7,
}));

// Aviso a pantalla completa cuando el promotor acredita una recarga.
export const RechargeCelebration: React.FC<RechargeCelebrationProps> = ({ notice, balance, coins, onConfirm }) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const hasCredits = notice.cents > 0;
  const hasCoins = notice.coins > 0;

  useEffect(() => {
    sound.playWin();
    buttonRef.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center overflow-hidden bg-[#02061a]/90 p-4 backdrop-blur-sm"
      role="alertdialog"
      aria-modal="true"
      aria-labelledby="recarga-titulo"
      aria-describedby="recarga-detalle"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {RAIN.map((c, i) => (
          <span
            key={i}
            className="recharge-coin absolute -top-12"
            style={{ left: c.left, animationDelay: c.delay, animationDuration: c.duration, fontSize: c.size }}
          >
            🪙
          </span>
        ))}
      </div>

      <div className="recharge-card relative max-h-full w-full max-w-[420px] overflow-y-auto rounded-[32px] border-[3px] border-[#ffd166] bg-gradient-to-b from-[#14206e] via-[#0a0f45] to-[#05061f] px-6 pb-6 pt-7 text-center shadow-[0_0_80px_rgba(255,209,102,0.45)]">
        <CheckCircle2 className="mx-auto h-16 w-16 text-[#5ee69a] drop-shadow-[0_0_18px_rgba(94,230,154,0.7)]" />
        <h2 id="recarga-titulo" className="mt-3 font-display text-3xl font-black leading-tight text-[#ffd166]">
          ¡Recarga recibida!
        </h2>
        <div id="recarga-detalle">
          <p className="mt-1 text-base font-bold text-white">Se ha recargado a tu cuenta</p>
          {hasCredits && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <CreditIcon className="h-14 w-14" />
              <div className="text-left">
                <div className="text-5xl font-black leading-none text-white tabular-nums">+{formatCredits(notice.cents)}</div>
                <div className="mt-1 text-lg font-black text-[#7dd3fc]">Créditos</div>
              </div>
            </div>
          )}
          {hasCoins && (
            <div className="mt-4 flex items-center justify-center gap-3">
              <GoldIcon className="h-14 w-14" />
              <div className="text-left">
                <div className="text-5xl font-black leading-none text-white tabular-nums">+{formatCoins(notice.coins)}</div>
                <div className="mt-1 text-lg font-black text-[#ffd166]">Monedas de Oro</div>
              </div>
            </div>
          )}
          <p className="mt-5 rounded-2xl bg-black/35 px-4 py-3 text-sm font-bold text-[#bfe0cd]">
            Tu saldo ahora:{' '}
            <span className="text-white tabular-nums">
              {[hasCredits && `${formatCredits(balance)} Créditos`, hasCoins && `${formatCoins(coins)} Monedas`]
                .filter(Boolean)
                .join(' · ')}
            </span>
          </p>
        </div>
        <button
          ref={buttonRef}
          type="button"
          onClick={onConfirm}
          className="mt-5 min-h-[58px] w-full rounded-2xl bg-gradient-to-b from-[#ffe89e] via-[#ffd166] to-[#d99b1e] px-4 text-lg font-black text-[#2a1b00] shadow-[0_6px_0_#8a5a08] transition active:translate-y-1 active:shadow-[0_2px_0_#8a5a08] cursor-pointer"
        >
          ¡Listo para jugar!
        </button>
      </div>
    </div>
  );
};
