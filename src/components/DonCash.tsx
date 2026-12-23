import React, { useEffect, useState } from 'react';

const STILL = '/mascot/don-cash.webp';
const MOVING = '/mascot/don-cash-anim.webp';

interface NetworkInfo { saveData?: boolean; effectiveType?: string }

let ready = false;

/**
 * Don Cash, la mascota de Home Cash.
 * Primero muestra una imagen fija muy ligera; el movimiento se descarga cuando el teléfono está libre.
 * Con ahorro de datos, red muy lenta o "reducir movimiento" se queda la imagen fija.
 */
export const DonCash: React.FC<{ className?: string; alt?: string }> = ({ className = '', alt = '' }) => {
  const [moving, setMoving] = useState(ready);

  useEffect(() => {
    if (moving) return undefined;
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (net?.saveData || /2g/.test(net?.effectiveType ?? '')) return undefined;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let alive = true;
    const timer = window.setTimeout(() => {
      const img = new Image();
      img.onload = () => {
        ready = true;
        if (alive) setMoving(true);
      };
      img.src = MOVING;
    }, 1200);
    return () => {
      alive = false;
      clearTimeout(timer);
    };
  }, [moving]);

  return <img src={moving ? MOVING : STILL} alt={alt} width={264} height={264} draggable={false} decoding="async" className={className} />;
};
