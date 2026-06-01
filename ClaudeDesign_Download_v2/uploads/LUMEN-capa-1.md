# LUMEN — Capa 1: La Herramienta
### Academic Knowledge Manager + Research Assistant
#### Documento de Definición Estratégica y Conceptual · v3.0

> *Este documento define qué es la Capa 1 de Lumen, por qué existe cada componente, y cómo se relacionan entre sí. No es una especificación técnica ni un roadmap de features — es la descripción del modelo mental que el producto debe materializar.*

---

## El Problema que Resuelve la Capa 1

El investigador académico construye conocimiento de forma continua — lee, anota, conecta, escribe, revisa, descarta, retoma. Ese proceso tiene una propiedad fundamental: **el valor no está en las piezas individuales sino en las conexiones entre ellas**. Un paper leído a medias, una hipótesis anotada en un margen, una contradicción identificada entre dos fuentes — esos fragmentos valen poco solos. Valen mucho cuando están conectados al contexto que los hace significativos.

El problema es que ese contexto vive en la cabeza del investigador, no en ninguna herramienta. Las herramientas actuales capturan fragmentos: Zotero guarda las referencias, Obsidian guarda las notas, Overleaf guarda el texto del paper, el navegador guarda las pestañas abiertas. Ninguna guarda el razonamiento que conecta todo eso. Cuando el investigador cierra la sesión, ese razonamiento desaparece. Cuando retoma el paper seis meses después, empieza desde cero.

Dos casos de usuario lo ilustran con precisión:

**Anelis** no apagaba el computador para no perder el contexto acumulado en pestañas abiertas. No era un hábito irracional — era la única solución disponible para un problema de arquitectura. El contexto que necesitaba no tenía dónde vivir excepto en la memoria RAM de su máquina.

**Roberto León** abandonó líneas de investigación completas por no poder reconstruir la cadena de fuentes y razonamiento que las motivaba. No fue falta de rigor — fue la consecuencia lógica de un sistema donde el conocimiento construido durante un proyecto no sobrevive al proyecto.

Lumen Capa 1 resuelve exactamente eso: **hace que el conocimiento que el investigador construye durante su carrera se acumule en un lugar que le pertenece**, sea consultable, y esté disponible como contexto activo cuando escribe.

---

## La Arquitectura Conceptual

Lumen Capa 1 tiene tres componentes inseparables:

1. **La Librería Personal** — donde viven todas las fuentes del investigador.
2. **El AKM reducido** — donde el investigador declara sus líneas de investigación e hipótesis activas.
3. **El Research Assistant** — el entorno de trabajo activo sobre un paper específico.

Los tres componentes no son módulos alternativos — son capas que se alimentan mutuamente. La librería provee las fuentes. El AKM provee la dirección intelectual. El Research Assistant es donde ambas se materializan en un paper concreto, con **LUMEN.md** como el pegamento que los mantiene coherentes.

**El investigador navega Lumen en dos modos:** la vista de librería y AKM — donde organiza su conocimiento acumulado — y la vista de Research Assistant — donde trabaja un paper específico. Son espacios distintos con propósitos distintos.

---

## Almacenamiento Local — La Filosofía Local-First

Lumen funciona como una aplicación de escritorio local (Electron). Al instalarlo, el investigador elige una carpeta en su sistema de archivos donde Lumen construirá su infraestructura. Todo vive en esa carpeta — no en servidores externos, no en la nube por defecto.

```
/LumenWorkspace/               ← carpeta elegida por el investigador
│
├── /library/                  ← la librería personal
│   ├── /papers/               ← PDFs académicos
│   ├── /web/                  ← capturas HTML estáticas
│   ├── /code/                 ← scripts, notebooks
│   ├── /datasets/             ← CSV, Excel, datos
│   └── library.db             ← SQLite con metadatos y embeddings
│
├── /papers/                   ← zona de trabajo por paper
│   ├── /mi-paper-1/
│   │   ├── LUMEN.md
│   │   ├── SOURCES.md
│   │   ├── CONCEPTS.md
│   │   ├── PRIVATE/
│   │   └── paper.tex
│   └── /mi-paper-2/
│       └── ...
│
└── /akm/                      ← líneas de investigación e hipótesis
    └── akm.db                 ← SQLite con el grafo reducido
```

