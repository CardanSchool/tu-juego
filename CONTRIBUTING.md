# Proponer una mejora

Tu juego es de código abierto y se puede mejorar con un *pull request*. Si no lo has hecho nunca, pega en tu
asistente «Quiero proponer una mejora a Tu juego»: `AGENTS.md` le dice cómo prepararlo contigo, paso a paso, sin
enviar nada sin tu OK.

## Qué se acepta

- **Arreglos:** algo que no funciona o que sale mal (cartas que se descuadran, un navegador donde falla). Cuenta cómo pasó.
- **Mejoras del juego** que quepan en el archivo: modo de dos jugadores, niveles, sonidos que se puedan quitar, más
  accesibilidad.
- **Textos más claros** en `AGENTS.md` o en el README, y casos que las instrucciones no prevén.

## Qué no

- Cambios que rompan el contrato del archivo (el bloque `JUEGO`, los 16 KB, el pie) o que hagan que cargue algo de
  internet.
- Dependencias: ni en el juego ni en los tests.
- Datos de nadie en el ejemplo.

## Cómo

1. Una copia del repo en tu cuenta (*fork*) y una rama con un nombre que diga el cambio.
2. El cambio y, antes de enviarlo, `npm test` (sin dependencias, Node 18 o superior).
3. El *pull request*, con qué cambia y por qué.

Los revisa Cardan School. Un fallo de seguridad no va en un *pull request* ni en un issue: mira `SECURITY.md`.
