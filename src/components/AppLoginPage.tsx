import React, { useEffect, useState } from 'react';
import { GoogleAuthProvider } from 'firebase/auth';
import { Crown } from 'lucide-react';
import { appReturnLink, sealForApp } from '../services/appLogin';
import { discardGoogleLogin, openGooglePopup, prepareGoogleLogin } from '../services/googleLogin';

// Página que abre la app Android en el navegador para entrar con Google y volver.
export const AppLoginPage: React.FC = () => {
  const [appKey] = useState(() => new URLSearchParams(window.location.hash.slice(1)).get('k') || '');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [link, setLink] = useState('');

  useEffect(() => {
    prepareGoogleLogin();
    return discardGoogleLogin;
  }, []);

  const login = async () => {
    setBusy(true);
    setError('');
    try {
      const credential = GoogleAuthProvider.credentialFromResult(await openGooglePopup());
      if (!credential) throw new Error('Google no devolvió la credencial');
      const back = appReturnLink(
        await sealForApp({ idToken: credential.idToken ?? null, accessToken: credential.accessToken ?? null }, appKey)
      );
      setLink(back);
      window.location.href = back;
    } catch (err) {
      const code = (err as { code?: string })?.code || (err as Error)?.message || '';
      if (code === 'auth/popup-blocked') setError('Tu navegador bloqueó la ventana de Google. Permite ventanas emergentes e intenta de nuevo.');
      else if (code !== 'auth/popup-closed-by-user' && code !== 'auth/cancelled-popup-request') setError(`No se pudo conectar con Google (${code.slice(0, 60)}). Intenta de nuevo.`);
    } finally {
      setBusy(false);
    }
  };

  const button =
    'flex min-h-[52px] w-full items-center justify-center rounded-2xl bg-white px-4 text-sm font-extrabold text-[#1f2937] shadow-[0_5px_0_#cbd5e1] active:translate-y-0.5 disabled:opacity-60 cursor-pointer';

  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="w-full max-w-[380px] rounded-[28px] border-2 border-[#ffd166]/80 bg-[#04041e]/95 p-6 text-center shadow-2xl">
        <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-b from-[#ffe89e] to-[#b8760b] text-[#2a1b00]">
          <Crown className="h-8 w-8" />
        </div>
        <h1 className="font-display text-2xl font-black text-[#ffd166]">HOME CASH</h1>
        {!appKey ? (
          <p className="mt-3 text-sm text-[#bfe0cd]">Abre esta página desde la app de Home Cash para iniciar sesión.</p>
        ) : link ? (
          <>
            <p className="mb-5 mt-3 text-sm text-[#bfe0cd]">¡Listo! Vuelve a la app para seguir jugando.</p>
            <a href={link} className={button}>Volver a la app</a>
          </>
        ) : (
          <>
            <p className="mb-5 mt-3 text-sm text-[#bfe0cd]">Entra con Google para continuar en la app de tu teléfono.</p>
            <button type="button" disabled={busy} onClick={login} className={button}>
              {busy ? 'Conectando…' : 'Continuar con Google'}
            </button>
          </>
        )}
        {error && <p className="mt-4 text-xs font-medium text-[#ff8a8a]">{error}</p>}
      </div>
    </div>
  );
};
