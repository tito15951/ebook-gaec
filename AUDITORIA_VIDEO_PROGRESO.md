# Auditoría visual de videos — progreso

Fecha de inicio: 2026-11-16 (America/Bogota)

## Reglas de control

- Fuente: texto visible en las diapositivas de cada video de YouTube abierto en el navegador integrado.
- No se usa el audio como fuente y no se completan fragmentos con fuentes externas.
- Un video solo pasa a `revisado-completo` después de reproducirse desde 00:00 hasta el final.
- Los tiempos son aproximados porque incluyen animaciones de entrada y salida.
- No se guardan capturas ni imágenes procedentes de los videos.

## Estado general

| Módulo | Videos esperados | Revisados completos | JSON actualizado | TypeScript actualizado | Estado |
|---|---:|---:|---|---|---|
| 1 | 8 | 8 | Sí: videos 1–8 actualizados | Sí: videos 1–8 actualizados | Completo |
| 2 | 8 | 2 | Parcial: videos 1–2 actualizados | Parcial: videos 1–2 actualizados | En curso |
| 3 | 8 | 0 | No | No | Pendiente |
| 4 | 16 | 0 | No | No | Pendiente |
| 5 | 8 | 0 | No | No | Pendiente |
| 6 | 8 | 0 | No | No | Pendiente |
| 7 | 7 | 0 | No | No | Pendiente |

## Módulo 1 — Entorno clínico en prácticas hospitalarias

### Video 1 — Introducción

- URL: `https://www.youtube.com/watch?v=iphiYqYTtQM`
- Duración mostrada: `00:01:43`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **7**
- Secuencia aproximada:
  1. `00:00` — Índice del capítulo 1 (ocho entradas).
  2. `~00:04` — Pregunta: “¿Cómo facilita la GUÍA la inmersión inicial del Físico Médico Clínico en el entorno hospitalario?” y rótulo “Capítulo 1 | Inmersión del Estudiante de Física Médica en el Entorno Clínico”.
  3. `~00:28` — Reaparición del índice del capítulo 1.
  4. `~00:40` — Título “Introducción”, número “01” e imagen sin texto adicional.
  5. `~01:05` — Contexto de la Maestría, logotipo de la Universidad Nacional y certificado de acreditación de la IOMP. Incluye texto y firmas que el JSON actual no registra literalmente.
  6. `~01:25` — “La GUÍA busca que el estudiante adquiera las herramientas necesarias para su desempeño en las prácticas clínicas.”
  7. `~01:37` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - El JSON registra 5 entradas y omite cambios visuales reales (índice repetido, título independiente y cierre).
  - La entrada institucional es una reformulación y no una transcripción literal completa.
  - Falta texto visible del certificado de acreditación.
- Texto ilegible pendiente:
  - `~01:05`, certificado IOMP: los nombres/firma y cargos impresos en tamaño muy pequeño requieren una segunda lectura ampliada antes de cerrar el módulo; no deben inferirse.
- Imagen pendiente sugerida:
  - Módulo 1; lección Introducción; `assets/images/Introduccion/M1-01-pregunta-introductoria.png`; composición de la pregunta introductoria y personaje de la diapositiva.

### Video 2 — Fundamentos de la creación de la Guía

- URL: `https://www.youtube.com/watch?v=Z5tbo4T-Zy8`
- Duración mostrada: `00:01:37`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **5**
- Secuencia aproximada:
  1. `~00:01` — “Fundamentos para la creación de la Guía de Adaptación al Entorno Clínico”; número “02”; monitor con “GUÍA DE ADAPTACIÓN AL ENTORNO CLÍNICO / MAESTRÍA EN FÍSICA MÉDICA”.
  2. `~00:16` — Integración al entorno clínico, cita de Galicia Ayala et al. y referencia bibliográfica al pie.
  3. `~00:24` — Teresa Eudaldo, cita sobre las prácticas hospitalarias y referencia bibliográfica completa al pie.
  4. `~00:44` — Bloques “SABER”, “SABER HACER” y “DEBER SER”.
  5. `~00:56` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - El JSON registra 4 entradas y omite el título visual completo, ambas referencias bibliográficas y el cierre.
  - Las citas y los tres bloques de competencias están resumidos/parafraseados; deben reemplazarse por el texto literal visible.
- Texto ilegible pendiente:
  - `~00:16`, referencia de Galicia Ayala et al.: el último dígito del año no quedó confirmado en la primera lectura ampliada.
- Imagen pendiente sugerida:
  - Módulo 1; lección Fundamentos de la creación de la Guía; `assets/images/Introduccion/M1-02-fundamentos-guia.png`; composición de los fundamentos, citas y elementos gráficos de las diapositivas.

### Video 3 — ¿Qué es un entorno clínico?

- URL: `https://www.youtube.com/watch?v=1pV-LB-E4zs`
- Duración mostrada: `00:01:14`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **4**
- Secuencia aproximada:
  1. `~00:01` — Título “¿Qué es un entorno clínico?”, número “03”.
  2. `~00:08` — Definición del entorno clínico, contraste con aula/laboratorio y exigencia de reconfigurar el rol profesional.
  3. `~00:24` — El entorno clínico como sistema de interacción y consolidación de la identidad profesional.
  4. `~00:40` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - El JSON registra solo las dos diapositivas de desarrollo; omite el título visual y el cierre.
  - Deben conservarse los párrafos exactamente como aparecen, con su puntuación y énfasis, sin convertirlos en explicación editorial.
- Imagen pendiente sugerida:
  - Módulo 1; lección ¿Qué es un entorno clínico?; `assets/images/Introduccion/M1-03-entorno-clinico.png`; título y composiciones visuales de las dos diapositivas de desarrollo.

### Video 4 — Procesos de aprendizaje en el entorno hospitalario

- URL: `https://www.youtube.com/watch?v=cCZLSBPV6go`
- Duración mostrada: `00:01:22`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **5**
- Secuencia aproximada:
  1. `~00:01` — Título “Procesos de aprendizaje en el entorno hospitalario”, número “04”.
  2. `~00:12` — “Equilibrando la teoría y la práctica en la educación médica”: comparación Aula/Hospital y frase inferior sobre poner la teoría en acción.
  3. `~00:24` — “COMPLEJIDAD OCULTA EN EL ENTORNO HOSPITALARIO”: dos párrafos, diagrama de iceberg, rótulos de factores técnicos/humanos/organizativos y referencia bibliográfica completa.
  4. `~00:40` — “Competencias en Física Médica / Desde lo técnico hasta lo interpersonal”: escala de cinco competencias y bloque “Aprendizaje significativo e identidad profesional”.
  5. `~00:48` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - El JSON omite el título visual y el cierre.
  - Faltan rótulos completos del diagrama de complejidad, la referencia de Galicia Ayala et al. (2010), la escala técnica/interpersonal y varios textos internos de la diapositiva de competencias.
- Imagen pendiente sugerida:
  - Módulo 1; lección Procesos de aprendizaje en el entorno hospitalario; `assets/images/Introduccion/M1-04-aprendizaje-hospitalario.png`; comparación Aula/Hospital, iceberg de complejidad y escala de competencias.

### Video 5 — Importancia de la comunicación interpersonal

