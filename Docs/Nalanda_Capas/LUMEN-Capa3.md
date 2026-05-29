# LUMEN — Capa 3: El Ecosistema
### Identidad, Comunidad e Infraestructura Editorial Libre
#### Documento de Definición Estratégica y Conceptual · v1.0

> *Este documento define qué es la Capa 3 de Lumen, por qué existe cada componente, y cómo se relaciona con las Capas 1 y 2. No es una especificación técnica ni un roadmap de features — es la descripción del modelo mental que el producto debe materializar.*

---

## El Problema que Resuelve la Capa 3

Las Capas 1 y 2 resolvieron los problemas del investigador individual: flujo de trabajo fragmentado, conocimiento disperso, descubrimiento de literatura desconectado del contexto. Pero el sistema que rodea al investigador permanece intacto. Las editoriales siguen controlando el prestigio. El peer review sigue siendo invisible. Las contribuciones reales de los investigadores junior siguen sin registrarse. Los journals que quieren independizarse no tienen infraestructura para hacerlo.

El oligopolio editorial no sobrevive solo por los paywalls — sobrevive porque controla la infraestructura de reputación sobre la que se construyen las carreras académicas. Mientras las carreras dependan de publicar en Elsevier, los investigadores publicarán en Elsevier. Cambiar eso requiere algo más que una mejor herramienta de escritura: requiere infraestructura alternativa de identidad, comunidad y publicación que la comunidad académica pueda reconocer como legítima.

La Capa 3 construye esa infraestructura. No como actor que compite con las editoriales en sus propios términos — sino como plataforma que la comunidad académica puede hacer suya.

---

## El Principio Fundacional — Infraestructura al Servicio de la Comunidad

Lumen en la Capa 3 es una plataforma, no un actor. No tiene posiciones editoriales propias, no define qué investigación vale más, no compite por prestigio disciplinar. Provee la infraestructura técnica y los protocolos que permiten a la comunidad académica organizarse, publicar y evaluarse con autonomía real.

Esto tiene consecuencias concretas en cada decisión de diseño:

**Autonomía editorial total.** Los journals que operan en LUMEN Journals tienen control absoluto sobre sus decisiones editoriales. Lumen provee el sistema — no opina sobre qué se publica ni cómo se evalúa.

**Portabilidad garantizada.** Los datos de un journal en LUMEN Journals le pertenecen al journal. Siempre exportables, siempre legibles fuera de la plataforma. Si Lumen desaparece o cambia de rumbo, un journal puede migrar sin perder su historia editorial.

**Sin APCs, sin fees editoriales.** El modelo de sostenibilidad de la Capa 3 no incluye cobrar a autores ni a lectores. Si hay modelo de negocio, es institucional — universidades y consorcios que financian la infraestructura, no investigadores que pagan por publicar.

**Open source como señal.** Los componentes de infraestructura de LUMEN Journals son open source. Es la única forma creíble de demostrar que la plataforma no tiene incentivos extractivos ocultos — la comunidad puede auditar, fork, y construir sobre lo que Lumen construyó.

---

## La Arquitectura Conceptual

La Capa 3 tiene tres componentes que se refuerzan mutuamente:

1. **El perfil del investigador** — identidad verificada, contribuciones trazables, reputación construida sobre trabajo real.
2. **LUMEN Journals** — infraestructura editorial para comunidades académicas que quieren operar con independencia.
3. **Las universidades verificadas** — aliadas institucionales que dan respaldo y legitimidad al ecosistema.

Los tres no son módulos alternativos — son capas de un mismo argumento. El perfil del investigador tiene credibilidad porque está respaldado por universidades verificadas. Los journals tienen legitimidad porque sus revisores y autores tienen perfiles verificados. Las universidades tienen incentivo para participar porque el ecosistema les devuelve trazabilidad de su output investigador y argumento presupuestario contra las editoriales comerciales.

---

## El Perfil del Investigador — Identidad y Reputación Verificadas

