r# NalandaWorkspace_Example

## Filosofía Local-First

Nalanda funciona como una aplicación de escritorio local (Electron). Al instalarlo, el investigador elige una carpeta en su sistema de archivos donde Nalanda construirá su infraestructura. **Todo vive en esa carpeta** — no en servidores externos, no en la nube por defecto.

Esta estructura tiene dos propiedades que generan confianza en el investigador:

1. **Es completamente legible fuera de Nalanda.** Si el investigador abre la carpeta en el explorador de archivos, ve sus papers, sus archivos, sus markdown. No hay lock-in opaco.

2. **El respaldo es trivial.** Es una carpeta normal en el sistema de archivos. Se puede sincronizar con Dropbox, Git, o cualquier sistema que el investigador ya use. Nalanda no necesita construir infraestructura de respaldo propia — solo necesita que la carpeta sea portable.

---

## Estructura del Workspace

```
/NalandaWorkspace_Example/
│
├── /library/                        ← fuentes del investigador
├── /akm/                            ← conocimiento acumulado del investigador
├── /papers/                         ← zona de trabajo por paper
├── /exports/                        ← artefactos listos para distribución
├── /templates/                      ← plantillas personalizables
├── /config/                         ← configuración visible del investigador
└── /.nalanda/                       ← infraestructura interna de la app (no tocar)
```

---

## Directorios Principales

### `/library/` — La Librería Personal

Repositorio unificado de todas las fuentes del investigador. Su diseño responde a un principio único: **mínima fricción para ingestar, máxima capacidad para consultar**.

La librería no tiene carpetas manuales. El investigador no organiza — simplemente ingesta. El sistema clasifica cada fuente automáticamente por su tipo en el momento de ingesta.

#### Subdirectorios:

- **`/papers/`** — PDFs académicos ingresados. Metadatos extraídos automáticamente: DOI, autores, año, abstract, licencia, repositorio de origen.

- **`/web/`** — Capturas HTML estáticas de páginas web relevantes. Metadatos: URL, fecha de captura, título, dominio.

- **`/notes/`** — Notas propias del investigador en formato Markdown. Metadatos: fecha de creación, papers asociados.

- **`/code/`** — Scripts, notebooks, código relacionado con la investigación. Metadatos: lenguaje, repositorio, descripción.

- **`/datasets/`** — CSV, Excel, datos estructurados. Metadatos: formato, fuente, descripción.

- **`library.db`** — Base de datos SQLite que almacena metadatos, embeddings semánticos e índice de búsqueda de todas las fuentes.

---

### `/akm/` — Academic Knowledge Manager

El banco de conocimiento personal del investigador a lo largo de toda su carrera. Aquí viven las **líneas de investigación** y las **hipótesis** — tanto activas como refutadas.

#### Estructura:

- **`/lines/`** — Directorio que contiene subdirectorios por cada línea de investigación.
  - **`/slug-linea/`** — Cada línea tiene su propio directorio identificado por un slug.
    - **`line.md`** — Pregunta orientadora + hilo narrativo de la línea.
    - **`hypotheses.md`** — Hipótesis activas, refutadas, suspendidas asociadas a esta línea.

- **`akm.db`** — Base de datos SQLite que almacena el grafo de conocimiento, embeddings e índice semántico del AKM.

**Principio clave:** El investigador declara líneas e hipótesis — el sistema no las infiere. Estas son decisiones intelectuales de alto nivel que el investigador conoce mejor que cualquier algoritmo.

---

### `/papers/` — Zona de Trabajo por Paper

Cada paper en desarrollo tiene su propio directorio. Aquí es donde la investigación se materializa en un documento concreto.

#### Estructura de un paper:

```
/papers/slug-del-paper/
├── NALANDA.md              ← contexto vivo (generado automáticamente)
├── SOURCES.md              ← detalle profundo de fuentes asociadas
├── CONCEPTS.md             ← líneas e hipótesis vinculadas desde el AKM
├── /src/
│   ├── main.tex
│   ├── /sections/          ← secciones como archivos separados (opcional)
│   └── references.bib
├── /assets/                ← figuras, tablas, imágenes
├── /build/                 ← PDF compilado y artefactos de compilación
└── /PRIVATE/               ← citas acotadas de contenido paywall (encriptado)
```

#### Archivos clave:

- **`NALANDA.md`** — La innovación central. Archivo de contexto vivo que el sistema genera y actualiza automáticamente. El investigador **nunca lo edita directamente**. Contiene:
  - Estado del paper (borrador, en revisión, enviado, publicado)
  - Líneas de investigación vinculadas
  - Hipótesis activas y su estado
  - Fuentes activas asociadas
  - Índice del paper con estado de cada sección
  - Alertas generadas automáticamente

- **`SOURCES.md`** — Detalle completo de cada fuente asociada: resúmenes, anotaciones del investigador, fragmentos clave extraídos, notas de síntesis propias.

- **`CONCEPTS.md`** — Líneas de investigación e hipótesis vinculadas al paper, con su historial y estado actual. Es el puente entre el conocimiento global del investigador en el AKM y el trabajo local en un paper específico.

