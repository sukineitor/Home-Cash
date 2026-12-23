// Inicio de sesión de la app Android.
// Google no permite su acceso dentro de una app web incrustada, así que la app abre
// /app-login en el navegador del teléfono y recibe la credencial de vuelta por un enlace
// homecash://. La credencial viaja cifrada con una clave que solo tiene la app que la pidió
// (ECDH P-256 + AES-GCM), de modo que otra app que capture el enlace no puede leerla.
export const APP_SITE = import.meta.env.VITE_APP_SITE || 'https://homecashs.netlify.app';
export const APP_PACKAGE = 'com.homecash.app';
const PENDING_KEY = 'homecash.login.pending';
const PENDING_MS = 10 * 60 * 1000;

export interface GoogleTokens {
  idToken: string | null;
  accessToken: string | null;
}

const EC = { name: 'ECDH', namedCurve: 'P-256' } as const;

function toB64(buf: ArrayBuffer | Uint8Array): string {
  let s = '';
  for (const b of new Uint8Array(buf as ArrayBuffer)) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromB64(text: string): Uint8Array<ArrayBuffer> {
  const s = atob(text.replace(/-/g, '+').replace(/_/g, '/'));
  const out = new Uint8Array(s.length);
  for (let i = 0; i < s.length; i++) out[i] = s.charCodeAt(i);
  return out;
}

async function sharedKey(priv: CryptoKey, pub: Uint8Array<ArrayBuffer>, use: KeyUsage): Promise<CryptoKey> {
  const peer = await crypto.subtle.importKey('raw', pub, EC, false, []);
  const bits = await crypto.subtle.deriveBits({ name: 'ECDH', public: peer }, priv, 256);
  const base = await crypto.subtle.importKey('raw', bits, 'HKDF', false, ['deriveKey']);
  return crypto.subtle.deriveKey(
    { name: 'HKDF', hash: 'SHA-256', salt: new Uint8Array(32), info: new TextEncoder().encode('homecash-login-v1') },
    base,
    { name: 'AES-GCM', length: 256 },
    false,
    [use]
  );
}

/** App: crea la clave de este intento y devuelve la dirección que hay que abrir en el navegador. */
export async function beginAppLogin(): Promise<string> {
  const pair = await crypto.subtle.generateKey(EC, true, ['deriveBits']);
  const jwk = await crypto.subtle.exportKey('jwk', pair.privateKey);
  // Android puede cerrar la app mientras se usa el navegador: la clave debe sobrevivir.
  localStorage.setItem(PENDING_KEY, JSON.stringify({ jwk, at: Date.now() }));
  const pub = await crypto.subtle.exportKey('raw', pair.publicKey);
  return `${APP_SITE}/app-login#k=${toB64(pub)}`;
}

/** Navegador: cifra la credencial para la app que la pidió. */
export async function sealForApp(tokens: GoogleTokens, appKey: string): Promise<string> {
  const pair = await crypto.subtle.generateKey(EC, false, ['deriveBits']);
  const key = await sharedKey(pair.privateKey, fromB64(appKey), 'encrypt');
  const iv = crypto.getRandomValues(new Uint8Array(12));
  const data = await crypto.subtle.encrypt(
    { name: 'AES-GCM', iv },
    key,
    new TextEncoder().encode(JSON.stringify(tokens))
  );
  const epk = await crypto.subtle.exportKey('raw', pair.publicKey);
  return `${toB64(epk)}.${toB64(iv)}.${toB64(data)}`;
}

/** App: abre la credencial recibida. Devuelve null si el enlace no es de un intento vigente. */
export async function openAppLogin(url: string): Promise<GoogleTokens | null> {
  const match = /^homecash:\/\/login\/?#?\??t=([\w-]+)\.([\w-]+)\.([\w-]+)$/.exec(url);
  const raw = localStorage.getItem(PENDING_KEY);
  if (!match || !raw) return null;
  const pending = JSON.parse(raw) as { jwk: JsonWebKey; at: number };
  if (Date.now() - pending.at > PENDING_MS) {
    localStorage.removeItem(PENDING_KEY);
    return null;
  }
  try {
    const priv = await crypto.subtle.importKey('jwk', pending.jwk, EC, false, ['deriveBits']);
    const key = await sharedKey(priv, fromB64(match[1]), 'decrypt');
    const plain = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: fromB64(match[2]) }, key, fromB64(match[3]));
    localStorage.removeItem(PENDING_KEY);
    return JSON.parse(new TextDecoder().decode(plain)) as GoogleTokens;
  } catch {
    return null;
  }
}

/** Enlace que abre exclusivamente nuestra app (Android lo dirige por el nombre del paquete). */
export function appReturnLink(sealed: string): string {
  return `intent://login?t=${sealed}#Intent;scheme=homecash;package=${APP_PACKAGE};end`;
}
