# LUMEN — Arquitectura de Capas
### De Herramienta a Ecosistema · Overview
#### Versión 1.0 · Abril 2026

> *Este documento describe las tres capas de Lumen en visión de conjunto. Cada capa tiene su propio documento de definición estratégica y conceptual con el detalle completo.*

---

## La Idea Central

El flujo de investigación académica está roto. Un investigador reparte su trabajo entre Zotero, Overleaf, Obsidian, un navegador con quince pestañas abiertas y un gestor de PDFs desordenado. Ninguna de esas herramientas habla con las demás. El investigador paga ese costo en tiempo, concentración y conocimiento perdido — cada día, durante toda su carrera.

Pero el problema no termina en el flujo individual. El sistema editorial que rodea al investigador extrae valor de su trabajo sin retribuirlo: peer review gratuito, cesión de copyright obligatoria, y universidades que pagan miles de millones al año para que sus investigadores lean los papers que sus propios investigadores escribieron.

Lumen responde a ambos problemas en tres capas. Cada capa tiene valor independiente. La visión solo se completa cuando las tres están activas.

---

## Las Tres Capas

```
┌─────────────────────────────────────────────────────────────┐
│  CAPA 3 — El Ecosistema                                     │
│  Identidad verificada · LUMEN Journals · Universidades      │
│  La infraestructura que la comunidad académica puede        │
│  hacer suya para independizarse del oligopolio editorial    │
├─────────────────────────────────────────────────────────────┤
│  CAPA 2 — La Biblioteca                                     │
│  Alejandría · OpenClaw · Índice semántico universal         │
│  El conocimiento académico abierto, orientado al            │
│  investigador que lo consulta                               │
├─────────────────────────────────────────────────────────────┤
│  CAPA 1 — La Herramienta  ← MVP                            │
│  AKM + LUMEN Research Assistant                             │
│  El flujo completo de investigación en un solo entorno,     │
│  con contexto persistente por paper                         │
└─────────────────────────────────────────────────────────────┘
```

---

## Capa 1 — La Herramienta

**AKM + LUMEN Research Assistant** · *Documento: LUMEN-capa-1.md*

El MVP. Resuelve el problema de fragmentación del flujo del investigador — el dolor inmediato y validado que ninguna herramienta existente resuelve completamente.

El investigador trabaja hoy en al menos cinco entornos que no se integran. Cada cambio de contexto es conocimiento perdido. Cada paper empieza desde cero. Lumen Capa 1 unifica ese flujo en un solo entorno local-first construido sobre tres componentes inseparables:

**La Librería Personal** — repositorio unificado de todas las fuentes del investigador: PDFs, URLs capturadas, notas, código, datasets. Clasificación automática por tipo, búsqueda semántica sobre el corpus completo, ingesta con mínima fricción. Un Chromium integrado permite navegar y capturar fuentes sin salir de la aplicación.

**El AKM (Academic Knowledge Manager)** — el banco de conocimiento personal del investigador a lo largo de toda su carrera. Líneas de investigación con su pregunta orientadora e hilo narrativo. Hipótesis activas y refutadas — incluyendo las descartadas con su justificación. El conocimiento negativo, hoy completamente invisible, queda registrado.

**El Research Assistant** — el entorno de trabajo por paper: editor LaTeX nativo con compilador integrado, asistente de IA LLM-agnóstico, y la arquitectura LUMEN.md.

**La innovación central es arquitectónica.** Cada paper activo tiene su propio `LUMEN.md` — un archivo de contexto vivo que el sistema genera y actualiza automáticamente: fuentes activas, hipótesis vinculadas, estado de cada sección. El asistente lo lee antes de cada interacción. El investigador nunca tiene que reexplicar en qué paper está trabajando, con qué evidencia cuenta, ni dónde lo dejó la última vez.

CC BY como licencia por defecto en todo paper generado. El camino de menor fricción es el camino abierto.

---

## Capa 2 — La Biblioteca

**Alejandría** · *Documento: LUMEN-capa-2.md*

La posición estratégica. Resuelve el problema de descubrimiento: el conocimiento académico abierto existe en escala, pero acceder a él es una experiencia fragmentada y completamente desconectada del flujo de trabajo del investigador.

Alejandría es un índice vivo del conocimiento académico — universal en cobertura, orientado al investigador que lo consulta. Su arquitectura descansa sobre dos componentes:

**OpenClaw** — pipeline autónomo que consume APIs públicas de arXiv, bioRxiv, Zenodo, PubMed Central, SciELO y otros repositorios. Verifica la licencia de cada paper antes de indexarlo. Extrae metadatos estructurados y genera embeddings semánticos de cada abstract. Corre sin intervención manual y mantiene el índice actualizado de forma continua.

