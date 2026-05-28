# Práctica 04 — Componer tipos para respuestas

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-04-componer-tipos-respuestas.md) · [Playground](../playground/practice-04/)

---

## Objetivo

Aplicar `type aliases` con uniones e intersecciones para respuestas de API.

## Enunciado

En `playground/practice-04/index.ts` implementa:
- `type ApiMeta`
- `type Success<T>`
- `type Failure`
- `type ApiResponse<T>`
- Función `parseUserResponse(...)` que maneje correctamente ambos estados (`ok: true/false`)

## Criterio de éxito

- Tipos compuestos bien modelados
- Narrowing correcto por discriminante `ok`
- Compila sin errores

## Dónde entregar

- Solución escrita: [solutions/practice-04-componer-tipos-respuestas.md](../solutions/practice-04-componer-tipos-respuestas.md)
- Código: [playground/practice-04/](../playground/practice-04/)
