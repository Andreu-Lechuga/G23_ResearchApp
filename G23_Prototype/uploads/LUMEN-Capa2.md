# LUMEN — Capa 2: La Biblioteca
### Alejandría · Índice Vivo del Conocimiento Académico Abierto
#### Documento de Definición Estratégica y Conceptual · v1.0

> *Este documento define qué es la Capa 2 de Lumen, por qué existe cada componente, y cómo se relaciona con la Capa 1. No es una especificación técnica ni un roadmap de features — es la descripción del modelo mental que el producto debe materializar.*

---

## El Problema que Resuelve la Capa 2

La Capa 1 resolvió un problema de flujo: el investigador ya puede trabajar sin fragmentación, con contexto persistente, con su conocimiento acumulado en un lugar que le pertenece. Pero ese conocimiento partió de fuentes que el investigador tuvo que encontrar, evaluar y traer manualmente a su librería. El problema de *descubrimiento* quedó sin resolver.

El problema no es que el conocimiento científico abierto no exista. Para 2024, aproximadamente el 50% del output científico global tiene alguna forma de acceso abierto — arXiv, bioRxiv, Zenodo, PubMed Central, SciELO y decenas de repositorios institucionales acumulan millones de papers con licencias que permiten su uso libre. El problema es que acceder a ese corpus es una experiencia fragmentada, técnicamente árida y completamente desconectada del flujo de trabajo del investigador.

Google Scholar encuentra papers. Semantic Scholar los conecta por citas. Pero ninguno sabe quién eres, qué estás construyendo, ni cómo un resultado específico se relaciona con el paper que tienes abierto en este momento.

Alejandría resuelve eso: **un índice vivo del conocimiento académico abierto, orientado hacia el investigador que lo consulta**.

---

## La Arquitectura Conceptual

Alejandría tiene dos componentes inseparables:

1. **OpenClaw** — el pipeline autónomo que construye y mantiene el índice.
2. **El índice de Alejandría** — la base de datos que el investigador consulta desde Lumen, integrada con su perfil y su librería personal.

La distinción arquitectónica central es la siguiente: **Alejandría es un índice, no un repositorio**. No almacena papers. Almacena metadatos y representaciones semánticas. Cuando el investigador quiere leer un paper, el Chromium integrado de Lumen lo lleva a la fuente original. Alejandría nunca aloja contenido que no le pertenece — esa línea es innegociable y es lo que la separa legalmente de cualquier modelo redistributivo.

---

## OpenClaw — El Pipeline Autónomo

OpenClaw es el motor técnico de Alejandría: un crawler y pipeline de indexación diseñado específicamente para el ecosistema académico abierto. Corre como proceso de fondo, sin intervención manual, y mantiene el índice actualizado de forma continua.

### Fuentes

OpenClaw consume APIs públicas y estructuradas. No hace scraping agresivo — los repositorios académicos relevantes tienen protocolos de acceso diseñados para exactamente este tipo de indexación:

| Repositorio | Protocolo | Cobertura principal |
|---|---|---|
| **arXiv** (Cornell) | OAI-PMH + REST API | Física, matemáticas, computación, economía, estadística |
| **bioRxiv / medRxiv** | API de metadatos | Ciencias de la vida, medicina clínica |
| **Zenodo** (CERN) | REST API pública | Multidisciplinario — papers, datasets, software |
| **PubMed Central** (NIH) | E-utilities (NCBI) | Biomedicina y ciencias de la vida |
| **SciELO** | OAI-PMH | Multidisciplinario, foco Latinoamérica |
| **OSF Preprints** | API pública | Multidisciplinario |
| **Repositorios institucionales** | OAI-PMH / Chromium headless | Universidades latinoamericanas sin API estructurada |

Para repositorios sin API estructurada — especialmente repositorios DSPACE de universidades latinoamericanas — OpenClaw puede usar extracción basada en navegador headless. Es la excepción, no la regla del pipeline principal.

### El Filtro de Licencias — El Paso Crítico

Antes de indexar cualquier paper, OpenClaw verifica su licencia. Solo entra al índice lo que tiene licencia explícita y verificada: CC BY, CC BY-SA, CC BY-NC, CC0, o equivalente abierta. Si el campo de licencia está vacío, es ambiguo, o corresponde a una licencia restrictiva, el paper no entra como contenido accesible — pero puede entrar como referencia de metadatos (ver sección siguiente).