- **`/PRIVATE/`** — Citas acotadas de contenido bajo paywall, almacenadas de forma encriptada. El documento completo nunca entra al sistema — solo las anotaciones que le pertenecen al investigador.

---

### `/exports/` — Artefactos Listos para Distribución

Directorio donde se almacenan las versiones finales compiladas de los papers, listas para distribución o envío.

```
/exports/slug-del-paper/
├── paper-v1.pdf
└── paper-v1-arxiv.zip
```

---

### `/templates/` — Plantillas Personalizables

Plantillas que el investigador puede personalizar para sus papers y documentos.

- **`NALANDA.md.template`** — Plantilla base para el archivo de contexto (aunque se genera automáticamente, puede personalizarse).

- **`/latex/`** — Plantillas LaTeX para diferentes tipos de publicaciones:
  - `article-ieee.tex`
  - `article-generic.tex`

---

### `/config/` — Configuración Visible del Investigador

Configuración global de Nalanda que el investigador puede editar.

- **`nalanda.config.json`** — Modelo LLM activo, preferencias globales, configuración de la aplicación.

- **`.keys`** — API keys para servicios externos (encriptado, debe excluirse de respaldos).

---

### `/.nalanda/` — Infraestructura Interna (No Tocar)

Directorio oculto que contiene toda la infraestructura interna de la aplicación. **El investigador no debe modificar estos archivos manualmente.**

#### Subdirectorios:

- **`/agents/`** — Definiciones de agentes del orquestador. Cada agente tiene su propio subdirectorio:
  - `/indexing/` — Agente de indexación de fuentes
  - `/context/` — Agente de gestión de contexto
  - `/research-assistant/` — Agente asistente de investigación
  - `/semantic-search/` — Agente de búsqueda semántica
  - `/openclaw/` — Capa 2, arquitectura preparada desde el MVP

  Cada subdirectorio contiene:
  - `agent.json` — Definiciones de herramientas (formato OpenAI-compatible)
  - `prompt.md` — System prompt del agente

- **`/mcp/`** — Servidores MCP (Model Context Protocol) si los hay.

- **`/cache/`** — Embeddings precalculados, índices temporales.
  - `embeddings.db` — Base de datos SQLite con embeddings (sqlite-vec), separada de library.db.

- **`/logs/`** — Logs de compilación LaTeX, errores, actividad del sistema.
  - `latex-build.log`
  - `agent-activity.log`

- **`USER.md`** — Perfil del investigador para el asistente (disciplina, idioma, estilo de citación).

- **`MEMORY.md`** — Memoria transversal del asistente (patrones aprendidos, preferencias, decisiones recurrentes).

- **`nalanda.lock`** — Estado interno de sesión.

---

## Flujo de Trabajo del Investigador

### 1. Declarar Dirección Intelectual

En el AKM (`/akm/`), el investigador crea una línea de investigación con su pregunta orientadora y formula las hipótesis que quiere explorar.

### 2. Construir la Librería

Navega con el Chromium integrado y captura fuentes relevantes — PDFs, páginas web, código. Las fuentes entran a `/library/`, clasificadas automáticamente.

### 3. Abrir un Paper

Crea un nuevo paper en `/papers/slug-del-paper/`. El sistema genera:
- `NALANDA.md` vacío
- `SOURCES.md`
- `CONCEPTS.md`
- `main.tex`

El investigador vincula líneas e hipótesis desde el AKM y arrastra fuentes desde la librería.

### 4. Escribir

En el editor LaTeX, con el asistente de IA que ya sabe:
- En qué paper está trabajando
- Con qué fuentes cuenta
- Qué hipótesis está explorando

Conforme escribe, `NALANDA.md` actualiza el índice automáticamente.

### 5. Retomar Cuando Sea

Al volver al paper después de días o semanas, el asistente lee el `NALANDA.md` actualizado y ya sabe dónde estaba el investigador. **El contexto no desapareció.**

### 6. Acumular para el Futuro

Al terminar el paper, las hipótesis exploradas (incluyendo las refutadas con su justificación) y las fuentes vinculadas permanecen en el AKM y la librería. El siguiente paper empieza desde ese estado, no desde cero.

---

## Principios de Diseño

### Local-First
Todo vive en el sistema de archivos del investigador. Sin dependencia de servidores externos.

### Legibilidad
Todos los archivos importantes son texto plano (Markdown, LaTeX, JSON). Legibles fuera de Nalanda.

### Portabilidad
El workspace completo es una carpeta normal. Se puede respaldar, sincronizar o migrar con cualquier herramienta estándar.

### Mínima Fricción
El investigador ingesta fuentes sin organizar manualmente. El sistema clasifica y conecta automáticamente.

### Contexto Persistente
`NALANDA.md` mantiene el contexto vivo de cada paper. El asistente siempre sabe dónde está el investigador.

### Conocimiento Acumulativo
Las hipótesis refutadas, las fuentes consultadas, las líneas exploradas se acumulan a lo largo de la carrera del investigador.

---

## Licencia por Defecto

**CC BY** — Todo paper generado en Nalanda tiene licencia Creative Commons Attribution por defecto. El camino de menor fricción es el camino abierto.

---

*Nalanda Workspace Example · Versión 1.0*  
*Estructura de referencia para investigadores académicos*
