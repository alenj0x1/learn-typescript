# Práctica 04 — Componer tipos para respuestas

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-04-componer-tipos-respuestas.md) · [Playground](../playground/practice-04/)

---

## Objetivo

Aplicar `type aliases` con uniones e intersecciones para modelar respuestas API robustas y seguras al consumir.

---

## Contexto del problema

Debes integrar un servicio externo que siempre envía metadata (`requestId`, `timestamp`) pero puede responder con éxito o error. Necesitas un contrato que refleje ambos estados sin ambiguedad.

## Enunciado

En `playground/practice-04/index.ts` implementa:
- `type ApiMeta`
- `type Success<T>`
- `type Failure`
- `type ApiResponse<T>`
- Función `parseUserResponse(...)` que maneje correctamente ambos estados (`ok: true/false`)

Tareas adicionales:
1. Crea un `mockFailure` además del `mockSuccess`.
2. Ejecuta `parseUserResponse` con ambos mocks y registra la salida.
3. Asegura que el manejo use discriminación por `ok` (narrowing), no cast forzado.

---

## Restricciones

- No usar `any`.
- No usar `as ApiResponse<User>` para saltar el modelado.
- No duplicar propiedades de metadata entre `Success` y `Failure` (deben componerse).

## Criterio de éxito

- Tipos compuestos bien modelados
- Narrowing correcto por discriminante `ok`
- Compila sin errores
- `parseUserResponse` devuelve mensajes distintos para éxito y error
- Queda claro en código dónde se aplica composición (`&` y `|`)

## Dónde entregar

- Solución escrita: [solutions/practice-04-componer-tipos-respuestas.md](../solutions/practice-04-componer-tipos-respuestas.md)
- Código: [playground/practice-04/](../playground/practice-04/)

---

## Pistas (de menor a mayor ayuda)

1. Extrae primero metadata común y luego combínala con cada estado.
2. Usa `ok: true` y `ok: false` como discriminantes literales.
3. Si el `if (response.ok)` está bien tipado, TypeScript te deja acceder a `data`; en el `else`, a `error`.
