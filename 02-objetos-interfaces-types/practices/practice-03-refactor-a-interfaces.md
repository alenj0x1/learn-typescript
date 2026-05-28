# Práctica 03 — Refactor a interfaces

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-03-refactor-a-interfaces.md) · [Playground](../playground/practice-03/)

---

## Objetivo

Refactorizar tipos inline repetidos hacia contratos reutilizables.

## Enunciado

En `playground/practice-03/index.ts` encontrarás funciones con tipos inline repetidos. Refactoriza a interfaces compartidas:
- `Customer`
- `Invoice`
- `PaymentResult`

Mantén el comportamiento y evita duplicación.

## Criterio de éxito

- El archivo queda más legible
- No hay tipos inline repetidos en firmas principales
- Compila con `npm run check`

## Dónde entregar

- Solución escrita: [solutions/practice-03-refactor-a-interfaces.md](../solutions/practice-03-refactor-a-interfaces.md)
- Código: [playground/practice-03/](../playground/practice-03/)
