import React from 'react';

interface GoldIconProps {
  className?: string;
}

// Moneda de Oro dibujada: se ve igual y nítida en todos los teléfonos (el emoji cambia en cada uno).
export const GoldIcon: React.FC<GoldIconProps> = ({ className = 'h-4 w-4' }) => (
  <svg viewBox="0 0 48 48" aria-hidden="true" className={`inline-block shrink-0 ${className}`}>
    <circle cx="24" cy="24" r="23.5" fill="#8a4b00" />
    <circle cx="24" cy="23" r="22.5" fill="#ffc526" />
    <circle cx="24" cy="23.5" r="18" fill="#c97a06" />
    <circle cx="24" cy="24.5" r="17" fill="#ffb30f" />
    <path d="M12.5 17.5l6 5.5L24 13.5l5.5 9.5 6-5.5-2.3 14.500H14.800z" fill="#7a3f00" />
    <path d="M12.5 16l6 5.500L24 12l5.5 9.5 6-5.5-2.3 14.500H14.800z" fill="#fff4bf" />
    <path d="M6 18A19.5 19.5 0 0 1 20 4.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".85" />
  </svg>
);
