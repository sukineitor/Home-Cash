# Plan pendiente: amigos y partidas en línea (requiere Firestore)

Esto se implementa al final, cuando la base de datos esté conectada.
Por ahora la app funciona sin Firestore (modo local).

## Requisitos del usuario
1. **Buscar partida en línea** solo con jugadores que estén conectados.
2. **Estado** de cada jugador: en línea / desconectado (presencia).
3. **Solicitud de amistad** que llega a una bandeja del otro jugador, para aceptar o rechazar.
4. **Invitar a amigos**: tú invitas a dos amigos, ellos aceptan, y la partida empieza
   con los cuatro lugares ocupados.
5. **Movimiento en tiempo real**: en el teléfono del rival las fichas deben avanzar
   casilla por casilla (nada de saltos/teletransporte), incluidas las capturas.

## Diseño sugerido
- `presence/{uid}`: `{ online: bool, lastSeen: timestamp }`, actualizado con
  `onDisconnect` y un latido cada 30 s. Solo se lee si son amigos.
- `friendRequests/{id}`: `{ from, to, status: 'pending'|'accepted'|'rejected', createdAt }`.
  El destinatario ve su bandeja con una consulta por `to == uid`.
- `friends/{uid}/list/{friendUid}`: lista de amigos (escritura solo vía solicitud aceptada).
- `invites/{id}`: `{ host, guests: [uid, uid], status, roomId }`.
  Cuando ambos invitados aceptan, se crea la `matchRoom` con los cuatro asientos.
- `matchRooms/{roomId}`: el estado de la partida (turno, fichas). Cada movimiento
  se escribe paso a paso (una casilla por actualización) para que el rival lo vea
  avanzar; el cliente anima los pasos recibidos en orden.
- Matchmaking: consultar `presence` donde `online == true` y excluir bloqueados.

## Reglas de seguridad a escribir
- Solo el dueño puede escribir su `presence`.
- Solo el destinatario puede aceptar/rechazar una solicitud; solo el remitente
  puede crearla, y no puede crear dos pendientes con la misma persona.
- Solo los participantes de una `matchRoom` pueden escribir en ella, y solo el
  jugador con el turno puede mover.

## Orden de trabajo cuando se conecte Firestore
1. Presencia (online/offline).
2. Solicitudes de amistad y bandeja.
3. Invitaciones a dos amigos y arranque de partida.
4. Movimiento paso a paso en tiempo real.
5. Reglas de seguridad y pruebas con dos cuentas.
