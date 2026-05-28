# Práctica 02 — Diseñar contratos de órdenes

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-02-contratos-ordenes.md) · [Playground](../playground/practice-02/)

---

## Objetivo

Diseñar contratos de dominio de órdenes con `interface`, opcionalidad y firmas de función claras.

---

## Contexto del problema

Tu servicio de checkout necesita calcular totales de órdenes. Si los contratos están mal definidos, el cálculo puede aceptar datos inválidos y devolver resultados inconsistentes.

## Enunciado

En el playground (`practice-02/index.ts`) crea y tipa correctamente:
- `interface OrderItem` con `sku` y `qty`
- `interface Order` con `id`, `items`, `total`, `couponCode?`
- Función `calculateTotal(order: Order): number` que sume `qty * 10` por item
- Función `applyCoupon(order: Order): number` que:
  - aplique 10% de descuento si `couponCode` tiene valor,
  - regrese el total final como `number`

Además, agrega dos objetos de prueba:
- una orden sin cupón,
- una orden con cupón.

Y registra resultados en `console.log` para ambos casos.

---

## Restricciones

- No usar `any`.
- No usar `as` para forzar tipos.
- Mantener `calculateTotal` y `applyCoupon` puras (sin mutar la orden original).

## Criterio de éxito

- Compila sin errores con `npm run check`
- Ambas funciones retornan `number`
- Los contratos son claros y legibles
- El descuento se aplica solo cuando corresponde
- El código es fácil de seguir para otra persona del equipo

## Dónde entregar

- Solución escrita: [solutions/practice-02-contratos-ordenes.md](../solutions/practice-02-contratos-ordenes.md)
- Código: [playground/practice-02/](../playground/practice-02/)

---

## Pistas (de menor a mayor ayuda)

1. Empieza por modelar primero `OrderItem`, luego úsalo en `Order`.
2. Si tienes `couponCode?`, comprueba su existencia antes de aplicar descuento.
3. Puedes calcular subtotal con `reduce` y luego derivar el total final.