**El índice de Alejandría** — base de datos de metadatos y representaciones semánticas. No almacena papers — almacena la información necesaria para encontrarlos y entender su relación conceptual con el trabajo del investigador. Incluye papers Diamond OA y papers bajo paywall: los primeros son descargables directamente, los segundos son referenciables y navegables desde el Chromium. El mapa refleja el conocimiento completo, con diferenciación clara de lo que es accesible y lo que no.

El diferenciador sobre Google Scholar o Semantic Scholar es contextual: Alejandría sabe quién es el investigador que consulta. Su AKM, su librería personal, el LUMEN.md de su paper activo orientan los resultados. La "frontera de conocimiento relevante para ti" — los papers más recientes conceptualmente cercanos a tu trabajo que todavía no has leído — es algo que ninguna plataforma externa puede calcular porque ninguna tiene acceso al contexto interno del investigador.

Cuando un paper publicado en el ecosistema Lumen sale con licencia CC BY, Alejandría lo indexa automáticamente. El ciclo se cierra.

---

## Capa 3 — El Ecosistema

**Identidad, Comunidad e Infraestructura Editorial Libre** · *Documento: LUMEN-capa-3.md*

La misión. Construye la infraestructura alternativa al oligopolio editorial — no compitiendo con las editoriales en sus propios términos, sino proveyendo a la comunidad académica los instrumentos para organizarse con autonomía real.

Lumen en la Capa 3 es una plataforma, no un actor. No tiene posiciones editoriales propias ni compite por prestigio disciplinar. Provee infraestructura técnica con tres componentes:

**El perfil del investigador** — identidad verificada con ORCID, contribuciones trazables con CRediT en sus 14 roles, peer review documentado y visible como parte de la trayectoria académica. CRediT se declara con evidencia real acumulada durante el proceso de escritura en LUMEN Research — no como formulario retrospectivo que rellena el PI de memoria. El h-index se muestra porque los investigadores lo necesitan; el perfil muestra además las dimensiones que el h-index ignora. Si emerge una métrica alternativa, emerge de la comunidad que usa el ecosistema, no de una decisión unilateral de Lumen.

**LUMEN Journals** — producto construido con independencia técnica de LUMEN Research, porque responde a usuarios distintos: consejos editoriales y comunidades académicas que quieren operar un journal sin depender de una editorial comercial. Dos modelos de adopción: journals que hacen flip hacia la plataforma (aportando credibilidad editorial acumulada) y journals nativos que nacen dentro del ecosistema. LUMEN Journals provee submission, desk review, matching semántico de revisores usando los embeddings de Alejandría, gestión del proceso de revisión, publicación con DOI, e indexación automática en Alejandría. Las decisiones editoriales pertenecen siempre al consejo de cada journal. Sin APCs, sin fees editoriales, con portabilidad garantizada de todos los datos.

**Las universidades verificadas** — aliadas estructurales, no cómplices del oligopolio. Verifican las afiliaciones de sus investigadores, acceden a dashboards de trazabilidad de su output investigador, y construyen el argumento presupuestario concreto para reducir contratos con editoriales comerciales. Su participación en el ecosistema da legitimidad institucional al perfil de sus investigadores y a los journals que operan en la plataforma.

**El momento de fractura** es cuando un comité de evaluación puede revisar el perfil Lumen de un candidato — respaldado por universidades verificadas, con contribuciones CRediT trazables, con peer reviews documentados — y considerarlo evidencia legítima de trayectoria académica. Ese es el momento en que la dependencia del sello editorial empieza a disolverse de verdad.

---

## La Secuencia Importa

Cada capa construye sobre la anterior — pero no depende de ella para tener valor propio.

La Capa 1 gana la confianza del investigador resolviendo su problema cotidiano sin pedirle que cambie dónde publica ni cómo funciona el sistema que lo rodea. El beneficio es visible desde el primer día.

La Capa 2 construye el activo estratégico que tarda años en construir: un índice semántico universal, mantenido autónomamente, integrado en el flujo del investigador. Ningún competidor puede ofrecer simultáneamente la integración con el contexto interno del investigador y la escala de un índice universal.

La Capa 3 convierte el uso individual en infraestructura colectiva. Los perfiles verificados dan credibilidad a los journals. Los journals dan destino natural a los papers escritos en LUMEN Research. Las universidades verificadas dan legitimidad institucional al ecosistema completo.

La confianza se gana resolviendo el problema cotidiano. La transformación viene después.

---

## El Norte

Lumen tiene éxito cuando un investigador de la UC Chile o la UNAM puede construir toda su carrera dentro del ecosistema — con un perfil que universidades y financiadores reconocen como evidencia legítima de trayectoria académica — sin haber cedido un solo copyright, sin haber pagado un solo APC, con cada contribución al conocimiento colectivo trazable, verificada y reconocida.

Ese es el momento en que el oligopolio empieza a fracturarse de verdad.

---

*LUMEN — Arquitectura de Capas · Overview · Versión 1.0 · Abril 2026*
*Los detalles de cada capa viven en sus documentos individuales.*
*Documento vivo — se actualiza con el proyecto.*
