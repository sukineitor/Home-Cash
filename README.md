# Home Cash

Plataforma de juegos (Ludo Gold, Garra Gold, Bingo, Dados, Rueda y 5 minijuegos) hecha con React + Vite + TypeScript + Tailwind.

## Monedas

- **Oro:** se gana jugando partidas. Sirve para todos los juegos.
- **Créditos:** se cargan por el admin según el ID del jugador (1 sol = 10 créditos). Los pagos se hacen fuera de la app (Yape / WhatsApp). Los retiros también los gestiona el admin.

## Desarrollo

Requisitos: Node 20+ (o Bun).

```bash
npm install --legacy-peer-deps   # necesario por un conflicto de peer deps de esbuild/vite
npm run dev                      # http://localhost:3000
npm run build                    # genera dist/
npm run lint                     # typecheck (tsc --noEmit)
```

## Configuración de Firebase

Copia `.env.example` a `.env.local` y completa las variables `VITE_FIREBASE_*` y `VITE_ADMIN_EMAIL`. `.env.local` no se sube al repositorio.

Sin configuración, la app funciona en modo local (guardado en el navegador) y entra como invitado.

## Despliegue (Netlify)

El sitio está enlazado a la rama `main` de este repositorio. Cada push a `main` se publica solo.
`netlify.toml` define el comando de build (`npm install --legacy-peer-deps && npm run build`), la carpeta `dist` y la redirección de SPA.

Las variables `VITE_FIREBASE_*` y `VITE_ADMIN_EMAIL` se configuran en Netlify: Site configuration → Environment variables.

## Estructura

- `src/App.tsx`: navegación, sesión, monedas y pantallas principales.
- `src/components/`: cada juego y pantalla. Las vistas pesadas se cargan con `lazy`.
- `src/utils/miniOutcomes.ts`: resultados de los minijuegos (aleatorios, con ventaja de la casa, RTP aprox. 0.89–0.94).
- `src/utils/catalog.ts`: tableros, dados y diseños de fichas en venta.
- `public/game-art/`: ilustraciones de los juegos.
- `docs/ONLINE_FRIENDS_FIRESTORE.md`: plan de amigos en línea, invitaciones y matchmaking, para cuando se conecte Firestore.

## Pendiente

- Conexión a Firestore (amigos en línea, presencia, invitaciones, sincronización de movimientos).
- Los resultados de juego se generan en el navegador. Antes de cobrar dinero real deben moverse a un servidor.
- Los tipos de partida antiguos (Mines, Crash, Ruleta) se mantienen solo para mostrar el historial en el panel admin.
