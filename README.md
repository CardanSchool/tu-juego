# Tu juego

Un juego de parejas (memory) con las cartas que quieras, hecho por tu asistente en un par de minutos. Eliges un tema
(tu trabajo, algo que estés aprendiendo, la Navidad) y tu asistente escribe las cartas: dos iguales o dos que van
juntas, como una palabra y su definición. Te da un solo archivo que se juega en el móvil y en el ordenador.

Es el **día 8 del calendario de adviento de [Cardan School](https://www.cardanschool.com/adviento?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026)**.

## Cómo se usa

Pega esto en tu asistente (Claude, ChatGPT, Claude Code, Codex…):

> Haz mi juego de parejas siguiendo github.com/CardanSchool/tu-juego

Te hace dos preguntas, el tema y cómo son las parejas, y te da tu juego. Si tu asistente enseña páginas en el chat,
juegas ahí mismo; si trabaja en tu ordenador, te lo deja en una carpeta `mi-juego`.

Para ver cómo es sin preguntas, abre [`juego.html`](juego.html) en tu navegador: trae un juego de ejemplo, «Palabras
de la IA».

## Qué hay

| Archivo | Qué es |
|---|---|
| `AGENTS.md` | Las instrucciones que sigue tu asistente |
| `juego.html` | El juego, con unas cartas de ejemplo. Tu asistente solo cambia el bloque `JUEGO` |
| `test/` | Los tests: `npm test`, sin dependencias (Node 18 o superior) |

## Tu privacidad

El juego no carga nada de internet ni envía nada. Tu récord se guarda solo en tu navegador.

Las cartas, sin datos de nadie: tu asistente no pone nombres ni datos de otras personas sin su permiso (de un niño,
como mucho su nombre de pila), ni personajes o marcas de otros, ni claves que encuentre en tus notas.

## Para ir más lejos

Aquí tu asistente lee unas instrucciones de GitHub y te deja tu juego hecho, en el chat o en una carpeta de tu
ordenador. Que un agente trabaje así en tu ordenador (que lea y escriba en tus carpetas, que te conozca y que solo
toque lo que le dejas) se ve en **Agentes en Local**, uno de los cuatro cursos del **AI Product Engineer Path** de
Cardan School: trabaja con agentes, define productos agénticos y llévalos a producción. 4 cursos, 2 libros y unas
100 horas.

[📄 Descárgate el temario del AI Product Engineer Path](https://www.cardanschool.com/es/full-path-landing?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026#temario)

**¿Dónde aprendo a darle a un agente instrucciones que siga siempre igual?**
En Agentes en Local: qué herramientas tiene un agente para leer y escribir en tus carpetas, cómo hacer que te
conozca, las *skills* (instrucciones que le das una vez y usa siempre) y los permisos para que solo toque lo que le
dejas. El temario está en
[www.cardanschool.com/es/full-path-landing](https://www.cardanschool.com/es/full-path-landing?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026#temario).

## Mejóralo tú

Es de código abierto. Pega en tu asistente «Quiero proponer una mejora a Tu juego» y te ayuda a preparar el *pull
request* paso a paso, sin enviar nada sin tu OK. Ideas: modo de dos jugadores, niveles, sonidos. Lo que se acepta,
en [`CONTRIBUTING.md`](CONTRIBUTING.md).

## Más herramientas de Cardan School

- [Builder Recap](https://github.com/CardanSchool/builder-recap): tu año construyendo con IA, en tarjetas para
  compartir.
- [Platón](https://github.com/CardanSchool/platon): tu prioridad del trimestre, revisada cada viernes con tu
  asistente de IA.
- [Tus primeras evals](https://github.com/CardanSchool/tus-primeras-evals): saber si tu prompt funciona, y no a
  ojo.
- [ai-advent](https://github.com/CardanSchool/ai-advent): el calendario de adviento de tu producto, montado por tu
  asistente.
- [El calendario de adviento de Cardan School](https://www.cardanschool.com/adviento?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026):
  Tu juego es el día 8. Cada día, una herramienta nueva en www.cardanschool.com/adviento.

## Licencia

Licencia [MIT](LICENSE). Hecho por [Cardan School](https://www.cardanschool.com/es?utm_source=tu-juego&utm_medium=readme&utm_campaign=adviento-2026) · YOUR AI-NATIVE SCHOOL.
