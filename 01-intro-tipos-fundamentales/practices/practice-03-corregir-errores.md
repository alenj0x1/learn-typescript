# Práctica 03 — Corregir errores de tipos

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](../examples/) · [Prácticas](.) · [Mi solución](../solutions/practice-03-corregir-errores.md) · [Playground](../playground/practice-03/)

---

## Objetivo

Leer mensajes de error de TypeScript y corregir código roto **sin usar `any`**.

---

## Enunciado

El archivo [playground/practice-03/index.ts](../playground/practice-03/index.ts) tiene **5 errores de tipos** intencionales marcados con comentarios `// BUG`.

Tu tarea:

1. Ejecuta `npx tsc --noEmit` y lee cada error
2. Corrige los 5 bugs manteniendo la intención original del código
3. En [solutions/practice-03-corregir-errores.md](../solutions/practice-03-corregir-errores.md), escribe **una línea por bug** explicando qué estaba mal y cómo lo corregiste

**Restricciones:**
- No uses `any`
- No elimines funcionalidad — solo corrige tipos
- Puedes usar `string | null` donde haga falta

---

## Criterio de éxito

El estudiante sabe que lo hizo bien cuando:
- `npx tsc --noEmit` pasa sin errores
- `npx tsx practice-03/index.ts` ejecuta e imprime los logs esperados
- Las 5 explicaciones en solutions/ son correctas y específicas

---

## Dónde entregar

| Tipo | Ubicación |
|------|-----------|
| Código corregido | [playground/practice-03/](../playground/practice-03/) |
| Explicaciones | [solutions/practice-03-corregir-errores.md](../solutions/practice-03-corregir-errores.md) |

---

## Pistas

1. Algunos errores son parámetros sin tipo; otros son asignaciones incompatibles.
2. Lee el código de salida esperado en los `console.log` del final del archivo.
