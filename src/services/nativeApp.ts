import { App as CapApp } from '@capacitor/app';
import { GoogleAuthProvider, signInWithCredential } from 'firebase/auth';
import { auth } from '../firebase';
import { APP_SITE, beginAppLogin, openAppLogin } from './appLogin';

export async function startNativeLogin(): Promise<void> {
  window.open(await beginAppLogin(), '_blank');
}

/** Escucha el regreso del navegador y el botón "atrás" del teléfono. */
export function initNativeApp(handlers: {
  onLogin: () => void;
  onLoginError: (code: string) => void;
  onUpdate: (url: string) => void;
}): () => void {
  let lastUrl = '';
  const handleUrl = async (url: string) => {
    if (!url.startsWith('homecash://login') || url === lastUrl) return;
    lastUrl = url;
    const tokens = await openAppLogin(url);
    if (!tokens) {
      if (!auth.currentUser) handlers.onLoginError('enlace vencido');
      return;
    }
    try {
      await signInWithCredential(auth, GoogleAuthProvider.credential(tokens.idToken, tokens.accessToken));
      handlers.onLogin();
    } catch (err) {
      handlers.onLoginError((err as { code?: string })?.code || 'sin detalle');
    }
  };
  let lastCheck = 0;
  const checkUpdate = async () => {
    if (Date.now() - lastCheck < 30 * 60 * 1000) return;
    lastCheck = Date.now();
    const url = await findAppUpdate();
    if (url) handlers.onUpdate(url);
  };
  void checkUpdate();
  const subs = [
    CapApp.addListener('appStateChange', ({ isActive }) => {
      if (isActive) void checkUpdate();
    }),
    CapApp.addListener('appUrlOpen', ({ url }) => void handleUrl(url)),
    CapApp.addListener('backButton', ({ canGoBack }) => {
      if (canGoBack) window.history.back();
      else void CapApp.minimizeApp();
    }),
  ];
  void CapApp.getLaunchUrl().then((r) => (r?.url ? handleUrl(r.url) : undefined));
  return () => subs.forEach((s) => void s.then((h) => h.remove()));
}

/** Devuelve la dirección de descarga si hay una versión más nueva de la app. */
async function findAppUpdate(): Promise<string | null> {
  try {
    const [info, res] = await Promise.all([
      CapApp.getInfo(),
      fetch(`${APP_SITE}/app/version.json`, { cache: 'no-store' }),
    ]);
    if (!res.ok) return null;
    const latest = (await res.json()) as { build: number };
    return Number(latest.build) > Number(info.build) ? `${APP_SITE}/app/home-cash.apk` : null;
  } catch {
    return null;
  }
}