- URL: `https://www.youtube.com/watch?v=4IeBzU8Hf3Y`
- Duración mostrada: `00:01:08`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **4**
- Secuencia aproximada:
  1. `~00:01` — Título “Importancia de la comunicación interpersonal”, número “05”.
  2. `~00:16` — “El tutor clínico facilita la integración del estudiante”: Integración, Seguridad y Tutor clínico como mediador.
  3. `~00:24` — Texto de Vizcaya Moreno et al. (2005), diagrama Conocimiento académico/Comunicación interpersonal/Participación activa, frase destacada y referencia bibliográfica completa.
  4. `~00:40` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - Falta el cierre y la referencia bibliográfica completa.
  - El JSON reduce el diagrama a frases corridas y omite su orden y numeración visual 1–2–3.
- Imagen pendiente sugerida:
  - Módulo 1; lección Importancia de la comunicación interpersonal; `assets/images/Introduccion/M1-05-comunicacion-interpersonal.png`; diagrama del tutor clínico y secuencia 1–2–3 de comunicación.

### Video 6 — Integración vs. Adaptación

- URL: `https://www.youtube.com/watch?v=Tgq6r4_stKw`
- Duración mostrada: `00:01:07`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **4**
- Secuencia aproximada:
  1. `~00:01` — Título “Integración vs. Adaptación”, número “06”.
  2. `~00:12` — “INTEGRACIÓN AL ENTORNO CLÍNICO”: cinco etapas y referencia de Galicia Ayala et al. (2010).
  3. `~00:24` — “CICLO DE ADAPTACIÓN DEL ESTUDIANTE”: Integración, Asimilación, Acomodación y Modificación; referencia de Córdova-León y Fernández-Huerta (2019) y DOI visible.
  4. `~00:44` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - Faltaban ambas referencias bibliográficas, el DOI y el cierre institucional.
  - Algunas frases de las etapas estaban reformuladas en vez de conservar el texto literal.
- Imagen pendiente sugerida:
  - Módulo 1; lección Integración vs. Adaptación; `assets/images/Introduccion/M1-06-integracion-adaptacion.png`; ruta de integración al entorno clínico y ciclo de adaptación del estudiante.

### Video 7 — Estrategias

- URL: `https://www.youtube.com/watch?v=miC6b-B9NgI`
- Duración mostrada: `00:01:04`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **4**
- Secuencia aproximada:
  1. `~00:01` — Título “Estrategias”, número “07”.
  2. `~00:12` — Estrategias para la adaptación: Escuchar y Observar; Respetar las Dinámicas Institucionales; Seguir Orientaciones; colaboración interdisciplinar.
  3. `~00:24` — Actitud abierta, flexible y resiliente; adaptación a estilos de trabajo; gestión del estrés y dos estrategias de autocuidado.
  4. `~00:44` — Cierre con “UNIVERSIDAD NACIONAL DE COLOMBIA”.
- Diferencias detectadas frente al JSON actual:
  - Faltaban el número de lección, rótulos exactos del diagrama, cierre institucional y parte de la jerarquía visual.
  - Se corrigió “interdisciplinaria” a “interdisciplinar”, tal como aparece en la diapositiva.
- Imagen pendiente sugerida:
  - Módulo 1; lección Estrategias; `assets/images/Introduccion/M1-07-estrategias.png`; diagrama de las tres estrategias y composición sobre resiliencia y autocuidado.

### Video 8 — Testimonios

- URL: `https://www.youtube.com/watch?v=OX_TWj0rXTQ`
- Duración mostrada: `00:12:29`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **12**
- Secuencia aproximada:
  1. `~00:00` — Título “Testimonios”, número “08”.
  2. `~00:25` — M.Sc. Johana Velazco, Medicina Nuclear: experiencia al ingresar por primera vez a una institución clínica.
  3. `~00:56` — Johana Velazco: experiencia al explicar conceptos de física médica a otros profesionales de la salud.
  4. `~02:01` — Johana Velazco: anécdota de los primeros momentos.
  5. `~02:15` — M.Sc. Diego Montufar, Radioterapia: preparación para iniciar las prácticas clínicas; también aparece el rótulo “Diego Montufar Hidalgo”.
  6. `~03:20` — Diego Montufar: experiencia al explicar conceptos de física médica a otros profesionales de la salud.
  7. `~07:07` — M.Sc. Jairo Fernando Poveda, Radiología y Medicina Nuclear: experiencia al llegar por primera vez a una institución clínica.
  8. `~08:47` — Jairo Fernando Poveda: experiencia al explicar conceptos de física médica a otros profesionales de la salud.
  9. `~09:31` — Jairo Fernando Poveda: anécdota de los primeros momentos.
  10. `~10:01` — M.Sc. Nathaly Barbosa, Medicina Nuclear y Radiología: experiencia al ingresar por primera vez a una institución clínica.
  11. `~11:01` — Nathaly Barbosa: experiencia al explicar conceptos de física médica a otros profesionales de la salud.
  12. `~11:49` — Nathaly Barbosa: anécdota de los primeros momentos.
- Diferencias detectadas y corregidas:
  - Faltaban la segunda pregunta de Diego Montufar y la tercera pregunta de Nathaly Barbosa.
  - Se corrigieron tratamientos y verbos que estaban parafraseados: “tu”, “ti”, “tienes” y “recuerdes” en las preguntas de Jairo Fernando Poveda.
  - Se corrigió el segundo rótulo de Johana Velazco y se añadió el apellido visible “Hidalgo” de Diego Montufar.
  - Se añadió el número de sección “08” y se eliminó del e-book la presentación resumida que no formaba parte del texto visible.
- Texto ilegible pendiente:
  - Ninguno en los rótulos y preguntas principales. El texto bordado de la bata de Diego Montufar es demasiado pequeño para una transcripción fiable y no se ha inventado ni incorporado.
- Imagen pendiente sugerida:
  - Módulo 1; lección Testimonios; `assets/images/Introduccion/M1-08-testimonios.png`; composición visual de los cuatro testimonios y sus rótulos de identificación.

## Actualizaciones incrementales aplicadas

- `src/app/content/module1-video-text.json`: videos 1–8 reemplazados/ampliados con la secuencia visual confirmada, referencias, rótulos, cierres, descripciones de imágenes y pendientes ilegibles.
- `src/app/content/module1.ts`: `contentBlocks` de los videos 1–8 actualizados para mostrar el texto visible confirmado en el e-book, conservando los videos embebidos.
- Validación estática: `module1-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de la actualización.
- Correspondencia estática del módulo 1: **8** lecciones en el JSON, **8** videos embebidos en TypeScript, **8** URL únicas en cada archivo y ninguna diferencia entre ambos inventarios.

## Módulo 2 — Retos éticos para Físicos Médicos en el cuidado de la salud

### Video 1 — Introducción

- URL: `https://www.youtube.com/watch?v=FJkS-u_5I7E`
- Duración mostrada: `00:02:38`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **12** (incluye las construcciones progresivas de texto y listas).
- Contenido confirmado: índice de siete apartados; título “Introducción | Capítulo 2 | 01”; dos bloques introductorios completos; obligación ética principal; propósito del capítulo; secuencia “La Importancia de la formación en Ética” con cuatro elementos; frase final sobre saber qué hacer y comprender por qué y cómo hacerlo.
- Diferencias corregidas:
  - El JSON anterior reducía los párrafos a tres frases y omitía el título de sección, los bloques completos, las construcciones progresivas y la frase final.
  - El TypeScript sustituía el texto visible por resúmenes y un “Propósito” editorial que no aparece en pantalla; fue reemplazado por la transcripción literal.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección Introducción; `assets/images/Modulo1/M2-01-introduccion-etica.png`; composición visual de la introducción ética, el bienestar del paciente y la secuencia de formación en ética.
