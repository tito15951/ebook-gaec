import { Module } from "../interfaces/modules.interface"


export const modulo6: Module = {
    id: 0,
    name: 'Medicina nuclear',
    color: '#9eb33e',
    titleNavbar: 'Capítulo 6: Medicina nuclear',
    image: '../../../assets/images/ImagenModulo6.png',
    imageSummary: '../../../assets/images/ResumenModulo6.jpg',
    text: '<p>La <strong>medicina nuclear</strong> es una especialidad médica que utiliza sustancias radiactivas para el <strong>diagnóstico y tratamiento de diversas enfermedades</strong>. A diferencia de otras técnicas de imagen, esta disciplina permite estudiar no solo la estructura de los órganos, sino también su funcionamiento, proporcionando información valiosa sobre procesos fisiológicos y metabólicos del organismo. Gracias a estas características, la medicina nuclear desempeña un papel fundamental en áreas como la oncología, la cardiología y la neurología, contribuyendo a una evaluación más precisa de muchas patologías.</p> <p>En este contexto, el <strong>físico médico</strong> tiene un rol esencial en la planificación, control y optimización de los procedimientos que involucran radionúclidos. Su labor incluye asegurar la calidad de las imágenes, garantizar el uso seguro de los radiofármacos y colaborar con el equipo multidisciplinario para mantener altos estándares de protección radiológica. En este capítulo se explorarán los conceptos fundamentales del entorno clínico en medicina nuclear, así como las responsabilidades y desafíos que enfrenta el físico médico dentro de esta área de la práctica hospitalaria.</p>',
    redirect: '',
    sizeTitle: 5,
    mainModule: false,
    childrens: [
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Organización y ambiente',
            text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Pregunta introductoria e índice' },
                { type: 'text', content: '<p>¿Qué competencias, responsabilidades y conocimientos básicos requiere un Físico Médico Clínico para integrarse de manera segura y eficiente a un servicio de medicina nuclear?</p><p>Capítulo 6 | Ámbito asistencial en Medicina Nuclear</p><p>01 Organización y ambiente<br>02 Protección y seguridad radiológica en medicina nuclear<br>03 Radiofarmacia<br>04 Equipos<br>05 Terapia metabólica<br>06 Imágenes diagnósticas<br>07 Gestión de la calidad<br>08 Dilema ético</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada e índice', alt: 'Pregunta e índice del capítulo 6', caption: 'Archivo sugerido: M6-01-01-portada-indice.png' },
                { type: 'heading', content: 'Organización y ambiente' },
                { type: 'text', content: '<p>El entorno clínico reúne a médicos nucleares, físicos médicos, tecnólogos, químicos farmacéuticos y personal de enfermería. Reconocer sus roles y aprender a comunicarse con ellos es clave para gestionar con éxito un flujo de trabajo coordinado y seguro.</p><p>Medicina Nuclear opera bajo protocolos estrictos donde la gestión del tiempo y la seguridad radiológica son el eje central.</p><p>El flujo de trabajo se enfoca en la administración, captación y adquisición. Al transformarse el paciente en una fuente radiactiva activa, el flujo de trabajo prioriza la optimización de los tiempos de ejecución mediante la aplicación estricta de protocolos de protección radiológica.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: organización clínica', alt: 'Equipo y flujo clínico de medicina nuclear', caption: 'Archivo sugerido: M6-01-02-organizacion-clinica.png' },
                { type: 'heading', content: 'Radiofármacos' },
                { type: 'text', content: '<p>La medicina nuclear utiliza <strong>radiofármacos</strong> (pequeñas dosis seguras de material radiactivo) que se administran al paciente con fines <strong>diagnósticos o terapéuticos.</strong></p><p>La <strong>aplicación</strong> puede ser intravenosa u oral.</p><p><strong>Compuesto Radiactivo (Isótopo):</strong> La “linterna” o el arma. Emite la radiación (ej. 99mTc, 18F).<br><strong>Conector:</strong> El eslabón químico.<br><strong>Molécula Portadora:</strong> El “GPS”. Busca y se adhiere a células o tejidos metabólicamente específicos.</p><p>https://www.iaea.org/es/newscenter/news/que-son-los-radiofarmacos</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: estructura del radiofármaco', alt: 'Isótopo, conector y molécula portadora', caption: 'Archivo sugerido: M6-01-03-radiofarmaco.png' },
                { type: 'heading', content: 'Medicina Nuclear en acción' },
                { type: 'text', content: '<p>Vaso sanguíneo<br>Células cancerosas</p><p>https://www.iaea.org/es/newscenter/news/que-son-los-radiofarmacos</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: medicina nuclear en acción', alt: 'Radiofármaco y adquisición de imagen', caption: 'Archivo sugerido: M6-01-04-medicina-nuclear-accion.png' },
                { type: 'heading', content: 'Flujo de trabajo' },
                { type: 'text', content: '<p><strong>2a. RECEPCIÓN Y PREPARACIÓN DEL PACIENTE:</strong> Confirmar identidad, verificar condiciones (ayuno, medicación), explicar el procedimiento.</p><p><strong>2b. RADIOFARMACIA Y CONTROL DE CALIDAD:</strong> Gestión de material radiactivo, marcaje del radiofármaco, verificación de calidad y seguridad.</p><p><strong>3. ADMINISTRACIÓN Y ESPERA:</strong> Tecnólogo o enfermera administra el radiofármaco. Espera del tiempo de biodistribución.</p><p><strong>4. ADQUISICIÓN DE IMÁGENES:</strong> El paciente es colocado en el equipo (SPECT/CT o PET/CT) para registrar la señal radiactiva.</p><p><strong>5. PROCESAMIENTO E INFORME:</strong> Imágenes. El médico nuclear interpreta y redacta.</p><p><strong>FIN: ENTREGA DE RESULTADOS</strong></p><p><em>Los pasos superiores anteriores a 2a/2b quedan fuera del encuadre del video.</em></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: flujo de trabajo', alt: 'Flujo desde recepción hasta resultados', caption: 'Archivo sugerido: M6-01-05-flujo-trabajo.png' },
                { type: 'heading', content: 'Aplicaciones' },
                { type: 'text', content: '<p>La medicina nuclear determina cómo el cuerpo está funcionando a nivel celular, con esta técnica se puede:</p><ul><li><strong>Encontrar</strong> enfermedades en sus etapas tempranas.</li><li>Aplicar un <strong>tratamiento</strong> a células específicas.</li><li><strong>Monitorear</strong> la respuesta a un tratamiento.</li></ul><p>Gammagrafía ósea<br>Estudios gastrointestinales<br>Estudios de endocrinología<br>Estudios cardiológicos<br>Rehabilitación musculoesquelética</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: aplicaciones', alt: 'Aplicaciones diagnósticas y terapéuticas', caption: 'Archivo sugerido: M6-01-06-aplicaciones.png' },
                { type: 'heading', content: 'Formación clínica' },
                { type: 'text', content: '<p>III El residente realiza la tarea supervisado durante sus labores rutinarias.<br>IV El residente es evaluado realizando la tarea bajo supervisión.<br>V El residente y el supervisor revisan la tarea. El residente realiza la tarea supervisado.<br>VI El residente es evaluado realizando la tarea sin supervisión.<br>VII El residente realiza la tarea sin supervisión como parte de sus labores clínicas.</p><p>https://www.iaea.org/publications/8222/clinical-training-of-medical-physicists-specializing-in-radiation-oncology</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: formación clínica', alt: 'Niveles de formación y supervisión', caption: 'Archivo sugerido: M6-01-07-formacion-clinica.png' },
                { type: 'heading', content: 'Rol del Físico Médico Clínico' },
                { type: 'text', content: '<p>Clinical Training of Medical Physicists Specializing in Nuclear Medicine</p><p>El Físico Médico Clínico en Medicina Nuclear, es necesario porque <strong>garantiza</strong> que los procedimientos diagnósticos y terapéuticos con fuentes radiactivas no selladas sean <strong>seguros, precisos y efectivos.</strong></p><p>Su papel es <strong>optimizar la calidad de imagen</strong>, verificar la dosimetría, <strong>asegurar</strong> el correcto funcionamiento de los equipos y <strong>proteger al paciente</strong>, al personal y al público. Además, identifica errores o artefactos en las imágenes y valida las técnicas utilizadas, por lo que es fundamental para obtener diagnósticos confiables y tratamientos seguros.</p><p>IAEA, Clinical Training of Medical Physicists Specializing in Nuclear Medicine, TRAINING COURSE SERIES No. 50. Vienna, Austria: IAEA.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: rol del físico médico', alt: 'Rol en medicina nuclear', caption: 'Archivo sugerido: M6-01-08-rol-fisico-medico.png' }
            ],
            slides: ['https://www.youtube.com/embed/wILsMh3LU2g'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'En un servicio de medicina nuclear, el paciente se considera una fuente radiactiva activa una vez que ha sido inyectado.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: 'Al administrar radiofármacos, el paciente emite radiación y debe ser manejado bajo protocolos específicos de seguridad.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál de los siguientes es el eje central operativo bajo el cual funciona un servicio de Medicina Nuclear?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Sustitución de radiofármacos por medios de contraste',
                        'Gestión del tiempo y seguridad radiológica',
                        'Velocidad de atención al paciente y reducción de costos',
                        'Autonomía total de cada profesional sin coordinación'
                    ],
                    corrects: 'Gestión del tiempo y seguridad radiológica',
                    textoCorrecto: 'La naturaleza de los radiofármacos exige una sincronización precisa debido al decaimiento radiactivo y protocolos estrictos de protección.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'La medicina nuclear permite únicamente el diagnóstico de enfermedades, pero no tiene aplicaciones terapéuticas.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'La medicina nuclear incluye la terapia metabólica para tratar células específicas, como en el cáncer de tiroides.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Qué función cumple el físico médico respecto a los instrumentos de medición como activímetros o monitores de área?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Diseño estético de la carcasa de los equipos',
                        'Venta de repuestos a otros hospitales',
                        'Únicamente encenderlos al inicio del día',
                        'Calibración y verificación de instrumentos'
                    ],
                    corrects: 'Calibración y verificación de instrumentos',
                    textoCorrecto: 'Es vital asegurar que los instrumentos midan con exactitud la radiación para la seguridad y dosimetría.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Ante una parada cardiorrespiratoria de un paciente en la sala de captación de PET, ¿cuál es la conducta ético-técnica más adecuada para el equipo de reanimación?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Utilizar blindajes de plomo pesados durante las compresiones torácicas.',
                        'Evacuar el área y esperar a que el Físico Médico autorice la entrada.',
                        'Priorizar las maniobras de soporte vital, rotando al personal frecuentemente para minimizar el tiempo de exposición individual.',
                        'Esperar a que el radiofármaco decaiga al menos dos vidas medias antes de iniciar la RCP.'
                    ],
                    corrects: 'Priorizar las maniobras de soporte vital, rotando al personal frecuentemente para minimizar el tiempo de exposición individual.',
                    textoCorrecto: 'La vida del paciente es la prioridad, y la protección radiológica se gestiona mediante la rotación del personal (gestión del tiempo) para cumplir con el criterio ALARA.'
                },
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Protección y seguridad radiológica en medicina nuclear',
            text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Protección y seguridad radiológica en medicina nuclear' },
                { type: 'text', content: '<p>02</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada de protección radiológica', alt: 'Portada de protección y seguridad', caption: 'Archivo sugerido: M6-02-01-portada.png' },
                { type: 'heading', content: 'Contaminación, monitorización y zona controlada' },
                { type: 'text', content: '<p>A diferencia de otros procedimientos, aquí el riesgo principal es la contaminación y la irradiación continua desde el paciente.</p><ul><li><strong>Fuentes abiertas:</strong> Manejo seguro, uso de blindajes de jeringa, pinzas y distancia.</li><li><strong>Monitorización:</strong> Uso experto de monitores de contaminación (pies y manos, Geiger-Müller). Definición de niveles de actuación.</li></ul><p>La zona controlada incluye los <strong>equipos generadores de radiación ionizante</strong> como el CT.</p><ul><li><strong>PET/CT y SPECT/CT:</strong> Manejo seguro, adecuación de la zona con el blindaje adecuado.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: contaminación y monitorización', alt: 'Fuentes abiertas, monitores y equipos híbridos', caption: 'Archivo sugerido: M6-02-02-contaminacion-monitorizacion.png' },
                { type: 'heading', content: 'Desechos y emergencias' },
                { type: 'text', content: '<ul><li><strong>Gestión de desechos radiactivos:</strong> Segregación por vida media T<sub>1/2</sub>. Cálculo de tiempos de almacenamiento hasta el decaimiento.</li><li><strong>Emergencias:</strong> Protocolos para el manejo de derrames radiactivos (kits de descontaminación), gestión clínica de pacientes afectados <em>[continuación fuera del encuadre]</em>.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: desechos y emergencias', alt: 'Desechos radiactivos y derrames', caption: 'Archivo sugerido: M6-02-03-desechos-emergencias.png' }
            ],
            slides: ['https://www.youtube.com/embed/7GnfGSX9NvU'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es la principal diferencia en el riesgo radiológico de la Medicina Nuclear frente a otros procedimientos de radiodiagnóstico convencional?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'El uso exclusivo de blindajes estructurales de plomo en las paredes.',
                        'La ausencia de necesidad de monitores de contaminación.',
                        'La radiación solo existe mientras el equipo está encendido.',
                        'El riesgo de contaminación y la irradiación continua proveniente del paciente.'
                    ],
                    corrects: 'El riesgo de contaminación y la irradiación continua proveniente del paciente.',
                    textoCorrecto: 'Al usar fuentes abiertas, el material puede dispersarse (contaminación) y el paciente emite radiación constantemente tras la inyección.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'En el manejo de fuentes abiertas, el uso de pinzas y blindajes de jeringa responde principalmente a los factores de protección de:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Distancia y blindaje',
                        'Incidencia y prevalencia.',
                        'Optimización y calibración.',
                        'Tiempo y justificación'
                    ],
                    corrects: 'Distancia y blindaje',
                    textoCorrecto: 'Las pinzas aumentan la distancia a la fuente y los protectores de jeringa blindan la radiación gamma/beta hacia las manos.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'La zona controlada en un servicio híbrido incluye exclusivamente la sala donde se encuentra el equipo PET o SPECT.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'La zona controlada incluye también el CT (generador de radiación) y áreas donde se manipulan o almacenan radiofármacos.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Cuál es el criterio fundamental para la segregación de residuos radiactivos en medicina nuclear?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'La vida media (T1/2) del radionúclido.',
                        'El color del recipiente de plástico.',
                        'El peso total del residuo en kilogramos.',
                        'El costo del radiofármaco original.'
                    ],
                    corrects: 'La vida media (T1/2) del radionúclido.',
                    textoCorrecto: 'La segregación por vida media permite calcular el tiempo de almacenamiento necesario para que la actividad decaiga a niveles seguros.'
                }
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Radiofarmacia',
            text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Radiofarmacia' },
                { type: 'text', content: '<p>03</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada de Radiofarmacia', alt: 'Portada Radiofarmacia', caption: 'Archivo sugerido: M6-03-01-portada.png' },
                { type: 'heading', content: 'Servicio especializado' },
                { type: 'text', content: '<p>La <strong>radiofarmacia</strong> es un servicio especializado dedicado a la <strong>gestión, preparación y control de calidad</strong> de los <strong>radiofármacos</strong> usados en diagnóstico y terapias metabólicas en Medicina Nuclear.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: servicio de radiofarmacia', alt: 'Instalaciones de radiofarmacia', caption: 'Archivo sugerido: M6-03-02-servicio.png' },
                { type: 'heading', content: 'Radiofármacos' },
                { type: 'text', content: '<p>Los <strong>radiofármacos</strong> son medicamentos que contienen, entre otros componentes, formas radiactivas de elementos químicos denominadas <strong>radioisótopos.</strong></p><p>La molécula está conectada al isótopo radiactivo y a una proteína diana que se dirige a la zona de interés.</p><p>Radiofármaco: Isótopo radiactivo + Conector + Molécula portadora → Proteína diana → Célula cancerosa.</p><p>https://www.iaea.org/es/newscenter/news/que-son-los-radiofarmacos</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: composición del radiofármaco', alt: 'Isótopo, conector, molécula y diana', caption: 'Archivo sugerido: M6-03-03-composicion-radiofarmaco.png' },
                { type: 'heading', content: 'Sin radiofármaco no hay estudio.' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: sin radiofármaco', alt: 'Contenedores de material radiactivo', caption: 'Archivo sugerido: M6-03-04-sin-radiofarmaco.png' },
                { type: 'heading', content: 'Responsabilidad del Físico Médico Clínico' },
                { type: 'text', content: '<p>El Físico Médico Clínico debe <strong>garantizar la seguridad radiológica</strong> en todo el ciclo de elaboración del radiofármaco, desde la <strong>producción, distribución y control de calidad</strong> del producto inyectado.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: seguridad del ciclo', alt: 'Producción, distribución y control de calidad', caption: 'Archivo sugerido: M6-03-05-seguridad-ciclo.png' }
            ],
            slides: ['https://www.youtube.com/embed/wvR46V9acKk'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'Selecciona los radiofármacos que se utilizan principalmente para DIAGNÓSTICO (Radiotrazadores):',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Pluvicto y Lutathera',
                        '223Ra (Xofigo) e  131I (Hicon) a dosis altas',
                        'Lutecio-177 PSMA y Itrio-90 Zevalin',
                        '18F - FDG y  99mTc - MDP',
                    ],
                    corrects: '18F - FDG y  99mTc - MDP',
                    textoCorrecto: 'Ambos se usan para obtener imágenes funcionales (metabolismo y hueso respectivamente) sin buscar un efecto destructivo.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es la función principal de la unidad de Radiofarmacia dentro de un servicio de Medicina Nuclear?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Mantenimiento mecánico de los equipos PET y SPECT.',
                        'Gestión, preparación y control de calidad de los radiofármacos.',
                        'Gestión documental relacionada con los radiofármacos',
                        'Negociación y adquisición de radiofármacos',
                    ],
                    corrects: 'Gestión, preparación y control de calidad de los radiofármacos.',
                    textoCorrecto: 'Esta unidad asegura que el medicamento sea seguro, estéril y tenga la actividad radiactiva correcta antes de ser administrado.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Los radiofármacos son utilizados en los servicios de Medicina Nuclear tanto para el _________ como para el tratamiento de enfermedades.',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Diagnóstico',
                        'Aislamiento',
                        'Ejercicio',
                        'Trasplante',
                    ],
                    corrects: 'Diagnóstico',
                    textoCorrecto: 'La especialidad es dual: permite ver (diagnosticar) y curar (tratar) mediante el uso de radiación dirigida.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Los radiofármacos terapéuticos suelen emitir partículas alfa o beta y su radiactividad dura más tiempo que la de los diagnósticos.',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Verdadero',
                        'Falso',
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'La terapia requiere dosis más altas y un tiempo de permanencia mayor para asegurar la efectividad en la eliminación de células enfermas.'
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'La _________ es la estrategia médica que utiliza un radiofármaco para localizar la enfermedad y otro similar para tratarla.',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Biopsia',
                        'Teragnosis',
                        'Quimioterapia',
                        'Radiografía',
                    ],
                    corrects: 'Teragnosis',
                    textoCorrecto: 'Este término combina \'terapia\' y \'diagnóstico\', permitiendo ver lo que se trata y tratar lo que se ve.'
                },
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Equipos',
            text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Equipos' },
                { type: 'text', content: '<p>04</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada de Equipos', alt: 'Portada Equipos', caption: 'Archivo sugerido: M6-04-01-portada.png' },
                { type: 'heading', content: 'Instrumentos' },
                { type: 'text', content: '<p>El estudiante interactuará con:</p><ul><li><strong>Activímetro (calibrador de dosis):</strong> El patrón primario para medir la actividad radiactiva a inyectar.</li><li><strong>Contador de pozo:</strong> Instrumento de laboratorio de alta precisión para detectar trazas mínimas de radiación.</li><li><strong>Sondas de captación:</strong> Son sistemas de detección diseñados específicamente para medir la función glandular, midiendo la acumulación de un radioisótopo en un órgano concreto.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: instrumentos', alt: 'Activímetro, contador de pozo y sonda', caption: 'Archivo sugerido: M6-04-02-instrumentos.png' },
                { type: 'heading', content: 'SPECT CT' },
                { type: 'text', content: '<p><strong>SPECT CT:</strong> La Tomografía Computarizada por Emisión de Fotón Único integrada con Tomografía Computarizada es un estudio híbrido avanzado que combina <strong>imágenes funcionales</strong> con imágenes <strong>anatómicas.</strong> Para esto es necesario el uso de radiofármacos, siendo el más común Tecnecio-99m (140 keV). La mayoría de los radiofármacos utilizados en esta técnica emiten fotones en un rango de energía bajo a moderado, típicamente entre 100 y 250 keV.</p><p>https://www.siemens-healthineers.com/latam/molecular-imaging/spect-ct-scanners/symbia-prospecta</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: SPECT CT', alt: 'Imágenes funcionales y anatómicas SPECT CT', caption: 'Archivo sugerido: M6-04-03-spect-ct.png' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: equipo SPECT CT', alt: 'Equipo híbrido SPECT CT', caption: 'Archivo sugerido: M6-04-04-equipo-spect-ct.png' },
                { type: 'heading', content: 'PET CT' },
                { type: 'text', content: '<p><strong>PET CT:</strong> Es un estudio híbrido avanzado que combina la tomografía por emisión de positrones (<strong>PET - actividad metabólica</strong>) y la tomografía computarizada (<strong>CT - anatomía</strong>). El radiofármaco más utilizado en esta técnica es el Fluor-18 que se desintegra emitiendo positrones con una energía máxima de 635 keV, que al colisionar con un electrón emite dos fotones simultáneos de 511 keV en direcciones opuestas (180 grados) detectados por el PET.</p><p>PET MIP; PET/CT fusion; Low; Activity concentration; High.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: PET CT', alt: 'MIP y fusión PET CT', caption: 'Archivo sugerido: M6-04-05-pet-ct.png' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: equipo PET CT', alt: 'Equipo PET CT y aplicaciones', caption: 'Archivo sugerido: M6-04-06-equipo-pet-ct.png' },
                { type: 'heading', content: 'Detectores de radiación ionizante' },
                { type: 'text', content: '<p>Son instrumentos diseñados para interactuar con las partículas o fotones emitidos por fuentes radiactivas y convertir esa interacción en una señal eléctrica medible y cuantificable.</p><p>Algunos detectores son: Sonda tipo Geiger-Müller (GM), monitor de área, detector de radiación de manos y pies, detector portátil, dosímetro de lectura directa.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: detectores', alt: 'Detectores de radiación ionizante', caption: 'Archivo sugerido: M6-04-07-detectores.png' }
            ],
            slides: ['https://www.youtube.com/embed/M8KTe9QOXTA'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'El activímetro es un detector gaseoso (cámara de ionización) que se utiliza principalmente para:',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Calibrar los monitores de rayos X del hospital.',
                        'Realizar el diagnóstico por imagen del paciente.',
                        'Detectar fugas radiactivas mínimas en superficies.',
                        'Medir la actividad del radiofármaco antes de inyectarlo al paciente.'
                    ],
                    corrects: 'Medir la actividad del radiofármaco antes de inyectarlo al paciente.',
                    textoCorrecto: 'Es el instrumento diseñado para cuantificar dosis altas en microcuries o milicuries con alta precisión.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'En un equipo PET, ¿qué fenómeno físico permite localizar el origen de la emisión de positrones sin necesidad de un colimador físico?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Radiación de frenado',
                        'Detección por coincidencia',
                        'Efecto fotoeléctrico',
                        'Dispersión de Compton'
                    ],
                    corrects: 'Detección por coincidencia',
                    textoCorrecto: 'Al detectarse dos fotones de 511 keV (producidos por la aniquilación positrón-electrón) en un intervalo de tiempo muy corto en detectores opuestos, se asume que el evento ocurrió en la línea que los une.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Un detector de radiación portátil tipo Geiger-Müller es ideal para medir la tasa de dosis precisa de un paciente en terapia con Iodo-131.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'Los Geiger-Müller son excelentes para detectar presencia de radiación, pero se saturan fácilmente en campos altos; se prefieren cámaras de ionización portátiles para medir tasas de dosis precisas.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es el componente de la gammacámara encargado de absorber los fotones gamma que no viajan en la dirección deseada para formar la imagen?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Cristal de centelleo',
                        'Analizador de altura de pulso',
                        'Tubo fotomultiplicador',
                        'Colimador'
                    ],
                    corrects: 'Colimador',
                    textoCorrecto: 'Hecho generalmente de plomo o tungsteno, permite que solo los fotones paralelos a sus orificios lleguen al detector, definiendo la resolución del sistema.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Qué ventaja principal ofrecen los nuevos detectores de estado sólido (CZT) frente a los tubos fotomultiplicadores tradicionales?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Pueden detectar neutrones con mayor eficiencia',
                        'Mejor resolución energética y diseño más compacto',
                        'No requieren protección radiológica',
                        'Son mucho más económicos'
                    ],
                    corrects: 'Mejor resolución energética y diseño más compacto',
                    textoCorrecto: 'Al convertir la radiación directamente en señal eléctrica, eliminan pasos intermedios, mejorando la calidad de imagen y permitiendo equipos más ligeros.'
                },
            ]

        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Terapia metabólica',
            text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Terapias metabólicas' },
                { type: 'text', content: '<p>05</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada de terapias metabólicas', alt: 'Portada Terapias metabólicas', caption: 'Archivo sugerido: M6-05-01-portada.png' },
                { type: 'heading', content: 'Vertiente terapéutica de la Medicina Nuclear' },
                { type: 'text', content: '<p>Las <strong>terapias metabólicas</strong> representan la vertiente terapéutica de la Medicina Nuclear.</p><p>A diferencia de la radioterapia externa, donde la radiación atraviesa el cuerpo desde afuera, aquí el paciente ingiere o recibe por vía intravenosa u oral un radiofármaco que busca <strong>“blancos” específicos en el organismo.</strong></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: administración del radiofármaco', alt: 'Administración oral o intravenosa', caption: 'Archivo sugerido: M6-05-02-definicion.png' },
                { type: 'heading', content: 'Los radiofármacos son el pilar' },
                { type: 'text', content: '<p>Los radiofármacos, son el pilar de la medicina nuclear; estos permiten administrar radiación ionizante directamente para atacar células enfermas.</p><p>https://www.iaea.org/es/newscenter/news/que-son-los-radiofarmacos</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: radiofármacos dirigidos', alt: 'Radiación directa a células enfermas', caption: 'Archivo sugerido: M6-05-03-radiofarmacos-pilar.png' }
            ],
            slides: ['https://www.youtube.com/embed/EJddzKtHIIY'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es la principal diferencia entre la radioterapia externa y la terapia metabólica en cuanto al depósito de la dosis?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'En la terapia metabólica, el paciente es el portador de la fuente (fuente abierta) y la irradiación es sistémica o dirigida internamente.',
                        'La terapia metabólica no utiliza radiación ionizante.',
                        'La radioterapia externa es más precisa a nivel celular que la metabólica.',
                        'No hay diferencia.'
                    ],
                    corrects: 'En la terapia metabólica, el paciente es el portador de la fuente (fuente abierta) y la irradiación es sistémica o dirigida internamente.',
                    textoCorrecto: 'A diferencia del haz externo, el radiofármaco se distribuye por el organismo y se fija en blancos específicos, irradiando desde el interior hacia afuera.'
                },

                {
                    type: 'UnicaRespuesta',
                    text: '¿Qué tipo de emisión es la más deseable para un radiofármaco terapéutico que busca destruir un tumor sólido minimizando el daño a órganos sanos circundantes?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Emisión Beta negativa (β−) o partículas Alfa (α).',
                        'Emisión Gamma de alta energía.',
                        'Emisión de positrones.',
                        'Todos los tipos de emisión.'
                    ],
                    corrects: 'Emisión Beta negativa (β−) o partículas Alfa (α).',
                    textoCorrecto: 'Tienen corto alcance (milímetros para Beta, micras para Alfa), lo que permite depositar la energía casi exclusivamente dentro del volumen blanco.'
                },

                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es el propósito de realizar una gammagrafía o SPECT/CT después de administrar una dosis terapéutica de Iodo-131?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Confirmar la captación del yodo en el tejido blanco y detectar posibles metástasis no vistas en el diagnóstico.',
                        'Acelerar la eliminación del exceso de yodo en el cuerpo.',
                        'No tiene utilidad, ya que el tratamiento ya se administró.',
                        'Reducir la dosis absorbida por el paciente.'
                    ],
                    corrects: 'Confirmar la captación del yodo en el tejido blanco y detectar posibles metástasis no vistas en el diagnóstico.',
                    textoCorrecto: 'El I-131 emite una pequeña fracción de rayos gamma que permite visualizar exactamente dónde se depositó la dosis terapéutica.'
                },

                {
                    type: 'UnicaRespuesta',
                    text: 'Para un paciente tratado con Lu-177 PSMA, ¿cuál es la principal vía de excreción que el físico debe considerar para la gestión de residuos y protección radiológica?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Vía urinaria.',
                        'Vía respiratoria (exhalación).',
                        'Transpiración (sudor).',
                        'Todas las anteriores.'
                    ],
                    corrects: 'Vía urinaria.',
                    textoCorrecto: 'La mayor parte de los radiofármacos no unidos se eliminan por los riñones, convirtiendo la orina en un residuo radiactivo líquido crítico.'
                },

                {
                    type: 'UnicaRespuesta',
                    text: '¿Qué criterio técnico debe cumplir un paciente de terapia con I-131 antes de ser dado de alta del hospital según la normativa de seguridad radiológica?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Que el paciente ya no sienta dolor.',
                        'Que la tasa de dosis medida a una distancia (ej. 1 metro) sea inferior a los límites establecidos para el público.',
                        'Que hayan pasado exactamente 24 horas, independientemente de la dosis.'
                    ],
                    corrects: 'Que la tasa de dosis medida a una distancia (ej. 1 metro) sea inferior a los límites establecidos para el público.',
                    textoCorrecto: 'El Físico Médico Clínico debe medir al paciente para asegurar que su presencia en el hogar no suponga un riesgo para sus familiares.'
                }
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Imágenes diagnósticas',
            text: '<p>A diferencia de la radiología convencional, las imágenes diagnósticas se enfocan en la función molecular mediante radiofármacos que actúan como trazadores biológicos.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Imágenes diagnósticas — 06' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada Imágenes diagnósticas', alt: 'Portada de la lección Imágenes diagnósticas', caption: 'Archivo sugerido: M6-06-01-portada.png' },
                { type: 'text', content: '<p>A diferencia de la radiología convencional, las imágenes diagnósticas se enfocan en la función molecular mediante radiofármacos que actúan como trazadores biológicos.</p><p>Al visualizar el funcionamiento de órganos y tejidos en tiempo real, detectamos cambios metabólicos mucho antes de que sean visibles estructuralmente, permitiendo diagnósticos en etapas más tempranas.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: función molecular', alt: 'Función molecular y trazadores biológicos', caption: 'Archivo sugerido: M6-06-02-funcion-molecular.png' },
                { type: 'heading', content: 'SPECT' },
                { type: 'text', content: '<p>El SPECT, o tomografía por emisión de fotón único, utiliza gammacámaras rotatorias para detectar fotones individuales emitidos desde el interior del paciente.</p><p>Este sistema permite transformar proyecciones bidimensionales en una reconstrucción 3D exacta, revelando la distribución real del radiofármaco en el organismo.</p><p><strong>Etiquetas del diagrama:</strong> Scintillation Events; Scatter Within patient; Scatter within detector; Valid Event; Septal penetration; Source Organ; RAO 45°; LPO 45°.</p><p>R.A. Powsner y E. R. Powsner, <em>Essential Nuclear Medicine Physics</em>, 2da ed. Malden, MA, EE. UU.: Blackwell Publishing, 2006.<br>https://oncologymedicalphysics.com/nuclear-tomographic-imaging/</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: eventos SPECT', alt: 'Eventos de centelleo y reconstrucción SPECT', caption: 'Archivo sugerido: M6-06-03-spect-eventos.png' },
                { type: 'heading', content: 'SPECT/CT' },
                { type: 'text', content: '<p>Para estudios de fisiología convencional (hueso, tiroides, riñón) en el equipo SPECT/CT usualmente se utiliza el radiofármaco 99mTc.</p><p><strong>SPECT + CT = Fusión de imágenes</strong></p><p>A. K. Buck et al., “SPECT/CT,” <em>J. Nucl. Med.</em>, vol. 49, no. 8, pp. 1305–1319, Ago. 2008. doi: 10.2967/jnumed.107.050195.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: fusión SPECT/CT', alt: 'SPECT, CT y fusión de imágenes', caption: 'Archivo sugerido: M6-06-04-spect-ct-fusion.png' },
                { type: 'heading', content: 'PET' },
                { type: 'text', content: '<p>El PET representa la cima del diagnóstico metabólico. Utiliza radiofármacos como el FDG, un análogo de la glucosa que emite positrones; al aniquilarse con los electrones del tejido, estos generan fotones gamma que el equipo detecta para identificar áreas de alta actividad celular, revelando tumores con una sensibilidad excepcional.</p><p><strong>Etiquetas del diagrama:</strong> PET Scanners; Detector Ring; Detector Block; Elements separated by reflective material; Single Crystal; PMTs (4); Radiofármaco (ej. 18F-FDG).</p><p>R.A. Powsner y E. R. Powsner, <em>Essential Nuclear Medicine Physics</em>, 2da ed. Malden, MA, EE. UU.: Blackwell Publishing, 2006.<br>https://oncologymedicalphysics.com/nuclear-tomographic-imaging/</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: detectores PET', alt: 'Anillo, bloque y cristal detector PET', caption: 'Archivo sugerido: M6-06-05-pet-detectores.png' },
                { type: 'heading', content: 'Cuantificación PET' },
                { type: 'text', content: '<p>La precisión del PET radica en su capacidad de cuantificación mediante el <strong>Valor de Captación Estandarizado (SUV)</strong>, el cual mide la <strong>actividad metabólica</strong> al indicar <strong>cuánto radiofármaco absorbe una región específica del tejido</strong>. Esto permite evaluar la eficacia de los tratamientos prácticamente en tiempo real, convirtiéndose en una herramienta objetiva para la toma de decisiones clínicas críticas.</p><p><strong>CT + PET = Fusión de imágenes</strong></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cuantificación SUV y fusión', alt: 'CT, PET y fusión de imágenes para cuantificación SUV', caption: 'Archivo sugerido: M6-06-06-suv-fusion.png' }
            ],
            slides: ['https://www.youtube.com/embed/HUTWxZQu5e0'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'En un equipo híbrido PET/CT, ¿cuál es el uso principal de la imagen de CT para la parte de PET?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Sustituir el uso de radiofármacos emisores de positrones.',
                        'Aumentar la resolución temporal del estudio.',
                        'Proporcionar un mapa anatómico y permitir la corrección de atenuación.',
                        'Reducir la dosis de radiación total recibida por el paciente.'
                    ],
                    corrects: 'Proporcionar un mapa anatómico y permitir la corrección de atenuación.',
                    textoCorrecto: 'El mapa de densidades del CT se usa para corregir la pérdida de fotones PET dentro del cuerpo del paciente.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'En un sistema PET/CT, ¿qué detecta específicamente la parte "PET"?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Fotones gamma de baja energía (140 keV).',
                        'Dos fotones de 511 keV emitidos en direcciones opuestas (aniquilación).',
                        'La sombra producida por los huesos al ser atravesados por rayos X.',
                        'La temperatura superficial del paciente.'
                    ],
                    corrects: 'Dos fotones de 511 keV emitidos en direcciones opuestas (aniquilación).',
                    textoCorrecto: 'Los detectores de un PET están dispuestos en forma de anillo dentro del gantry y capturan los fotones de 511 keV producidos por la aniquilación positrón-electrón. Utilizan cristales centelleadores para convertir fotones en luz, detectados por tubos fotomultiplicadores o fotosensores.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Un detector de radiación portátil tipo Geiger-Müller es ideal para medir la tasa de dosis precisa de un paciente en terapia con Iodo-131.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'Los Geiger-Müller son excelentes para detectar presencia de radiación, pero se saturan fácilmente en campos altos; se prefieren cámaras de ionización portátiles para medir tasas de dosis precisas.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Qué ventaja principal ofrece el PET sobre el SPECT en términos de rendimiento de imagen?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Mayor sensibilidad y resolución espacial.',
                        'Posibilidad de usar isótopos con vidas medias de varios días.',
                        'Menor costo de mantenimiento y equipamiento.',
                        'Capacidad de realizar solo imágenes planares 2D.'
                    ],
                    corrects: 'Mayor sensibilidad y resolución espacial.',
                    textoCorrecto: 'La detección por coincidencia sin colimadores mecánicos permite una sensibilidad mucho mayor que el SPECT.'
                },
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Gestión de la calidad',
            text: '<p>Detrás de cada imagen diagnóstica existe un riguroso proceso de control de calidad liderado por el equipo de Física Médica.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Gestión de la calidad — 07' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada Gestión de la calidad', alt: 'Portada de Gestión de la calidad', caption: 'Archivo sugerido: M6-07-01-portada.png' },
                { type: 'text', content: '<p>Detrás de cada imagen diagnóstica existe un riguroso proceso de <strong>control de calidad</strong> liderado por el equipo de Física Médica.</p><p>Desde la calibración del activímetro en la radiofarmacia hasta las pruebas de uniformidad y resolución de los equipos híbridos, cada paso asegura que la <strong>dosis administrada sea la óptima</strong> y que la imagen final sea un <strong>fiel reflejo de la realidad biológica del paciente</strong>, garantizando siempre la <strong>máxima seguridad radiológica</strong>.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: proceso de control', alt: 'Proceso de control de calidad en medicina nuclear', caption: 'Archivo sugerido: M6-07-02-proceso-control.png' },
                { type: 'heading', content: 'Aseguramiento de la calidad' },
                { type: 'text', content: '<p>Es un sistema <strong>amplio y proactivo</strong> que abarca todas las acciones planificadas y sistemáticas necesarias para generar <strong>confianza</strong> en que el servicio (no solo el equipo) satisface los <strong>requisitos de calidad para el cuidado del paciente</strong>.</p><p>IAEA HUMAN HEALTH SERIES No. 6 — Quality Assurance for SPECT Systems.<br>IAEA HUMAN HEALTH SERIES No. 1 — Quality Assurance for PET and PET/CT Systems.<br>Guías internacionales IAEA para sistemas SPECT y PET.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: guías IAEA', alt: 'Guías IAEA de aseguramiento para SPECT y PET', caption: 'Archivo sugerido: M6-07-03-aseguramiento-iaea.png' },
                { type: 'heading', content: 'Actividades para el aseguramiento de la calidad' },
                { type: 'text', content: '<p>Algunas actividades para el aseguramiento de la calidad en Medicina Nuclear son:</p><ul><li>Diseñar el protocolo de preparación del paciente.</li><li>Establecer programas de capacitación continua para el personal.</li><li>Control de calidad de equipos.</li><li>Protección radiológica.</li><li>Control de calidad de radiofármacos.</li><li>Dosimetría personalizada.</li></ul>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: actividades de aseguramiento', alt: 'Actividades para el aseguramiento de la calidad', caption: 'Archivo sugerido: M6-07-04-actividades.png' },
                { type: 'heading', content: 'Control de calidad' },
                { type: 'text', content: '<p>Se define como el conjunto de <strong>operaciones técnicas y mediciones periódicas</strong> orientadas a verificar de forma reactiva que un equipo <strong>cumple con especificaciones predefinidas</strong>.</p><p>Los protocolos de Control de Calidad constituyen el conjunto de <strong>instrucciones estandarizadas y rangos de aceptación</strong> que guían dichas mediciones con una <strong>periodicidad definida</strong> para asegurar que el rendimiento del instrumento se mantenga siempre <strong>dentro de niveles clínicamente seguros</strong> que garanticen estándares de alta calidad.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: definición de control de calidad', alt: 'Definición y protocolos de control de calidad', caption: 'Archivo sugerido: M6-07-05-definicion-control.png' },
                { type: 'heading', content: 'Pruebas y simuladores físicos' },
                { type: 'text', content: '<p>Es esencial para garantizar la precisión diagnóstica, la seguridad del paciente y la optimización de la dosis de radiación. Incluye <strong>pruebas diarias (uniformidad, chequeo de energía)</strong> y <strong>periódicas (resolución, sensibilidad, contraste)</strong> basadas en guías como las del Organismo Internacional de Energía Atómica (OIEA) o las de la Asociación Nacional de Fabricantes Eléctricos (NEMA), usando simuladores físicos para asegurar el funcionamiento óptimo de los equipos.</p><p>Jaszczak SPECT Phantom<br>NEMA Phantom<br>Simuladores físicos para SPECT y PET</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: fantomas SPECT y PET', alt: 'Fantomas Jaszczak SPECT y NEMA', caption: 'Archivo sugerido: M6-07-06-fantomas.png' }
            ],
            slides: ['https://www.youtube.com/embed/4x3MXu-ujM0'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'En la calibración de una gammacámara, ¿qué prueba asegura que el detector responda igual en toda su superficie frente a una fuente uniforme?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Prueba de uniformidad',
                        'Prueba de resolución energética',
                        'Prueba de linealidad',
                        'Prueba de centro de rotación'
                    ],
                    corrects: 'Prueba de uniformidad',
                    textoCorrecto: 'Es fundamental para evitar artefactos en la imagen que podrían simular patologías o enmascararlas.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'En un sistema PET/CT, ¿qué detecta específicamente la parte "PET"?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Fotones gamma de baja energía (140keV).',
                        'Dos fotones de 511 keV emitidos en direcciones opuestas (aniquilación).',
                        'La sombra producida por los huesos al ser atravesados por rayos X.',
                        'La temperatura superficial del paciente.'
                    ],
                    corrects: 'Dos fotones de 511 keV emitidos en direcciones opuestas (aniquilación).',
                    textoCorrecto: 'Los detectores de un PET estáan dispuestos en forma de anillo dentro del gantry que capturan los fotones de 511 keV producidos por la aniquilación positrón-electrón. Utilizan cristales centelleadores para convertir fotones en luz, detectados por tubos fotomultiplicadores o fotosensores.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: '¿Qué parámetro se evalúa específicamente mediante el uso de un maniquí de Jaszczak en SPECT?',
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'El tiempo de vuelo (TOF) de los fotones aniquilados.',
                        'La dosis de radiación absorbida por el paciente.',
                        'La tasa de recuento máximo del activímetro.',
                        'La resolución tomográfica, el contraste y la uniformidad en 3D.'
                    ],
                    corrects: 'La resolución tomográfica, el contraste y la uniformidad en 3D.',
                    textoCorrecto: 'El maniquí de Jaszczak tiene esferas y varillas diseñadas para evaluar la calidad de la reconstrucción volumétrica.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: "¿Cuál es la frecuencia recomendada por el OIEA (IAEA) para realizar la calibración de la 'Eficiencia de Normalización' en un escáner PET?",
                    help: 'Selección múltiple con única respuesta correcta',
                    answers: [
                        'Una sola vez durante la instalación inicial.',
                        'Diariamente.',
                        'Cada vez que se cambia de radiofármaco.',
                        'Trimestral o anualmente (o tras grandes reparaciones).'
                    ],
                    corrects: 'Trimestral o anualmente (o tras grandes reparaciones).',
                    textoCorrecto: 'La normalización corrige las variaciones de sensibilidad entre los miles de cristales detectores y es una prueba de rendimiento periódico.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'La resolución energética en medicina nuclear se expresa comúnmente como el FWHM (Ancho Completo a la Mitad del Máximo) del fotopico dividido por la energía del isótopo.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: "Esta fórmula porcentual indica qué tan 'estrecho' es el pico de energía; cuanto menor sea el porcentaje, mejor es el sistema."
                },
            ]
        },
        {
            id: 0, color: '#9eb33e', numModulo: 6, finished: false, type: 'slides',
            name: 'Dilemas éticos',
            text: '<p>Administración de radiofármacos en una paciente embarazada no diagnosticada.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Dilema éticos en medicina nuclear — 08' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: portada Dilemas éticos', alt: 'Portada Dilema éticos en medicina nuclear', caption: 'Archivo sugerido: M6-08-01-portada.png' },
                { type: 'heading', content: 'Escenario - Omisión de un estudio previo' },
                { type: 'text', content: '<p><strong>Situación:</strong></p><p><strong>Administración de radiofármacos en una paciente embarazada no diagnosticada</strong></p><p><strong>Dilema ético:</strong> Una mujer recibe una gammagrafía ósea con Tecnecio-99m y posteriormente descubre que estaba embarazada. ¿Debe el Físico Médico Clínico informar al equipo Médico tratante del riesgo para la paciente y el posible daño al feto?</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: embarazo no diagnosticado', alt: 'Escenario de gammagrafía ósea y embarazo no diagnosticado', caption: 'Archivo sugerido: M6-08-02-embarazo-no-diagnosticado.png' },
                { type: 'heading', content: 'Principios aplicados' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong> Se debe informar inmediatamente al equipo médico tratante, aplicando el principio de honestidad y transparencia y rendición de cuentas, evaluando la dosis fetal absorbida y ofreciendo asesoramiento sobre los posibles riesgos teratogénicos.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: principios aplicados', alt: 'Información y asesoramiento a la paciente', caption: 'Archivo sugerido: M6-08-03-principios-aplicados.png' }
            ],
            slides: ['https://www.youtube.com/embed/zHtCQf5fYbE'],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: 'Para evaluar la uniformidad y el contraste en un sistema SPECT, el simulador físico de elección es el maniquí de Jaszczak.',
                    help: 'Verdadero o falso',
                    answers: [
                        'Verdadero',
                        'Falso'
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: 'Este maniquí contiene esferas y varillas de diferentes tamaños diseñadas para medir la resolución y calidad de imagen en tomografía computarizada por emisión de fotón único.'
                },
            ]
        }
    ]
}