### ORCID como capa base

ORCID es el punto de partida innegociable. Más de 20 millones de investigadores tienen ORCID registrado — es el estándar internacional de identidad verificable en el ecosistema académico. La integración es técnica e inmediata: OAuth2 para autenticación, sincronización bidireccional de publicaciones y afiliaciones.

Cada acción dentro del ecosistema Lumen queda firmada con identidad ORCID verificada: publicar un paper, completar una revisión, declarar roles de autoría. El historial es trazable y permanente.

### CRediT — Contribución Real, No Autoría Nominal

El estándar CRediT define 14 roles de contribución: Conceptualización, Curación de datos, Análisis formal, Adquisición de financiamiento, Investigación, Metodología, Administración del proyecto, Recursos, Software, Supervisión, Validación, Visualización, Escritura — borrador original, Escritura — revisión y edición.

El problema actual con CRediT no es el estándar — es cómo se declara. Hoy es un formulario que el PI rellena de memoria antes de enviar el paper. El resultado refleja jerarquía más que contribución real.

Lumen puede hacer algo cualitativamente distinto: **CRediT como registro continuo durante el proceso de escritura**. El sistema ya sabe, a través del LUMEN.md y el historial del Research Assistant, quién incorporó qué fuentes, quién desarrolló qué secciones, quién vinculó qué hipótesis. Eso no reemplaza la declaración explícita de roles — pero la informa con evidencia real. Un investigador junior que pasó seis meses haciendo el análisis formal tiene ese trabajo trazado. Cuando llega el momento de declarar CRediT, hay un registro, no solo la memoria del PI.

Los roles CRediT declarados en cada paper se acumulan en el perfil del investigador a lo largo de su carrera. No como lista de publicaciones — como mapa de contribuciones reales: qué tipos de trabajo ha hecho, con qué frecuencia, en qué contextos.

### Métricas de Reputación — Integrar lo que Existe, Cuestionar lo que Falla

El h-index se muestra en el perfil porque los investigadores lo necesitan para contexto y porque es lo que los sistemas externos esperan ver. Se calcula sobre publicaciones y citas con datos de APIs abiertas como Semantic Scholar y OpenAlex. No requiere construcción propia.

Pero el perfil Lumen muestra simultáneamente dimensiones que el h-index ignora:

- **Peer reviews realizados** — verificados, con paper asociado y fecha, acumulados a lo largo de la carrera.
- **Roles CRediT acumulados** — qué tipos de contribución ha hecho el investigador y en qué proporción.
- **Contribuciones a infraestructura** — datasets publicados, software, código de análisis con licencia abierta.
- **Evolución del AKM** — si el investigador elige hacerlo visible, la trayectoria de su conocimiento construido.

No se llama "h-index alternativo" todavía. Se muestra como dimensiones adicionales del perfil. Si la comunidad que usa Lumen las valora y las cita en contextos de evaluación, el cuestionamiento del h-index emerge de abajo hacia arriba — con la legitimidad que solo puede dar ese proceso.

### El Peer Review Verificado — El Trabajo Invisible que se Hace Visible

Cada revisión completada dentro del ecosistema Lumen queda registrada en el perfil del revisor: el journal, el área disciplinar, la fecha, y una evaluación de calidad del proceso (sin exponer el contenido de la revisión si el proceso es ciego). Es trabajo real, verificado, acumulable. Por primera vez, un investigador puede mostrar su contribución al ecosistema de revisión como parte de su identidad académica — no como trabajo invisible que desaparece en cuanto se envía.

---

## LUMEN Journals — Infraestructura Editorial para la Independencia

LUMEN Journals es un producto distinto de LUMEN Research, construido con cierta independencia técnica porque responde a usuarios distintos con necesidades distintas. Sus usuarios primarios no son investigadores individuales — son consejos editoriales, editores jefe, y comunidades académicas que quieren operar un journal con autonomía real.

