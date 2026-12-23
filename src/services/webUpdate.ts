// La web agregada a la pantalla de inicio puede quedar días abierta en segundo plano con una
// versión vieja. Al volver a ella se compara el archivo principal con el publicado.
const TRIED_KEY = 'homecash.web.recargada';
const CHECK_EVERY_MS = 60 * 1000;
const ENTRY = /<script[^>]+type="module"[^>]+src="([^"]+)"/;

export function watchWebUpdate(onNewVersion: () => void): () => void {
  const current = document.querySelector<HTMLScriptElement>('script[type="module"][src]')?.getAttribute('src');
  let lastCheck = Date.now();
  const check = async () => {
    if (document.visibilityState !== 'visible' || Date.now() - lastCheck < CHECK_EVERY_MS) return;
    lastCheck = Date.now();
    try {
      const res = await fetch('/', { cache: 'no-store' });
      const latest = res.ok ? ENTRY.exec(await res.text())?.[1] : undefined;
      if (!latest || !current || latest === current) return;
      // Un solo intento por versión, para no recargar en bucle si algo guarda la página vieja.
      if (sessionStorage.getItem(TRIED_KEY) === latest) return;
      sessionStorage.setItem(TRIED_KEY, latest);
      onNewVersion();
    } catch {
      // Sin conexión: se vuelve a mirar la próxima vez.
    }
  };
  document.addEventListener('visibilitychange', check);
  return () => document.removeEventListener('visibilitychange', check);
}