Este filtro es el que define qué es Diamond OA dentro de Alejandría y qué no. No es una heurística — es una verificación campo a campo, paper a paper.

### Lo Que OpenClaw Extrae y Almacena

Por cada paper indexado, OpenClaw almacena exclusivamente:

```
doi:              10.xxxx/xxxxx
título:           "..."
autores:          ["...", "..."]  — con ORCIDs cuando están disponibles
abstract:         "..."
licencia:         CC BY 4.0  (o "cerrado" / "no verificado")
repositorio:      arXiv / Zenodo / PubMed Central / etc.
url_fuente:       https://arxiv.org/abs/xxxx
fecha:            2024-03-12
keywords:         ["...", "..."]
embedding:        [vector de alta dimensionalidad generado del abstract]
```

El paper en sí nunca toca el disco de Alejandría. El embedding vectorial es una representación matemática derivada del abstract — no el texto en sí — generada localmente con un modelo de embeddings entrenado sobre literatura científica (SPECTER2 o equivalente). Es lo que habilita la búsqueda semántica real.

---

## El Índice de Alejandría — Universal y Diferenciado

### Conocimiento abierto y conocimiento cerrado en el mismo mapa

Alejandría no se limita al conocimiento con licencia abierta. **Indexa metadatos de todo el conocimiento académico disponible** — incluyendo papers bajo paywall — y diferencia claramente qué es accesible y qué no.

El principio legal es sólido y tiene precedente establecido: los metadatos no son el trabajo creativo protegido. El título, los autores, el abstract, el DOI, la fecha — esa información es factual y referencial. Es exactamente lo que hacen Google Scholar, Semantic Scholar y OpenAlex sin consecuencias legales. Lo que las editoriales tienen copyright es el texto completo, las figuras y el PDF formateado — no el hecho de que un paper existe ni de qué trata.

El resultado es un mapa del conocimiento que refleja la realidad completa de la producción científica, con una distinción visual clara:

- **Diamond OA / CC BY:** accesible, descargable directamente desde Lumen.
- **Green OA / preprint disponible:** accesible en repositorio, vinculable desde Lumen.
- **Cerrado / paywall:** referenciable, metadatos visibles, acceso solo en fuente original.

El investigador ve el territorio completo. Alejandría traza la línea de lo que puede traer a su librería y lo que solo puede referenciar.

### Por Qué Esto Importa

Los papers "más importantes" de muchas disciplinas están bajo licencias restrictivas — publicados en Nature, Cell, The Lancet, revistas de Elsevier o Springer. Excluirlos del índice empobrecería el mapa hasta hacerlo inútil para disciplinas donde el acceso abierto todavía es minoritario.

Incluirlos como referencias, sin acceso al contenido, es lo correcto: el investigador sabe que ese conocimiento existe, puede verlo en el contexto del mapa semántico, y entiende con claridad qué barrera tiene delante. Alejandría no resuelve el paywall — pero no finge que no existe.

---

## La Integración con el Perfil del Investigador

Este es el diferenciador central de Alejandría sobre cualquier buscador académico existente. Google Scholar no sabe quién eres. Semantic Scholar no tiene acceso a tu trabajo en curso. Alejandría sí — porque vive dentro de Lumen y tiene acceso al AKM y la librería del investigador.

### El índice se orienta hacia quien lo consulta

Cuando un investigador abre Alejandría desde su Research Assistant, el sistema no devuelve resultados genéricos. Devuelve resultados orientados por:

- **Las fuentes de su librería personal** — papers que ya leyó y con qué otros se relacionan conceptualmente.
- **Las hipótesis activas de su AKM** — qué trabajo reciente en el índice es relevante para lo que está explorando.
- **El LUMEN.md del paper activo** — qué fuentes son pertinentes para las secciones en progreso de su paper actual.

El resultado práctico: la "frontera de conocimiento relevante para ti" — los papers más recientes conceptualmente cercanos a tu trabajo que todavía no has leído. Ninguna plataforma externa puede calcular eso porque ninguna tiene acceso al contexto interno del investigador.

### Lo Que Esto Habilita

Un investigador que lleva dos años construyendo su AKM en Lumen tiene un perfil semántico de su expertise acumulado. Alejandría puede usar ese perfil para:

- Alertas automáticas de nueva literatura relevante por línea de investigación — sin que el investigador tenga que buscar activamente.
- Identificación de papers en su librería que son semánticamente cercanos a papers nuevos en el índice — conexiones que el investigador no haría manualmente.
- Detección de "papers fundamentales" en el área del investigador que no están en su librería — las referencias canónicas que quizás debería haber leído.

