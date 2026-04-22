# Security Policy

## Supported Versions

Se brinda soporte de seguridad a la version activa de `main`.

## Reporting a Vulnerability

Si encuentras una vulnerabilidad:

1. No abras un issue publico con detalles explotables.
2. Reporta por canal privado al mantenedor del repositorio.
3. Incluye:
   - Descripcion del problema
   - Impacto potencial
   - Pasos de reproduccion
   - Version/commit afectado

## Security Baseline

- Secretos fuera del codigo fuente (`.env`).
- Dependencias auditadas regularmente (`npm run audit`).
- Limites de tasa en autenticacion.
- Endurecimiento de cabeceras HTTP con `helmet`.
- Cookies de sesion con `httpOnly` y `sameSite`.