Esta estructura tiene dos propiedades que generan confianza en el investigador:

**Es completamente legible fuera de Lumen.** Si el investigador abre la carpeta en el explorador de archivos, ve sus papers, sus archivos, sus markdown. No hay lock-in opaco.

**El respaldo es trivial.** Es una carpeta normal en el sistema de archivos. Se puede sincronizar con Dropbox, Git, o cualquier sistema que el investigador ya use. Lumen no necesita construir infraestructura de respaldo propia — solo necesita que la carpeta sea portable.

---

## La Librería Personal

La librería es el repositorio unificado de todas las fuentes del investigador. Su diseño responde a un principio único: **mínima fricción para ingestar, máxima capacidad para consultar**.

### Organización: Plana y Tipada Automáticamente

La librería no tiene carpetas manuales. El investigador no organiza — simplemente ingesta. El sistema clasifica cada fuente automáticamente por su tipo en el momento de ingesta, y extrae sus metadatos sin intervención manual.

| Tipo | Ejemplos | Metadatos extraídos automáticamente |
|---|---|---|
| **Paper** | PDF académico, preprint | DOI, autores, año, abstract, licencia, repositorio de origen |
| **Web** | URL capturada, HTML estático | URL, fecha de captura, título, dominio |
| **Nota** | Texto propio del investigador | Fecha de creación, papers asociados |
| **Código** | Python, R, Jupyter Notebook | Lenguaje, repositorio, descripción |
| **Dataset** | CSV, Excel, datos estructurados | Formato, fuente, descripción |

La estructura emerge de los metadatos y las asociaciones — no de carpetas que el investigador deba mantener. Una fuente ingresada en 2023 para un paper sobre metodología aparece como contexto relevante en un paper de 2025 que usa la misma metodología, sin que el investigador haya hecho nada explícito para lograrlo.

### El Navegador Chromium — La Puerta de Entrada

El Chromium integrado no es parte del Research Assistant — es parte de la librería. Es la interfaz por la que el investigador accede a internet sin salir de Lumen, y el mecanismo principal por el que las fuentes externas entran a la librería.

El Chromium es intencionalmente sencillo: suficiente para navegar Google Scholar, arXiv, PubMed y repositorios institucionales, y capturar lo que el investigador encuentra con mínima fricción. Cuando encuentra una fuente relevante, la captura con un clic — el sistema extrae metadatos automáticamente y la fuente queda disponible en la librería.

Las fuentes siempre van primero a la librería global. La asociación a un paper específico ocurre desde el paper, no desde la fuente — esta separación evita confusión sobre qué pertenece a qué.

### El Componente PRIVATE

Cuando el investigador trabaja con contenido bajo paywall, no almacena el PDF completo — extrae citas acotadas y anotaciones propias, que sí le pertenecen. El documento completo nunca entra al sistema.

PRIVATE resuelve la zona gris legal del contenido restringido: Lumen es una herramienta de productividad personal, no una plataforma de redistribución de contenido con copyright. Las anotaciones extraídas se almacenan encriptadas localmente, separadas del resto de la librería.

---

## El AKM Reducido — Líneas de Investigación e Hipótesis

El AKM en la Capa 1 no es el grafo de conocimiento completo que Lumen puede llegar a ser — es su núcleo esencial: el espacio donde el investigador declara explícitamente la dirección intelectual de su trabajo y las proposiciones que está explorando.

**El investigador declara líneas e hipótesis — el sistema no las infiere.** Estas son decisiones intelectuales de alto nivel que el investigador conoce mejor que cualquier algoritmo. La fricción de declararlas es baja; el beneficio de tenerlas registradas es alto.

### Líneas de Investigación

Una línea de investigación es una dirección intelectual de largo plazo — una pregunta abierta que puede producir múltiples papers a lo largo del tiempo.

Cada línea tiene:
- Una **pregunta orientadora** que define su dirección.
- Un **estado**: activa / suspendida / cerrada.
- Un **hilo narrativo**: texto libre donde el investigador documenta hacia dónde va esta exploración, qué ha aprendido, qué queda por resolver. Es lo que permite retomar una línea suspendida sin empezar desde cero — la solución directa al problema de Roberto León.
- Los **papers** que materializan trabajo concreto en esta dirección.
- Las **hipótesis** exploradas dentro de ella.