- Validación estática: `module2-video-text.json` debe comprobarse con `ConvertFrom-Json` después de esta actualización.

### Video 2 — La ética en el cuidado de la salud

- URL: `https://www.youtube.com/watch?v=oSO6arc8czc`
- Duración mostrada: `00:02:28`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **10**.
- Omisiones corregidas: cita de Aristóteles; justificación y optimización; documentos normativos IAEA, Sociedad Española de Física Médica, AAPM e ICRP; publicaciones IAEA 78 e ICRP 157; inclusión/empatía; textos completos de los seis grupos de principios éticos; cierre institucional.
- Texto ilegible pendiente: ninguno en el texto principal; se conservaron los títulos legibles de las portadas sin inventar el texto editorial diminuto.
- Imagen pendiente sugerida:
  - Módulo 2; lección La ética en el cuidado de la salud; `assets/images/Modulo1/M2-02-etica-cuidado-salud.png`; composición de Aristóteles, documentos normativos, publicaciones IAEA/ICRP y principios éticos.

## Próximo punto de reanudación

### Video 3 — Responsabilidades y roles del Físico Médico

- URL: `https://www.youtube.com/watch?v=NXuF38fpiP0`
- Duración mostrada: `00:03:22`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **10**.
- Omisiones corregidas: portada y número de sección; segunda frase completa sobre preparación y deliberación ética; texto íntegro de beneficencia/no maleficencia, prudencia/precaución, justicia, autonomía/dignidad, rendición de cuentas, honestidad/transparencia e inclusión.
- Diferencias corregidas: se reemplazaron las formulaciones resumidas del JSON y del TypeScript por el texto literal visible y se conservaron las viñetas de rendición de cuentas.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección Responsabilidades y roles del Físico Médico; `assets/images/Modulo1/M2-03-responsabilidades-roles.png`; composición sobre juicio autónomo y los siete principios éticos presentados.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

## Próximo punto de reanudación

### Video 4 — Conducta profesional

- URL: `https://www.youtube.com/watch?v=c05d5H7Og8o`
- Duración mostrada: `00:02:16`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **10** (incluye dos construcciones progresivas y el cierre institucional).
- Omisiones corregidas: definición literal; respeto como acción constante y valor central; responsabilidad primordial con el paciente; respeto al paciente y la familia; respeto a colegas y otros profesionales con cinco principios; analogía musical completa; ambiente de trabajo justo; comunicación con el público; cierre de la Universidad Nacional de Colombia.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección Conducta profesional; `assets/images/Modulo1/M2-04-conducta-profesional.png`; composición sobre respeto al paciente, familia, colegas y público.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

## Próximo punto de reanudación

### Video 5 — La ética en la investigación

- URL: `https://www.youtube.com/watch?v=oMDyHwOdEOA`
- Duración mostrada: `00:00:48`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **3** (dos diapositivas de contenido y cierre institucional).
- Omisiones corregidas: redacción literal sobre cumplimiento ético y gestión de datos; encabezado “Se manifiesta de dos formas”; principios aplicables; ciencia colaborativa; frase íntegra de autoría, revisión por pares y privacidad del paciente; cierre institucional.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección La ética en la investigación; `assets/images/Modulo1/M2-05-etica-investigacion.png`; composición sobre integridad científica, gestión de datos, colaboración, publicación y privacidad.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

## Próximo punto de reanudación

### Video 6 — La ética en la educación

- URL: `https://www.youtube.com/watch?v=3IYDslRiupw`
- Duración mostrada: `00:01:17`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **8** (incluye construcción progresiva y cierre institucional).
- Omisiones corregidas: portada y número 06; directriz y límites profesionales completos; diapositiva breve sobre evaluaciones justas; derechos fundamentales; responsabilidad académica íntegra; camaradería como obligación ética; respeto profesional; integración de la experiencia del equipo; resolución colegiada de conflictos; cierre institucional.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección La ética en la educación; `assets/images/Modulo1/M2-06-etica-educacion.png`; composición sobre educación ética, derechos, integridad académica, equipo y respeto profesional.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

## Próximo punto de reanudación

### Video 7 — Dilemas éticos

- URL: `https://www.youtube.com/watch?v=HeDTisQdLjU`
- Duración mostrada: `00:01:39`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **6** (portada, cuatro estados de escenarios y cierre institucional).
- Omisiones corregidas: textos literales de la situación y dilema del escenario hospitalario 1; principios íntegros de registros en control de calidad; situación y dilema del escenario 2; los tres grupos de principios aplicados; cierre institucional.
- Inconsistencia corregida: la “omisión de un estudio previo” no aparece en este video; se retiró de esta lección TypeScript. Ese escenario pertenece al video 8 y se conserva allí para su auditoría.
- Texto ilegible pendiente: ninguno. Se conservaron literalmente las construcciones gramaticales visibles, incluso “u orientar”, “medico”, la repetición “paciente paciente” y “mas”.
- Imagen pendiente sugerida:
  - Módulo 2; lección Dilemas éticos; `assets/images/Modulo1/M2-07-dilemas-eticos.png`; composición de los dos escenarios hospitalarios y sus principios aplicados.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

## Próximo punto de reanudación

### Video 8 — Ejercicio

- URL: `https://www.youtube.com/watch?v=gH0NIb88LNY`
- Duración mostrada: `00:03:29`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **15** (incluye cuatro construcciones progresivas y cierre institucional).
- Omisiones corregidas: panorama de radiología, radioterapia y medicina nuclear; situación, dilema y principios del control anual de mamografía; situación, dilema, referencia visible y principios del error de planeación BT HDR; caso completo de Tecnecio-99m en embarazo y sus principios; cuatro estados de la lista sobre formación ética; frase final completa; cierre institucional.
- Cuestionario: conservado sin cambios.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente sugerida:
  - Módulo 2; lección Ejercicio; `assets/images/Modulo1/M2-08-ejercicio.png`; composición de los tres escenarios clínicos y la secuencia de formación ética.
- Validación estática: `module2-video-text.json` se leyó correctamente con `ConvertFrom-Json` después de esta actualización.

### Comprobación estática final del módulo 2

- Videos revisados visualmente de principio a fin: **8 de 8**.
- Estados visuales/diapositivas por video: **12, 10, 10, 10, 3, 8, 6 y 15**.
- Correspondencia de inventarios: **8** lecciones en el JSON, **8** videos embebidos en TypeScript, **8** identificadores únicos en cada archivo y ninguna diferencia entre ambos inventarios.
- JSON: lectura correcta con `ConvertFrom-Json`.
- Videos embebidos y cuestionario del ejercicio: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 1** desde `00:00`, después de completar la comprobación estática final del módulo 2.

## Módulo 3 — Protección y Seguridad Radiológica

### Video 1 — Generalidades

