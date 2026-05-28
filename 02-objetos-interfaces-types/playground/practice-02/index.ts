// Práctica 02 — Contratos de órdenes
// Objetivo: modelar OrderItem y Order con interfaces claras.
// Recomendación: resuelve en este orden -> tipos, funciones, datos de prueba.

// TODO 1: Define `interface OrderItem` con:
// - sku: string
// - qty: number

// TODO 2: Define `interface Order` con:
// - id: string
// - items: OrderItem[]
// - total: number
// - couponCode?: string

// TODO 3: Implementa `calculateTotal(order)`:
// - Debe retornar number
// - Suma qty * 10 por cada item (precio fijo didáctico)

// TODO 4: Implementa `applyCoupon(order)`:
// - Si hay couponCode, aplica 10% de descuento al total calculado
// - Si no hay cupón, retorna el total normal

// TODO 5: Crea dos órdenes de prueba:
// - una sin cupón
// - una con cupón
// y muestra resultados con console.log para comparar.

export {};
