import React from 'react';

// Íconos 3D (public/game-art/icons, generados por scripts/gen-game-art.py).
// Si un símbolo no tiene ícono, se muestra el emoji original como respaldo.
const ICON_BY_SYMBOL: Record<string, string> = {
  '🧸': 'teddy',
  '🪙': 'coin',
  '🐉': 'dragon',
  '💎': 'gem',
  '👑': 'crown',
  '💠': 'capsule',
  '🍒': 'cherry',
  '🍊': 'orange',
  '🍉': 'watermelon',
  '🔔': 'bell',
  '⭐': 'star',
  '7️⃣': 'seven',
  '77': 'seven',
  '🍀': 'clover',
  '🌊': 'wave',
  '🐟': 'fish',
  '🦈': 'shark',
  '🐠': 'goldfish',
  '🏴‍☠️': 'treasure',
  '🧰': 'treasure',
};

interface GameSymbolProps {
  symbol: string;
  size?: number;
  className?: string;
}

export const GameSymbol: React.FC<GameSymbolProps> = ({ symbol, size = 48, className = '' }) => {
  const name = ICON_BY_SYMBOL[symbol];
  if (!name) {
    return (
      <span className={className} style={{ fontSize: size * 0.7, lineHeight: 1 }} aria-hidden="true">
        {symbol}
      </span>
    );
  }
  return (
    <img
      src={`/game-art/icons/${name}.svg`}
      alt=""
      width={size}
      height={size}
      draggable={false}
      loading="lazy"
      className={`inline-block select-none ${className}`}
      style={{ width: size, height: size }}
    />
  );
};