### Los Dos Modelos de Adopción

**Journal flip hacia LUMEN Journals.** Un consejo editorial que hoy opera en OJS, Editorial Manager, o bajo una editorial comercial, migra su operación a LUMEN Journals. Aportan la credibilidad editorial acumulada — Lumen aporta la infraestructura. El modelo Glossa es el caso de estudio: cuando el consejo editorial de Lingua se independizó de Elsevier en 2015, necesitaban exactamente esto — una plataforma técnica sobre la que operar sin depender de la infraestructura de la editorial que abandonaban.

**Journal nativo de LUMEN Journals.** Una comunidad académica crea un journal nuevo directamente en la plataforma, en disciplinas o nichos donde hay demanda insatisfecha de publicación Diamond OA. Más lento para ganar reputación, pero completamente alineado con la arquitectura desde el origen.

En ambos casos, la autonomía editorial es total. Lumen no interviene en las decisiones de qué se publica.

### El Ciclo Editorial dentro de LUMEN Journals

**Submission.** El autor envía el manuscrito — idealmente desde LUMEN Research, donde el paper se escribió, con metadatos CRediT y licencia CC BY ya configurados. Si viene de fuera, el sistema acepta PDF, LaTeX y formatos estándar. El formulario de submission extrae metadatos automáticamente cuando puede.

**Desk review.** El editor jefe o editor asociado evalúa si el paper entra al proceso de revisión. LUMEN Journals provee la interfaz de gestión de la cola de submissions y los canales de comunicación con el autor — la decisión es humana.

**Matching de revisores.** Aquí está la ventaja técnica más concreta de LUMEN Journals sobre OJS o Editorial Manager. El sistema puede sugerir revisores competentes usando los embeddings semánticos de Alejandría: similaridad entre el paper en submission y el trabajo previo de investigadores en el ecosistema, cruzado con sus perfiles ORCID, sus roles CRediT declarados, y el historial de revisiones previas. La detección de conflictos de interés — co-autores previos, misma institución, colaboraciones recientes — es automática. El editor siempre toma la decisión final, pero con información que hoy construye manualmente.

**Proceso de revisión.** Los revisores reciben el paper, completan su evaluación en un formulario estructurado dentro de LUMEN Journals, y devuelven su recomendación. El sistema gestiona plazos y recordatorios. La revisión completada se registra automáticamente en el perfil del revisor.

**Decisión editorial y producción.** El editor decide. Si hay revisión, el proceso itera. Cuando el paper es aceptado, LUMEN Journals gestiona la composición final, la asignación de DOI, y la publicación. El paper publicado se indexa automáticamente en Alejandría — con licencia CC BY verificada desde el origen, con metadatos CRediT completos, visible en el índice desde el momento de publicación.

### Lo Que LUMEN Journals No Hace

No define estándares editoriales ni criterios de calidad — eso pertenece a cada journal. No centraliza la toma de decisiones editoriales. No cobra APCs ni fees de ningún tipo a autores o lectores. No retiene datos del journal si este decide migrar a otra plataforma.

---

## Las Universidades Verificadas — Aliadas Estructurales

Las universidades no son cómplices del oligopolio editorial — son sus víctimas estructurales. Financian la investigación, pagan el salario del investigador, y luego le pagan otra vez a Elsevier para que sus propios investigadores puedan leer los papers que sus propios investigadores escribieron. La "serials crisis" lleva décadas documentada: el gasto de las bibliotecas de investigación de EE.UU. en suscripciones aumentó un 521% entre 1986 y 2015.

Las universidades verificadas dentro del ecosistema Lumen acceden a:

**Verificación de afiliaciones.** Las afiliaciones declaradas por sus investigadores en sus perfiles Lumen son verificadas por la institución — no auto-declaradas. Eso da credibilidad al perfil y al trabajo publicado bajo esa afiliación.