- URL: `https://www.youtube.com/watch?v=Y6BozsjSak0`
- Duración mostrada: `00:04:52`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **15**.
- Omisiones corregidas: pregunta introductoria; índice completo de ocho apartados; definición literal de protección radiológica; formas y tipos de radiación; etiquetas del espectro; exposición externa e interna; magnitudes, unidades y conversiones; definiciones completas de dosis absorbida, equivalente y efectiva; fuentes naturales y artificiales; valores de exposición en transporte aéreo y por altitud; componentes de la radiación de fondo natural; exposiciones médicas; clasificación de exposiciones; gráficas y etiquetas de efectos determinísticos y estocásticos.
- Textos ilegibles pendientes:
  - `00:01:20`, diapositiva del espectro: exponentes numéricos diminutos junto a longitud de onda y frecuencia.
  - `00:02:40`, definiciones de dosis: URL de referencia inferior, demasiado pequeña para confirmar carácter por carácter.
  - `00:04:34`, gráficas de efectos: autoría bibliográfica inferior; se distingue el título *Radiation Biology for Medical Physicists* y el año 2017, pero no todos los caracteres de los autores.
- Imágenes pendientes:
  - `assets/images/Modulo3/M3-01-01-espectro-radiacion.png`: espectro no ionizante/ionizante.
  - `assets/images/Modulo3/M3-01-02-exposicion-externa-interna.png`: comparación externa/interna.
  - `assets/images/Modulo3/M3-01-03-magnitudes-dosimetricas.png`: dosis absorbida, equivalente y efectiva.
  - `assets/images/Modulo3/M3-01-04-fuentes-y-dosis.png`: fuentes naturales y exposiciones médicas.
  - `assets/images/Modulo3/M3-01-05-efectos-radiacion.png`: gráficas de efectos determinísticos y estocásticos.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 2 — Organismos internacionales** desde `00:00`.

### Video 2 — Organismos internacionales

- URL: `https://www.youtube.com/watch?v=euNOvdgtYTE`
- Duración mostrada: `00:02:37`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **9** (incluye dos construcciones progresivas del panel WHO/UNSCEAR/ILO y el cierre institucional).
- Omisiones corregidas: mapa completo de organismos; definición, año de fundación, funciones y publicaciones visibles de ICRP e ICRU; definición, funciones y estándares del IAEA; definición, funciones y documentos de WHO; evidencia, efectos y reportes de UNSCEAR; protección ocupacional, convenio y guías de ILO; cierre de la Universidad Nacional de Colombia.
- Texto ilegible pendiente: ninguno en el texto principal; no se inventó el texto editorial microscópico de las portadas que no era legible carácter por carácter.
- Imágenes pendientes:
  - `assets/images/Modulo3/M3-02-01-mapa-organismos.png`: mapa de organismos alrededor de ICRP.
  - `assets/images/Modulo3/M3-02-02-publicaciones-icrp-icru.png`: portadas ICRP/ICRU.
  - `assets/images/Modulo3/M3-02-03-estandares-iaea.png`: guías y estándares IAEA.
  - `assets/images/Modulo3/M3-02-04-oms-unscear-oit.png`: panel conjunto WHO/UNSCEAR/ILO.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 3 — Marco legal Colombiano** desde `00:00`.

### Video 3 — Marco legal Colombiano

- URL: `https://www.youtube.com/watch?v=mPXp9RxEAU4`
- Duración mostrada: `00:03:21`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **5**.
- Omisiones corregidas: diagrama completo de competencias entre MinMinas, MinSalud, Servicio Geológico Colombiano, autoridades de salud e INVIMA; descripciones literales de siete resoluciones de MinMinas y cuatro resoluciones de MinSalud, incluida la Resolución 9031 de 1990 que faltaba en el JSON anterior; cierre institucional.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M3-03-01-competencias-normativas.png` y `M3-03-02-lineas-tiempo-resoluciones.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 4 — Principios de protección radiológica** desde `00:00`.

### Video 4 — Principios de protección radiológica

- URL: `https://www.youtube.com/watch?v=YFbx6BaIREo`
- Duración mostrada: `00:01:40`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **7**.
- Omisiones corregidas: relación de los tres principios con fuentes, individuos y situaciones de exposición; dos párrafos completos de justificación; dos párrafos completos de optimización; desarrollo y significado de ALARA; dos párrafos completos sobre aplicación de límites de dosis; cierre institucional.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M3-04-01-tres-principios.png` y `M3-04-02-alara.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 5 — Restricciones de dosis y niveles de radiación** desde `00:00`.

### Video 5 — Restricciones de dosis y niveles de radiación

