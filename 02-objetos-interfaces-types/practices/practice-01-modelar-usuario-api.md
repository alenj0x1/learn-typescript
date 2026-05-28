# Práctica 01 — Modelar un usuario de API

## Navegación

← [Progreso general](../../PROGRESS.md) · [Módulo](../README.md) · [Prácticas](.) · [Mi solución](../solutions/practice-01-modelar-usuario-api.md)

---

## Objetivo

Definir un contrato de usuario claro y coherente para backend.

## Enunciado

Modela el tipo de un usuario para una API con estos requisitos:
- `id` (string, readonly)
- `email` (string)
- `role` (`"admin"` o `"member"`)
- `lastLoginAt` opcional (`string` ISO)

Entrega:
1. Una `interface` llamada `ApiUser`
2. Un ejemplo de objeto válido
3. Un ejemplo comentado de objeto inválido con una explicación breve

## Criterio de éxito

- Usas `readonly` correctamente
- Marcas opcionalidad correctamente
- Demuestras que comprendes restricciones de literales

## Dónde entregar

[solutions/practice-01-modelar-usuario-api.md](../solutions/practice-01-modelar-usuario-api.md)
