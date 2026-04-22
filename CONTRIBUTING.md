# Contributing Guide

Gracias por contribuir.

## Flujo recomendado

1. Haz fork o crea rama nueva desde `main`.
2. Mantiene cambios pequenos y enfocados.
3. Agrega/actualiza documentacion si cambia comportamiento.
4. Ejecuta pruebas manuales basicas de auth y posts.
5. Abre PR con descripcion clara del cambio.

## Estilo de commits

Usar mensajes tipo Conventional Commits:

- `feat:`
- `fix:`
- `docs:`
- `chore:`
- `refactor:`

## Checklist antes de PR

- [ ] El proyecto inicia (`npm run dev` o `docker compose up`).
- [ ] No se subieron secretos (`.env`, tokens, credenciales).
- [ ] Se reviso seguridad minima (`npm run audit`).
- [ ] README actualizado si aplica.

