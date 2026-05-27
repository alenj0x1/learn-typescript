# Práctica 02 — Anotar variables y funciones

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](../examples/) · [Prácticas](.) · [Mi solución](../solutions/practice-02-anotar-variables.md) · [Playground](../playground/practice-02/)

---

## Objetivo

Aplicar tipos primitivos y anotaciones en un mini-módulo de configuración de servidor — patrón real en Node.js.

---

## Enunciado

En [playground/practice-02/index.ts](../playground/practice-02/index.ts) encontrarás código incompleto con comentarios `TODO`.

Debes:

1. Anotar la variable `serverHost` (tipo `string`)
2. Anotar `maxRetries` como `number` con valor `3`
3. Completar la función `buildConnectionUrl` con tipos en parámetros y retorno:
   - `host: string`, `port: number` → retorna `string` con formato `http://{host}:{port}`
4. Completar `isValidPort` que recibe `port: number` y retorna `boolean` (`true` si port está entre 1 y 65535 inclusive)
5. El archivo debe pasar `npx tsc --noEmit` sin errores

---

## Criterio de éxito

El estudiante sabe que lo hizo bien cuando:
- `npx tsc --noEmit` no reporta errores en el playground del módulo
- `npx tsx practice-02/index.ts` imprime la URL y el resultado de validación de puerto
- No se usa `any` en ninguna parte

---

## Dónde entregar

| Tipo | Ubicación |
|------|-----------|
| Código | [playground/practice-02/](../playground/practice-02/) |
| Notas opcionales | [solutions/practice-02-anotar-variables.md](../solutions/practice-02-anotar-variables.md) |

---

## Pistas

1. Revisa [Ejemplo 02 — Tipos primitivos](../examples/ejemplo-02-tipos-primitivos.md) para `boolean`.
2. El retorno de `buildConnectionUrl` puede usar template literals: `` `http://${host}:${port}` ``
