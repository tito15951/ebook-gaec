import { Module } from "../interfaces/modules.interface"


export const modulo5: Module = {
  id: 0,
  name: 'Radioterapia',
  color: '#8d2033',
  titleNavbar: 'Capítulo 5: Radioterapia',
  image: '../../../assets/images/ImagenModulo5.png',
  imageSummary: '../../../assets/images/ResumenModulo5.jpg',
  text: '<p>La <strong>Radioterapia</strong> es una disciplina fundamental dentro del ámbito oncológico que utiliza radiación ionizante para el tratamiento de diversos tipos de cáncer. Su abordaje combina principios de física, biología y tecnología médica para lograr un control preciso de la dosis, maximizando el efecto terapéutico sobre los tumores y minimizando el daño en los tejidos sanos. En este capítulo podrás comprender los fundamentos esenciales que sustentan estas intervenciones y su importancia en la práctica clínica moderna.</p><p>A lo largo del E-book, explorarás los diferentes tipos de radiación empleados, los equipos utilizados y los criterios clínicos que guían la planificación y administración del tratamiento. También se introducen conceptos clave sobre seguridad radiológica y el rol del profesional de la salud en un entorno altamente técnico y regulado. Esta base te permitirá adaptarte de manera progresiva al entorno clínico y comprender la dinámica de trabajo en los servicios de Radioterapia.</p>',
  redirect: '',
  sizeTitle: 5,
  mainModule: false,
  childrens: [
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Organización y ambiente',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Pregunta introductoria e índice' },
        { type: 'text', content: '<p>¿Qué competencias, responsabilidades y conocimientos básicos requiere un Físico Médico Clínico para integrarse de manera segura y eficiente a un servicio de radioterapia?</p><p>Capítulo 5 | Entorno Clínico en Radioterapia</p><p>01 Organización y ambiente<br>02 Protección y seguridad radiológica<br>03 Dosimetría en radioterapia externa<br>04 Equipos de imagenología<br>05 Braquiterapia<br>06 Gestión de la calidad<br>07 Especificaciones y adquisición de equipos<br>08 Dilema ético</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada e índice', alt: 'Pregunta, índice y portada de la sección', caption: 'Archivo sugerido: M5-01-01-portada-indice.png' },
        { type: 'heading', content: 'Organización y ambiente' },
        { type: 'text', content: '<p>Cada paciente sigue un proceso cuidadosamente organizado, desde la simulación hasta el tratamiento. Conocer ese flujo permite comprender cómo se articulan las funciones del equipo clínico.</p><p>Los servicios de radioterapia operan bajo protocolos estrictos para garantizar seguridad y calidad. Familiarizarse con estas rutinas ayuda al estudiante a integrarse sin interferir en los procesos clínicos.</p><p>El entorno clínico reúne a radioncólogos, físicos médicos, tecnólogos, dosimetristas y personal de enfermería. Reconocer sus roles y aprender a comunicarse con ellos es clave para desenvolverse adecuadamente.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: organización clínica', alt: 'Organización, protocolos y equipo clínico', caption: 'Archivo sugerido: M5-01-02-organizacion-clinica.png' },
        { type: 'text', content: '<p>¿Qué es la radioterapia?, OIEA, 2024, https://www.iaea.org/es/newscenter/news/que-es-la-radioterapia</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: radioterapia', alt: 'Radioterapia externa y tumor', caption: 'Archivo sugerido: M5-01-03-radioterapia.png' },
        { type: 'heading', content: 'Flujo de tratamiento' },
        { type: 'text', content: '<p>Decisión de tratar → Responsable. No → De vuelta al médico remitente → Indicaciones para radioterapia. Sí → Directiva de tratamiento → Protocolos de tratamiento → Posicionamiento e inmovilización → Adquisición de datos anatómicos CT/RM → Contorneo → Modelo anatómico: Volumen objetivo / Delineación de tejido normal → Técnica: Definición del haz/fuente → Cálculo de dosis → Evaluación del plan → Plan aprobado. No → Optimización. Sí → Verificación y administración del tratamiento. Protocolos de adquisición. Restricciones de dosis para tejido normal y volumen objetivo.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: flujo de tratamiento', alt: 'Flujo completo de radioterapia externa', caption: 'Archivo sugerido: M5-01-04-flujo-tratamiento.png' },
        { type: 'heading', content: 'Formación clínica' },
        { type: 'text', content: '<p>III El residente realiza la tarea supervisado durante sus labores rutinarias.</p><p>IV El residente es evaluado realizando la tarea bajo supervisión.</p><p>V El residente y el supervisor revisan la tarea. El residente realiza la tarea supervisado.</p><p>VI El residente es evaluado realizando la tarea sin supervisión.</p><p>VII El residente realiza la tarea sin supervisión como parte de sus labores clínicas.</p><p>https://www.iaea.org/publications/8222/clinical-training-of-medical-physicists-specializing-in-radiation-oncology</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: formación clínica', alt: 'Niveles de formación y supervisión', caption: 'Archivo sugerido: M5-01-05-formacion-clinica.png' },
        { type: 'heading', content: 'Papel del Físico Médico Clínico' },
        { type: 'text', content: '<p>El Físico Médico Clínico en radioterapia es necesario porque garantiza que el tratamiento con radiación ionizante sea seguro, preciso y efectivo. Su papel es asegurar que la dosis indicada llegue correctamente al tumor, protegiendo al máximo los tejidos sanos. Además, participa en la planificación del tratamiento, dosimetría, control de calidad, calibración, comisionamiento de equipos y seguridad radiológica.</p><p>Por eso, el físico médico es una pieza clave del equipo de radioterapia y fundamental para brindar tratamientos confiables y seguros.</p>' },
        { type: 'heading', content: 'Responsabilidades' },
        { type: 'text', content: '<p><strong>(a) Diseño de instalaciones, especificación técnica, aceptación, puesta en servicio y mantenimiento del equipo</strong><br>1. Participar en el diseño del blindaje en salas de radioterapia y braquiterapia.<br>2. Conocer las especificaciones técnicas del equipo.<br>3. Realizar la aceptación y puesta en servicio de unidades de tratamiento, imagen, braquiterapia y planificación.<br>4. Asesorar en el desmantelamiento del equipo (renovación, traslado y dado de baja).</p><p><strong>(b) Seguridad radiológica y protección de pacientes, personal y público en general</strong><br>1. Desarrollar programas de seguridad radiológica.<br>2. Investigar incidentes y accidentes radiológicos.<br>3. Verificar la integridad y el uso seguro de equipos y accesorios de radioterapia.</p><p><strong>(c) Dosimetría de la radiación al paciente</strong><br>1. Adquisición de los parámetros dosimétricos (PDDs, perfiles, output factors, actividades de las fuentes, etc) para los TPSs (Treatment Planning Systems) de radioterapia y braquiterapia.<br>2. Realizar planeaciones dosimétricas.<br>3. En conjunto con el médico, establecer la planeación dosimétrica mas conveniente para el paciente.<br>4. Llevar a cabo verificaciones específicas de las dosis planeadas y/o dosimetrías in vivo.</p><p><strong>(d) Optimización de los aspectos físicos de los procedimientos médicos</strong><br>1. Optimizar planificación, adquisición de imágenes y administración del tratamiento.<br>2. Desarrollar programas de gestión de calidad en imagen, cálculo de dosis y realización del tratamiento.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: responsabilidades del físico', alt: 'Rol y responsabilidades del físico médico', caption: 'Archivo sugerido: M5-01-06-responsabilidades-fisico.png' }
      ],
      slides: ['https://www.youtube.com/embed/sbD9F7GgCNo'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: 'En un servicio de radioterapia, ¿por qué es importante que el físico médico conozca el flujo clínico del paciente desde la simulación hasta el tratamiento?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Porque le permite asumir todas las funciones del oncólogo radioterápico.',
            'Porque le ayuda a entender cómo se integran la planificación, la dosimetría, la verificación y la administración del tratamiento.',
            'Porque reemplaza la necesidad de protocolos institucionales.',
            'Porque su función principal es únicamente acompañar al paciente durante la consulta médica.',
          ],
          corrects:
            'Porque le ayuda a entender cómo se integran la planificación, la dosimetría, la verificación y la administración del tratamiento.',
        },

        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes actividades corresponde directamente al rol del físico médico clínico en radioterapia?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Definir el diagnóstico histopatológico del paciente.',
            'Prescribir el tratamiento médico oncológico.',
            'Garantizar que la dosis planificada y administrada sea segura, precisa y adecuada.',
            'Realizar exclusivamente tareas administrativas del servicio.',
          ],
          corrects:
            'Garantizar que la dosis planificada y administrada sea segura, precisa y adecuada.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Dentro del proceso de tratamiento en radioterapia de haz externo, ¿qué etapa permite obtener la información anatómica necesaria para la delimitación de volúmenes y posterior planificación dosimétrica?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Diagnóstico y estadificación.',
            'Adquisición de imágenes mediante CT, RM y contorneo.',
            'Administración final del tratamiento.',
            'Desmantelamiento del equipo.',
          ],
          corrects:
            'Adquisición de imágenes mediante CT, RM y contorneo.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'El físico médico clínico en radioterapia participa únicamente después de que el plan de tratamiento ya ha sido aprobado y no interviene en la planificación, optimización ni control de calidad del tratamiento.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Falso',
        },

        {
          type: 'Drag',
          text: 'Relacione cada concepto con la función o descripción correspondiente.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Posicionamiento e inmovilización',
              definition:
                'Asegurar que el paciente mantenga una posición reproducible durante la simulación y el tratamiento.',
            },
            {
              id: 'B',
              term: 'Evaluación del plan',
              definition:
                'Revisar si la distribución de dosis cumple los objetivos del tratamiento y las restricciones de órganos sanos.',
            },
            {
              id: 'C',
              term: 'Verificación del tratamiento',
              definition:
                'Confirmar que el tratamiento se administre de acuerdo con el plan aprobado.',
            },
            {
              id: 'D',
              term: 'Gestión de calidad',
              definition:
                'Implementar procedimientos para asegurar seguridad, precisión y mejora continua en el servicio.',
            },
          ],
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Protección y seguridad radiológica en radioterapia',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Protección y seguridad radiológica en radioterapia' },
        { type: 'text', content: '<p>02</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada de protección radiológica', alt: 'Portada con ilustración del físico médico', caption: 'Archivo sugerido: M5-02-01-portada.png' },
        { type: 'heading', content: 'Responsabilidad' },
        { type: 'text', content: '<p>La protección radiológica es el conjunto de medidas y normas establecidas por los organismos competentes para la utilización segura de las radiaciones ionizantes.</p><p>Esta es una <strong>responsabilidad fundamental y no delegable</strong> del Físico Médico.</p><p>Somos los <strong>garantes de la seguridad radiológica</strong> del paciente, personal ocupacional, público y medio ambiente.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: responsabilidad del Físico Médico', alt: 'Seguridad radiológica del paciente, personal, público y ambiente', caption: 'Archivo sugerido: M5-02-02-responsabilidad.png' },
        { type: 'heading', content: 'Principios, blindaje y emergencias' },
        { type: 'text', content: '<p><strong>Principios fundamentales:</strong> Justificación, optimización (ALARA) y limitación de dosis.</p><p><strong>Reglamentos locales y procedimientos:</strong> Capacidad de crear, adaptar e implementar los reglamentos locales y los procedimientos operativos que garanticen un trabajo seguro.</p><p><strong>Diseño de búnkeres:</strong> Capacidad de calcular los blindajes necesarios para salas de teleterapia y braquiterapia, considerando factores como la carga de trabajo (W), el uso (U) y la ocupación (T).</p><p><strong>Seguridad y emergencias:</strong> Incluye la gestión segura de las fuentes (teleterapia y braquiterapia) y, crucialmente, tener planes de contingencia. ¿Qué hacer si una fuente de braquiterapia se atasca? ¿Qué hacer si el LINAC irradia sin control?</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: principios, blindaje y emergencias', alt: 'Principios, procedimientos, diseño de búnkeres y contingencias', caption: 'Archivo sugerido: M5-02-03-principios-blindaje-emergencias.png' }
      ],
      slides: ['https://www.youtube.com/embed/7hmW3NjfGIg'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes afirmaciones describe mejor la responsabilidad del físico médico en la protección y seguridad radiológica dentro de un servicio de radioterapia?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Supervisar únicamente que el paciente reciba el tratamiento en el horario programado.',
            'Garantizar el uso seguro de las radiaciones ionizantes para el paciente, el personal ocupacional, el público y el medio ambiente.',
            'Delegar completamente la seguridad radiológica al personal administrativo del servicio.',
            'Revisar solamente los aspectos clínicos de la prescripción médica.',
          ],
          corrects:
            'Garantizar el uso seguro de las radiaciones ionizantes para el paciente, el personal ocupacional, el público y el medio ambiente.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'En radioterapia, la limitación de dosis se aplica de la misma manera al paciente, al personal ocupacional y al público general.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Falso',
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Dosimetría en radioterapia externa',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Dosimetría en radioterapia externa' },
        { type: 'text', content: '<p>03</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada de dosimetría', alt: 'Portada con LINAC y físico médico', caption: 'Archivo sugerido: M5-03-01-portada.png' },
        { type: 'heading', content: 'La base de un tratamiento seguro y preciso' },
        { type: 'text', content: '<p>La dosimetría es la base de un <strong>tratamiento seguro y preciso.</strong></p><p>Si la dosimetría (la medición de la dosis) es incorrecta, todo el tratamiento es incorrecto.<br>La precisión es nuestro estándar de oro.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: importancia de la dosimetría', alt: 'Maniquí de agua y símbolo de radiación', caption: 'Archivo sugerido: M5-03-02-importancia-dosimetria.png' },
        { type: 'heading', content: 'Dosimetría absoluta y relativa' },
        { type: 'text', content: '<p><strong>Dosimetría absoluta:</strong> Debes ser capaz de realizar la calibración del haz del LINAC según un protocolo formal (como el IAEA TRS-398 o el AAPM TG-51), estableciendo la dosis absorbida en agua (Gy/UM) bajo condiciones de referencia.</p><p><strong>Dosimetría relativa:</strong> Es la caracterización del haz (PDD, perfiles, factores de campo) usando un maniquí de agua. Estos datos son el "input" fundamental para el Sistema de Planificación (TPS).</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: dosimetría absoluta y relativa', alt: 'Esquemas del haz en maniquí de agua', caption: 'Archivo sugerido: M5-03-03-absoluta-relativa.png' },
        { type: 'heading', content: 'Detectores y dosimetría in vivo' },
        { type: 'text', content: '<p><strong>Detectores:</strong> Conocer tu "caja de herramientas". Entender el funcionamiento, ventajas, desventajas y correcciones de cámaras de ionización (cilíndricas, plano-paralelas), diodos, películas, geles, etc.</p><p><strong>Dosimetría in-vivo:</strong> La verificación final. Medir la dosis directamente en el paciente (o a su salida) para confirmar que el plan calculado se corresponde con la realidad.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: detectores y dosimetría in vivo', alt: 'Detectores y mapa de dosis in vivo', caption: 'Archivo sugerido: M5-03-04-detectores-in-vivo.png' },
        { type: 'heading', content: 'PLANIFICACIÓN DE TRATAMIENTOS' },
        { type: 'text', content: '<p>Aquí es donde la física, la tecnología y la clínica convergen. El Físico Médico Clínico es el responsable de asegurar que el plan de tratamiento cumpla los objetivos clínicos de forma precisa y segura.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: planificación de tratamientos', alt: 'Estaciones clínicas de planificación', caption: 'Archivo sugerido: M5-03-05-planificacion.png' },
        { type: 'heading', content: 'Algoritmos de cálculo y QC del TPS' },
        { type: 'text', content: '<p><strong>Algoritmos de Cálculo:</strong> Entender cómo piensa el TPS. Desde los modelos simples (basados en corrección de heterogeneidad) hasta los más avanzados (Tipo B: Convolution/Superposition, Tipo C: Monte Carlo). Conocer sus limitaciones es clave (p. ej., cálculo en pulmón o cerca de metales).</p><p><strong>QC del TPS:</strong> "Garbage In, Garbage Out". El FM debe verificar que los datos del haz (Capítulo 3) están correctamente introducidos en el TPS y que el algoritmo calcula la dosis correctamente en situaciones conocidas.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: algoritmos y QC del TPS', alt: 'Modelos de cálculo y distribución de dosis', caption: 'Archivo sugerido: M5-03-06-algoritmos-qc-tps.png' }
      ],
      slides: ['https://www.youtube.com/embed/eU5vAJ9kayI'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: 'En radioterapia externa, ¿por qué se afirma que la dosimetría es el núcleo técnico de la profesión del físico médico?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Porque permite definir el diagnóstico clínico y la estadificación tumoral del paciente.',
            'Porque garantiza que la dosis prescrita, calculada, medida y administrada sea precisa y clínicamente confiable.',
            'Porque reemplaza la necesidad de realizar control de calidad en los equipos de tratamiento.',
            'Porque se limita únicamente a medir la radiación ambiental dentro del búnker.',
          ],
          corrects:
            'Porque garantiza que la dosis prescrita, calculada, medida y administrada sea precisa y clínicamente confiable.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Durante la planificación de tratamientos con técnicas modernas como IMRT o VMAT, ¿cuál es una función esencial del físico médico al evaluar la calidad del plan?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Revisar únicamente que el número de campos sea bajo.',
            'Confirmar que el plan sea visualmente atractivo en el sistema de planificación.',
            'Analizar el Histograma Dosis-Volumen, los índices de conformidad, homogeneidad y las restricciones de órganos a riesgo.',
            'Aceptar automáticamente el plan si el TPS genera una distribución de dosis coloreada.',
          ],
          corrects:
            'Analizar el Histograma Dosis-Volumen, los índices de conformidad, homogeneidad y las restricciones de órganos a riesgo.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Si el sistema de planificación de tratamiento calcula una distribución de dosis aceptable, no es necesario realizar verificaciones dosimétricas adicionales antes de tratar al paciente.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Falso',
        },

        {
          type: 'Drag',
          text: 'Relacione cada herramienta o concepto dosimétrico con su función principal.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Cámara de ionización',
              definition:
                'Realizar mediciones dosimétricas de referencia y calibración con alta confiabilidad.',
            },
            {
              id: 'B',
              term: 'Histograma Dosis-Volumen',
              definition:
                'Evaluar la relación entre dosis recibida por el volumen objetivo y órganos a riesgo.',
            },
            {
              id: 'C',
              term: 'Dosimetría in vivo',
              definition:
                'Confirmar durante el tratamiento que la dosis entregada al paciente corresponde con lo planificado.',
            },
            {
              id: 'D',
              term: 'Algoritmo de cálculo del TPS',
              definition:
                'Estimar la distribución de dosis en el paciente a partir del modelo del haz y la anatomía.',
            },
            {
              id: 'E',
              term: 'Películas, diodos o arreglos detectores',
              definition:
                'Verificar distribuciones de dosis relativas, campos modulados o controles específicos de paciente.',
            },
          ],
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un paciente será tratado con radioterapia externa para una lesión pulmonar cercana a regiones de baja densidad y con alta heterogeneidad anatómica. Al revisar el plan, el físico médico identifica que el algoritmo de cálculo simple puede no representar adecuadamente el transporte de radiación en esta región. ¿Cuál sería la decisión más apropiada?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Aprobar el plan sin revisión adicional, porque el TPS siempre calcula correctamente la dosis.',
            'Utilizar o verificar el cálculo con un algoritmo más avanzado, como convolución/superposición o Monte Carlo, considerando las limitaciones en heterogeneidades.',
            'Disminuir automáticamente la dosis prescrita sin consultar el objetivo clínico.',
            'Evaluar solamente el tiempo de tratamiento y no la distribución de dosis.',
          ],
          corrects:
            'Utilizar o verificar el cálculo con un algoritmo más avanzado, como convolución/superposición o Monte Carlo, considerando las limitaciones en heterogeneidades.',
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Equipos de imagenología',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Equipos de imagenología' },
        { type: 'text', content: '<p>04</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada de equipos de imagenología', alt: 'Portada de equipos de imagenología', caption: 'Archivo sugerido: M5-04-01-portada.png' },
        { type: 'heading', content: '¿Por qué usamos imágenes en radioterapia?' },
        { type: 'text', content: '<p>En radioterapia, las imágenes permiten <strong>tratar con precisión.</strong><br>No solo sirven para “ver” al paciente, sino para:</p><ul><li><strong>Ubicar el tumor</strong></li><li><strong>Calcular la dosis</strong></li><li>Verificar que el <strong>tratamiento se entregue correctamente</strong></li></ul><p>Cada decisión clínica y dosimétrica se basa en la información geométrica y física que proporcionan las imágenes. Un error en esta etapa inicial puede propagarse a lo largo de todo el tratamiento y afectar directamente al resultado clínico.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: uso de imágenes', alt: 'Localización tumoral y cálculo de dosis', caption: 'Archivo sugerido: M5-04-02-uso-imagenes.png' },
        { type: 'heading', content: 'Simulación y posicionamiento' },
        { type: 'text', content: '<p>incluyendo:</p><p><strong>el isocentro</strong> + <strong>orientación corporal</strong> + <strong>inmovilización</strong></p><p>Es crucial garantizar que la adquisición de la imagen sea de alta calidad y que la posición del paciente pueda reproducirse de manera consistente en todas las sesiones.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: simulación y posicionamiento', alt: 'Isocentro, orientación corporal e inmovilización', caption: 'Archivo sugerido: M5-04-03-simulacion-posicionamiento.png' },
        { type: 'heading', content: 'Contorneo y fusión de imágenes' },
        { type: 'text', content: '<p>Sobre las imágenes se contornean:</p><ul><li><strong>Volúmenes objetivo</strong> (tumor)</li><li><strong>Órganos de riesgo</strong> (estructuras sanas)</li></ul><p>Un contorneo correcto permite:</p><ul><li><strong>Tratar el tumor</strong></li><li><strong>Proteger tejidos sanos</strong></li></ul><p>El Físico Médico Clínico participa asegurando que las imágenes utilizadas para el contorneo tengan la calidad adecuada y que las fusiones de imágenes, como CT con RM o PET, sean geométricamente consistentes. Una fusión incorrecta puede producir una subdosificación del tumor o una sobredosificación de órganos críticos.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: contorneo y fusión', alt: 'Volúmenes objetivo y órganos de riesgo', caption: 'Archivo sugerido: M5-04-04-contorneo-fusion.png' },
        { type: 'heading', content: 'Verificación y guía del tratamiento (IGRT)' },
        { type: 'text', content: '<p><strong>Radioterapia Guiada por Imágenes</strong></p><p>El sistema cuenta con 3 brazos robóticos: el brazo de la Fuente de kV (kVS), el brazo del Detector de kV (kVD) y el brazo del Detector de MV (MVD), responsables de posicionar los componentes de imágenes de kV y MV.</p><p><strong>SISTEMA DE ADQUISICIÓN DE IMÁGENES</strong></p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: sistema IGRT', alt: 'Brazos robóticos de adquisición kV y MV', caption: 'Archivo sugerido: M5-04-05-igrt.png' }
      ],
      slides: ['https://www.youtube.com/embed/GdvFDJKyBzE'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: 'En radioterapia, ¿cuál es la razón principal por la que las imágenes son esenciales durante el proceso de simulación y planificación?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Porque permiten reemplazar la evaluación clínica del oncólogo radioterápico.',
            'Porque permiten ubicar el tumor, definir la geometría del paciente, calcular la dosis y verificar la correcta entrega del tratamiento.',
            'Porque se utilizan únicamente para obtener imágenes anatómicas con fines diagnósticos.',
            'Porque eliminan la necesidad de realizar controles de calidad en el sistema de tratamiento.',
          ],
          corrects:
            'Porque permiten ubicar el tumor, definir la geometría del paciente, calcular la dosis y verificar la correcta entrega del tratamiento.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Durante la simulación de un paciente, el físico médico observa que la posición del paciente no puede reproducirse de forma consistente entre la adquisición de imágenes y las sesiones de tratamiento. ¿Cuál es la principal consecuencia dosimétrica de esta situación?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'El plan seguirá siendo válido porque el TPS corrige automáticamente cualquier cambio de posición.',
            'Puede producirse una diferencia entre la dosis planificada y la dosis realmente entregada al volumen objetivo y a los órganos de riesgo.',
            'Solo se afecta la comodidad del paciente, pero no la distribución de dosis.',
            'El problema se corrige aumentando el número de imágenes diagnósticas.',
          ],
          corrects:
            'Puede producirse una diferencia entre la dosis planificada y la dosis realmente entregada al volumen objetivo y a los órganos de riesgo.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un contorneo incorrecto de los volúmenes blanco o de los órganos de riesgo puede afectar directamente el resultado clínico del tratamiento, incluso si el acelerador lineal funciona correctamente.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Verdadero',
        },

        {
          type: 'Rellenar',
          help: 'Complete con una palabra',
          text: 'Escriba la palabra que completa correctamente la frase.',
          textToComplete:
            'Durante la simulación en radioterapia se define la geometría del paciente en relación con el sistema de tratamiento, incluyendo el isocentro, la orientación corporal y la _.',
          validOptions: [
            'inmovilización',
            'Inmovilización',
            'INMOVILIZACIÓN',
            'inmovilizacion',
            'Inmovilizacion',
            'INMOVILIZACION',
          ],
        },
        {
          type: 'Drag',
          text: 'Relacione cada concepto con su función dentro del uso de imágenes en radioterapia.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Contorneo de volúmenes blanco',
              definition:
                'Definir el volumen tumoral o la región que debe recibir la dosis prescrita.',
            },
            {
              id: 'B',
              term: 'Órganos de riesgo',
              definition:
                'Estructuras sanas que deben protegerse durante la planificación.',
            },
            {
              id: 'C',
              term: 'Fusión de imágenes CT-RM o CT-PET',
              definition:
                'Integrar información anatómica o funcional de diferentes modalidades de imagen.',
            },
            {
              id: 'D',
              term: 'IGRT',
              definition:
                'Confirmar la posición del paciente antes o durante la administración del tratamiento.',
            },
            {
              id: 'E',
              term: 'Sistema de adquisición kV/MV',
              definition:
                'Obtener imágenes para posicionamiento y verificación del tratamiento.',
            },
          ],
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Braquiterapia',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Braquiterapia' },
        { type: 'text', content: '<p>05</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada de braquiterapia', alt: 'Portada Braquiterapia', caption: 'Archivo sugerido: M5-05-01-portada.png' },
        { type: 'heading', content: 'Definición' },
        { type: 'text', content: '<p>Del griego <strong>brachys</strong> («corto» o «cerca») y <strong>therapeia</strong> («curación»)</p><p>Se refiere a la técnica de radioterapia que consiste en administrar radiación a corta distancia, ya que las fuentes radiactivas se colocan directamente dentro o cerca del tumor.</p><p>https://www.embracestudy.dk/UserUpload/PublicDocuments/EMBRACE%20II%20Protocol.pdf</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: definición de braquiterapia', alt: 'Ejemplos de planificación de braquiterapia', caption: 'Archivo sugerido: M5-05-02-definicion.png' },
        { type: 'heading', content: 'Pastillas radiactivas' },
        { type: 'text', content: '<p>Se implantan <strong>pastillas radiactivas diminutas</strong> (aproximadamente del tamaño de un grano de arroz) dentro del tumor o al lado de él.</p><p>La pastilla, ubicada dentro del tumor o al lado de él, emite radiación que debilita y elimina células cancerosas lo que a la larga frena la multiplicación y el crecimiento del tumor.</p><p>¿Qué es la radioterapia?, OIEA, 2024, https://www.iaea.org/es/newscenter/news/que-es-la-radioterapia</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: pastillas radiactivas', alt: 'Pastillas e implante junto al tumor', caption: 'Archivo sugerido: M5-05-03-pastillas-radiactivas.png' },
        { type: 'heading', content: 'Sitios anatómicos' },
        { type: 'text', content: '<p>Cabeza y cuello<br>Piel<br>Próstata<br>Mama<br>Cérvix</p><p>https://www.cancer.gov/espanol/tipos/cabeza-cuello/hoja-informativa-cabeza-cuello</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: sitios anatómicos', alt: 'Cabeza y cuello, piel, próstata, mama y cérvix', caption: 'Archivo sugerido: M5-05-04-sitios-anatomicos.png' },
        { type: 'heading', content: 'Calibración y planificación' },
        { type: 'text', content: '<p>Una subespecialidad con una física muy distinta, altas dosis y altos gradientes. Requiere un enfoque de seguridad y precisión extremos.</p><p><strong>Calibración de Fuentes:</strong> Similar a la dosimetría absoluta en teleterapia. El Físico Médico debe poder verificar la tasa de kerma en aire (Air Kerma Strength) de las fuentes (p. ej., Ir-192) usando una cámara pozo, con trazabilidad a un laboratorio estándar.</p><p><strong>Formalismo de Planificación:</strong> Dominio del formalismo (p. ej., AAPM TG-43) y su implementación en el TPS.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: calibración y planificación', alt: 'Fuentes y formalismo TG-43', caption: 'Archivo sugerido: M5-05-05-calibracion-planificacion.png' },
        { type: 'heading', content: 'Braquiterapia guiada por imagen y PQC' },
        { type: 'text', content: '<p><strong>Braquiterapia Guiada por Imagen (IGABT):</strong> La práctica moderna. Especialmente en ginecología (siguiendo recomendaciones de GEC-ESTRO), próstata o piel, usando TC, RM o US para definir volúmenes y optimizar la dosis.</p><p><strong>PQC de Equipos:</strong> QC de los equipos de post-carga (Afterloaders), asegurando la precisión posicional de la fuente y la temporización.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: IGABT y PQC', alt: 'Imagen guiada y equipo de postcarga', caption: 'Archivo sugerido: M5-05-06-igabt-pqc.png' },
        { type: 'heading', content: 'Clasificación' },
        { type: 'text', content: '<p><strong>Braquiterapia intracavitaria (o endocavitaria):</strong> La fuente se coloca en un dispositivo (aplicador) que se introduce en una cavidad corporal natural (o quirúrgica). Se utiliza en: Cáncer de cuello uterino, útero, vagina, recto o bronquios.</p><p><strong>Braquiterapia intersticial:</strong> La fuente radiactiva (semillas, agujas o catéteres) se coloca directamente dentro del tejido tumoral o cerca de él. Se utiliza en: Cáncer de próstata, mama, cabeza y cuello, y sarcomas de partes blandas.</p><p><strong>Braquiterapia de superficie o contacto:</strong> Se utiliza para lesiones superficiales, como ciertos cánceres de piel o tumores oculares (braquiterapia ocular). La fuente se coloca directamente sobre la superficie a tratar.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: clasificación de braquiterapia', alt: 'Intracavitaria, intersticial y de contacto', caption: 'Archivo sugerido: M5-05-07-clasificacion.png' }
      ],
      slides: ['https://www.youtube.com/embed/xqJxphIocVY'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes afirmaciones describe mejor el principio físico-clínico de la braquiterapia?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Es una técnica en la que la radiación se administra siempre desde una fuente externa ubicada a gran distancia del paciente.',
            'Es una técnica en la que fuentes radiactivas se colocan dentro o cerca del volumen tumoral, permitiendo administrar altas dosis localizadas con rápida caída de dosis hacia tejidos sanos.',
            'Es una técnica utilizada únicamente para verificar la posición del paciente antes del tratamiento externo.',
            'Es una modalidad diagnóstica basada en la adquisición de imágenes funcionales.',
          ],
          corrects:
            'Es una técnica en la que fuentes radiactivas se colocan dentro o cerca del volumen tumoral, permitiendo administrar altas dosis localizadas con rápida caída de dosis hacia tejidos sanos.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un servicio inicia tratamientos de braquiterapia HDR con Ir-192 mediante un equipo de post-carga. Antes de usar clínicamente una nueva fuente, ¿cuál es una responsabilidad esencial del físico médico?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Aceptar el valor de actividad reportado por el proveedor sin verificación adicional.',
            'Verificar la tasa de kerma en aire de la fuente usando una cámara pozo calibrada y con trazabilidad a un laboratorio estándar.',
            'Modificar la prescripción médica para compensar la actividad de la fuente.',
            'Utilizar únicamente imágenes diagnósticas antiguas para aprobar el tratamiento.',
          ],
          corrects:
            'Verificar la tasa de kerma en aire de la fuente usando una cámara pozo calibrada y con trazabilidad a un laboratorio estándar.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'La braquiterapia guiada por imagen permite usar modalidades como TC, RM o ultrasonido para definir volúmenes, verificar aplicadores y optimizar la distribución de dosis.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Verdadero',
        },

        {
          type: 'Drag',
          text: 'Relacione cada tipo de braquiterapia según su localización con la descripción o ejemplo correspondiente.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Braquiterapia intracavitaria',
              definition:
                'La fuente se introduce mediante un aplicador en una cavidad corporal natural o quirúrgica.',
            },
            {
              id: 'B',
              term: 'Braquiterapia intersticial',
              definition:
                'La fuente se coloca directamente dentro del tejido tumoral o cerca de él mediante semillas, agujas o catéteres.',
            },
            {
              id: 'C',
              term: 'Braquiterapia de superficie o contacto',
              definition:
                'La fuente se coloca sobre la superficie a tratar, por ejemplo, en lesiones superficiales de piel o tumores oculares.',
            },
            {
              id: 'D',
              term: 'Control de calidad del afterloader',
              definition:
                'Verifica la precisión posicional de la fuente, la temporización y el funcionamiento seguro del sistema de post-carga.',
            },
          ],
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Gestión de la calidad',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Gestión de la calidad' },
        { type: 'text', content: '<p>06</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada de gestión de calidad', alt: 'Portada Gestión de la calidad', caption: 'Archivo sugerido: M5-06-01-portada.png' },
        { type: 'heading', content: 'Gestión de Calidad' },
        { type: 'text', content: '<p>Abarca todas las políticas, estructuras, procedimientos y recursos necesarios para garantizar que la dosis de radiación prescrita se administre de manera segura, precisa y reproducible al volumen objetivo, mientras se protege el tejido sano circundante.</p><p><strong>Aseguramiento de la Calidad</strong></p><p>El conjunto de acciones <strong>planificadas y sistemáticas</strong> necesarias para proporcionar confianza en RT cumpliendo los requisitos de calidad.</p><p><strong>Control de Calidad</strong></p><p>Las técnicas operativas y <strong>actividades utilizadas</strong> para cumplir los requisitos de calidad (ej. mediciones diarias de la máquina).</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: gestión, QA y QC', alt: 'Aseguramiento y control de calidad', caption: 'Archivo sugerido: M5-06-02-gestion-qa-qc.png' },
        { type: 'heading', content: 'Componentes importantes de un Sistema de Gestión de Calidad (SGC)' },
        { type: 'text', content: '<p><em>El video solo muestra este título; los componentes no aparecen de forma legible en el encuadre.</em></p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: componentes del SGC', alt: 'Título de componentes del sistema de gestión', caption: 'Archivo sugerido: M5-06-03-componentes-sgc.png' },
        { type: 'heading', content: 'Referencias documentales y organizaciones clave' },
        { type: 'text', content: '<p><em>El video solo muestra este título; el resto del contenido no aparece de forma legible en el encuadre.</em></p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: referencias de calidad', alt: 'Título de referencias documentales', caption: 'Archivo sugerido: M5-06-04-referencias.png' }
      ],
      slides: ['https://www.youtube.com/embed/xdNLVOrG51Q'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes opciones describe mejor el objetivo principal de un Sistema de Gestión de Calidad en radioterapia?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Aumentar el número de pacientes tratados por día sin modificar los procedimientos del servicio.',
            'Garantizar que la dosis prescrita se administre de forma segura, precisa y reproducible al volumen objetivo, protegiendo los tejidos sanos.',
            'Sustituir la responsabilidad del físico médico por procedimientos administrativos generales.',
            'Realizar controles únicamente cuando se detecta una falla evidente en el equipo.',
          ],
          corrects:
            'Garantizar que la dosis prescrita se administre de forma segura, precisa y reproducible al volumen objetivo, protegiendo los tejidos sanos.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'El aseguramiento de la calidad y el control de calidad significan exactamente lo mismo dentro de un servicio de radioterapia.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Falso',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Durante una auditoría interna del servicio de radioterapia, se identifica que existen protocolos de control de calidad para el acelerador lineal, pero no hay evidencia documentada de capacitación reciente del personal ni de revisión periódica de los procedimientos normalizados de trabajo. Desde el punto de vista de un Sistema de Gestión de Calidad, ¿cuál es la interpretación más adecuada?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'El sistema es adecuado, porque el control de calidad del equipo es el único componente relevante en radioterapia.',
            'El sistema está incompleto, porque la calidad requiere integrar personal competente, equipamiento controlado y documentación actualizada.',
            'No existe ningún problema, siempre que el equipo no presente fallas mecánicas visibles.',
            'La responsabilidad corresponde únicamente al personal administrativo y no al equipo clínico.',
          ],
          corrects:
            'El sistema está incompleto, porque la calidad requiere integrar personal competente, equipamiento controlado y documentación actualizada.',
        },

        {
          type: 'Drag',
          text: 'Relacione cada organización o referencia con su aporte principal a la gestión de calidad en radioterapia.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'OIEA / IAEA',
              definition:
                'Metodologías para aseguramiento y control de calidad, requisitos de competencia y dosimetría de referencia.',
            },
            {
              id: 'B',
              term: 'AAPM',
              definition:
                'Reportes técnicos con estándares y frecuencias para pruebas de control de calidad del equipo.',
            },
            {
              id: 'C',
              term: 'ISO 9001',
              definition:
                'Marco general para implementar un sistema de gestión de calidad.',
            },
            {
              id: 'D',
              term: 'ESTRO',
              definition:
                'Recomendaciones técnicas y clínicas para garantía de calidad en radioterapia oncológica.',
            },
            {
              id: 'E',
              term: 'ICRU',
              definition:
                'Definición de volúmenes, dosis y terminología esencial para la planificación.',
            },
          ],
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Especificaciones y adquisición de equipos',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Especificaciones técnicas clave del LINAC' },
        { type: 'text', content: '<ul><li>Energía y haces de radiación</li><li>Sistemas de colimación y tasa de dosis</li><li>Radioterapia Guiada por Imagen (IGRT)</li><li>Geometría y mecánica</li></ul><p>Haz de electrones; Colimador primario; Haz de rayos x más intenso en el centro; Filtro aplanador; Cámara monitora; Ranuras para cuñas y bloques; Blanco de rayos X; Carrusel; Lámina dispersora; Colimador secundario; Haz de rayos X aplanado.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: especificaciones del LINAC', alt: 'Esquema del cabezal y haces del LINAC', caption: 'Archivo sugerido: M5-07-01-especificaciones-linac.png' },
        { type: 'heading', content: 'Funcionamiento del LINAC' },
        { type: 'text', content: '<p><strong>Funcionamiento del LINAC:</strong> Entender cada componente: desde el cañón de electrones, el sistema de RF (Klystron/Magnetrón), la guía de ondas, el sistema de deflexión, el blanco, los colimadores (MLC) y el sistema de imagen a bordo (IGRT: kV, MV, CBCT).</p><p><strong>COMPONENTES EXTERNOS</strong></p><p>Cañón de electrones; Sistema de vacío; Modulador; Pulsos; Estativo; Brazo; Estructura aceleradora; Sistema de desviación; Puerta de control; Klystron; S. de refrigeración; Circulador; Sistema AFC; S. de Presión; Guía de ondas; AFC - Control automático de frecuencia; Mesa de tratamiento.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: componentes del LINAC', alt: 'Diagrama de componentes internos y externos', caption: 'Archivo sugerido: M5-07-02-componentes-linac.png' },
        { type: 'heading', content: 'Factores clave en la adquisición' },
        { type: 'text', content: '<p>La adquisición va más allá del coste inicial y debe considerar la sostenibilidad y la integración.</p><ul><li>Necesidades clínicas y tecnológicas (prerrequisitos)</li><li>Infraestructura y obra civil</li><li>Mantenimiento, soporte y costo total</li></ul><p>El proceso formal de adquisición generalmente se realiza mediante licitación pública, donde las especificaciones técnicas se detallan en un Pliego de Prescripciones Técnicas para asegurar la transparencia y <em>[continuación oculta por la barra del reproductor]</em>.</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: factores de adquisición', alt: 'Necesidades, infraestructura y mantenimiento', caption: 'Archivo sugerido: M5-07-03-factores-adquisicion.png' }
      ],
      slides: ['https://www.youtube.com/embed/YcnOq0BUv2o'],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: 'Al elaborar las especificaciones técnicas para adquirir un LINAC, ¿cuál de los siguientes aspectos debe evaluar prioritariamente el físico médico?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Únicamente el costo inicial del equipo.',
            'Energías disponibles, sistemas de colimación, tasa de dosis, capacidades de IGRT, precisión mecánica e integración clínica.',
            'Solamente el diseño externo del gantry y la mesa de tratamiento.',
            'La marca comercial del equipo como único criterio de selección.',
          ],
          corrects:
            'Energías disponibles, sistemas de colimación, tasa de dosis, capacidades de IGRT, precisión mecánica e integración clínica.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un hospital desea adquirir un acelerador lineal con capacidad para IMRT, VMAT e IGRT. Sin embargo, el área destinada al equipo no ha sido evaluada respecto a blindajes, carga eléctrica, climatización, red de datos ni adecuaciones civiles. ¿Cuál debe ser la recomendación del físico médico?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Comprar el equipo inmediatamente y resolver la infraestructura después de la instalación.',
            'Priorizar únicamente el equipo con mayor tasa de dosis.',
            'Evaluar previamente la infraestructura y el perfil, porque la adquisición debe considerar instalación, seguridad, integración y sostenibilidad.',
            'Seleccionar el equipo más económico sin considerar requisitos físicos del servicio.',
          ],
          corrects:
            'Evaluar previamente la infraestructura y el perfil, porque la adquisición debe considerar instalación, seguridad, integración y sostenibilidad.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'El físico médico debe conocer el funcionamiento interno del LINAC, incluyendo el cañón de electrones, sistema de radiofrecuencia, guía de ondas, sistema de deflexión, blanco, colimadores y sistema de imagen a bordo.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Verdadero',
        },

        {
          type: 'Drag',
          text: 'Relacione cada componente o característica del LINAC con su función principal.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Cañón de electrones',
              definition:
                'Genera los electrones que serán acelerados dentro del sistema.',
            },
            {
              id: 'B',
              term: 'Sistema de radiofrecuencia',
              definition:
                'Acelera los electrones mediante campos electromagnéticos de alta frecuencia.',
            },
            {
              id: 'C',
              term: 'Guía de ondas aceleradora',
              definition:
                'Transporta y acelera el haz antes de llegar al blanco o a la salida del haz.',
            },
            {
              id: 'D',
              term: 'MLC',
              definition:
                'Modula y conforma el campo de radiación según la geometría del tratamiento.',
            },
            {
              id: 'E',
              term: 'Sistema IGRT kV/MV/CBCT',
              definition:
                'Permite obtener imágenes para verificación y guía del tratamiento.',
            },
          ],
        },
      ]
    },
    {
      id: 0, color: '#8d2033', numModulo: 1, finished: false, type: 'slides',
      name: 'Dilemas éticos',
      text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
      contentBlocks: [
        { type: 'heading', content: 'Dilema ético' },
        { type: 'text', content: '<p>08</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: portada del dilema ético', alt: 'Portada Dilema ético', caption: 'Archivo sugerido: M5-08-01-portada.png' },
        { type: 'heading', content: 'Escenario - El error y el silencio' },
        { type: 'text', content: '<p><strong>Situación:</strong></p><p><strong>Error en planeación de BT HDR</strong></p><p><strong>Dilema ético:</strong> El deber de honestidad y transparencia (divulgación abierta del error) choca con el miedo personal a las consecuencias y el daño a su reputación profesional.</p><p>https://www.mayoclinic.org/tests-procedures/brachytherapy/about/pac-20185159</p>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: el error y el silencio', alt: 'Escenario de error en planeación de BT HDR', caption: 'Archivo sugerido: M5-08-02-error-silencio.png' },
        { type: 'heading', content: 'Principios aplicados' },
        { type: 'text', content: '<ul><li><strong>Transparencia y Rendición de Cuentas:</strong> Se violan al no revelar el error. La ocultación impide una evaluación adecuada del impacto y la implementación de acciones correctivas.</li><li><strong>Beneficencia y No Maleficencia:</strong> Aunque el daño no fuera grave, el error comprometió el principio de no hacer daño.</li><li><strong>Prudencia y Justicia:</strong> La falta de una segunda verificación y la decisión de ocultar el error demuestran una falta de prudencia y violan la justicia, ya que se podría repetir el error con otros pacientes.</li></ul>' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: principios aplicados', alt: 'Principios éticos del escenario', caption: 'Archivo sugerido: M5-08-03-principios-aplicados.png' }
      ],
      slides: ['https://www.youtube.com/embed/PqdTF31C8oE']
    }
  ]
}
