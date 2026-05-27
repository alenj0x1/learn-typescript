# Práctica 01 — Ventajas de TypeScript en backend

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Ejemplos](../examples/) · [Prácticas](.) · [Mi solución](../solutions/practice-01-ventajas-typescript.md)

---

## Objetivo

Demostrar que comprendes **por qué** TypeScript aporta valor en un entorno laboral con Node.js, no solo **qué** es.

---

## Enunciado

Imagina que trabajas en un equipo que mantiene una API REST en Node.js. Un compañero dice: *"TypeScript es solo JavaScript con más código; no aporta nada en runtime"*.

Escribe una respuesta de **150–250 palabras** que incluya:

1. Qué es TypeScript y en qué momento del ciclo de desarrollo actúa (compile-time vs runtime)
2. **Al menos tres ventajas concretas** para backend/Node.js (ej. detección temprana de errores, refactorings, autocompletado, documentación en código)
3. **Una limitación honesta** de TypeScript (algo que NO resuelve solo)
4. Por qué, a pesar de esa limitación, sigue valiendo la pena en proyectos profesionales

Usa tus propias palabras. Puedes incluir un ejemplo breve en código si ayuda, pero no es obligatorio.

---

## Criterio de éxito

El estudiante sabe que lo hizo bien cuando:
- Distingue claramente compile-time y runtime
- Menciona al menos 3 beneficios aplicables a Node/backend
- Reconoce al menos 1 limitación real (ej. no valida JSON externo en runtime)
- La respuesta es coherente y no copia textualmente el README

---

## Dónde entregar

| Tipo | Ubicación |
|------|-----------|
| Respuesta escrita | [solutions/practice-01-ventajas-typescript.md](../solutions/practice-01-ventajas-typescript.md) |

---

## Pistas

1. Piensa en un bug que hayas tenido (o podrías tener) en JS por tipos incorrectos.
2. La limitación más común: datos que vienen de fuera del programa (HTTP, archivos, BD).
