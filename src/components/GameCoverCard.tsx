import React from 'react';

interface GameCoverCardProps {
  /** Nombre del archivo en public/game-art/covers (sin extensión). */
  cover: string;
  title: string;
  tagline?: string;
  accent: string;
  onClick: () => void;
}

// Tarjeta de juego con portada 3D a sangre y el nombre sobre la imagen.
export const GameCoverCard: React.FC<GameCoverCardProps> = ({ cover, title, tagline, accent, onClick }) => (
  <button
    type="button"
    onClick={onClick}
    className="group relative aspect-[4/3.4] w-full overflow-hidden rounded-2xl border-2 bg-[#070718] text-center shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition-transform duration-200 active:scale-[0.97] cursor-pointer"
    style={{ borderColor: `${accent}99` }}
  >
    <img
      src={`/game-art/covers/${cover}-sm.webp`}
      alt=""
      width={480}
      height={360}
      loading="lazy"
      decoding="async"
      className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
    />
    <span className="pointer-events-none absolute inset-x-0 bottom-0 flex flex-col items-center bg-gradient-to-t from-black/90 via-black/65 to-transparent px-2 pb-2 pt-7">
      <span className="font-display text-sm font-black leading-tight drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]" style={{ color: accent }}>
        {title}
      </span>
      {tagline && <span className="text-[10px] font-bold text-white/80">{tagline}</span>}
    </span>
  </button>
);