### Hipótesis

Una hipótesis es una proposición falsable sobre una relación en el dominio del investigador. Su valor no está solo en las hipótesis activas — está también en el registro de las refutadas.

Cada hipótesis tiene:
- Una **descripción** de la proposición.
- Un **estado**: activa / en revisión / refutada / suspendida.
- Para las hipótesis **refutadas**: una justificación obligatoria — qué fuente o argumento la contradijo y por qué. Una hipótesis refutada con su justificación es conocimiento negativo real: le dice al investigador y al asistente que ese camino ya fue explorado. Hoy ese conocimiento desaparece porque las revistas no publican resultados negativos y los investigadores no tienen dónde registrarlos. El AKM es ese lugar.
- La **línea de investigación** a la que pertenece.

---

## El Research Assistant — La Zona de Trabajo por Paper

El Research Assistant es el entorno donde la investigación se materializa en un paper. Existe al trabajar un paper específico — no es una vista permanente de Lumen sino el modo de trabajo activo.

### La Interfaz

```
┌─────────────────┬─────────────────────┬─────────────┐
│ ZONA DE TRABAJO │   EDITOR LaTeX      │  ASISTENTE  │
│                 │                     │     IA      │
│ LUMEN.md   ●   │  escritura .tex     │             │
│ SOURCES.md      │  ──────────────     │  chat con   │
│ CONCEPTS.md     │  compilación        │  contexto   │
│ ─────────────   │  ──────────────     │  del paper  │
│                 │  preview PDF        │             │
│ fuentes activas │                     │  + librería │
│ del paper       │                     │  opcional   │
└─────────────────┴─────────────────────┴─────────────┘
```

**Panel izquierdo — Zona de trabajo:** Los archivos de contexto del paper (LUMEN.md, SOURCES.md, CONCEPTS.md) y las fuentes activas asociadas. El investigador arrastra fuentes desde la librería global a este panel para vincularlas al paper activo. La librería y el Chromium existen en una vista separada de Lumen — al vincular una fuente, el investigador la jala desde allí hacia la zona de trabajo del paper.

**Panel central — Editor LaTeX:** El corazón del Research Assistant. Editor con compilador integrado y preview del PDF resultante. El investigador escribe LaTeX directamente en Lumen sin salir a Overleaf. CC BY como licencia por defecto en todo paper generado — el camino de menor fricción es el camino abierto.

**Panel derecho — Asistente de IA:** Chat clásico conectado via API key al modelo LLM que el investigador elija (Claude, GPT, Llama, Mistral, o cualquier modelo accesible via API). Opera con el contexto del paper activo como contexto primario, con acceso opcional a la librería personal para consultas más amplias.

### La Estructura de Archivos por Paper

```
/papers/mi-paper/
├── LUMEN.md       ← contexto vivo del paper, siempre cargado por el asistente
├── SOURCES.md     ← detalle profundo de fuentes, carga contextual
├── CONCEPTS.md    ← líneas e hipótesis vinculadas, carga contextual
├── PRIVATE/       ← citas de contenido bajo paywall, encriptado
└── paper.tex      ← el paper en sí
```

Esta separación en archivos distintos resuelve un problema de escalabilidad: un paper con muchas fuentes y un argumento desarrollado puede tener mucho contexto acumulado. El asistente no necesita cargar todo simultáneamente — carga LUMEN.md siempre, y SOURCES.md o CONCEPTS.md según lo que el investigador esté haciendo en ese momento.

---

## LUMEN.md — La Innovación Central

### La Inspiración

Claude Code introdujo la arquitectura de `CLAUDE.md`: un archivo de contexto persistente que el modelo lee antes de actuar sobre un repositorio de código. El resultado es un asistente que siempre sabe en qué proyecto está trabajando, qué decisiones se tomaron antes, y cuál es el estado actual — sin que el desarrollador tenga que reexplicar nada.

Lumen adapta esa lógica al flujo de investigación académica.

### Qué es LUMEN.md

