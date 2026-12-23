// La app Android inyecta window.Capacitor; en la web no existe.
interface CapacitorGlobal {
  isNativePlatform?: () => boolean;
}

export const isNativeApp = Boolean(
  (globalThis as unknown as { Capacitor?: CapacitorGlobal }).Capacitor?.isNativePlatform?.()
);
