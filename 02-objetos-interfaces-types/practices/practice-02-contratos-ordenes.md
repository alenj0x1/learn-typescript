# Práctica 02 — Diseñar contratos de órdenes

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-02-contratos-ordenes.md) · [Playground](../playground/practice-02/)

---

## Objetivo

Diseñar contratos de dominio con `interface` y opcionalidad.

## Enunciado

En el playground (`practice-02/index.ts`) crea:
- `interface OrderItem` con `sku` y `qty`
- `interface Order` con `id`, `items`, `total`, `couponCode?`
- Función `calculateTotal(order: Order): number` que sume `qty * 10` por item

No uses `any`.

## Criterio de éxito

- Compila sin errores con `npm run check`
- La función retorna `number`
- Los contratos son claros y legibles

## Dónde entregar

- Solución escrita: [solutions/practice-02-contratos-ordenes.md](../solutions/practice-02-contratos-ordenes.md)
- Código: [playground/practice-02/](../playground/practice-02/)