Cada paper activo en Lumen tiene su propio `LUMEN.md` — un archivo de contexto vivo que el sistema genera y actualiza automáticamente. **El investigador nunca lo edita directamente.** LUMEN.md se adapta y actualiza en reacción a los avances del investigador: fuentes que asocia, hipótesis que vincula, contenido que escribe en el editor LaTeX.

El asistente lee LUMEN.md antes de cada interacción. El resultado es un asistente que siempre opera con contexto completo del paper activo, sin que el investigador tenga que reexplicar nada — ni entre sesiones, ni entre días.

### Los Inputs que Actualizan LUMEN.md Automáticamente

- **Fuentes asociadas** desde la librería global — actualiza FUENTES ACTIVAS.
- **Líneas e hipótesis vinculadas** desde el AKM — actualiza las secciones correspondientes.
- **Contenido escrito en el editor LaTeX** — el sistema infiere descripciones breves por sección y actualiza el ÍNDICE DEL PAPER.
- **Cambios de estado de hipótesis** — una hipótesis refutada se refleja inmediatamente.
- **Tiempo** — fecha de última actualización siempre visible.

### Estructura

```markdown
# LUMEN.md — [Título del paper]

## ESTADO
- Estado: [Borrador / En revisión / Enviado / Publicado]
- Creado: [fecha automática]
- Última actualización: [fecha automática]

## LÍNEAS DE INVESTIGACIÓN
- [Línea A]
- [Línea B]

## HIPÓTESIS
- H1: [descripción] — estado: [activa / en revisión / refutada / suspendida]
- H2: [descripción] — estado: [refutada] — motivo: [justificación]

## FUENTES ACTIVAS
- [Paper X]   — tipo: paper   — relevancia: alta
- [URL Y]     — tipo: web     — capturada: [fecha]
- [Script Z]  — tipo: código  — lenguaje: Python

## ÍNDICE DEL PAPER
- Introducción:  [completada]  — establece el problema de fragmentación del flujo investigador
- Metodología:   [en progreso] — diseño de estudio mixto, entrevistas + análisis bibliométrico
- Resultados:    [pendiente]
- Discusión:     [pendiente]
- Conclusiones:  [pendiente]

## ALERTAS
- [generadas automáticamente por el sistema]
```

El **ÍNDICE DEL PAPER** es el componente que convierte LUMEN.md en contexto rico: el asistente no solo sabe qué fuentes e hipótesis están vinculadas, sino qué dice el paper hasta ahora en cada sección. Cuando el investigador retoma el trabajo después de una semana, el asistente ya sabe dónde estaba. Las descripciones breves las genera el sistema a partir del contenido LaTeX — el investigador nunca las escribe manualmente.

Las **ALERTAS** son donde el sistema aporta inteligencia real: fuentes en la librería semánticamente relacionadas al paper pero no asociadas, hipótesis vinculadas a una línea pero no al paper activo, secciones sin fuentes de respaldo, hipótesis refutadas usadas en el argumento.

---

## SOURCES.md — El Detalle Profundo de las Fuentes

SOURCES.md contiene el detalle completo de cada fuente asociada al paper: resúmenes, anotaciones del investigador, fragmentos clave extraídos, notas de síntesis propias. Se carga cuando el investigador trabaja con fuentes — busca una cita, pide síntesis, compara argumentos entre papers.

Vive separado de LUMEN.md porque puede crecer significativamente en papers con bibliografía extensa. El asistente lo carga selectivamente, no en todas las interacciones.

---

## CONCEPTS.md — El Puente con el AKM

CONCEPTS.md contiene las líneas de investigación e hipótesis vinculadas al paper, con su historial y estado actual. Es el puente entre el conocimiento global del investigador en el AKM y el trabajo local en un paper específico.

Se carga cuando el investigador trabaja el argumento del paper — estructura secciones, desarrolla la discusión, necesita coherencia con trabajo anterior. El asistente lo carga cuando la naturaleza de la consulta lo requiere, no en todas las interacciones.

---

## El Asistente de IA

El asistente opera en modo chat clásico, conectado via API key al modelo LLM que el investigador configure. Lumen es LLM-agnóstico por decisión de diseño — el investigador elige su modelo (Claude, GPT, Llama, Mistral, u otro accesible via API).

**Contexto primario:** LUMEN.md del paper activo — siempre presente en cada interacción.

