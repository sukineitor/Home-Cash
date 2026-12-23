import React from 'react';
import { Minus, Plus } from 'lucide-react';
import { formatCoins, formatCredits } from '../utils/storage';
import { CreditIcon } from './CreditIcon';
import { GoldIcon } from './GoldIcon';

interface StakePickerProps {
  kind: 'coins' | 'cash';
  /** Montos permitidos, de menor a mayor. */
  stakes: number[];
  value: number;
  onChange: (value: number) => void;
  disabled?: boolean;
}

const stepCls =
  'flex h-12 w-14 shrink-0 items-center justify-center rounded-xl bg-white/12 text-white transition active:scale-95 disabled:opacity-30 cursor-pointer';

// Un solo control − monto + en vez de una fila de botones.
export const StakePicker: React.FC<StakePickerProps> = ({ kind, stakes, value, onChange, disabled }) => {
  const i = Math.max(0, stakes.indexOf(value));
  return (
    <div className="flex items-center gap-2 rounded-2xl bg-black/40 p-1.5">
      <button type="button" aria-label="Bajar apuesta" disabled={disabled || i === 0} onClick={() => onChange(stakes[i - 1])} className={stepCls}>
        <Minus className="h-7 w-7" />
      </button>
      <div aria-live="polite" className="flex min-w-0 flex-1 items-center justify-center gap-2 text-2xl font-black text-white tabular-nums">
        {kind === 'coins' ? <GoldIcon className="h-9 w-9" /> : <CreditIcon className="h-9 w-9" />}
        <span>{kind === 'coins' ? formatCoins(value) : formatCredits(value)}</span>
      </div>
      <button
        type="button"
        aria-label="Subir apuesta"
        disabled={disabled || i === stakes.length - 1}
        onClick={() => onChange(stakes[i + 1])}
        className={stepCls}
      >
        <Plus className="h-7 w-7" />
      </button>
    </div>
  );
};