**Dashboard institucional.** Trazabilidad real del output investigador: qué se publicó, con qué licencia, en qué canal, con qué roles CRediT declarados. Con granularidad imposible en los sistemas actuales, y sin depender de los datos de Elsevier o Clarivate para construir ese reporte.

**Argumento presupuestario concreto.** Si los investigadores de una universidad publican y leen principalmente dentro del ecosistema libre — con Lumen como capa de experiencia — el argumento para renovar contratos con las editoriales comerciales se debilita progresivamente. Parte de lo que hoy gastan en suscripciones puede redirigirse a financiar la infraestructura de LUMEN Journals como bien común institucional.

**Participación en el ecosistema de revisión.** Las universidades verificadas pueden canalizar la capacidad revisora de sus investigadores hacia journals del ecosistema — con trazabilidad completa de esa contribución y sin que ese trabajo desaparezca en el sistema invisible del peer review actual.

---

## El Momento de Fractura

La Capa 3 tiene un horizonte claro de lo que significa el éxito. No es una métrica de usuarios ni de papers publicados. Es un momento cualitativo:

**Cuando un comité de evaluación puede revisar el perfil Lumen de un candidato — respaldado por universidades verificadas, con contribuciones CRediT trazables, con peer reviews documentados, con publicaciones en journals del ecosistema — y considerarlo evidencia legítima de trayectoria académica.**

Ese es el momento en que la dependencia del sello editorial empieza a fracturarse de verdad. No porque Lumen haya derrotado a Elsevier — sino porque la comunidad académica construyó, dentro de Lumen, la infraestructura de reputación alternativa que hace ese sello cada vez menos necesario.

Un investigador de la UC Chile o la UNAM debería poder construir toda su carrera dentro del ecosistema — sin haber cedido un solo copyright, sin haber pagado un solo APC, con cada contribución al conocimiento colectivo trazable, verificada y reconocida. Eso es lo que la Capa 3 hace posible.

---

## La Relación entre las Tres Capas

La Capa 3 no funciona sin las capas anteriores — y las capas anteriores no alcanzan su potencial sin la Capa 3.

La Capa 1 construye la confianza del investigador resolviendo su problema cotidiano. Cada investigador que usa LUMEN Research construye un AKM, una librería, un historial de trabajo que alimenta su perfil en la Capa 3.

La Capa 2 construye el índice que hace posible el matching de revisores en LUMEN Journals y da visibilidad global a lo que los journals del ecosistema publican. Cuando un paper nace en LUMEN Journals, Alejandría ya lo conoce.

La Capa 3 convierte el uso individual en infraestructura colectiva. Los perfiles verificados dan credibilidad a los journals. Los journals dan destino a los papers escritos en LUMEN Research. Las universidades verificadas dan legitimidad institucional al ecosistema completo.

Cada capa tiene valor independiente. La secuencia importa porque la confianza se construye de abajo hacia arriba — pero la visión solo se completa cuando las tres están activas.

---

## Lo Que la Capa 3 No Es

**No es un actor editorial.** Lumen no tiene posiciones sobre qué investigación vale más ni compite por prestigio disciplinar. Provee infraestructura — las decisiones editoriales pertenecen a las comunidades que usan esa infraestructura.

**No es un reemplazo del h-index por decreto.** Las métricas alternativas emergen del uso y del reconocimiento de la comunidad — no de una decisión unilateral de Lumen de que el h-index está mal.

**No es Sci-Hub con gestión editorial.** La Capa 3 no resuelve el acceso a contenido bajo paywall — eso no es su problema. Su problema es construir la infraestructura para que el conocimiento nuevo nazca libre desde el origen.

**No es una editorial.** LUMEN Journals es una plataforma que journals independientes usan. No es el journal. La distinción es la misma que entre WordPress y un blog — WordPress no escribe el contenido ni responde por él.

---

*LUMEN — Capa 3: El Ecosistema · Versión 1.0 · Abril 2026*
*Documento vivo — se actualiza con el proyecto.*
