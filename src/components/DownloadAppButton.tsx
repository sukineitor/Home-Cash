import React from 'react';
import { Download } from 'lucide-react';
import { isNativeApp } from '../utils/native';

// iPhone y iPad no pueden instalar un APK (el iPad moderno se identifica como Mac táctil).
const isApple =
  typeof navigator !== 'undefined' &&
  (/iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1));

export const canDownloadApp = !isNativeApp && !isApple;

export const DownloadAppButton: React.FC<{ className?: string }> = ({ className = '' }) => {
  if (!canDownloadApp) return null;
  return (
    <a
      href="/app/home-cash.apk"
      download="home-cash.apk"
      className={`flex w-full items-center gap-3 rounded-2xl border-2 border-[#5ee69a]/60 bg-gradient-to-r from-[#07351f] to-[#0a1548] px-3 py-2.5 text-left no-underline shadow-lg transition active:scale-[0.98] ${className}`}
    >
      <img src="/icons/icon-192.png" alt="" width={48} height={48} className="h-12 w-12 shrink-0 rounded-xl" />
      <span className="min-w-0 flex-1">
        <span className="block text-base font-black text-white">Descargar app</span>
        <span className="block text-xs font-bold text-[#a7f3d0]">Para Android · Abre más rápido</span>
      </span>
      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#5ee69a] text-[#04251a]">
        <Download className="h-6 w-6" />
      </span>
    </a>
  );
};