---

## El Protocolo de Ingesta — De Alejandría a la Librería Personal

Cuando el investigador encuentra un paper en Alejandría que quiere incorporar a su trabajo, el sistema aplica el protocolo según la licencia:

**Diamond OA / CC BY:**
El paper se descarga directamente a la librería personal del investigador. Todos los metadatos (DOI, autores, abstract, licencia, repositorio de origen) se transfieren automáticamente. El investigador no copia nada manualmente. Si está trabajando en un paper activo, puede vincularlo al LUMEN.md con un clic adicional.

**Green OA / preprint en repositorio:**
El paper está disponible en su repositorio de origen pero puede tener restricciones sobre redistribución del PDF final. Lumen referencia el paper en la librería (metadatos completos) y lo abre en el Chromium integrado apuntando a la fuente. El investigador descarga desde allí — el acto de descarga es suyo, no de Lumen.

**Cerrado / paywall:**
El paper se agrega a la librería como referencia: metadatos, abstract, DOI. El contenido no está disponible. El Chromium lo abre en la fuente original — si el investigador tiene acceso institucional, puede leerlo desde ahí. Si no, ve el paywall. En ningún caso Lumen intercepta ni modifica ese proceso. Lo que el investigador pueda extraer legalmente (citas acotadas, anotaciones propias) puede guardarlo en PRIVATE desde el Chromium, siguiendo el protocolo ya definido en Capa 1.

---

## El Potencial Futuro de Alejandría

### La visualización del mapa de conocimiento

El índice semántico de Alejandría es la base técnica necesaria para una visualización navegable del conocimiento académico — clusters de disciplinas, subdisciplinas, líneas de investigación, papers individuales. Esa visualización no es parte del alcance de la Capa 2, pero el activo que la hace posible — millones de embeddings vectoriales sobre un corpus verificado — se construye aquí.

Cuando se desarrolle, el diferenciador no será la escala del mapa sino la orientación personal: el mapa siempre muestra dónde está el investigador dentro de él, basado en su librería y su AKM. No un universo abstracto — el universo desde donde está parado ese investigador.

### La conexión con Capa 3

Cuando Lumen habilite journals Diamond OA propios en la Capa 3, esos papers nacerán dentro de Alejandría con licencia verificada desde el origen — no como items que OpenClaw tiene que rastrear después, sino como contenido nativo del índice, con metadatos CRediT y ORCID integrados desde la publicación. Alejandría en ese escenario no es solo un índice de lo que existe afuera — es también el canal de publicación de lo que nace dentro de Lumen. El ciclo se cierra.

---

## Lo Que la Capa 2 No Es

**No es un repositorio.** Alejandría no almacena papers. Almacena metadatos y embeddings. El contenido vive en las fuentes originales.

**No es Sci-Hub.** Alejandría no resuelve paywalls ni redistribuye contenido con copyright. Su estrategia es la opuesta: hacer el conocimiento abierto tan accesible que los paywalls sean cada vez menos necesarios.

**No es un buscador genérico.** El índice de Alejandría no existe como producto independiente — existe como capa integrada en el flujo del investigador dentro de Lumen. Su valor no es la escala del índice sino la orientación contextual hacia el perfil del investigador.

**La visualización del mapa no es Capa 2.** El índice semántico que la hace posible sí se construye en esta capa. La experiencia visual navegable es trabajo futuro sobre ese activo.

---

## Por Qué Esta Capa Segunda

La Capa 1 construyó la confianza del investigador resolviendo su problema cotidiano. La Capa 2 construye la posición estratégica: un índice semántico de millones de papers, mantenido autónomamente, integrado nativamente en el flujo de investigación, orientado al perfil del investigador.

Ese activo tarda años en construir y es difícil de replicar. Ningún competidor puede ofrecer simultáneamente la integración con el flujo de trabajo interno del investigador y la escala de un índice universal. Google Scholar tiene la escala pero no el contexto. Lumen Capa 1 tiene el contexto pero no la escala. Alejandría une ambas.

Y cuando la Capa 3 construya la infraestructura para journals Diamond OA propios, Alejandría ya es el canal de distribución natural de lo que esos journals publican.

---

*LUMEN — Capa 2: La Biblioteca · Versión 1.0 · Abril 2026*
*Documento vivo — se actualiza con el proyecto.*