- URL: `https://www.youtube.com/watch?v=80ep8QlN80k`
- Duración mostrada: `00:02:01`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **6** (incluye la construcción progresiva de la tabla de situaciones de exposición).
- Omisiones corregidas: contraste entre límites, restricciones y referencias; tabla de exposición planificada, de emergencia y existente para ocupacional, público y médica; tabla completa de límites y notas visibles; cambio de cristalino de 150 a 20 mSv; condiciones de promediación y referencia ICRP.
- Texto ilegible pendiente: parte final de las notas diminutas c, d y e de la tabla intermedia, aproximadamente `00:01:05`.
- Imágenes pendientes: `M3-05-01-limites-restricciones-referencias.png` y `M3-05-02-tablas-icrp.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 6 — Protección frente a la radiación externa** desde `00:00`.

### Video 6 — Protección frente a la radiación externa

- URL: `https://www.youtube.com/watch?v=9-VGo9Y0LQw`
- Duración mostrada: `00:07:49`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **25**.
- Omisiones corregidas: comparación inicial de radiaciones y blindajes; interacción, blindaje y efectos de partículas alfa y beta; radiación gamma y rayos X; dispersión, fisión, moderación, absorción y efectos de neutrones; interacción, blindaje y efectos de protones; zonas controladas y supervisadas; controles de tiempo, distancia y blindaje; monitorización individual y del lugar de trabajo.
- Texto ilegible pendiente: URL diminuta al pie del diagrama inicial (`~00:00:28`) y texto diminuto de la franja inferior del aviso de zona controlada (`~00:06:02`).
- Imágenes pendientes: `M3-06-01-tipos-radiacion-blindajes.png`, `M3-06-02-interacciones-particulas.png`, `M3-06-03-zonas-radiologicas.png`, `M3-06-04-tiempo-distancia-blindaje.png` y `M3-06-05-monitorizacion-dosis.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 7 — Protección frente a la radiación interna** desde `00:00`.

### Video 7 — Protección frente a la radiación interna

- URL: `https://www.youtube.com/watch?v=9xO7WB1Lrjw`
- Duración mostrada: `00:02:53`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: definición y vías de incorporación; control de contaminación radiactiva; zonas controladas, extracción, ventilación y monitorización; EPP y normas de higiene; métodos y finalidad de la monitorización interna; cierre institucional.
- Texto ilegible pendiente: palabras finales de dos etiquetas pequeñas, “No comer, beber o fumar en …” y “Lavado de manos después de manipular …”, aproximadamente `00:01:56`.
- Imágenes pendientes: `M3-07-01-vias-incorporacion.png`, `M3-07-02-control-epp-higiene.png` y `M3-07-03-monitorizacion-interna.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 3, video 8 — Materiales de radioprotección** desde `00:00`.

### Video 8 — Materiales de radioprotección

- URL: `https://www.youtube.com/watch?v=p43SdvxK1AM`
- Duración mostrada: `00:01:48`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: etiquetas visibles del collage de materiales y la instrucción literal de revisión periódica de delantales.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M3-08-01-materiales-radioproteccion.png` y `M3-08-02-revision-delantales.png`.
- Cuestionarios y video embebido: conservados.

## Módulo 3 — cierre

- Videos revisados de principio a fin: **8 de 8**.
- Conteo de estados visuales por video: **15, 9, 5, 7, 6, 25, 6 y 3**.
- JSON y TypeScript actualizados tras cada video.
- Próximo punto de reanudación: **Módulo 4, primer video pendiente según inventario y estructura de submódulos**.

## Módulo 4 — Fundamentos de oncología

### Video 1 — Introducción

- URL: `https://www.youtube.com/watch?v=6W3PQNQoWsA`
- Duración mostrada: `00:01:05`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **4**.
- Omisiones corregidas: pregunta introductoria, índice completo de ocho apartados, portada de la sección, texto literal sobre el cáncer como problema global, dato Globocan 2022 y referencia bibliográfica visible.
- Contenido retirado tras comprobarlo: bloque sobre “Transición epidemiológica en Colombia”, que no aparece en este video y contravenía la exigencia de usar solo las diapositivas.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-01-01-pregunta-introductoria.png` y `M4-01-02-cancer-problema-global.png`.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 2 — Breve definición e historia del cáncer** desde `00:00`.

### Video 2 — Breve definición e historia del cáncer

- URL: `https://www.youtube.com/watch?v=b8FxJ7KBXrc`
- Duración mostrada: `00:00:26`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: dos definiciones visibles con redacción distinta; términos sangre, linfa y contigüidad; “Cancrum”; cronología completa con rayos X, Emil Grubbé, gas mostaza, ADN, imagenología, Proyecto Genoma Humano y cierre institucional.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-02-01-definicion-cancer.png` y `M4-02-02-cronologia-cancer.png`.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 3 — Epidemiología** desde `00:00`.

### Video 3 — Epidemiología del cáncer en el mundo y en Colombia

- URL: `https://www.youtube.com/watch?v=tE2wAuOmBcs`
- Duración mostrada: `00:01:55`
- Estado: `revisado-completo`
- Estados visuales/diapositivas relevantes encontrados: **7**.
- Omisiones corregidas: definiciones literales y fórmulas de incidencia acumulada, prevalencia y tasa de mortalidad; cifras regionales de incidencia y mortalidad mundial; cánceres diagnosticados por sexo; prevalencia y cinco cánceres más frecuentes en Colombia; mortalidad nacional; resumen de casos nuevos, muertes y riesgo acumulado.
- Texto ilegible pendiente: etiquetas interiores pequeñas de países o subregiones en las gráficas mundiales, aproximadamente `00:00:36`. Se conservaron todos los rótulos regionales y cifras que sí son legibles.
- Imágenes pendientes: `M4-03-01-definiciones-formulas.png`, `M4-03-02-estadisticas-mundiales.png`, `M4-03-03-canceres-colombia.png` y `M4-03-04-resumen-colombia.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 4 — Fundamentos básicos de patología** desde `00:00`.

### Video 4 — Fundamentos básicos de patología

- URL: `https://www.youtube.com/watch?v=oQsa-XKhyms`
- Duración mostrada: `00:01:57`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **12**.
- Omisiones corregidas: portada; tres generalidades genéticas de las neoplasias; definición literal de neoplasia; parénquima y estroma; características benignas y malignas; diez características distintivas del cáncer; carcinomas, sarcomas, linfomas y leucemias; referencias y URLs visibles; lámina final de nomenclatura.
- Texto ilegible pendiente: referencia bibliográfica inferior del diagrama de características distintivas, aproximadamente `00:01:20`; contenido de las celdas de la tabla de nomenclatura, aproximadamente `00:01:50`.
- Imágenes pendientes: `M4-04-01-neoplasias-genetica.png`, `M4-04-02-composicion-neoplasias.png`, `M4-04-03-benigna-maligna.png`, `M4-04-04-hallmarks.png`, `M4-04-05-subtipos-histologicos.png` y `M4-04-06-nomenclatura-tumores.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 5 — Generalidades del abordaje diagnóstico del cáncer** desde `00:00`.

### Video 5 — Generalidades del abordaje diagnóstico del cáncer

- URL: `https://www.youtube.com/watch?v=Oijv-d1OjWA`
- Duración mostrada: `00:03:40`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **23**.
- Omisiones corregidas: detección temprana; cuatro programas de tamizaje; confirmación histopatológica; biopsias excisional, incisional, BACAF y Trucut; citología e inmunohistoquímica; estadificación AJCC y TNM; ejemplos completos T1-T4, N1-N3 y M para cáncer de mama; sufijos clínico y patológico; recomendaciones de imágenes para enfermedad no metastásica, recidivante y estadio IV.
- Texto ilegible pendiente: URLs completas en letra muy pequeña al pie de las láminas de biopsias, aproximadamente `00:00:50-00:01:10`. La entidad fuente visible quedó registrada.
- Imágenes pendientes: `M4-05-01-deteccion-tamizaje.png`, `M4-05-02-biopsias.png`, `M4-05-03-citologia-ihq.png`, `M4-05-04-tnm-general.png`, `M4-05-05-tnm-mama.png` y `M4-05-06-imagenes-diagnosticas.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 6 — Generalidades del tratamiento del cáncer** desde `00:00`.

### Video 6 — Generalidades del tratamiento del cáncer

- URL: `https://www.youtube.com/watch?v=vUH9P0Z_gYA`
- Duración mostrada: `00:05:35`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **24**.
- Omisiones corregidas: clasificación completa de tratamientos sistémicos y locales; cirugía radical, temporalidad neoadyuvante y adyuvante, patología quirúrgica y márgenes; definición, demanda, acceso y temporalidad de radioterapia; teleterapia y braquiterapia; mecanismos directo e indirecto y radiosensibilidad por ciclo celular; terapia sistémica; usos y mecanismos de quimioterapia; terapia metabólica y composición de radiofármacos.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-06-01-modalidades-tratamiento.png`, `M4-06-02-cirugia-patologia.png`, `M4-06-03-radioterapia-colombia.png`, `M4-06-04-tecnicas-radioterapia.png`, `M4-06-05-radiobiologia.png`, `M4-06-06-quimioterapia.png` y `M4-06-07-terapia-metabolica.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 7 — Sistema nervioso central** desde `00:00`.

### Video 7 — Sistema nervioso central

