import { deleteApp, initializeApp } from 'firebase/app';
import {
  connectAuthEmulator,
  getAuth,
  getRedirectResult,
  GoogleAuthProvider,
  inMemoryPersistence,
  setPersistence,
  signInWithPopup,
  signInWithRedirect,
  updateCurrentUser,
  type Auth,
  type User,
  type UserCredential,
} from 'firebase/auth';
import { auth, authEmulatorUrl, firebaseConfig } from '../firebase';

// Las ventanas de Google viven en una instancia aparte de Firebase Auth: necesita cargar
// páginas de Google antes de abrirse, y así no retrasa el arranque de la app principal.
let popupAuth: Auth | null = null;

function newProvider(): GoogleAuthProvider {
  const provider = new GoogleAuthProvider();
  provider.setCustomParameters({ prompt: 'select_account' });
  return provider;
}

/** Deja lista la ventana de Google para que el navegador no la bloquee al pulsar el botón. */
export function prepareGoogleLogin(): Auth {
  if (!popupAuth) {
    popupAuth = getAuth(initializeApp(firebaseConfig, 'google-login'));
    if (authEmulatorUrl) connectAuthEmulator(popupAuth, authEmulatorUrl, { disableWarnings: true });
    void setPersistence(popupAuth, inMemoryPersistence);
  }
  return popupAuth;
}

/** Abre la ventana de Google sin iniciar sesión en la app principal. */
export function openGooglePopup(): Promise<UserCredential> {
  return signInWithPopup(prepareGoogleLogin(), newProvider());
}

async function adoptUser(user: User): Promise<void> {
  await updateCurrentUser(auth, user);
}

export async function loginWithPopup(): Promise<void> {
  const { user } = await openGooglePopup();
  await adoptUser(user);
}

export function loginWithRedirect(): Promise<void> {
  return signInWithRedirect(prepareGoogleLogin(), newProvider());
}

/** Recoge el resultado cuando se volvió de Google por redirección (respaldo si bloquean la ventana). */
export async function finishRedirectLogin(): Promise<void> {
  const result = await getRedirectResult(prepareGoogleLogin());
  if (result?.user) await adoptUser(result.user);
}

export function discardGoogleLogin(): void {
  if (popupAuth) void deleteApp(popupAuth.app);
  popupAuth = null;
}
