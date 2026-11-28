import { Module } from "../interfaces/modules.interface"


export const modulo7: Module =
{
    id: 0,
    name: 'Radiología',
    color: '#58595b',
    titleNavbar: 'Capítulo 7: Radiología',
    image: '../../../assets/images/ImagenModulo7.png',
    imageSummary: '../../../assets/images/ResumenModulo7.jpg',
    text: '<p>La <strong>radiología</strong> es una de las herramientas fundamentales en la medicina moderna para el diagnóstico y la guía de numerosos procedimientos clínicos. A través del uso de radiaciones ionizantes y otras tecnologías de imagen, como la radiografía, la tomografía computarizada y los procedimientos intervencionistas, es posible visualizar estructuras internas del cuerpo humano y apoyar la toma de decisiones médicas. Estas técnicas permiten detectar enfermedades, evaluar lesiones y monitorear la evolución de distintos tratamientos, convirtiéndose en un componente esencial del cuidado de la salud.</p> <p>Dentro de este entorno, el <strong>físico médico</strong> desempeña un papel clave en la optimización de la calidad de imagen y en la garantía de la seguridad radiológica. Su trabajo incluye el control de calidad de los equipos, la evaluación de dosis de radiación y la implementación de protocolos que permitan obtener imágenes diagnósticas de alta calidad con la menor exposición posible para el paciente. En este capítulo se explorarán los fundamentos del entorno clínico en radiología y la manera en que el físico médico contribuye al uso responsable y eficiente de estas tecnologías dentro del hospital.</p>',
    redirect: '',
    sizeTitle: 5,
    mainModule: false,
    childrens: [
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Organización y ambiente',
            text: '<p>¿Cuáles son las competencias, responsabilidades clínicas y fundamentación técnica de un Físico Médico Clínico para garantizar una integración segura, eficiente y de alta calidad en un servicio de imágenes diagnósticas?</p>',
            contentBlocks: [
                { type: 'heading', content: 'Capítulo 7 | Ambiente hospitalario en imágenes diagnósticas' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: pregunta inicial', alt: 'Pregunta inicial del capítulo 7', caption: 'Archivo sugerido: M7-01-01-pregunta.png' },
                { type: 'heading', content: 'Índice | Capítulo 7' },
                { type: 'text', content: '<ol><li>Organización y ambiente</li><li>Rol del Físico Médico Clínico</li><li>Equipos de imagenología</li><li>Dosimetría en imágenes diagnósticas</li><li>Optimización de la imagen</li><li>Gestión de la calidad y procesos de acreditación</li><li>Dilema ético</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: índice', alt: 'Índice del capítulo 7', caption: 'Archivo sugerido: M7-01-02-indice.png' },
                { type: 'heading', content: 'Organización y ambiente — 01' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada Organización y ambiente', alt: 'Portada Organización y ambiente', caption: 'Archivo sugerido: M7-01-03-portada.png' },
                { type: 'text', content: '<p>El servicio de imágenes diagnósticas integra a radiólogos, Físicos Médicos Clínicos, tecnólogos en imágenes diagnósticas y enfermería. El estudiante debe reconocer que el Físico Médico Clínico es el puente técnico entre el radiólogo, quien define la necesidad clínica, y el tecnólogo, quien opera el equipo.</p><p>La comunicación asertiva entre estos roles es vital para garantizar la optimización de protocolos. Esta coordinación asegura la gestión de riesgos tanto en el uso de radiación ionizante como en la seguridad en resonancia magnética y ecografía.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: equipo y coordinación', alt: 'Equipo profesional de imágenes diagnósticas', caption: 'Archivo sugerido: M7-01-04-equipo-coordinacion.png' },
                { type: 'text', content: '<p>El servicio de Imágenes Diagnósticas opera bajo protocolos estrictos donde el eje central es la <strong>optimización de la dosis y la calidad de la imagen diagnóstica</strong>. En modalidades como la resonancia magnética y la ecografía, este enfoque se desplaza hacia la <strong>gestión de riesgos físicos y la seguridad del paciente</strong> frente a interacciones electromagnéticas o mecánicas.</p><p>En este entorno, el flujo de trabajo prioriza la <strong>parametrización técnica, el posicionamiento preciso y la adquisición segura</strong>. <strong>El paciente es el centro del proceso asistencial</strong>, por lo que el cumplimiento de los estándares de protección radiológica y seguridad física garantiza un diagnóstico eficaz con el mínimo riesgo asociado.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: protocolos y paciente', alt: 'Optimización y paciente en el centro del proceso', caption: 'Archivo sugerido: M7-01-05-protocolos-paciente.png' },
                { type: 'text', content: '<p>La aplicación de principios físicos para descubrir las estructuras internas del cuerpo humano ha sido una parte fundamental de la medicina durante más de un siglo. Estas innovaciones se enmarcan en las imágenes diagnósticas, un campo en constante evolución que permite la integración de tecnologías modernas en la práctica clínica habitual.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: historia de la imagen', alt: 'Evolución de las imágenes diagnósticas', caption: 'Archivo sugerido: M7-01-06-historia.png' },
                { type: 'text', content: '<p>En principio, las imágenes diagnósticas utilizan radiación electromagnética (radiación ionizante y no ionizante) para la imagenología médica.</p><p>Los rayos X se utilizan en radiografía, fluoroscopia, mamografía, densitometría y tomografía computarizada.</p><p>Las ondas de radiofrecuencia se utilizan en resonancia magnética y las ondas sonoras de alta frecuencia en ecografía.</p><p>https://www-pub.iaea.org/MTCD/Publications/PDF/TCS-47_web.pdf</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: energías y modalidades', alt: 'Rayos X, radiofrecuencia y ondas sonoras', caption: 'Archivo sugerido: M7-01-07-energias-modalidades.png' },
                { type: 'heading', content: 'Imágenes diagnósticas en acción' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: imágenes diagnósticas en acción', alt: 'Adquisición y resultado de imagen diagnóstica', caption: 'Archivo sugerido: M7-01-08-imagenes-accion.png' },
                { type: 'heading', content: 'Flujo de trabajo en imágenes diagnósticas' },
                { type: 'text', content: '<p><strong>FÍSICO MÉDICO: PUENTE TÉCNICO-CLÍNICO — OPTIMIZACIÓN</strong></p><p><strong>PETICIÓN CLÍNICA Y PROTOCOLIZACIÓN (Justificación):</strong> Justificación Clínica (Indicación); Selección del Protocolo (TC, RM, RX, etc.); Decisión de Optimización (ALARA).</p><p><strong>PREPARACIÓN Y SEGURIDAD (Screening):</strong> Cuestionario de Seguridad (RM/Ionizante); Evaluación de Implantes (MR Safety Expert - MRSE); Consentimiento Informado; Creatinina.</p><p><strong>ADQUISICIÓN DE LA IMAGEN (Optimización y Control):</strong> Posicionamiento Preciso; Control de Parámetros (kVp, mAs, FOV, SAR); Monitoreo de Dosis/Energía; Gestión de Artefactos.</p><p><strong>PROCESAMIENTO Y RECONSTRUCCIÓN (Calidad de Imagen):</strong> Algoritmos de Reconstrucción (Iterativa, AI); Post-procesamiento (3D, Angio); Evaluación de Calidad de Imagen (SNR, Resolución).</p><p><strong>INTERPRETACIÓN Y REPORTE (Visualización y Archivo):</strong> Visualización Calibrada (DICOM-GSDF); Informe Radiológico (Incluye Dosis/Parámetros); Archivo de Imágenes (PACS).</p><p>SEGURIDAD RADIOLÓGICA; AEC; Dose Management; SEGURIDAD RM; IAEA; AAPM.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: flujo de trabajo', alt: 'Diagrama del flujo en imágenes diagnósticas', caption: 'Archivo sugerido: M7-01-09-flujo-trabajo.png' },
                { type: 'text', content: '<p>Las imágenes diagnósticas permiten visualizar la anatomía y patología mediante la interacción de la radiación ionizante con los tejidos; con esta técnica se puede:</p><ul><li><strong>Detectar</strong> alteraciones estructurales y funcionales mediante el uso de medios de contraste y técnicas de alta resolución.</li><li><strong>Guiar</strong> procedimientos mínimamente invasivos.</li><li><strong>Evaluar</strong> la evolución de una enfermedad y la eficacia del tratamiento.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: usos de las imágenes', alt: 'Detección, guía y evaluación mediante imágenes', caption: 'Archivo sugerido: M7-01-10-usos.png' },
                { type: 'heading', content: 'Algunos de los estudios de radiodiagnóstico comúnmente usados son:' },
                { type: 'text', content: '<p><strong>Radiación ionizante:</strong> Mamografía; CT; Fluoroscopia.</p><p><strong>Radiación no ionizante:</strong> Resonancia Magnética; Ecografía.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: estudios comunes', alt: 'Modalidades ionizantes y no ionizantes', caption: 'Archivo sugerido: M7-01-11-estudios.png' },
                { type: 'heading', content: 'Tareas principales del Físico Médico Clínico' },
                { type: 'text', content: '<ul><li>Pruebas de aceptación y estado operativo de equipos.</li><li>Programa de control de calidad.</li><li>Optimización de protocolos clínicos.</li><li>Cuantificación en imágenes diagnósticas.</li><li>Establecimiento y seguimiento de Niveles de Referencia (DRLs).</li><li>Cálculo de blindaje y levantamiento radiométrico.</li><li>Estimación de dosis en pacientes y dosis en órganos.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: tareas técnicas', alt: 'Primer bloque de tareas del físico médico', caption: 'Archivo sugerido: M7-01-12-tareas-a.png' },
                { type: 'text', content: '<ul><li>Gestión de la seguridad en Resonancia Magnética.</li><li>Asesorías para la selección de estudios diagnósticos adecuados.</li><li>Calibración y control de calidad para monitores de diagnóstico.</li><li>Vigilancia radiológica ocupacional.</li><li>Capacitación técnica al personal asistencial.</li><li>Asesoría en la adquisición de nueva tecnología médica.</li><li>Gestión de incidentes y accidentes radiológicos.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: tareas clínicas', alt: 'Segundo bloque de tareas del físico médico', caption: 'Archivo sugerido: M7-01-13-tareas-b.png' },
                { type: 'heading', content: 'Cronología de la formación clínica y evaluación de competencias' },
                { type: 'text', content: '<ul><li>III El residente realiza la tarea supervisado durante sus labores rutinarias.</li><li>IV El residente es evaluado realizando la tarea bajo supervisión.</li><li>V El residente y el supervisor revisan la tarea. El residente realiza la tarea supervisado.</li><li>VI El residente es evaluado realizando la tarea sin supervisión.</li><li>VII El residente realiza la tarea sin supervisión como parte de sus labores clínicas.</li></ul><p><em>Pendiente: los niveles I y II quedan fuera del encuadre superior del video.</em></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cronología de competencias', alt: 'Cronología de formación y supervisión clínica', caption: 'Archivo sugerido: M7-01-14-cronologia.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo1.jpg',
            slides: ['https://www.youtube.com/embed/bZnQXOIWc8o'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'En un servicio de imágenes diagnósticas, el Físico Médico Clínico actúa principalmente como:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'El profesional que interpreta todos los estudios radiológicos.',
                        'El puente técnico entre el radiólogo y el tecnólogo.',
                        'El encargado exclusivo de administrar medicamentos al paciente.',
                        'El responsable de reemplazar al personal de enfermería.'
                    ],
                    corrects: 'El puente técnico entre el radiólogo y el tecnólogo.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Según el capítulo, el eje central del servicio de imágenes diagnósticas es:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Aumentar siempre la dosis para mejorar la imagen.',
                        'Optimizar la dosis y la calidad de imagen diagnóstica.',
                        'Reducir el tiempo de atención sin importar la calidad.',
                        'Evitar el uso de protocolos clínicos.'
                    ],
                    corrects: 'Optimizar la dosis y la calidad de imagen diagnóstica.',
                    textoCorrecto: ''
                },
                {
                    type: 'Drag',
                    text: 'Relaciona cada modalidad con el tipo de energía utilizada:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Radiografía', definition: 'Rayos X' },
                        { id: '2', term: 'Resonancia magnética', definition: 'Ondas de radiofrecuencia' },
                        { id: '3', term: 'Ecografía', definition: 'Ondas sonoras de alta frecuencia' },
                        { id: '4', term: 'Tomografía computarizada', definition: 'Rayos X' }
                    ]
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'El paciente debe estar en el centro del proceso asistencial, garantizando protección radiológica, seguridad física y diagnóstico eficaz con el mínimo riesgo posible.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: ''
                },
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Rol del Físico Médico Clínico',
            text: '<p>Los Físicos Médicos Clínicos en Imágenes Diagnósticas realizan una contribución importante al diagnóstico seguro y eficaz de los pacientes.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Rol del Físico Médico Clínico en Imágenes Diagnósticas' },
                { type: 'text', content: '<p>Los Físicos Médicos Clínicos en Imágenes Diagnósticas, realizan una contribución importante al <strong>diagnóstico seguro y eficaz</strong> de los pacientes. Su conocimiento de la física, particularmente en la <strong>ciencia de la imagen</strong> relacionada con la <strong>formación, caracterización y cuantificación</strong> de la misma. Así como, de la física de las radiaciones, su interacción con el tejido humano y la tecnología involucrada en los equipos modernos de imágenes, es esencial para la aplicación exitosa en el diagnóstico del paciente.</p><p><em>Clinical Training of Medical Physicists Specializing in Diagnostic Radiology</em><br>IAEA, Clinical Training of Medical Physicists Specializing in Diagnostic Radiology, TRAINING COURSE SERIES No. 47, Vienna, Austria: IAEA, 2021.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: rol y documento IAEA', alt: 'Rol del físico médico y publicación IAEA TCS 47', caption: 'Archivo sugerido: M7-02-01-rol-introduccion.png' },
                { type: 'heading', content: 'Funciones y responsabilidades: diseño y seguridad' },
                { type: 'text', content: '<p><strong>(a) Diseño de instalaciones, especificación técnica, aceptación, puesta en servicio y verificación del funcionamiento del equipo</strong></p><ol><li>Participar en el blindaje y diseño de instalaciones.</li><li>Evaluar las especificaciones técnicas del equipo.</li><li>Realizar aceptación y puesta en servicio.</li><li>Asesorar en el desmantelamiento del equipo.</li></ol><p><strong>(b) Seguridad radiológica y protección de pacientes, personal y público en general</strong></p><ol><li>Desarrollar programas de seguridad radiológica.</li><li>Investigar incidentes y accidentes radiológicos.</li><li>Verificar integridad y uso seguro de equipos.</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: funciones a y b', alt: 'Funciones de diseño y seguridad radiológica', caption: 'Archivo sugerido: M7-02-02-funciones-ab.png' },
                { type: 'heading', content: 'Funciones y responsabilidades: dosimetría y optimización' },
                { type: 'text', content: '<p><strong>(c) Dosimetría de la radiación al paciente</strong></p><ol><li>Estimar dosis al paciente.</li><li>Realizar cálculos dosimétricos específicos.</li><li>Establecer y verificar niveles de referencia diagnósticos.</li></ol><p><strong>(d) Optimización de los aspectos físicos de los procedimientos médicos</strong></p><ol><li>Optimizar calidad de imagen y dosis.</li><li>Apoyar la evaluación de la eficacia diagnóstica.</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: funciones c y d', alt: 'Funciones de dosimetría y optimización', caption: 'Archivo sugerido: M7-02-03-funciones-cd.png' },
                { type: 'heading', content: 'Funciones y responsabilidades: calidad y colaboración' },
                { type: 'text', content: '<p><strong>(e) Gestión de la calidad de los aspectos físicos y técnicos</strong></p><ol><li>Desarrollar políticas y procedimientos de calidad.</li><li>Evaluar y calibrar equipos de imagen y dosimetría.</li><li>Calibrar unidades de rayos X.</li><li>Garantizar cumplimiento normativo y de acreditación.</li></ol><p><strong>(f) Colaboración con otros profesionales clínicos como miembros clave del equipo</strong></p><ol><li>Asesorar en casos diagnósticos e intervencionistas especiales.</li><li>Apoyar la implementación de nuevos procedimientos clínicos.</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: funciones e y f', alt: 'Funciones de gestión de calidad y colaboración', caption: 'Archivo sugerido: M7-02-04-funciones-ef.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo2.jpg',
            slides: ['https://www.youtube.com/embed/QrGE7sl2hpk'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'Una de las contribuciones principales del Físico Médico Clínico en imágenes diagnósticas es:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Realizar únicamente labores administrativas.',
                        'Contribuir al diagnóstico seguro y eficaz de los pacientes.',
                        'Sustituir al médico radiólogo en la interpretación clínica.',
                        'Evitar la participación en procesos de calidad.'
                    ],
                    corrects: 'Contribuir al diagnóstico seguro y eficaz de los pacientes.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál de las siguientes funciones corresponde al Físico Médico Clínico?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Desarrollar programas de seguridad radiológica.',
                        'Formular diagnósticos clínicos definitivos.',
                        'Realizar cirugías intervencionistas.',
                        'Indicar medicamentos de contraste sin supervisión médica.'
                    ],
                    corrects: 'Desarrollar programas de seguridad radiológica.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona el área de responsabilidad con su función correspondiente:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Diseño de instalaciones', definition: 'Participar en blindaje y diseño' },
                        { id: '2', term: 'Seguridad radiológica', definition: 'Investigar incidentes radiológicos' },
                        { id: '3', term: 'Dosimetría del paciente', definition: 'Estimar dosis al paciente' },
                        { id: '4', term: 'Gestión de calidad', definition: 'Evaluar y calibrar equipos' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'El Físico Médico Clínico no participa en la implementación de nuevos procedimientos clínicos, ya que esta función corresponde únicamente al radiólogo.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: ''
                }
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Equipos de imagenología',
            text: '<p>Las modalidades de imagen emplean rayos X, radiofrecuencia y ultrasonido, junto con distintas geometrías y métodos de adquisición.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Equipos de imagenología' },
                { type: 'text', content: '<p>La imagen radiológica desempeña un papel fundamental en el diagnóstico preciso y el tratamiento eficaz de los pacientes. En radiología diagnóstica se utiliza radiación electromagnética para la obtención de imágenes médicas.</p><p>Se producen diferentes tipos de imágenes médicas mediante energías de rayos X, diferentes geometrías y métodos de adquisición, denominados modalidades de imagen.</p><p>https://www.iaea.org/resources/hhc/medical-physics/radiology/equipment</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: introducción', alt: 'Introducción a equipos de imagenología', caption: 'Archivo sugerido: M7-03-01-introduccion.png' },
                { type: 'text', content: '<p>Los rayos X se utilizan en radiografía, fluoroscopia, mamografía y tomografía computarizada.</p><p>Las ondas de radiofrecuencia se utilizan en resonancia magnética y las ondas sonoras de alta frecuencia en ecografía.</p><p>La reconstrucción matemática de imágenes permite visualizar secciones del cuerpo libres del efecto de superposición de tejidos, principio utilizado en tomografía computarizada y resonancia magnética.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: energías y reconstrucción', alt: 'Energías y reconstrucción matemática', caption: 'Archivo sugerido: M7-03-02-energias-reconstruccion.png' },
                { type: 'heading', content: 'Radiografía' },
                { type: 'text', content: '<p>La radiografía de proyección transforma un objeto tridimensional en una imagen bidimensional de sombras de atenuación. El sistema integra componentes críticos como:</p><ul><li>Tubo de rayos X</li><li>Rejillas antidifusión</li><li>Control automático de exposición (CAE)</li></ul><p>Este último, ajusta dinámicamente los parámetros técnicos (kVp, mAs) para compensar variaciones en el espesor del paciente.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: radiografía', alt: 'Formación de una radiografía', caption: 'Archivo sugerido: M7-03-03-radiografia.png' },
                { type: 'text', content: '<p>La adquisición de imágenes médicas tiene las siguientes etapas fundamentales:</p><ul><li>Interacción con el medio detector</li><li>Almacenamiento (imagen latente)</li><li>Lectura/digitalización</li></ul><p>El Físico Médico Clínico se encarga de la implementación y supervisión técnica para garantizar el balance crítico entre la resolución espacial necesaria para el diagnóstico y la mínima dosis de radiación requerida, cumpliendo con los estándares internacionales de optimización.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: adquisición', alt: 'Etapas de adquisición de imágenes', caption: 'Archivo sugerido: M7-03-04-adquisicion.png' },
                { type: 'heading', content: 'Fluoroscopía' },
                { type: 'text', content: '<p>La fluoroscopía permite la visualización de procesos biológicos en tiempo real mediante una serie continua de imágenes con alta relación señal-ruido (SNR).</p><p>El sistema emplea un Control Automático de Exposición (CAE) que ajusta los parámetros técnicos para mantener una tasa de kerma en aire constante en dirección al receptor, compensando las variaciones en el espesor del paciente para evitar fluctuaciones en el brillo y la calidad diagnóstica durante la exploración.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: fluoroscopía', alt: 'Fluoroscopía en tiempo real', caption: 'Archivo sugerido: M7-03-05-fluoroscopia.png' },
                { type: 'text', content: '<p>Las configuraciones del equipo varían según su uso clínico, destacando los sistemas de arco en C para radiología intervencionista.</p><p>Debido a que las dosis de radiación pueden ser elevadas y los tiempos de exposición prolongados, el Físico Médico Clínico desempeña un rol crítico en la optimización de parámetros como el contraste, la resolución temporal y la mitigación de artefactos.</p><p>Su labor es fundamental para equilibrar la calidad de imagen necesaria para la navegación de instrumentos con la seguridad radiológica.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: arco en C', alt: 'Arco en C intervencionista', caption: 'Archivo sugerido: M7-03-06-arco-c.png' },
                { type: 'heading', content: 'Mamografía' },
                { type: 'text', content: '<p>La mamografía es uno de los exámenes más exigentes en física médica debido a la necesidad de visualizar estructuras de hasta 50 μm con un alto contraste.</p><p>Para lograr esto, el equipo utiliza fotones de rayos X de baja energía, optimizados mediante la selección específica del material del ánodo (blanco), el voltaje del tubo (kVp) y filtros metálicos que conforman el espectro.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: mamografía', alt: 'Formación de imagen mamográfica', caption: 'Archivo sugerido: M7-03-07-mamografia.png' },
                { type: 'text', content: '<p>A diferencia de la radiografía general, aquí la compresión de la mama es mandatoria para reducir el espesor, disminuir la radiación dispersa y mejorar la resolución espacial, todo esto bajo un estricto control de la dosis absorbida debido a la radiosensibilidad del tejido glandular.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: compresión mamaria', alt: 'Compresión mamaria', caption: 'Archivo sugerido: M7-03-08-compresion-mamaria.png' },
                { type: 'heading', content: 'Tomografía Computarizada' },
                { type: 'text', content: '<p>El proceso de la tomografía computarizada (TC) se basa en la rotación del tubo de rayos X y una fila de detectores dentro del gantry, adquiriendo múltiples perfiles de transmisión que luego se reconstruyen en una matriz de píxeles.</p><p>A diferencia de una radiografía convencional, que produce una imagen plana y superpuesta, la tomografía utiliza el movimiento y la computación para crear “cortes” transversales precisos.</p><p>Rotación 360°</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: tomografía', alt: 'Rotación en tomografía computarizada', caption: 'Archivo sugerido: M7-03-09-tomografia.png' },
                { type: 'text', content: '<p>Esta tecnología ha evolucionado desde adquisiciones axiales simples hasta exploraciones helicoidales multidetector (MDCT), donde el movimiento continuo de la mesa permite interpolar datos para una reconstrucción volumétrica rápida, optimizada mediante sistemas de CAE que ajustan el kVp y mA según la anatomía del paciente.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: MDCT', alt: 'Tomografía helicoidal multidetector', caption: 'Archivo sugerido: M7-03-10-mdct.png' },
                { type: 'heading', content: 'Radiografía dental' },
                { type: 'text', content: '<p>La radiografía dental utiliza equipos compactos de baja energía para capturar estructuras estáticas, empleando modalidades que van desde la técnica intraoral —la de mayor frecuencia y dosis— hasta la cefalometría y la radiografía panorámica, esta última basada en principios tomográficos de rotación sincrónica.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: radiografía dental', alt: 'Radiografía panorámica dental', caption: 'Archivo sugerido: M7-03-11-radiografia-dental.png' },
                { type: 'heading', content: 'Resonancia magnética' },
                { type: 'text', content: '<p>Es una modalidad de imagen con radiación no ionizante que ofrece un contraste de tejidos blandos superior a cualquier técnica radiográfica, permitiendo una diferenciación precisa entre agua y grasa mediante el control de la relajación de los núcleos de hidrógeno.</p><p>Esta tecnología no solo genera imágenes anatómicas multiplanares, sino que permite evaluar procesos fisiológicos como el flujo, la perfusión y la composición química mediante espectroscopia.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: resonancia magnética', alt: 'Equipo e imágenes de resonancia', caption: 'Archivo sugerido: M7-03-12-resonancia.png' },
                { type: 'text', content: '<p>El sistema consta de un imán principal, bobinas de compensación (shim) para la homogeneidad del campo, gradientes para la codificación espacial y un sistema de radiofrecuencia para la transmisión y recepción de señales.</p><p>El proceso físico se basa en la polarización de espines nucleares bajo un campo magnético estático intenso, seguida de la excitación con pulsos de radiofrecuencia y la localización espacial mediante gradientes magnéticos.</p><ol><li><strong>Alineación:</strong> Un campo magnético principal ultra-potente (B0) alinea los espines de los abundantes protones de hidrógeno presentes en el cuerpo humano.</li><li><strong>Excitación:</strong> Las bobinas de transmisión emiten pulsos de radiofrecuencia (RF) precisos que sacan momentáneamente a los protones de su eje de alineación.</li><li><strong>Relajación:</strong> Al detener el pulso RF, los protones regresan a su estado base, liberando energía en forma de una señal electromagnética que los detectores capturan.</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: sistema de RM', alt: 'Alineación, excitación y relajación en RM', caption: 'Archivo sugerido: M7-03-13-sistema-rm.png' },
                { type: 'heading', content: 'Ultrasonido' },
                { type: 'text', content: '<p>La ecografía o ultrasonido es una modalidad de imagen no ionizante que utiliza ondas mecánicas de alta frecuencia para visualizar estructuras internas en tiempo real.</p><p>El ultrasonido permite una evaluación dinámica del movimiento y el flujo sanguíneo mediante el efecto Doppler, siendo una herramienta fundamental para el estudio de tejidos blandos, órganos abdominales y guía en procedimientos intervencionistas debido a su alta resolución temporal y nulo riesgo radiológico.</p><p>Transductor Piezoeléctrico; Gel de Acoplamiento; Piel/Epidermis; Tejido Graso; Músculo; Órgano Interno.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ultrasonido', alt: 'Transductor y propagación de ultrasonido', caption: 'Archivo sugerido: M7-03-14-ultrasonido.png' },
                { type: 'text', content: '<p>El Físico Médico Clínico es responsable de garantizar la integridad del sistema, supervisando el control de calidad mediante el uso de maniquíes de tejido equivalente para evaluar la resolución axial, lateral y la sensibilidad del equipo.</p><p>Se debe asegurar que la potencia acústica se mantenga dentro de niveles seguros (Índice Mecánico e Índice Térmico) y para mitigar artefactos que puedan conducir a errores diagnósticos, manteniendo la fidelidad de la imagen en todo el campo de exploración.</p><ul><li>Reflexión: Genera el eco útil que rebota al transductor.</li><li>Transmisión: La onda acústica continúa atravesando el tejido profundo.</li><li>Absorción: Pérdida de energía disipada en forma de calor biológico.</li><li>Refracción / Dispersión: Desviación del haz que genera artefactos o pérdida acústica.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: calidad en ultrasonido', alt: 'Interacciones acústicas y control de calidad', caption: 'Archivo sugerido: M7-03-15-calidad-ultrasonido.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo3.jpg',
            slides: ['https://www.youtube.com/embed/PWrzYWmqiqE'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'La radiografía de proyección transforma un objeto tridimensional en:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Una imagen tridimensional dinámica.',
                        'Una imagen bidimensional de sombras de atenuación.',
                        'Una señal acústica sin imagen.',
                        'Un mapa exclusivamente funcional.'
                    ],
                    corrects: 'Una imagen bidimensional de sombras de atenuación.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'En mamografía, la compresión de la mama es importante porque:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Aumenta el espesor y la dispersión.',
                        'Reduce el espesor, disminuye la radiación dispersa y mejora la resolución espacial.',
                        'Elimina completamente la dosis al paciente.',
                        'Evita la necesidad de control de calidad.'
                    ],
                    corrects: 'Reduce el espesor, disminuye la radiación dispersa y mejora la resolución espacial.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona cada equipo o modalidad con su característica principal:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Fluoroscopia', definition: 'Visualización en tiempo real' },
                        { id: '2', term: 'Tomografía computarizada', definition: 'Reconstrucción de cortes transversales' },
                        { id: '3', term: 'Resonancia magnética', definition: 'Uso de campo magnético y radiofrecuencia' },
                        { id: '4', term: 'Ecografía', definition: 'Ondas mecánicas de alta frecuencia' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'La resonancia magnética utiliza radiación ionizante para obtener imágenes anatómicas multiplanares.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: ''
                }
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Dosimetría en imágenes diagnósticas',
            text: '<p>La diapositiva introductoria relaciona la deposición de energía por radiación ionizante con su medición; varios inicios de renglón quedan recortados en el video.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Introducción' },
                { type: 'text', content: '<p>…a cómo la radiación ionizante deposita…<br>…y cómo esa energía puede ser medida</p><p>…significa:<br>…ión del paciente<br>…la energía absorbida<br>…o biológico</p><p><em>Los inicios de estos renglones quedan fuera del encuadre; no se completaron por inferencia.</em></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: introducción de dosimetría', alt: 'Introducción parcialmente recortada', caption: 'Archivo sugerido: M7-04-01-introduccion.png' },
                { type: 'heading', content: 'Formalismo dosimétrico' },
                { type: 'text', content: '<p><strong>K = M · N<sub>K,Q0</sub> · k<sub>Q</sub> · k<sub>TP</sub></strong></p><ul><li>K: Kerma en aire corregido</li><li>M: Lectura del electrómetro (sin corregir)</li><li>N<sub>K,Q0</sub>: Coeficiente de calibración (trazabilidad SSDL)</li><li>k<sub>Q</sub>: Factor de corrección de calidad del haz (dependiente del HVL)</li><li>k<sub>TP</sub>: Corrección por temperatura y presión atmosférica</li></ul><p>Tubo de rayos X; Foco del tubo; Medidor PKA (producto kerma en aire-área P<sub>KA</sub>); Colimador; Salida del tubo de rayos X Y(0); Kerma incidente en aire K<sub>i</sub> (sin retrodispersión); Paciente; Kerma en aire en la superficie de entrada K<sub>e</sub> (incluye retrodispersión); Dosis en órgano D<sub>T</sub>; Dosis absorbida en tejido D; Soporte del paciente; Receptor de imagen; Haz primario; Distancia del foco a la superficie del paciente d<sub>FSP</sub>; Distancia del foco al receptor de imagen d<sub>FID</sub>.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: formalismo dosimétrico', alt: 'Fórmula y geometría dosimétrica', caption: 'Archivo sugerido: M7-04-02-formalismo.png' },
                { type: 'heading', content: 'Instrumentación y detectores' },
                { type: 'text', content: '<p><strong>Tipo de Detector | Dependencia Energética | Resolución Temporal / Precisión (k=2) | Aplicación Clínica</strong></p><p>Cámaras de Ionización (Cilíndricas / KAP) | Mínima (Clase Referencia) | Tiempo real | Alta (≈ 5-7%) | Calibración (SSDL), Escopia, TC</p><p>Estado Sólido (Diodos) | Alta (requiere corrección de filtro metálico) | Tiempo real | Moderada | Monitorización in-vivo, Control de Calidad rápido</p><p>Luminiscencia (TLD / OSL) (LiF:Mg,Ti) | Depende del material | Pasiva (diferida) | ≈ 12.5-25% | Dosimetría de piel en pacientes, auditorías postales. Nota técnica: Requiere estrictas correcciones por fading (k<sub>f</sub>) y sensibilidad (k<sub>s</sub>).</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: detectores', alt: 'Tabla de detectores dosimétricos', caption: 'Archivo sugerido: M7-04-03-detectores.png' },
                { type: 'heading', content: 'Dosimetría por modalidad' },
                { type: 'text', content: '<p><strong>Radiografía general</strong><br>Magnitud Primaria: K<sub>i</sub> (calculado) y K<sub>e</sub> (medido)<br>Protocolo: Estimación indirecta vía rendimiento del tubo (Y(d)) y ley de la inversa del cuadrado, multiplicada por factor de retrodispersión (B).</p><p><strong>Fluoroscopia e intervencionismo</strong><br>Magnitud Primaria: Tasa de K<sub>e</sub> y Producto Kerma-Área (PDA/KAP)<br>Protocolo: Monitoreo dinámico con cámara KAP en el colimador. Crítico para evitar umbrales de efectos deterministas en la piel del paciente.</p><p><strong>Odontología</strong><br>Magnitud Primaria: K<sub>i</sub> (Intraoral) y PKL (Panorámica)<br>Protocolo: Panorámica medida mediante cámara cilíndrica de TC en la rendija del colimador o arreglo lineal de detectores TLD.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: dosimetría por modalidad', alt: 'Radiografía, fluoroscopia y odontología', caption: 'Archivo sugerido: M7-04-04-modalidades.png' },
                { type: 'heading', content: 'Tomografía Computarizada y Mamografía' },
                { type: 'text', content: '<p><strong>Tomografía Computarizada (TC)</strong><br>Magnitudes: CTDI<sub>vol</sub> (Índice de dosis) y DLP (Producto Dosis-Longitud).<br><strong>Aviso Crítico:</strong> El CTDI es un índice del rendimiento del equipo en maniquíes de PMMA estandarizados, NO es la dosis exacta absorbida por el paciente individual.</p><p>C<sub>PMMA,100</sub> = 1/T ∫<sub>-50</sub><sup>+50</sup> K(z)dz</p><p><strong>Mamografía</strong><br>Magnitud: Dosis Glandular Media (D<sub>G</sub>).<br>Derivación: D<sub>G</sub> = K<sub>i</sub> · C · s · g<br>Se calcula a partir del Kerma incidente (K<sub>i</sub>) aplicando coeficientes de conversión que dependen de la capa hemirreductora (HVL), el material del ánodo/filtro y el espesor de la mama comprimida.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: CT y mamografía', alt: 'CTDI y dosis glandular media', caption: 'Archivo sugerido: M7-04-05-ct-mamografia.png' },
                { type: 'heading', content: 'Niveles de referencia para Diagnóstico' },
                { type: 'text', content: '<p>50º Percentil: El Valor Típico. Objetivo deseable para optimización continua.</p><p>75º Percentil: Nivel de Referencia (DRL Nacional).</p><p>Distribución de medianas institucionales. Zona de Auditoría Inmediata (Requiere Acción).</p><p><strong>Definición ICRP 135:</strong> Herramienta de optimización poblacional. NO es un límite de dosis individual ni distingue entre “buena o mala” medicina.</p><p><strong>Establecimiento:</strong> Se fija en el 75º percentil de la distribución de medianas nacionales o regionales.</p><p><strong>Muestra Mínima:</strong> 20-30 pacientes por tarea clínica o banda de peso (50 para mamografía). No usar maniquíes para establecer DRLs clínicos.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: niveles de referencia', alt: 'Percentiles y niveles de referencia ICRP 135', caption: 'Archivo sugerido: M7-04-06-drl.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo4.jpg',
            slides: ['https://www.youtube.com/embed/7JH-MY9X3yM'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'La dosimetría en radiología diagnóstica estudia principalmente:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'La forma de almacenar imágenes en PACS.',
                        'Cómo la radiación ionizante deposita energía en el cuerpo y cómo cuantificarla.',
                        'La interpretación clínica de las patologías.',
                        'El manejo administrativo de citas médicas.'
                    ],
                    corrects: 'Cómo la radiación ionizante deposita energía en el cuerpo y cómo cuantificarla.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'En fluoroscopia e intervencionismo, una magnitud importante para el monitoreo dosimétrico es:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Producto Kerma-Área, PDA/KAP.',
                        'Índice térmico exclusivamente.',
                        'Tiempo de relajación T1.',
                        'Frecuencia Doppler.'
                    ],
                    corrects: 'Producto Kerma-Área, PDA/KAP.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona cada detector con su aplicación o característica:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Cámara de ionización', definition: 'Calibración, escopia y TC' },
                        { id: '2', term: 'Detector de estado sólido', definition: 'Control de calidad rápido y monitoreo in vivo' },
                        { id: '3', term: 'TLD/OSL', definition: 'Dosimetría pasiva diferida' },
                        { id: '4', term: 'Cámara KAP', definition: 'Medición del producto kerma-área' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Los niveles de referencia para diagnóstico ayudan a comparar y auditar las dosis utilizadas en la práctica clínica.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: ''
                }
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Optimización de la imagen',
            text: '<p>El resultado final debe estar centrado en el paciente, no en las particularidades de la técnica.</p>',
            contentBlocks: [
                { type: 'heading', content: 'El paciente es el centro de todo' },
                { type: 'text', content: '<p><strong>La importancia de calidad y la seguridad:</strong> Al menos una vez en la vida experimentaremos un error en el diagnóstico. Un 10 % de las muertes son atribuibles a un error diagnóstico, del 6 % al 17 % de eventos adversos en los hospitales son debido a estos errores.</p><p>IMPROVING DIAGNOSIS IN HEALTH CARE</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: calidad y seguridad', alt: 'Calidad, seguridad y errores diagnósticos', caption: 'Archivo sugerido: M7-05-01-paciente.png' },
                { type: 'heading', content: 'Medical Physics 3.0' },
                { type: 'text', content: '<p>Aportar valor a la atención del paciente y preparar a los físicos médicos para adaptarse al cambio constante.</p><p>Evidencia; Comp…; Precisión; Mé…; Inn…</p><p><em>Tres etiquetas solo son parcialmente legibles en el video.</em></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: Medical Physics 3.0', alt: 'Diagrama Medical Physics 3.0', caption: 'Archivo sugerido: M7-05-02-medical-physics-3.png' },
                { type: 'text', content: '<p>Radiología; CT; MN-PET-SPECT; MRI.</p><p>Contraste; Ruido; Histograma de intensidad; Perfil de intensidad.</p><p>Dosimetría → Segmentación anatómica → Clasificación → Mejora de protocolos → Automatizada-IA → Inf clínica.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: flujo de optimización', alt: 'Flujo de optimización e inteligencia artificial', caption: 'Archivo sugerido: M7-05-03-flujo-optimizacion.png' },
                { type: 'heading', content: 'La calidad también involucra la dosis' },
                { type: 'text', content: '<p><strong>Modalidad | Indicadores de Calidad (imagen) | Indicadores de Dosis (QA/QC)</strong></p><p>Radiografía digital (CR/DR) | Resolución espacial (MTF / pares de líneas); Contraste; Ruido (NPS); SNR; DQE | Exposure Index (EI) y Deviation Index (DI); ESAK (ESE); KAP; AGD (mamografía)</p><p>Tomografía Computarizada (CT) | Uniformidad; Ruido; Resolución espacial; Detectabilidad de bajo contraste; Precisión HU | CTDI100; CTDIw; CTDIvol; DLP; SSDE</p><p>CBCT / IGRT | Resolución; Contraste; Uniformidad; Constancia de HU-ED; Ruido | Imaging dose (CTDI, dosis acumulada)</p><p>Resonancia Magnética (MRI) | Uniformidad de imagen (PIU); SNR; SNR Uniformity (SNRU) | — (no hay dosis ionizante)</p><p>Ecografía | Resolución espacial; Contraste; Uniformidad; Sensibilidad (penetración) | — (no hay dosis ionizante)</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: tabla calidad y dosis', alt: 'Indicadores de calidad y dosis por modalidad', caption: 'Archivo sugerido: M7-05-04-tabla-calidad-dosis.png' },
                { type: 'heading', content: 'Parámetros físicos cuantificables' },
                { type: 'text', content: '<p>La calidad de imagen no es subjetiva; se mide a través de parámetros físicos cuantificables que el Físico Médico Clínico debe optimizar:</p><ul><li><strong>Resolución espacial:</strong> Capacidad para distinguir objetos pequeños y cercanos. Depende críticamente del tamaño del punto focal, la geometría (magnificación) y el tamaño del píxel en el detector.</li><li><strong>Contraste:</strong> Diferencia de señal entre estructuras adyacentes. Está determinado por la energía del haz (kVp), el uso de rejillas antidifusión para eliminar el ruido por dispersión y las propiedades de atenuación del tejido.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: resolución y contraste', alt: 'Resolución espacial y contraste', caption: 'Archivo sugerido: M7-05-05-resolucion-contraste.png' },
                { type: 'text', content: '<ul><li><strong>Ruido:</strong> Fluctuación estadística de los fotones. Aumentar los mAs reduce el ruido (mejora la SNR), pero incrementa la dosis al paciente, creando el desafío principal de la optimización.</li><li><strong>Resolución temporal:</strong> Crucial en fluoroscopia y TC cardíaca; es la capacidad de capturar objetos en movimiento sin borrosidad, limitada por el tiempo de exposición y la velocidad de adquisición.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ruido y resolución temporal', alt: 'Ruido y resolución temporal', caption: 'Archivo sugerido: M7-05-06-ruido-temporal.png' },
                { type: 'heading', content: 'Requerimientos del control de calidad' },
                { type: 'text', content: '<p>El control de calidad destaca dos requerimientos esenciales:</p><ul><li>Deben realizarse mediciones de Control de Calidad periódicamente en todos los equipos (según lo indicado por la autoridad de regulación nacional; en equipos nuevos, tras renovación de licencia y/o tras sufrir desperfectos mecánicos).</li><li>Debe existir un monitoreo sistemático del mantenimiento preventivo y de las correcciones del comportamiento de los equipos de diagnóstico médico que usan rayos X.</li></ul><p>“El Control de calidad y el mantenimiento preventivo y correctivo son temas distintos pero entrelazados”.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: requisitos de control', alt: 'Requisitos periódicos de control de calidad', caption: 'Archivo sugerido: M7-05-07-requisitos-cc.png' },
                { type: 'text', content: '<ul><li>Debe ser establecido e implementado bajo la supervisión de un Físico Médico Clínico.</li><li>Un Físico Médico Clínico debe realizar el test de aceptación de cada sistema (radiográfico, fluoroscópico, tomográfico, etc.), antes del uso en pacientes.</li><li>Un Físico Médico Clínico debe realizar una evaluación anual del sistema.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: supervisión de control', alt: 'Supervisión, aceptación y evaluación anual', caption: 'Archivo sugerido: M7-05-08-supervision-cc.png' },
                { type: 'text', content: '<p>Evaluación alto y bajo contraste Fluoro<br>Evaluación CTDI en CT<br>Evaluación tamaño de campo en radiografía convencional</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ejemplos de evaluación', alt: 'Ejemplos de pruebas de control de calidad', caption: 'Archivo sugerido: M7-05-09-ejemplos-cc.png' },
                { type: 'heading', content: 'Magnitudes de referencia por modalidad' },
                { type: 'text', content: '<p>Como Físico Médico Clínico, la responsabilidad está en medir y auditar estas magnitudes para asegurar que la institución se mantenga dentro de los niveles de referencia para diagnóstico (DRLs):</p><ol><li>En Tomografía (TC): Se utiliza el CTDI (CTDI_vol) para caracterizar la salida del equipo en un volumen específico y el DLP para la dosis total de la exploración.</li><li>En Mamografía: La Dosis Glandular Media (D_g) es el indicador crítico debido a la alta radiosensibilidad del tejido mamario.</li><li>En Radiografía y Fluoroscopia: El KAP (o P_KA) es esencial, ya que integra la dosis en aire por el área del haz, siendo el mejor predictor de riesgo estocástico.</li></ol><p>Esta distinción técnica refuerza que el CC es un acto profesional del Físico Médico Clínico que impacta directamente en la protección radiológica del paciente.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: magnitudes de referencia', alt: 'Magnitudes de referencia por modalidad', caption: 'Archivo sugerido: M7-05-10-magnitudes.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo5.jpg',
            slides: ['https://www.youtube.com/embed/77DRulPWFKc'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'El principal reto de la optimización en imágenes diagnósticas es:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Obtener imágenes sin considerar la dosis.',
                        'Equilibrar calidad de imagen suficiente con la mínima dosis razonable al paciente.',
                        'Usar siempre los mismos parámetros para todos los pacientes.',
                        'Eliminar todos los controles de calidad.'
                    ],
                    corrects: 'Equilibrar calidad de imagen suficiente con la mínima dosis razonable al paciente.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál de los siguientes parámetros describe la capacidad de distinguir objetos pequeños y cercanos?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Ruido.',
                        'Resolución espacial.',
                        'Producto kerma-área.',
                        'DLP.'
                    ],
                    corrects: 'Resolución espacial.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona cada indicador con su modalidad o significado:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'CTDIvol', definition: 'Tomografía computarizada' },
                        { id: '2', term: 'Dosis glandular media', definition: 'Mamografía' },
                        { id: '3', term: 'KAP o PKA', definition: 'Radiografía y fluoroscopia' },
                        { id: '4', term: 'SNR', definition: 'Relación señal-ruido' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Aumentar los mAs puede reducir el ruido de la imagen, pero también puede incrementar la dosis al paciente.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: ''
                }
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Gestión de la calidad y procesos de acreditación',
            text: '<p>La evaluación estructural integra personal, procesos, tecnología y producto clínico.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Gestión de la calidad y procesos de acreditación — 06' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada', alt: 'Portada de gestión de calidad y acreditación', caption: 'Archivo sugerido: M7-06-01-portada.png' },
                { type: 'heading', content: 'Los 4 pilares de la Evaluación Estructural' },
                { type: 'text', content: '<p><strong>Personal:</strong> Calificaciones, credenciales y educación médica continua (CME) del equipo.</p><p><strong>Procesos:</strong> Políticas operativas, manuales de control de calidad (QC) y revisión por pares.</p><p><strong>Tecnología:</strong> Especificaciones del equipo, calibración de fantomas y métricas de dosis (CTDI).</p><p><strong>Producto Clínico:</strong> Calidad de la imagen diagnóstica final y, cuando aplique, calidad del tratamiento terapéutico.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cuatro pilares', alt: 'Cuatro pilares de evaluación estructural', caption: 'Archivo sugerido: M7-06-02-cuatro-pilares.png' },
                { type: 'heading', content: 'Documentos - Radiología diagnóstica e intervencionista con rayos X' },
                { type: 'text', content: '<p><em>Clinical Training of Medical Physicists Specializing in Diagnostic Radiology</em> — TRAINING COURSE SERIES 47.</p><p><em>Audit Methodology for Medical Physics Clinical Training Programmes</em> — TRAINING COURSE SERIES 74.</p><p><em>Diagnostic Radiology Physics: A Handbook for Teachers and Students</em>.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: documentos IAEA', alt: 'Documentos IAEA de radiología diagnóstica', caption: 'Archivo sugerido: M7-06-03-documentos-iaea.png' },
                { type: 'heading', content: 'Acreditación en un Servicio de Imágenes Diagnósticas' },
                { type: 'text', content: '<p><strong>DMAP (Programa de Modalidad Diagnóstica)</strong><br>Diagnostic Modality ACR Accreditation Program<br>Evaluaciones estándar basadas en revisión de imágenes y fantomas.<br>MRI; CT; PET; Medicina Nuclear; Ultrasonido (General y Mama); Biopsia Estereotáctica; MRI Cardíaco.</p><p><strong>Mandato Federal (No DMAP)</strong><br>Mammography ACR Accredited Facility<br>Altamente regulado; debe seguir pautas estrictas del gobierno de EE. UU.<br>Mamografía (Regulada por MQSA y FDA).</p><p>acr.org</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: acreditación ACR', alt: 'DMAP y mandato federal ACR', caption: 'Archivo sugerido: M7-06-04-acreditacion-acr.png' },
                { type: 'heading', content: 'La Filosofía de la Acreditación: Educación, No Castigo' },
                { type: 'text', content: '<p>Un proceso educativo de autoevaluación y revisión por pares, probado rigurosamente antes del lanzamiento y evaluado por expertos en la materia.</p><p>Revisión de Expertos ↔ Autoevaluación Clínica</p><p>La Fundación: Guías de Práctica y Estándares Técnicos del ACR.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: filosofía de acreditación', alt: 'Autoevaluación y revisión de expertos', caption: 'Archivo sugerido: M7-06-05-filosofia.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo6.jpg',
            slides: ['https://www.youtube.com/embed/XKRhMLX0AjY'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'El control de calidad en equipos de rayos X diagnósticos debe estar supervisado por:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Personal administrativo sin formación técnica.',
                        'Un Físico Médico Clínico experto en el área.',
                        'Únicamente el proveedor comercial del equipo.',
                        'Solo el paciente.'
                    ],
                    corrects: 'Un Físico Médico Clínico experto en el área.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Una evaluación anual del sistema radiográfico, fluoroscópico o tomográfico debe realizarse para:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Confirmar que el equipo mantiene condiciones adecuadas de funcionamiento y seguridad.',
                        'Sustituir automáticamente todos los equipos.',
                        'Evitar cualquier prueba de aceptación.',
                        'Reducir la documentación técnica.'
                    ],
                    corrects: 'Confirmar que el equipo mantiene condiciones adecuadas de funcionamiento y seguridad.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona cada línea de acción del control de calidad con ejemplos de parámetros evaluados:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Factores geométricos', definition: 'Tamaño de campo y distancia foco-detector' },
                        { id: '2', term: 'Output del equipo', definition: 'kV, mAs, tiempo y HVL' },
                        { id: '3', term: 'Calidad de imagen', definition: 'Alto contraste, bajo contraste, ruido' },
                        { id: '4', term: 'Dosis de referencia', definition: 'CTDI, Dg, PKA' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'El control de calidad es únicamente un proceso administrativo y no tiene impacto directo en la protección radiológica del paciente.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: ''
                }
            ]
        },
        {
            id: 0, color: '#58595b', numModulo: 7, finished: false, type: 'slides',
            name: 'Dilemas éticos',
            text: '<p>Evaluación anual rutinaria de un sistema de mamografía.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Dilema ético — 07' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada Dilema ético', alt: 'Portada Dilema ético', caption: 'Archivo sugerido: M7-07-01-portada.png' },
                { type: 'heading', content: 'Escenario - Registros en control de calidad' },
                { type: 'text', content: '<p><strong>Situación:</strong></p><p><strong>Evaluación anual rutinaria de un sistema de mamografía</strong></p><p><strong>Dilema ético:</strong> En tal situación, se contacta con el predecesor para revisar los datos y discutir las preocupaciones. A falta de una explicación convincente de los datos anómalos, el Físico Médico Clínico actual actúa como denunciante e informa a la dirección administrativa y clínica de la institución, así como a las autoridades reguladoras pertinentes.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: registros en mamografía', alt: 'Registros anómalos de control de calidad en mamografía', caption: 'Archivo sugerido: M7-07-02-registros-mamografia.png' },
                { type: 'heading', content: 'Principios aplicados' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong> La honestidad y la transparencia, así como la rendición de cuentas y la responsabilidad, guían aquí la respuesta del Físico Médico Clínico cualificado, además de la obligación de notificar e investigar los errores médicos o las situaciones que pudieran haberlos desencadenado.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: principios aplicados', alt: 'Principios éticos aplicados', caption: 'Archivo sugerido: M7-07-03-principios.png' }
            ],
            image: '../../../assets/images/Modulo7/Submodulo7.jpg',
            slides: ['https://www.youtube.com/embed/1AwBEU4bMh0'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'En el escenario de registros anómalos durante el control de calidad en mamografía, la primera acción sugerida es:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Ignorar los datos para evitar conflictos',
                        'Contactar al predecesor para revisar los datos y discutir las preocupaciones.',
                        'Modificar los registros para que coincidan con valores esperados.',
                        'Suspender definitivamente el servicio sin informar a nadie.'
                    ],
                    corrects: 'Contactar al predecesor para revisar los datos y discutir las preocupaciones.',
                    textoCorrecto: ''
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Si no existe una explicación convincente para datos anómalos en control de calidad, el Físico Médico Clínico debe:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Permanecer en silencio.',
                        'Informar a la dirección administrativa, clínica y autoridades reguladoras pertinentes.',
                        'Delegar toda la responsabilidad al tecnólogo.',
                        'Eliminar los registros antiguos.'
                    ],
                    corrects: 'Informar a la dirección administrativa, clínica y autoridades reguladoras pertinentes.',
                    textoCorrecto: ''
                },

                {
                    type: 'Drag',
                    text: 'Relaciona cada principio ético con su aplicación en el escenario:',
                    help: 'Relacionar',
                    drags: [
                        { id: '1', term: 'Honestidad', definition: 'No ocultar registros anómalos' },
                        { id: '2', term: 'Transparencia', definition: 'Informar a las instancias pertinentes' },
                        { id: '3', term: 'Responsabilidad', definition: 'Asumir el deber profesional frente al riesgo' },
                        { id: '4', term: 'Rendición de cuentas', definition: 'Justificar y documentar las decisiones tomadas' }
                    ]
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Ante errores o situaciones que puedan desencadenar errores médicos, el Físico Médico Clínico tiene la obligación ética de notificar e investigar.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: ''
                }
            ]
        }
    ]
}