- URL: `https://www.youtube.com/watch?v=EKwNkAMWLSw`
- Duración mostrada: `00:01:40`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: se sustituyó el resumen por todas las cajas y ramas visibles de los algoritmos de gliomas de bajo y alto grado, incluidos resecabilidad, estado general, resección completa, R0, factores pronósticos adversos, observación, adyuvancia y tratamiento definitivo hipofraccionado.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-01-snc.png`.
- Video embebido: conservado.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 8 — Cabeza y cuello** desde `00:00`.

### Video 8 — Cabeza y cuello

- URL: `https://www.youtube.com/watch?v=86DdDEPGNhg`
- Duración mostrada: `00:00:45`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **5**.
- Omisiones corregidas: cavidad nasal y senos paranasales; nasofaringe, orofaringe e hipofaringe; laringe; glándulas salivales; cavidad oral; se incorporaron todos los subsitios, estadios, rutas terapéuticas y criterios adversos visibles.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-07-02-01-cavidad-nasal-senos.png`, `M4-07-02-02-faringe.png`, `M4-07-02-03-laringe.png`, `M4-07-02-04-glandulas-salivales.png` y `M4-07-02-05-cavidad-oral.png`.
- Video embebido: conservado.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 9 — Pulmón** desde `00:00`.

### Video 9 — Pulmón

- URL: `https://www.youtube.com/watch?v=wmMTKUjjXeU`
- Duración mostrada: `00:00:20`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: se eliminó la afirmación incorrecta de que el video solo mostraba una pregunta introductoria y se transcribió el algoritmo completo de cáncer de pulmón de célula no pequeña, con estadios tempranos y localmente avanzados, resecables y no resecables.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-03-pulmon.png`.
- Audio, cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 10 — Mama** desde `00:00`.

### Video 10 — Mama

- URL: `https://www.youtube.com/watch?v=v4F1ZxoFmhM`
- Duración mostrada: `00:01:00`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **2**.
- Omisiones corregidas: algoritmos completos para estadios tempranos I-IIA y localmente avanzados IIB-IIIC; ramas cN0, mala relación seno-tumor, cN1, HER2+, triple negativo, QT neoadyuvante, ganglio centinela, vaciamiento axilar, WBRT, mastectomía y radioterapia de reja costal, fosa supraclavicular y axila.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-07-04-01-mama-temprano.png` y `M4-07-04-02-mama-localmente-avanzado.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 11 — Gastrointestinales** desde `00:00`.

### Video 11 — Gastrointestinales

- URL: `https://www.youtube.com/watch?v=Lo_I5Xw_H48`
- Duración mostrada: `00:00:55`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: algoritmo completo de cáncer de recto; estadificación RM/TAC, ubicación, MMR, CRM/EMVI/MRF, estadios tempranos T1-T2, T3-T4, preservación de órgano, observación estricta, “Watch and Wait”, tumores de alto riesgo y terapia neoadyuvante total.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-05-gastrointestinales.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 12 — Cuello uterino** desde `00:00`.

### Video 12 — Cuello uterino

- URL: `https://www.youtube.com/watch?v=Sb_DJ__LPf4`
- Duración mostrada: `00:00:40`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: se eliminó la afirmación incorrecta de que el video mostraba solo una pregunta introductoria; se transcribió el algoritmo completo para estadios tempranos I-IB2 y localmente avanzados ≥IB3, incluidos factores patológicos, radioterapia pélvica, quimioterapia concomitante y braquiterapia.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-06-cuello-uterino.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 13 — Endometrio** desde `00:00`.

### Video 13 — Endometrio

- URL: `https://www.youtube.com/watch?v=8Rzf62mDg3w`
- Duración mostrada: `00:00:20`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: se eliminó la afirmación incorrecta de que el video mostraba solo una pregunta introductoria; se transcribieron cirugía, clasificación por grupos de riesgo y las cuatro conductas adyuvantes visibles.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-07-endometrio.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 14 — Pélvicos - Próstata** desde `00:00`.

### Video 14 — Pélvicos - Próstata

- URL: `https://www.youtube.com/watch?v=elxqE82Ln_g`
- Duración mostrada: `00:00:15`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **1**.
- Omisiones corregidas: se eliminó la afirmación incorrecta de que el video mostraba solo una pregunta introductoria; se transcribieron los grupos de bajo, intermedio y alto riesgo, con vigilancia, cirugía, radioterapia y duraciones del bloqueo hormonal.
- Texto ilegible pendiente: ninguno.
- Imagen pendiente: `M4-07-08-prostata.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 15 — Sarcomas** desde `00:00`.

### Video 15 — Sarcomas

- URL: `https://www.youtube.com/watch?v=Ul3xISn2EoA`
- Duración mostrada: `00:01:00`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: radioterapia y quimioterapia neoadyuvantes; histologías de riesgo; primera recaída locorregional; sarcomas de tejidos blandos por tamaño y factores de riesgo; resecciones R0/R1; RIO; evaluación Sarculator y riesgo pronóstico a 10 años.
- Texto ilegible o no visible pendiente: las cajas superiores del primer diagrama quedan fuera del encuadre durante `00:00:01-00:00:39`; no se inventaron.
- Imágenes pendientes: `M4-07-09-01-retroperitoneales.png`, `M4-07-09-02-tejidos-blandos-grado1.png` y `M4-07-09-03-sarculator.png`.
- Audio y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 4, video 16 — Urgencias oncológicas** desde `00:00`.

### Video 16 — Urgencias oncológicas

- URL: `https://www.youtube.com/watch?v=QlSpFUPWlPs`
- Duración mostrada: `00:01:03`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: portada; definición literal; algoritmo de compresión medular; metástasis óseas complicadas; síndrome de vena cava superior; cierre institucional. Se retiró el bloque sobre metástasis cerebrales limitadas después de comprobar que no aparece en el video.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M4-08-01-portada.png`, `M4-08-02-compresion-medular.png`, `M4-08-03-metastasis-oseas.png` y `M4-08-04-vena-cava-superior.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

Iniciar **Módulo 5, video 1** desde `00:00`.

## Módulo 5 — Radioterapia

### Video 1 — Organización y ambiente

- URL: `https://www.youtube.com/watch?v=sbD9F7GgCNo`
- Duración mostrada: `00:05:39`
- Estado: `revisado-completo`.
- Estados visuales/diapositivas relevantes encontrados: **10**.
- Omisiones corregidas: pregunta introductoria e índice completo; organización clínica; protocolos y equipo multidisciplinario; ilustración de radioterapia; flujo completo de tratamiento; niveles de formación clínica; explicación del papel del Físico Médico Clínico; responsabilidades de diseño, seguridad radiológica, dosimetría y optimización.
- Texto ilegible pendiente: niveles I y II y fragmentos inferiores de IV-VI en la secuencia de formación, aproximadamente `00:03:20-00:04:30`, porque quedan parcialmente fuera del encuadre.
- Imágenes pendientes: `M5-01-01-portada-indice.png`, `M5-01-02-organizacion-clinica.png`, `M5-01-03-radioterapia.png`, `M5-01-04-flujo-tratamiento.png`, `M5-01-05-formacion-clinica.png` y `M5-01-06-responsabilidades-fisico.png`.
- Cuestionarios y video embebido: conservados.

### Módulo 5 — video 2: Protección y seguridad radiológica