**Contexto extendido — carga selectiva según la naturaleza de la interacción:**
- SOURCES.md cuando el investigador trabaja con fuentes o pide síntesis.
- CONCEPTS.md cuando el investigador trabaja el argumento o necesita coherencia con trabajo anterior.
- La librería personal completa para consultas más amplias — activado explícitamente por el investigador.

Las tareas del asistente se organizan en cuatro categorías:

**Verificación:** consistencia de citas en el texto con fuentes vinculadas, afirmaciones sin respaldo, hipótesis refutadas usadas como soporte en el argumento, secciones completadas que dependen de hipótesis en tensión.

**Generación:** LaTeX complejo (tablas, entornos matemáticos, figuras, referencias cruzadas), borradores de secciones basados en hipótesis activas y fuentes vinculadas.

**Extracción:** argumento central de una fuente, metodología empleada, limitaciones declaradas por los autores, cómo una fuente específica define un concepto relevante al paper.

**Síntesis y comparación:** cómo dos fuentes abordan el mismo problema y dónde divergen, qué dice el corpus completo del investigador sobre una hipótesis, qué fuentes de la librería son relevantes para la sección en progreso.

---

## El Flujo de Trabajo Real

Un investigador que usa Lumen trabaja así:

**Declara su dirección.** En el AKM, crea una línea de investigación con su pregunta orientadora y formula las hipótesis que quiere explorar. El sistema registra ese punto de partida.

**Construye su librería.** Navega con el Chromium integrado y captura fuentes relevantes — PDFs, páginas web, código. Las fuentes entran a la librería global, clasificadas automáticamente, con metadatos extraídos sin fricción.

**Abre un paper.** Crea un nuevo paper — el sistema genera la zona de trabajo con LUMEN.md vacío, SOURCES.md, CONCEPTS.md y paper.tex. Vincula las líneas e hipótesis relevantes desde el AKM. Arrastra fuentes desde la librería a la zona de trabajo del paper.

**Escribe.** En el editor LaTeX, con el asistente a la derecha que ya sabe en qué paper está, con qué fuentes, con qué hipótesis. Conforme escribe, LUMEN.md actualiza el índice automáticamente.

**Retoma cuando sea.** Al volver al paper después de días o semanas, el asistente lee el LUMEN.md actualizado y ya sabe dónde estaba el investigador. El contexto no desapareció.

**Acumula para el futuro.** Al terminar el paper, las hipótesis exploradas — incluyendo las refutadas con su justificación — y las fuentes vinculadas permanecen en el AKM y la librería. El siguiente paper empieza desde ese estado, no desde cero.

---

## Lo Que la Capa 1 No Es

**No es colaborativa.** La Capa 1 es estrictamente single-user. La colaboración — biblioteca compartida, LUMEN.md compartido, comentarios entre co-autores — es Capa 2.

**No es una plataforma de publicación.** La Capa 1 genera papers con CC BY por defecto, pero la publicación hacia repositorios externos es Capa 2.

**No indexa literatura externa.** Alejandría — el índice semántico de papers Diamond OA construido por OpenClaw — es Capa 2. La Capa 1 trabaja con las fuentes que el investigador ingresa explícitamente a su librería global.

**No tiene perfil público.** El AKM y la librería en la Capa 1 son completamente privados. El perfil verificado del investigador visible para la comunidad es Capa 2.

---

## Por Qué Esta Capa Primero

La Capa 1 resuelve un dolor inmediato y validado sin requerir que el investigador cambie dónde publica, qué revistas lee, ni cómo funciona el sistema que lo rodea. Solo requiere que cambie cómo trabaja — y el beneficio es visible desde el primer día.

Pero la Capa 1 también construye el activo más valioso que las Capas 2 y 3 necesitan: el conocimiento acumulado de una comunidad de investigadores dentro del sistema. Las librerías, los AKMs y los LUMEN.md de los investigadores que usan Lumen son la base sobre la que se construye el sistema de reputación alternativo de la Capa 3. Sin ese activo, las capas siguientes no tienen sustancia.

La confianza se gana resolviendo el problema cotidiano. La transformación viene después.

---

*LUMEN — Capa 1: La Herramienta · Versión 3.0 · Abril 2026*
*Documento vivo — se actualiza con el proyecto.*
