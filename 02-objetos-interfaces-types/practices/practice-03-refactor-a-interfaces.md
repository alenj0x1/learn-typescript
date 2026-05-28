# Práctica 03 — Refactor a interfaces

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-03-refactor-a-interfaces.md) · [Playground](../playground/practice-03/)

---

## Objetivo

Refactorizar tipos inline repetidos hacia contratos reutilizables para mejorar mantenibilidad y legibilidad.

---

## Contexto del problema

Recibiste un archivo funcional pero con contratos repetidos en varias firmas. Hoy compila, pero al cambiar el modelo de cliente o factura, tocarás muchos puntos y subirás riesgo de regresiones.

## Enunciado

En `playground/practice-03/index.ts` encontrarás funciones con tipos inline repetidos. Refactoriza a interfaces compartidas:
- `Customer`
- `Invoice`
- `PaymentResult`

Tareas obligatorias:
1. Extrae interfaces con nombres semánticos.
2. Reemplaza tipos inline de firmas por esas interfaces.
3. Mantén exactamente el mismo comportamiento runtime (mismos logs y forma de datos).
4. Añade un comentario corto explicando por qué el refactor mejora el mantenimiento.

---

## Restricciones

- No usar `any`.
- No cambiar nombres de funciones existentes.
- No romper el contrato de salida de `buildInvoice` ni `processPayment`.

## Criterio de éxito

- El archivo queda más legible
- No hay tipos inline repetidos en firmas principales
- Compila con `npm run check`
- Se conserva la salida esperada por `console.log`
- Las interfaces representan correctamente el dominio

## Dónde entregar

- Solución escrita: [solutions/practice-03-refactor-a-interfaces.md](../solutions/practice-03-refactor-a-interfaces.md)
- Código: [playground/practice-03/](../playground/practice-03/)

---

## Pistas (de menor a mayor ayuda)

1. Busca estructuras repetidas antes de escribir interfaces.
2. `Invoice` puede reutilizar `Customer` en vez de copiar sus campos.
3. Si un resultado tiene estado fijo (`ok: true`), puedes representarlo con un literal.