- Video revisado completo: `https://www.youtube.com/watch?v=7hmW3NjfGIg` (`00:53`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; definición y responsabilidad no delegable; principios fundamentales; reglamentos locales y procedimientos; diseño de búnkeres con factores W, U y T; gestión de fuentes y preguntas de contingencia para fuente atascada y LINAC sin control.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M5-02-01-portada.png`, `M5-02-02-responsabilidad.png` y `M5-02-03-principios-blindaje-emergencias.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 3: Dosimetría en radioterapia externa

- Video revisado completo: `https://www.youtube.com/watch?v=eU5vAJ9kayI` (`02:30`).
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: portada; importancia y estándar de precisión; dosimetría absoluta y relativa con protocolos y unidades; detectores; dosimetría in vivo; planificación; algoritmos de cálculo; limitaciones y QC del TPS.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M5-03-01-portada.png` a `M5-03-06-algoritmos-qc-tps.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 4: Equipos de imagenología

- Video revisado completo: `https://www.youtube.com/watch?v=GdvFDJKyBzE` (`01:38`).
- Estados visuales/diapositivas relevantes encontrados: **5**.
- Omisiones corregidas: portada; motivos para usar imágenes; simulación, isocentro, orientación e inmovilización; contorneo y fusión; sistema IGRT y nomenclatura kVS, kVD y MVD.
- Texto ilegible pendiente: encabezado superior de simulación y fragmentos inferiores de contorneo, aproximadamente `00:45-01:20`, recortados por el encuadre/barra del reproductor.
- Imágenes pendientes: `M5-04-01-portada.png` a `M5-04-05-igrt.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 5: Braquiterapia

- Video revisado completo: `https://www.youtube.com/watch?v=xqJxphIocVY` (`01:46`).
- Estados visuales/diapositivas relevantes encontrados: **7**.
- Omisiones corregidas: etimología y definición; pastillas radiactivas; sitios anatómicos; calibración y formalismo TG-43; IGABT; PQC de afterloaders; clasificación completa.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M5-05-01-portada.png` a `M5-05-07-clasificacion.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 6: Gestión de la calidad

- Video revisado completo: `https://www.youtube.com/watch?v=xdNLVOrG51Q` (`01:08`).
- Estados visuales/diapositivas relevantes encontrados: **4**.
- Omisiones corregidas: portada; definición literal de gestión de calidad; aseguramiento; control; títulos de componentes del SGC y referencias documentales.
- Texto ilegible pendiente: componentes y referencias posteriores a sus títulos, aproximadamente `00:30-01:03`, porque el área aparece en blanco o fuera de encuadre. El texto antiguo no verificable se conservó en `unverifiedExistingText`.
- Imágenes pendientes: `M5-06-01-portada.png` a `M5-06-04-referencias.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 7: Especificaciones y adquisición de equipos

- Video revisado completo: `https://www.youtube.com/watch?v=YcnOq0BUv2o` (`00:54`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: especificaciones y etiquetas completas del cabezal; componentes del LINAC; necesidades, infraestructura, mantenimiento y proceso de adquisición.
- Texto ilegible pendiente: continuación de la última frase después de `para asegurar la transparencia y`, aproximadamente `00:28-00:45`, oculta por la barra. La redacción antigua se conservó como no confirmada.
- Imágenes pendientes: `M5-07-01-especificaciones-linac.png`, `M5-07-02-componentes-linac.png` y `M5-07-03-factores-adquisicion.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 5 — video 8: Dilemas éticos

- Video revisado completo: `https://www.youtube.com/watch?v=PqdTF31C8oE` (`01:00`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; situación y dilema ético; transparencia y rendición de cuentas; beneficencia y no maleficencia; prudencia y justicia. También se corrigió `repartir el error` por `repetir el error`.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M5-08-01-portada.png`, `M5-08-02-error-silencio.png` y `M5-08-03-principios-aplicados.png`.
- Cuestionarios y video embebido: conservados.

## Cierre del módulo 5

- Videos revisados visualmente de principio a fin: **8/8**.
- Estados visuales por video: **10, 3, 6, 5, 7, 4, 3, 3**.
- Total de estados visuales documentados: **41**.
- Archivos actualizados: `src/app/content/module5-video-text.json`, `src/app/content/module5.ts` y este archivo de progreso.
- JSON: validación estática superada (`8` lecciones, `8` estados de revisión completa, `41` estados visuales, `37` marcadores de imagen y `4` registros de texto ilegible; `8` videos embebidos conservados en TypeScript).

## Próximo punto de reanudación

### Módulo 6 — video 1: Organización y ambiente

- Video revisado completo: `https://www.youtube.com/watch?v=wILsMh3LU2g` (`04:19`).
- Estados visuales/diapositivas relevantes encontrados: **11**.
- Omisiones corregidas: pregunta e índice; organización clínica; estructura del radiofármaco; flujo diagnóstico; aplicaciones; ejemplos; formación y rol del físico médico.
- Texto ilegible pendiente: pasos superiores del diagrama de flujo (`00:02:20-00:02:45`) y niveles I-II/fragmentos inferiores de formación (`00:03:05-00:03:35`).
- Imágenes pendientes: `M6-01-01-portada-indice.png` a `M6-01-08-rol-fisico-medico.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 2: Protección y seguridad radiológica en medicina nuclear

- Video revisado completo: `https://www.youtube.com/watch?v=7GnfGSX9NvU` (`00:49`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; riesgo principal; fuentes abiertas; monitorización; zona controlada; PET/CT y SPECT/CT; desechos y emergencias.
- Texto ilegible pendiente: continuación inferior después de `gestión clínica de pacientes afectados`, aproximadamente `00:35-00:47`.
- Imágenes pendientes: `M6-02-01-portada.png`, `M6-02-02-contaminacion-monitorizacion.png` y `M6-02-03-desechos-emergencias.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 3: Radiofarmacia

- Video revisado completo: `https://www.youtube.com/watch?v=wvR46V9acKk` (`01:07`).
- Estados visuales/diapositivas relevantes encontrados: **5**.
- Omisiones corregidas: portada; definición del servicio; definición y partes del radiofármaco; frase de dependencia; responsabilidad completa del físico médico.
- Texto ilegible pendiente: URL de referencia al pie de la última diapositiva, aproximadamente `00:48-00:58`.
- Imágenes pendientes: `M6-03-01-portada.png` a `M6-03-05-seguridad-ciclo.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 4: Equipos

- Video revisado completo: `https://www.youtube.com/watch?v=M8KTe9QOXTA` (`02:28`).
- Estados visuales/diapositivas relevantes encontrados: **7**.
- Omisiones corregidas: instrumentos; SPECT CT; PET CT; energías y aniquilación; ilustraciones de equipos; detectores.
- Texto ilegible pendiente: referencia bibliográfica inferior en detectores, aproximadamente `02:05-02:25`.
- Imágenes pendientes: `M6-04-01-portada.png` a `M6-04-07-detectores.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 5: Terapia metabólica

- Video revisado completo: `https://www.youtube.com/watch?v=EJddzKtHIIY` (`01:02`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; definición completa; diferencia con radioterapia externa; función de los radiofármacos.
- Texto ilegible pendiente: ninguno.
- Inconsistencia: la lista previa de I-131, Lu-177-PSMA, Lu-177-DOTATATE, Ra-223 e Y-90 no aparece en ninguna diapositiva; quedó conservada solo en `unverifiedExistingText` y se retiró de la transcripción visual de la página.
- Imágenes pendientes: `M6-05-01-portada.png`, `M6-05-02-definicion.png` y `M6-05-03-radiofarmacos-pilar.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 6: Imágenes diagnósticas

- Video revisado completo: `https://www.youtube.com/watch?v=HUTWxZQu5e0` (`02:17`).
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: portada; función molecular y detección temprana; SPECT; eventos y etiquetas del diagrama; SPECT/CT y referencia; PET, detectores y etiquetas; cuantificación SUV y fusión CT/PET.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M6-06-01-portada.png` a `M6-06-06-suv-fusion.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 7: Gestión de la calidad

- Video revisado completo: `https://www.youtube.com/watch?v=4x3MXu-ujM0` (`02:32`).
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: portada; proceso de control; aseguramiento y guías IAEA; actividades; definición y protocolos; pruebas diarias/periódicas; OIEA, NEMA y etiquetas de fantomas.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M6-07-01-portada.png` a `M6-07-06-fantomas.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 6 — video 8: Dilemas éticos

- Video revisado completo: `https://www.youtube.com/watch?v=zHtCQf5fYbE` (`00:57`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; escenario completo de embarazo no diagnosticado; pregunta ética; principios de honestidad, transparencia, rendición de cuentas, dosimetría fetal y asesoramiento teratogénico.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M6-08-01-portada.png`, `M6-08-02-embarazo-no-diagnosticado.png` y `M6-08-03-principios-aplicados.png`.
- Cuestionarios y video embebido: conservados.

## Cierre del módulo 6

- Videos revisados visualmente de principio a fin: **8 de 8**.
- Estados visuales/diapositivas registrados por video: **11, 3, 5, 7, 3, 6, 6, 3** (**44** en total).
- Archivos actualizados: `src/app/content/module6-video-text.json`, `src/app/content/module6.ts` y este archivo de progreso.
- JSON: validación estática superada (`8` lecciones, `8` estados de revisión completa, `44` estados visuales, `41` marcadores de imagen y `5` registros de texto ilegible; `8` videos embebidos conservados en TypeScript).

## Próximo punto de reanudación

### Módulo 7 — video 1: Organización y ambiente

- Video revisado completo: `https://www.youtube.com/watch?v=bZnQXOIWc8o` (`04:17`).
- Estados visuales/diapositivas relevantes encontrados: **14**.
- Omisiones corregidas: pregunta e índice; organización del equipo; protocolos y seguridad; historia; energías y modalidades; flujo completo; usos; estudios frecuentes; dos bloques de tareas; cronología de competencias.
- Texto ilegible pendiente: niveles I y II de la cronología, aproximadamente `03:55-04:15`, fuera del encuadre superior.
- Imágenes pendientes: `M7-01-01-pregunta.png` a `M7-01-14-cronologia.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 2: Rol del Físico Médico Clínico

- Video revisado completo: `https://www.youtube.com/watch?v=QrGE7sl2hpk` (`00:59`).
- Estados visuales/diapositivas relevantes encontrados: **4**.
- Omisiones corregidas: introducción y referencia IAEA; funciones a–f completas con sus listas numeradas.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M7-02-01-rol-introduccion.png` a `M7-02-04-funciones-ef.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 3: Equipos de imagenología

- Video revisado completo: `https://www.youtube.com/watch?v=PWrzYWmqiqE` (`03:09`).
- Estados visuales/diapositivas relevantes encontrados: **15**.
- Omisiones corregidas: principios y reconstrucción; radiografía; adquisición; fluoroscopia e intervencionismo; mamografía; CT/MDCT; radiografía dental; RM; ultrasonido y control de calidad acústico.
- Texto ilegible pendiente: borde izquierdo de la introducción durante `00:15-00:25`, recortado por la animación.
- Imágenes pendientes: `M7-03-01-introduccion.png` a `M7-03-15-calidad-ultrasonido.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 4: Dosimetría en imágenes diagnósticas

- Video revisado completo: `https://www.youtube.com/watch?v=7JH-MY9X3yM` (`01:27`).
- Estados visuales/diapositivas relevantes encontrados: **6**.
- Omisiones corregidas: formalismo y fórmula; geometría; tabla de detectores; protocolos por modalidad; CTDI/DLP; dosis glandular media; niveles de referencia ICRP 135.
- Texto ilegible pendiente: inicios de renglón de la introducción, aproximadamente `00:10-00:25`, recortados por la animación.
- Imágenes pendientes: `M7-04-01-introduccion.png` a `M7-04-06-drl.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 5: Optimización de la imagen

- Video revisado completo: `https://www.youtube.com/watch?v=77DRulPWFKc` (`02:51`).
- Estados visuales/diapositivas relevantes encontrados: **10**.
- Omisiones corregidas: paciente y errores diagnósticos; Medical Physics 3.0; flujo con IA; tabla calidad/dosis; métricas; requisitos y ejemplos de control; magnitudes DRL.
- Texto ilegible pendiente: tres etiquetas parciales del diagrama Medical Physics 3.0 y referencias bibliográficas inferiores demasiado pequeñas.
- Imágenes pendientes: `M7-05-01-paciente.png` a `M7-05-10-magnitudes.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 6: Gestión de la calidad y procesos de acreditación

- Video revisado completo: `https://www.youtube.com/watch?v=XKRhMLX0AjY` (`01:55`).
- Estados visuales/diapositivas relevantes encontrados: **5**.
- Omisiones corregidas: portada; cuatro pilares; documentos IAEA; modalidades DMAP/ACR y mandato federal; filosofía educativa y revisión por pares.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M7-06-01-portada.png` a `M7-06-05-filosofia.png`.
- Cuestionarios y video embebido: conservados.

## Próximo punto de reanudación

### Módulo 7 — video 7: Dilemas éticos

- Video revisado completo: `https://www.youtube.com/watch?v=1AwBEU4bMh0` (`00:57`).
- Estados visuales/diapositivas relevantes encontrados: **3**.
- Omisiones corregidas: portada; escenario completo de evaluación anual de mamografía; conducta ante datos anómalos; principios éticos y obligación de notificar e investigar.
- Texto ilegible pendiente: ninguno.
- Imágenes pendientes: `M7-07-01-portada.png`, `M7-07-02-registros-mamografia.png` y `M7-07-03-principios.png`.
- Cuestionarios y video embebido: conservados.

## Cierre del módulo 7

- Videos revisados visualmente de principio a fin: **7 de 7**.
- Estados visuales/diapositivas registrados por video: **14, 4, 15, 6, 10, 5, 3** (**57** en total).
- Archivos actualizados: `src/app/content/module7-video-text.json`, `src/app/content/module7.ts` y este archivo de progreso.
- JSON: validación estática superada (`7` lecciones, `7` estados de revisión completa, `57` estados visuales, `57` marcadores de imagen y `5` registros de texto ilegible; `7` videos embebidos conservados en TypeScript).

## Próximo punto de reanudación

Auditoría estática final ejecutada el **18 de noviembre de 2026**, sin compilar ni ejecutar pruebas.

## Auditoría final de los módulos 1 a 7

- Videos: **63 JSON / 63 TypeScript / 63 identificadores únicos**, sin desajustes de URL.
- Estados visuales/diapositivas registrados: **432**.
- Marcadores de imagen pendientes: **223**.
- Registros de texto ilegible: **30**.
- Los siete JSON se leen correctamente.
- No quedan estados heredados `reviewed-from-visible-slides` ni equivalentes sin revisión visual.
- El módulo 4 conserva sus **16** lecciones y submódulos.
- No se encontraron lecciones con una transcripción JSON anormalmente corta (umbral estático de 350 caracteres serializados). Las lecciones clínicas muy breves del módulo 4 coinciden con videos que contienen un solo estado visual.
- Informe consolidado: `AUDITORIA_VIDEO_INFORME_FINAL.md`.

