# Ejemplo 01 — JavaScript vs TypeScript

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](.) · [Prácticas](../practices/) · [Mis soluciones](../solutions/) · [Playground](../playground/)

---

## ¿Qué problema resuelve este ejemplo?

Muestra el mismo bug en JavaScript (falla silenciosamente o en runtime) y cómo TypeScript lo detecta **antes** de ejecutar el código — escenario típico en APIs de Node.js donde recibes datos de una base de datos o request.

---

## Escenario: calcular total de un pedido

Imagina un endpoint que recibe `price` y `quantity` y devuelve el total. En JS, si alguien envía `price` como string `"19.99"`, obtienes resultados incorrectos.

### Versión JavaScript

```javascript
function calculateOrderTotal(price, quantity) {
  return price * quantity;
}

// Casos que pasan sin aviso
console.log(calculateOrderTotal(19.99, 2));    // 39.98 ✓
console.log(calculateOrderTotal("19.99", 2));  // 39.98 (coerción implícita — frágil)
console.log(calculateOrderTotal("abc", 2));    // NaN — bug en producción
console.log(calculateOrderTotal(19.99));       // NaN — olvidaron quantity
```

JavaScript **no exige** que pases los argumentos correctos. Los errores aparecen cuando alguien usa la función mal.

### Versión TypeScript

```typescript
function calculateOrderTotal(price: number, quantity: number): number {
  return price * quantity;
}

calculateOrderTotal(19.99, 2);      // OK
calculateOrderTotal("19.99", 2);    // Error TS2345: string not assignable to number
calculateOrderTotal(19.99);         // Error TS2554: Expected 2 arguments, but got 1
```

TypeScript marca los errores **en el editor** al escribir o al ejecutar `tsc --noEmit`.

---

## ¿Qué NO hace TypeScript?

TypeScript **no valida datos que llegan de fuera** (HTTP body, JSON parseado) en runtime. Esto sigue siendo JS:

```typescript
function calculateOrderTotal(price: number, quantity: number): number {
  return price * quantity;
}

// Si haces cast forzado, TS confía en ti
const body = JSON.parse('{"price": "19.99", "quantity": 2}') as {
  price: number;
  quantity: number;
};
calculateOrderTotal(body.price, body.quantity); // TS OK — runtime puede fallar
```

En módulos posteriores aprenderás a tipar respuestas de API y validar en runtime. Por ahora, la lección es: **TS protege tu código interno; los datos externos necesitan validación adicional.**

---

## Variación: función con retorno incorrecto

```typescript
function getServerPort(): number {
  return "3000"; // Error TS2322: Type 'string' is not assignable to type 'number'
}
```

El compilador también verifica que lo que **devuelves** coincida con lo que **prometiste**.

---

## Resumen

| Sin TypeScript | Con TypeScript |
|----------------|----------------|
| Errores en runtime | Errores al escribir/compilar |
| Parámetros sin contrato | Contrato explícito en firma |
| Refactors arriesgados | El compilador guía cambios |
