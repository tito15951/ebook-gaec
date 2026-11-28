import { Module } from "../interfaces/modules.interface"


export const modulo3: Module = {
  id: 0,
  name: 'Protección y Seguridad Radiológica',
  titleNavbar: 'Capítulo 3: Protección y Seguridad Radiológica',
  text: '<p>La <strong>protección y seguridad radiológica</strong> constituye uno de los pilares fundamentales en la práctica de la física médica. En los entornos clínicos donde se utilizan radiaciones ionizantes para diagnóstico y tratamiento, es indispensable garantizar que su aplicación se realice de manera <strong>segura, controlada y justificada</strong>. El físico médico desempeña un papel clave en este proceso, ya que contribuye a optimizar los procedimientos para obtener el mayor beneficio clínico posible, al mismo tiempo que se minimizan los riesgos para los pacientes, el personal de salud y el público.</p> <p>En este capítulo se explorarán los principios básicos que orientan la protección radiológica, incluyendo la <em>justificación, la optimización y la limitación de dosis</em>. Asimismo, se abordarán las responsabilidades del físico médico en la implementación de protocolos de seguridad, el monitoreo de la exposición a la radiación y la promoción de una cultura de seguridad dentro del entorno hospitalario. Comprender y aplicar estos principios es esencial para asegurar que el uso de las radiaciones médicas contribuya de forma responsable y ética a la atención en salud.</p>',
  image: '../../../assets/images/ImagenModulo3.png',
  imageSummary: '../../../assets/images/ResumenModulo3.jpg',
  childrens: [
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Generalidades', type: 'slides',
      text: '<p>¿Qué fundamentos sobre la radiación ionizante, sus efectos en la salud y las dosis recibidas, permiten aplicar de manera segura y responsable los principios y medidas de protección radiológica en el ámbito clínico hospitalario?</p>',
      contentBlocks: [
        { type: 'heading', text: 'PROTECCIÓN RADIOLÓGICA' },
        { type: 'paragraph', text: 'La protección radiológica es el conjunto de medidas, normas técnicas y procedimientos diseñados para garantizar el uso seguro de las radiaciones ionizantes, protegiendo a las personas (trabajadores, pacientes y público) y al medio ambiente de los efectos nocivos de la radiación, sin limitar innecesariamente sus beneficios.' },
        { type: 'heading', text: '¿Qué es la radiación?' },
        { type: 'paragraph', text: 'La radiación es el transporte de energía en dos formas:' },
        { type: 'list', items: ['Ondas (luz, microondas, rayos X y emisiones gamma)', 'Partículas (partículas alfa o beta, neutrones y protones).'] },
        { type: 'paragraph', text: 'El espectro presentado ordena: radiofrecuencia, microondas, infrarrojos, visible, ultravioleta, rayos X y radiación gamma; diferencia la radiación no ionizante de la ionizante y señala el cambio desde longitud de onda más larga, frecuencia más baja y menor energía hasta longitud de onda más corta, frecuencia más alta y mayor energía.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: espectro de radiación no ionizante e ionizante', alt: 'Espectro electromagnético con longitud de onda, frecuencia y energía', caption: 'Archivo sugerido: M3-01-01-espectro-radiacion.png' },
        { type: 'heading', text: 'Tipos de radiación' },
        { type: 'paragraph', text: 'Radiación no ionizante: Radiación de menor intensidad, cuya energía no es suficiente para arrancar electrones de los átomos o moléculas que componen la materia o los seres vivos.' },
        { type: 'paragraph', text: 'Radiación ionizante: Tiene suficiente energía para liberar electrones de los átomos en el cuerpo humano, produciendo iones.' },
        { type: 'heading', text: 'La exposición a la radiación puede describirse según el modo en que ocurrió.' },
        { type: 'paragraph', text: 'EXTERNA: La exposición a la radiación externa ocurre cuando la fuente radiactiva está fuera del cuerpo y lo irradia desde el exterior.' },
        { type: 'paragraph', text: 'INTERNA: La exposición a la radiación interna ocurre cuando se ingiere, se inhala, se absorbe o se inyecta un radionucleido.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: exposición externa e interna', alt: 'Comparación visual de exposición externa e interna', caption: 'Archivo sugerido: M3-01-02-exposicion-externa-interna.png' },
        { type: 'heading', text: 'Magnitudes y unidades' },
        { type: 'paragraph', text: 'Para todos los tipos de radiación ionizante, el Gray (Gy) es la unidad del SI utilizada para medir la dosis absorbida. El Sievert (Sv) es la unidad del SI utilizada para evaluar las dosis equivalentes y la dosis efectiva.' },
        { type: 'paragraph', text: 'Las unidades utilizadas anteriormente eran el rad (para la dosis absorbida) y el rem (para la dosis equivalente y la dosis efectiva).' },
        { type: 'list', items: ['1 Gy = 100 rad', '1 Sv = 100 rem'] },
        { type: 'heading', text: 'Dosis absorbida' },
        { type: 'paragraph', text: 'Es la cantidad de energía que la radiación deposita en una masa o material. Puede aplicarse a cualquier sustancia o tejido y se expresa generalmente miligrays (mGy).' },
        { type: 'heading', text: 'Dosis equivalente' },
        { type: 'paragraph', text: 'Es la dosis absorbida ajustada según el tipo de radiación para reflejar mejor el daño biológico que puede causar en un órgano o tejido. Se expresa en milisieverts (mSv).' },
        { type: 'heading', text: 'Dosis efectiva' },
        { type: 'paragraph', text: 'Es la suma de las dosis equivalentes en todos los órganos del cuerpo, considerando la sensibilidad de cada uno a la radiación. Se utiliza para estimar el riesgo global para la salud y se expresa en milisieverts (mSv).' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: magnitudes dosimétricas', alt: 'Dosis absorbida, equivalente y efectiva', caption: 'Archivo sugerido: M3-01-03-magnitudes-dosimetricas.png' },
        { type: 'heading', text: 'La radiación ionizante puede producirse a partir de fuentes naturales o artificiales.' },
        { type: 'paragraph', text: 'Natural: Radiación que proviene del ambiente sin intervención humana, como la radiación cósmica, el radón del suelo y los radionúclidos presentes en la corteza terrestre y en el propio cuerpo humano.' },
        { type: 'paragraph', text: 'Artificial: Radiación generada por actividades humanas, como los rayos X médicos, la medicina nuclear, la industria, la investigación y las instalaciones nucleares.' },
        { type: 'heading', text: 'Exposición a la radiación ionizante' },
        { type: 'paragraph', text: '¿A cuánta radiación ionizante procedente de diferentes fuentes podría estar expuesto?' },
        { type: 'paragraph', text: 'En el transporte aéreo, la exposición está vinculada a la duración del vuelo, la latitud y la altitud.' },
        { type: 'list', items: ['Dosis efectiva media por vuelo de larga distancia (7-12 h): 0,05 mSv', 'Dosis efectiva anual media de radiación cósmica a 2300 metros sobre el nivel del mar: 0,8 mSv', 'Dosis efectiva anual media de radiación cósmica a nivel del mar: 0,4 mSv'] },
        { type: 'heading', text: 'Radiación de fondo natural' },
        { type: 'list', items: ['Exposición al radón y sus descendientes por inhalación: 1,2 mSv', 'Exposición a la radiación cósmica natural: 0,4 mSv', 'Exposición externa natural a través de fuentes terrestres: 0,5 mSv', 'Exposición por ingestión: 0,3 mSv'] },
        { type: 'paragraph', text: 'La dosis efectiva anual media mundial debida a la radiación de fondo natural es de 2,4 milisieverts (mSv). Sin embargo, la dosis efectiva varía considerablemente según lo que come y bebe una persona, y dónde viva y trabaje.' },
        { type: 'heading', text: 'Exposiciones médicas' },
        { type: 'paragraph', text: 'Algunos procedimientos médicos dan lugar a dosis de radiación. La dosis efectiva anual media mundial debida a exposiciones médicas es de 0,65 milisieverts (mSv).' },
        { type: 'list', items: ['Someterse a una radiografía de tórax: 0,07 mSv', 'Someterse a una mamografía: 0,26 mSv', 'Someterse a una TAC abdominal: 7,4 mSv'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: fuentes naturales y exposiciones médicas', alt: 'Fuentes y valores de dosis de radiación', caption: 'Archivo sugerido: M3-01-04-fuentes-y-dosis.png' },
        { type: 'heading', text: 'Tipos de exposición' },
        { type: 'list', items: ['Exposición a dosis altas (Exposición a una gran cantidad de radiación)', 'Exposición a dosis bajas (Exposición a una pequeña cantidad de radiación)', 'Exposición aguda (Exposición a radiación en una sola ocasión o en un corto período de tiempo)', 'Exposición crónica (Exposición a radiación durante un largo período de tiempo)'] },
        { type: 'heading', text: 'Efectos determinísticos (reacciones tisulares) y efectos estocásticos' },
        { type: 'paragraph', text: 'Efectos determinísticos (reacciones tisulares): Pérdida de cabello, cataratas, lesiones en la piel, etc. La gráfica muestra incidencia de efectos, sin efectos, dosis umbral y dosis. A > dosis > severidad.' },
        { type: 'paragraph', text: 'Efectos estocásticos: Cáncer, leucemia, efectos hereditarios, etc. La gráfica indica “Suponiendo que los efectos aparecieran dependiendo de los niveles de dosis”, “Incidencia espontánea” y “Suponiendo que no hay dosis umbral”. A > dosis > probabilidad.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: efectos determinísticos y estocásticos', alt: 'Gráficas de efectos de la radiación frente a dosis', caption: 'Archivo sugerido: M3-01-05-efectos-radiacion.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/Y6BozsjSak0'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Qué describe mejor el concepto de protección radiológica?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'El uso de equipos médicos que generan radiación para diagnóstico.',
            'El conjunto de medidas, normas técnicas y procedimientos para garantizar el uso seguro de las radiaciones ionizantes.',
            'El proceso físico mediante el cual la radiación interactúa con la materia.',
            'El cálculo de la dosis absorbida en los tejidos humanos.'],
          corrects: 'El conjunto de medidas, normas técnicas y procedimientos para garantizar el uso seguro de las radiaciones ionizantes.',
        },
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes radiaciones es ionizante?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Microondas',
            'Infrarrojo',
            'Rayos X',
            'Ondas de radio'],
          corrects: 'Rayos X',
        },
        {
          type: 'Drag',
          text: 'Relacione cada magnitud dosimétrica con su definición correspondiente.',
          help: 'Relacionar',
          drags: [
            { id: 'A', term: 'Dosis absorbida', definition: 'Energía depositada por la radiación en una masa de material' },
            { id: 'B', term: 'Dosis equivalente', definition: 'Dosis absorbida ajustada según el tipo de radiación' },
            { id: 'C', term: 'Dosis efectiva', definition: 'Suma de las dosis equivalentes considerando la sensibilidad de los órganos' },
          ]
        },
        {
          type: 'Rellenar',
          help: 'Complete con una palabra',
          text: 'Escriba la palabra que completa correctamente la frase.',
          textToComplete: 'La unidad del Sistema Internacional utilizada para medir la dosis absorbida es el _ mientras que la unidad utilizada para evaluar la dosis equivalente y efectiva es el Sievert (Sv).',
          validOptions: ['Gray (Gy)', 'gray', 'gy', 'GRAY']
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Organismos internacionales', type: 'slides',
      text: '<p>Organismos Internacionales que apoyan el Sistema de Protección Radiológica.</p>',
      contentBlocks: [
        { type: 'heading', text: 'Organismos Internacionales que apoyan el Sistema de Protección Radiológica' },
        { type: 'list', items: ['ILO | International Labour Organization', 'ICRU | International Commission on Radiation Units and Measurements', 'IAEA | International Atomic Energy Agency', 'ICRP | International Commission on Radiological Protection', 'UNSCEAR', 'World Health Organization'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: mapa de organismos internacionales', alt: 'Organismos que apoyan el sistema de protección radiológica', caption: 'Archivo sugerido: M3-02-01-mapa-organismos.png' },
        { type: 'heading', text: 'ICRP | International Commission on Radiological Protection' },
        { type: 'paragraph', text: '¿Qué es? Organización científica independiente (fundada en 1928) que formula las recomendaciones internacionales en protección radiológica.' },
        { type: 'heading', text: 'Rol en protección radiológica:' },
        { type: 'list', items: ['Define los principios: Justificación, Optimización y Limitación', 'Establece límites de dosis', 'Define factores de ponderación', 'Desarrolla el sistema de protección radiológica'] },
        { type: 'paragraph', text: 'Es la base conceptual de toda la normativa internacional.' },
        { type: 'paragraph', text: 'Publicaciones visibles: Annals of the ICRP; 1990 Recommendations of the International Commission on Radiological Protection; ICRP Publication 103; The 2007 Recommendations of the International Commission on Radiological Protection.' },
        { type: 'heading', text: 'ICRU | International Commission on Radiation Units and Measurements' },
        { type: 'paragraph', text: '¿Qué es? Organización científica (fundada en 1925) que define magnitudes y unidades de radiación.' },
        { type: 'heading', text: 'Rol en protección radiológica' },
        { type: 'list', items: ['Define dosis absorbida (Gy)', 'Define dosis equivalente y efectiva (Sv)', 'Establece métodos de medición', 'Publica estándares de dosimetría'] },
        { type: 'paragraph', text: 'ICRP recomienda límites usando las magnitudes definidas por ICRU.' },
        { type: 'paragraph', text: 'Publicaciones visibles: ICRU Report 33, Radiation Quantities and Units; ICRU Report 51, Quantities and Units in Radiation Protection Dosimetry; Journal of the ICRU; ICRU Report 95, Operational Quantities for External Radiation Exposure.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: publicaciones ICRP e ICRU', alt: 'Portadas de publicaciones ICRP e ICRU', caption: 'Archivo sugerido: M3-02-02-publicaciones-icrp-icru.png' },
        { type: 'heading', text: 'IAEA | International Atomic Energy Agency' },
        { type: 'paragraph', text: '¿Qué es? Organismo internacional de la ONU que promueve el uso seguro y pacífico de la energía nuclear.' },
        { type: 'heading', text: 'Rol en protección radiológica' },
        { type: 'list', items: ['Convierte recomendaciones ICRP en estándares regulatorios', 'Apoya a los países en implementación normativa', 'Desarrolla guías técnicas'] },
        { type: 'paragraph', text: 'Documentos visibles: IAEA Radiation Protection and Safety Guidance at a glance; IAEA Safety Standards for protecting people and the environment; Radiation Protection and Safety of Radiation Sources: International Basic Safety Standards; General Safety Requirements Part 3 No. GSR Part 3.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: estándares del IAEA', alt: 'Guías y estándares de seguridad radiológica del IAEA', caption: 'Archivo sugerido: M3-02-03-estandares-iaea.png' },
        { type: 'heading', text: 'World Health Organization' },
        { type: 'paragraph', text: '¿Qué es? Agencia de Naciones Unidas para la salud pública internacional.' },
        { type: 'heading', text: 'Rol en protección radiológica' },
        { type: 'list', items: ['Protección radiológica en medicina', 'Seguridad del paciente', 'Programas globales de radiología segura'] },
        { type: 'heading', text: 'Documentos clave' },
        { type: 'list', items: ['WHO Global Initiative on Radiation Safety in Healthcare Settings', 'WHO Manual on Radiation Protection in Hospitals', 'WHO Basic Radiation Safety Standards (con IAEA)'] },
        { type: 'paragraph', text: 'Enfocada en protección del paciente y salud pública.' },
        { type: 'heading', text: 'UNSCEAR' },
        { type: 'paragraph', text: '¿Qué es? Comité científico de Naciones Unidas que evalúa los efectos biológicos de la radiación.' },
        { type: 'heading', text: 'Rol en protección radiológica' },
        { type: 'list', items: ['Analiza evidencia epidemiológica', 'Evalúa riesgo de cáncer inducido por radiación', 'Estudia efectos deterministas y estocásticos'] },
        { type: 'heading', text: 'Documentos clave' },
        { type: 'list', items: ['UNSCEAR 2000 Report', 'UNSCEAR 2008 Report', 'UNSCEAR 2013 Report (Fukushima)', 'UNSCEAR 2020/2022 Updates'] },
        { type: 'paragraph', text: 'Proporciona la base científica que usa la ICRP.' },
        { type: 'heading', text: 'ILO | International Labour Organization' },
        { type: 'paragraph', text: '¿Qué es? Agencia de la ONU especializada en seguridad y salud en el trabajo.' },
        { type: 'heading', text: 'Rol en protección radiológica' },
        { type: 'list', items: ['Protección ocupacional de trabajadores expuestos', 'Normas de seguridad laboral', 'Convenios internacionales'] },
        { type: 'heading', text: 'Documentos clave' },
        { type: 'list', items: ['Convenio C115 – Protección contra las Radiaciones (1960)', 'Recomendaciones conjuntas IAEA-ILO', 'Occupational Radiation Protection Guides'] },
        { type: 'paragraph', text: 'Enfocada en trabajadores ocupacionalmente expuestos.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: WHO, UNSCEAR e ILO', alt: 'Panel de organismos sanitarios, científicos y laborales', caption: 'Archivo sugerido: M3-02-04-oms-unscear-oit.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/euNOvdgtYTE'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál organismo internacional es responsable de formular las recomendaciones del sistema de protección radiológica a nivel mundial?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'IAEA',
            'ICRP',
            'UNSCEAR',
            'WHO'
          ],
          corrects: 'ICRP',
        },
        {
          type: 'UnicaRespuesta',
          text: ' ¿Qué organismo internacional define las magnitudes y unidades utilizadas en dosimetría, como el Gray (Gy) y el Sievert (Sv)?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'ICRP',
            'IAEA',
            'ICRU',
            'ILO'
          ],
          corrects: 'ICRU',
        },

        {
          type: 'Drag',
          text: 'Relacione cada organismo internacional con su función principal en protección radiológica.',
          help: 'Relacionar',
          drags: [
            { id: 'A', term: 'ICRP', definition: 'Formula recomendaciones del sistema de protección radiológica' },
            { id: 'B', term: 'ICRU', definition: 'Define magnitudes y unidades de radiación' },
            { id: 'C', term: 'IAEA', definition: 'Convierte recomendaciones en estándares y guías internacionales' },
            { id: 'D', term: 'UNSCEAR', definition: 'Evalúa los efectos biológicos de la radiación' },
          ]
        },
        {
          type: 'UnicaRespuesta',
          text: 'El UNSCEAR es el comité científico de las Naciones Unidas encargado de evaluar los efectos biológicos de la radiación y proporcionar la base científica utilizada por organismos como la ICRP para desarrollar recomendaciones de protección radiológica.',
          help: 'Verdadero o falso',
          answers: [
            'Verdadero',
            'Falso'
          ],
          corrects: 'Verdadero',
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Marco legal Colombiano', type: 'slides',
      text: '<p>En Colombia, la regulación diferencia las fuentes radiactivas, bajo competencia del sector de Minas y Energía, de los equipos generadores de radiación ionizante utilizados en salud, regulados por el Ministerio de Salud y Protección Social.</p>',
      contentBlocks: [
        { type: 'heading', text: 'NORMATIVA' },
        { type: 'paragraph', text: 'MinMinas | Ministerio de Minas y Energía: Radiación ionizante proveniente de fuentes radioactivas (naturales o artificiales).' },
        { type: 'list', items: ['MinSalud | Ministerio de Salud y Protección Social', 'Radiación ionizante proveniente de equipos emisores', 'Vigilancia de medicamentos', 'Habilitación de servicios de salud', 'Verificar el cumplimiento', 'SERVICIO GEOLÓGICO COLOMBIANO', 'Salud', 'invima | Instituto Nacional de Vigilancia de Medicamentos y Alimentos'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: competencias normativas', alt: 'Diagrama de entidades y competencias regulatorias', caption: 'Archivo sugerido: M3-03-01-competencias-normativas.png' },
        { type: 'heading', text: 'Línea de tiempo normativa' },
        { type: 'list', items: ['Resolución 18-1434 de 2002: Establece el marco técnico general para el uso seguro de materiales radiactivos en Colombia.', 'Resolución 18-1682 de 2005: Adopta el Reglamento para el Transporte Seguro de Materiales Radiactivos.', 'Resolución 18-0052 de 2008: Adopta el sistema de categorización de fuentes radiactivas.', 'Resolución 180005 de 2010: Adopta el Reglamento para la gestión de desechos radiactivos.', 'Resolución 90874 de 2014: Establece los requisitos técnicos, administrativos y de seguridad para la solicitud, expedición de autorizaciones (licencias) e inspección de instalaciones que emplean fuentes radiactivas selladas o no selladas', 'Resolución 41226 de 2016: Establece requisitos y procedimientos para la expedición de autorizaciones para el empleo de fuentes radiactivas.', 'Resolución 40377 de 2025: Regula la prestación del servicio de dosimetría personal para trabajadores expuestos a radiaciones ionizantes en el país', 'Resolución 9031 de 1990: establece las normas, procedimientos y requisitos para la operación de equipos de rayos X y fuentes de radiaciones ionizantes.', 'Resolución 482 de 2018: Reglamenta el uso de equipos generadores de radiación ionizante.', 'Resolución 3100 de 2019: Define condiciones de habilitación de servicios de salud.', 'Resolución 1811 de 2025: Actualiza el marco normativo sobre equipos generadores de radiación ionizante.'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: líneas de tiempo normativas', alt: 'Resoluciones de MinMinas y MinSalud', caption: 'Archivo sugerido: M3-03-02-lineas-tiempo-resoluciones.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/mPXp9RxEAU4'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: 'En el marco legal colombiano, ¿qué entidad es responsable de la regulación de las fuentes radiactivas y materiales radiactivos?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Ministerio de Salud y Protección Social',
            'INVIMA',
            'Ministerio de Minas y Energía',
            'Organización Mundial de la Salud',
          ],
          corrects: 'Ministerio de Minas y Energía',
        },
        {
          type: 'UnicaRespuesta',
          text: '¿Qué resolución en Colombia reglamenta el uso de equipos generadores de radiación ionizante en el sector salud?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Resolución 18-1434 de 2002',
            'Resolución 482 de 2018',
            'Resolución 18-1682 de 2005',
            'Resolución 180005 de 2010',
          ],
          corrects: 'Resolución 482 de 2018',
        },
        {
          type: 'Drag',
          text: 'Relacione cada entidad colombiana con su función en el sistema de regulación de radiaciones ionizantes.',
          help: 'Relacionar',
          drags: [
            { id: 'A', term: 'Ministerio de Minas y Energía', definition: 'Regulación de fuentes radiactivas' },
            { id: 'B', term: 'Ministerio de Salud y Protección Social', definition: 'Regulación del uso de equipos emisores de radiación en salud' },
            { id: 'C', term: 'Servicio Geológico Colombiano', definition: 'Apoyo técnico y verificación del cumplimiento en materiales radiactivos' },
            { id: 'D', term: 'INVIMA', definition: 'Vigilancia sanitaria de medicamentos y dispositivos' },
          ]
        },
        {
          type: 'UnicaRespuesta',
          text: 'En Colombia, el Ministerio de Salud y Protección Social regula principalmente el uso de equipos generadores de radiación ionizante en el sector salud, mientras que el Ministerio de Minas y Energía regula las fuentes radiactivas.',
          help: 'Verdadero o falso',
          answers: [
            'Verdadero',
            'Falso'
          ],
          corrects: 'Verdadero',
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Principios de protección radiológica', type: 'slides',
      text: '<p>La protección radiológica se apoya en tres principios: justificación, optimización y limitación de dosis.</p>',
      contentBlocks: [
        { type: 'paragraph', text: 'La Protección Radiológica se fundamenta en tres principios establecidos por la Comisión Internacional de Protección Radiológica (ICRP):' },
        { type: 'list', items: ['JUSTIFICACIÓN', 'OPTIMIZACIÓN', 'LIMITACIÓN', 'Justificación y optimización: Relacionados con la fuente y se aplican en todas las situaciones de exposición', 'Limitación: Relacionado con los individuos y se aplica a situaciones de exposición planificada'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: tres principios de protección radiológica', alt: 'Justificación, optimización y limitación', caption: 'Archivo sugerido: M3-04-01-tres-principios.png' },
        { type: 'heading', text: 'Principio de justificación' },
        { type: 'paragraph', text: 'Cualquier decisión que altere la situación de exposición a radiación debería producir más beneficio que daño' },
        { type: 'paragraph', text: 'Esto significa que toda decisión en virtud de la cual se introduzca una nueva fuente de radiación, se reduzca una exposición existente, o se reduzca el riesgo potencial de exposición, debería producir suficiente beneficio individual o social como para compensar el detrimento que causa dicha decisión.' },
        { type: 'heading', text: 'Principio de optimización de la protección' },
        { type: 'paragraph', text: 'La probabilidad de recibir exposiciones, el número de personas expuestas, y la magnitud de las dosis individuales deberían mantenerse tan bajas como sea razonablemente alcanzable, teniendo en cuenta factores económicos y sociales.' },
        { type: 'paragraph', text: 'Esto significa que el nivel de protección debería ser el mejor, en las circunstancias prevalecientes, maximizando el margen de beneficio en relación al daño.' },
        { type: 'heading', text: '¿Qué es ALARA?' },
        { type: 'paragraph', text: 'As Low As Reasonably Achievable (Tan bajo como razonablemente sea posible)' },
        { type: 'paragraph', text: 'ALARA es la puesta en práctica del principio de optimización de la protección con respecto a la protección radiológica. Es decir, hacer todo cuanto sea razonable para mantener las exposiciones a la radiación ionizante al nivel más bajo posible con respecto a los límites de dosis.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: principio ALARA', alt: 'Acrónimo ALARA y optimización de la protección', caption: 'Archivo sugerido: M3-04-02-alara.png' },
        { type: 'heading', text: 'Principio de aplicación de límites de dosis' },
        { type: 'paragraph', text: 'En situaciones de exposición planificada para fuentes reguladas, que no consistan en exposiciones médicas de pacientes, la dosis total de cualquier individuo no debería exceder los límites pertinentes recomendados por la Comisión.' },
        { type: 'paragraph', text: 'Los límites de dosis reglamentarios son decididos por la autoridad reguladora teniendo en cuenta las recomendaciones internacionales.' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/YFbx6BaIREo'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuáles son los tres principios fundamentales de la protección radiológica establecidos por la ICRP?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Justificación, Optimización y Dosimetría',
            'Justificación, Optimización y Limitación de dosis',
            'Optimización, Blindaje y Monitoreo',
            'Justificación, Evaluación y Control',
          ],
          corrects: 'Justificación, Optimización y Limitación de dosis',
        },
        {
          type: 'UnicaRespuesta',
          text: 'El principio ALARA (As Low As Reasonably Achievable) está asociado principalmente con:',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'El principio de justificación',
            'El principio de optimización de la protección',
            'El principio de limitación de dosis',
            'La evaluación biológica de la radiación',
          ],
          corrects: 'El principio de optimización de la protección',
        },
        {
          type: 'Drag',
          text: 'Relacione cada entidad colombiana con su función en el sistema de regulación de radiaciones ionizantes.',
          help: 'Relacionar',
          drags: [
            { id: 'A', term: 'Justificación', definition: 'Toda decisión que implique exposición a radiación debe producir más beneficio que daño' },
            { id: 'B', term: 'Optimización', definition: 'Las exposiciones deben mantenerse tan bajas como sea razonablemente posible' },
            { id: 'C', term: 'Limitación de dosis', definition: 'Las dosis no deben superar los límites establecidos para los individuos' },
          ]
        },
        {
          type: 'Rellenar',
          help: 'Complete con una palabra',
          text: 'Escriba la palabra que completa correctamente la frase.',
          textToComplete: 'El principio _ establece que cualquier decisión que modifique una situación de exposición a radiación debe producir más beneficio que daño.',
          validOptions: ['Justificación', 'justificacion', 'justificación', 'JUSTIFICACIÓN', 'JUSTIFICACION']
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Restricciones de dosis y niveles de radiación', type: 'slides',
      text: '<p>Los límites de dosis protegen al trabajador y al público frente al conjunto de fuentes reguladas; las restricciones de dosis y los niveles de referencia se aplican a una fuente y situación de exposición específicas.</p>',
      contentBlocks: [
        { type: 'heading', text: 'Límites de dosis | Restricciones y niveles de referencia' },
        { type: 'paragraph', text: 'Proteger al trabajador de la exposición ocupacional y a la Persona representativa de la exposición al público.' },
        { type: 'paragraph', text: 'Límites de dosis contrastados con restricciones de dosis y niveles de referencia para proteger a trabajadores y miembros del público.' },
        { type: 'list', items: ['Límites de dosis: De todas las fuentes reguladas en situaciones de exposición planificada', 'Restricciones y niveles de referencia: De una fuente en todas las situaciones de exposición'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: límites, restricciones y niveles de referencia', alt: 'Contraste de límites y restricciones radiológicas', caption: 'Archivo sugerido: M3-05-01-limites-restricciones-referencias.png' },
        { type: 'heading', text: 'Restricciones de dosis y niveles de referencia usados en el sistema de protección de la Comisión.' },
        { type: 'list', items: ['Exposición planificada | Exposición ocupacional: Límites de dosis; Restricción de dosis | Exposición del público: Límites de dosis; Restricción de dosis | Exposición médica: Niveles de referencia en diagnóstico; Restricción de dosis', 'Exposición de emergencia | Exposición ocupacional: Niveles de referencia | Exposición del público: Niveles de referencia | Exposición médica: N.A.', 'Exposición existente | Exposición ocupacional: N.A. | Exposición del público: Niveles de referencia | Exposición médica: N.A.', 'Las operaciones de recuperación a largo plazo deberían ser tratadas como parte de la exposición ocupacional planificada', 'No aplicable'] },
        { type: 'heading', text: 'Límites recomendados en exposiciones planificadas' },
        { type: 'list', items: ['Dosis efectiva | Ocupacional: 20 mSv por año promediada en periodos definidos de 5 años | Público: 1 mSv en un año', 'Cristalino | Ocupacional: 150 mSv → 20 mSv | Público: 15 mSv', 'Piel | Ocupacional: 500 mSv | Público: 50 mSv', 'Manos y pies | Ocupacional: 500 mSv | Público: ---', 'promedio en 5 años (máximo 50 mSv en un solo año). Modificado por ICRP 147.'] },
        { type: 'paragraph', text: 'La limitación de dosis efectiva proporciona una protección suficiente para la piel frente a efectos estocásticos.' },
        { type: 'paragraph', text: 'Promediado en un área de 1 cm² de piel, independientemente del área expuesta.' },
        { type: 'paragraph', text: 'Con la condición adicional de que la dosis efectiva no debe exceder los 50 mSv en ninguno de los años individuales. En el caso de la exposición ocupacional de mujeres embarazadas se aplican restricciones adicionales.' },
        { type: 'paragraph', text: 'En circunstancias especiales, se puede permitir un nivel superior de dosis efectiva en un único año, a condición de que la media durante 5 años no exceda 1 mSv por año.' },
        { type: 'paragraph', text: 'Tomado de Publicación 103 de ICRP.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: tablas ICRP', alt: 'Tablas de exposiciones y límites de dosis', caption: 'Archivo sugerido: M3-05-02-tablas-icrp.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/80ep8QlN80k'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál es el límite de dosis efectiva anual para trabajadores ocupacionalmente expuestos según las recomendaciones internacionales?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            '1 mSv por año',
            '10 mSv por año',
            '20 mSv por año promediado en 5 años',
            '50 mSv por año',
          ],
          corrects: '20 mSv por año promediado en 5 años',
        },
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál es el límite de dosis efectiva anual recomendado para el público?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            '20 mSv por año',
            '5 mSv por año',
            '1 mSv por año',
            '10 mSv por año',
          ],
          corrects: '20 mSv por año',
        },
        /*{
          type: 'Drag',
          text: 'Relacione cada tipo de situación de exposición con el criterio de control de dosis utilizado en el sistema de protección radiológica.',
          help: 'Relacionar',
          drags: [
            { id: 'A', term: 'Exposición planificada', definition: 'Límites de dosis' },
            { id: 'B', term: 'Exposición de emergencia', definition: 'Niveles de referencia' },
            { id: 'C', term: 'Exposición existente', definition: 'Las dosis no deben superar los límites establecidos para los individuos' },
          ]
        },*/
        {
          type: 'Rellenar',
          help: 'Complete con una palabra',
          text: 'Escriba la palabra que completa correctamente la frase.',
          textToComplete: 'El límite de dosis efectiva para miembros del público recomendado en situaciones de exposición planificada es de _ mSv por año.',
          validOptions: ['1', 'uno', 'UNO', 'UN', 'un']
        },

      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Protección frente a la radiación externa', type: 'slides',
      text: '<p>Transcripción visual completa de las diapositivas sobre protección frente a la radiación externa, conservada en el orden del video.</p>',
      contentBlocks: [
        { type: 'heading', text: 'Exposición a la radiación externa' },
        { type: 'paragraph', text: 'El riesgo de exposición externa depende del tipo de radiación a la que esté expuesta una persona.' },
        { type: 'list', items: ['Radiación alfa', 'Radiación beta', 'Radiación gamma, rayos X y neutrones', 'Alpha Rays', 'Beta Rays', 'Gamma Rays / X-Rays', 'Neutron Rays', 'Paper Stops α Rays', 'Thin Aluminum Stops β Rays', 'Thick Lead Stops γ, X Rays', 'Water or Concrete Stops neutron rays'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: tipos de radiación y blindajes', alt: 'Diagrama comparativo de penetración de radiaciones', caption: 'Archivo sugerido: M3-06-01-tipos-radiacion-blindajes.png' },

        { type: 'heading', text: 'Partículas alfa' },
        { type: 'paragraph', text: 'Las partículas alfa se emiten desde el núcleo de un átomo inestable. Una partícula alfa (α) tiene una gran masa que consta de dos protones y dos neutrones.' },
        { type: 'list', items: ['Partículas alfa', '¿Cuál es el blindaje para las partículas alfa?', 'Efectos de la exposición a partículas alfa', 'Núcleo atómico radiactivo', 'Radiación', 'Partícula alfa (α)', 'Nuevo núcleo', 'Neutrón', 'Protón', '²³⁸₉₂U', '⁴₂He', '²³⁴₉₀Th'] },
        { type: 'paragraph', text: 'Las partículas alfa son núcleos de helio. Tienen una carga eléctrica de +2 y poco alcance en el aire, de 2 a 5 cm.' },
        { type: 'paragraph', text: 'Las partículas alfa se bloquean fácilmente y no pueden traspasar una hoja de papel o la capa externa de la piel.' },
        { type: 'paragraph', text: 'Constituyen un peligro si se inhalan o ingieren. Este punto se tratará más adelante.' },

        { type: 'heading', text: 'Partículas beta' },
        { type: 'paragraph', text: 'Las partículas beta (β) se emiten desde el núcleo de un átomo inestable.' },
        { type: 'list', items: ['β- y β+', 'β-: un neutrón del núcleo se transforma en un protón, emitiendo un electrón y un antineutrino.', 'β+: un protón del núcleo se transforma en un neutrón, emitiendo un positrón y un neutrino', '¿Cuál es el blindaje para las partículas beta?', 'Efectos de la exposición a partículas beta'] },
        { type: 'paragraph', text: 'Las partículas beta (β) pueden traspasar la piel. Las partículas beta pueden bloquearse mediante ropa gruesa, aluminio, plástico o vidrio.' },
        { type: 'list', items: ['Ropa gruesa', 'Plástico', 'Aluminio', 'Vidrio', 'Ojos', 'Intestinos', 'Burns'] },
        { type: 'paragraph', text: 'Las partículas beta pueden representar un peligro de exposición considerable para la piel y los ojos. Si se ingiere o inhala, una emisión beta puede constituir un peligro de exposición interna.' },

        { type: 'heading', text: 'Radiación gamma' },
        { type: 'paragraph', text: 'La radiación gamma (γ) es un fotón de alta energía emitido desde el interior de un núcleo inestable a raíz de la emisión de una partícula alfa o beta.' },
        { type: 'paragraph', text: 'Puede transmitir dosis significativas a los órganos internos como resultado de la exposición a fuentes externas al cuerpo humano.' },
        { type: 'paragraph', text: 'La radiación gamma es muy penetrante y requiere materiales densos para atenuarla.' },
        { type: 'paragraph', text: 'El blindaje se logra con plomo, hormigón grueso o acero, entre otros además de aumentar la distancia y reducir el tiempo de exposición.' },
        { type: 'paragraph', text: 'La exposición a la radiación gamma puede dañar tejidos y órganos internos debido a su alta penetración.' },
        { type: 'paragraph', text: 'Dosis elevadas pueden causar síndrome de irradiación aguda y aumentar el riesgo de cáncer a largo plazo.' },

        { type: 'heading', text: 'Rayos X' },
        { type: 'paragraph', text: 'Los rayos X son fotones de alta energía pertenecientes al espectro electromagnético, producidos por interacciones electrón-materia fuera del núcleo atómico.' },
        { type: 'paragraph', text: 'Al igual que la radiación gamma, los rayos X:' },
        { type: 'list', items: ['no tienen masa ni carga,', 'pueden desplazarse cientos de metros por el aire,', 'pueden penetrar la materia con facilidad y', 'pueden, a falta de blindaje con materiales densos, transmitir dosis significativas a los órganos internos.'] },

        { type: 'heading', text: 'Neutrones' },
        { type: 'paragraph', text: 'La radiación neutrónica es causada por neutrones emitidos por núcleos inestables, por ejemplo, durante la fisión atómica.' },
        { type: 'heading', text: 'Dispersión neutrónica' },
        { type: 'paragraph', text: 'Los neutrones no tienen carga y no interactúan con los electrones orbitales de carga negativa. Los neutrones pueden ser desviados o dispersados por un núcleo atómico (deuterio, en la figura), a raíz de lo cual pierden energía. Esta es la base de la moderación (ralentización) neutrónica en los reactores nucleares.' },
        { type: 'heading', text: 'Fisión nuclear' },
        { type: 'list', items: ['Núcleo inestable', 'Fission products', 'Fisiones de fisión'] },
        { type: 'paragraph', text: 'Si un neutrón es absorbido por un núcleo, el núcleo normalmente se vuelve inestable y puede dividirse en dos productos de fisión.' },
        { type: 'paragraph', text: 'Como se ha visto anteriormente, cuando el neutrón se dispersa fuera del núcleo, pierde energía y finalmente se detiene. Los elementos ligeros como el hidrógeno presente en el agua o los plásticos resultan eficaces para ralentizar y bloquear los neutrones.' },
        { type: 'paragraph', text: 'También pueden utilizarse materiales que contienen elementos que son buenos absorbentes de neutrones, como el boro.' },
        { type: 'paragraph', text: 'La radiación neutrónica puede recorrer grandes distancias por el aire y puede penetrar fácilmente el cuerpo humano. Por lo tanto, los neutrones pueden transmitir dosis significativas a los órganos internos y constituyen un peligro de radiación externa.' },

        { type: 'heading', text: 'Protones' },
        { type: 'paragraph', text: 'Los protones son partículas subatómicas con carga positiva y masa similar a la de los neutrones.' },
        { type: 'list', items: ['Haz de protones', 'Pico de Bragg', 'Los protones pierden energía hasta que se detienen', 'Tejido sano', 'Tumor', 'Profundidad de penetración en el tejido'] },
        { type: 'paragraph', text: 'A medida que penetran en la materia, pierden energía de forma gradual hasta detenerse, depositando la mayor parte de su energía al final de su trayectoria (pico de Bragg). Esta propiedad se aprovecha, por ejemplo, en la terapia con protones.' },
        { type: 'paragraph', text: 'El blindaje para instalaciones de terapia con protones es más complejo que el de radioterapia con fotones, porque además de los protones se generan radiaciones secundarias, principalmente neutrones, que son muy penetrantes. Por ello se utilizan materiales de alta densidad y materiales ricos en hidrógeno.' },
        { type: 'paragraph', text: 'La radiación de protones puede causar daño en la piel y en los tejidos internos si la energía es suficiente para penetrar el cuerpo. La exposición puede producir ionización localizada y daño biológico en las células. En aplicaciones médicas controladas, este efecto se utiliza para destruir células tumorales con alta precisión.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: interacciones de partículas', alt: 'Diagramas de interacciones alfa, beta, gamma, neutrones y protones', caption: 'Archivo sugerido: M3-06-02-interacciones-particulas.png' },

        { type: 'heading', text: 'Designación de zonas controladas' },
        { type: 'paragraph', text: 'En las instalaciones con programas estándar de protección radiológica, todos los lugares de trabajo donde existe riesgo de exposición externa se denominan “zonas controladas” y el acceso a esas zonas está restringido a los trabajadores ocupacionalmente expuestos que realizan sus tareas en esa zona y a inspectores u otras personas que realizan visitas rápidas.' },
        { type: 'paragraph', text: 'La entrada a las zonas controladas se identifica con el símbolo ISO de radiación e incluirá información adicional. Las zonas con altas tasas de dosis externas dentro de la zona controlada deben identificarse mediante la correspondiente señalización, posiblemente junto con un letrero que diga “no se detenga”.' },
        { type: 'list', items: ['ATENCIÓN', 'Zona controlada', 'CUIDADO RADIACIÓN IONIZANTE', 'PROHIBIDO EL INGRESO CUANDO LA PUERTA SE ENCUENTRE CERRADA'] },
        { type: 'heading', text: 'Distribución de zonas' },
        { type: 'paragraph', text: 'Zona controlada: Una zona controlada es un área donde se requieren procedimientos de control con el objetivo de restringir la exposición a la radiación.' },
        { type: 'paragraph', text: 'Zona supervisada: Toda zona no definida como zona controlada pero en la que se mantienen bajo vigilancia las condiciones de exposición ocupacional, aunque normalmente no sean necesarias medidas protectoras ni disposiciones de seguridad concretas.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: zonas radiológicas', alt: 'Señalización de zona controlada y zona supervisada', caption: 'Archivo sugerido: M3-06-03-zonas-radiologicas.png' },

        { type: 'heading', text: 'Tiempo, distancia y blindaje' },
        { type: 'paragraph', text: 'TIEMPO — Mínimo tiempo = Menor dosis' },
        { type: 'paragraph', text: 'Si es necesario que se exponga a una fuente de radiación, minimice el tiempo de exposición para reducir la dosis.' },
        { type: 'paragraph', text: 'DISTANCIA — 400 μSv/h a 1 m; 100 μSv/h a 2 m. Mayor distancia = Menor dosis.' },
        { type: 'paragraph', text: 'Aumentar la distancia con respecto a la fuente puede repercutir considerablemente en la dosis recibida debido a la ley de la inversa del cuadrado.' },
        { type: 'paragraph', text: 'BLINDAJE — Beta: aluminio o plástico. Gamma: plomo. Neutrones: plástico, agua u hormigón.' },
        { type: 'paragraph', text: 'El uso de materiales de blindaje es una forma eficiente de reducir las exposiciones a la radiación.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: tiempo, distancia y blindaje', alt: 'Infografía ALARA de tiempo, distancia y blindaje', caption: 'Archivo sugerido: M3-06-04-tiempo-distancia-blindaje.png' },

        { type: 'heading', text: 'Medición de dosis de radiación y tasas de dosis' },
        { type: 'paragraph', text: 'Si trabaja regularmente en una zona (controlada) de radiación, las dosis recibidas por el trabajador ocupacionalmente expuesto (TOE) deberán medirse y registrarse mediante una monitorización individual.' },
        { type: 'paragraph', text: 'También puede ser necesario medir la tasa de dosis durante el trabajo para garantizar la optimización de las dosis y que no se sobrepasen los límites pertinentes. Esta medición de la tasa de dosis se denomina monitorización del lugar de trabajo.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: monitorización de dosis', alt: 'Trabajador con medidor en zona controlada', caption: 'Archivo sugerido: M3-06-05-monitorizacion-dosis.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/9-VGo9Y0LQw'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuáles son los tres métodos básicos para reducir la dosis por exposición externa?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Tiempo, distancia y blindaje.',
            'Ingestión, inhalación y absorción.',
            'Actividad, vida media y biodistribución.',
            'Dosis absorbida, dosis equivalente y dosis efectiva.',
          ],
          corrects: 'Tiempo, distancia y blindaje.',
        },

        {
          type: 'UnicaRespuesta',
          text: '¿Cuál afirmación describe correctamente el riesgo externo de las partículas alfa?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Son altamente penetrantes y requieren blindaje de plomo grueso.',
            'No representan un peligro externo importante porque son detenidas por papel o la capa externa de la piel, pero son peligrosas si ingresan al organismo.',
            'Penetran fácilmente órganos internos desde una fuente externa.',
            'Solo se blindan con concreto.',
          ],
          corrects:
            'No representan un peligro externo importante porque son detenidas por papel o la capa externa de la piel, pero son peligrosas si ingresan al organismo.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un trabajador debe permanecer cerca de una fuente gamma durante una tarea breve. ¿Cuál combinación de medidas es la más apropiada?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Aumentar el tiempo cerca de la fuente y usar guantes comunes.',
            'Minimizar el tiempo, maximizar la distancia y usar blindaje adecuado como plomo, acero o concreto según el caso.',
            'Usar solo mascarilla quirúrgica.',
            'No aplicar medidas porque la radiación gamma no penetra tejidos.',
          ],
          corrects:
            'Minimizar el tiempo, maximizar la distancia y usar blindaje adecuado como plomo, acero o concreto según el caso.',
        },

        {
          type: 'Drag',
          text: 'Relacione el tipo de radiación con su característica de protección externa.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Alfa',
              definition:
                'Puede detenerse con papel o la capa externa de la piel.',
            },
            {
              id: 'B',
              term: 'Beta',
              definition:
                'Puede afectar piel y ojos; se atenúa con plástico, vidrio, aluminio o ropa gruesa.',
            },
            {
              id: 'C',
              term: 'Gamma / rayos X',
              definition:
                'Requiere materiales densos como plomo, acero o concreto.',
            },
            {
              id: 'D',
              term: 'Neutrones',
              definition:
                'Se atenúa con elementos ligeros como hidrógeno y materiales con boro para absorción.',
            },
          ],
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Protección frente a la radiación interna', type: 'slides',
      text: '<p>Transcripción visual completa de las diapositivas sobre protección frente a la radiación interna, conservada en el orden del video.</p>',
      contentBlocks: [
        { type: 'heading', text: 'Protección radiológica frente a la radiación interna' },
        { type: 'paragraph', text: 'La radiación interna ocurre cuando radionucleidos ingresan al organismo y emiten radiación dentro del cuerpo. Esto puede producir irradiación prolongada de órganos y tejidos.' },
        { type: 'paragraph', text: 'Las principales vías de incorporación son:' },
        { type: 'list', items: ['Inhalación de partículas o gases radiactivos', 'Ingestión de material contaminado', 'Absorción a través de la piel', 'Entrada por heridas o cortes', 'Entrada por heridas o cortes'] },
        { type: 'paragraph', text: 'La protección radiológica busca prevenir la incorporación de radionucleidos al organismo.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: vías de incorporación', alt: 'Cuerpo humano con vías de incorporación de radionucleidos', caption: 'Archivo sugerido: M3-07-01-vias-incorporacion.png' },

        { type: 'heading', text: 'Control de la contaminación radiactiva en el lugar de trabajo' },
        { type: 'paragraph', text: 'Una medida fundamental es el control de la contaminación radiactiva en el lugar de trabajo.' },
        { type: 'paragraph', text: 'Para ello se aplican medidas como:' },
        { type: 'list', items: ['Trabajo en zonas controladas', 'Uso de campanas de extracción', 'Ventilación adecuada', 'Monitoreo de contaminación superficial', 'Monitoreo de aire'] },
        { type: 'paragraph', text: 'Estas acciones ayudan a reducir la dispersión de radionucleidos y disminuir el riesgo de inhalación o ingestión.' },

        { type: 'heading', text: 'Equipos de protección y normas de higiene' },
        { type: 'paragraph', text: 'El uso de equipos de protección personal (EPP) reduce el riesgo de contaminación interna.' },
        { type: 'paragraph', text: 'Ejemplos:' },
        { type: 'list', items: ['Guantes', 'Batas o ropa protectora', 'Mascarillas o respiradores', 'Protección ocular'] },
        { type: 'paragraph', text: 'También se aplican normas de higiene radiológica, como:' },
        { type: 'list', items: ['No comer, beber o fumar en [fragmento final ilegible]', 'Lavado de manos después de manipular [fragmento final ilegible]', 'Control de contaminación corporal'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: control, EPP e higiene', alt: 'Control de contaminación, EPP y normas de higiene radiológica', caption: 'Archivo sugerido: M3-07-02-control-epp-higiene.png' },

        { type: 'heading', text: 'Monitorización interna' },
        { type: 'paragraph', text: 'Programas de monitorización interna ante riesgo de incorporación de radionucleidos.' },
        { type: 'paragraph', text: 'Métodos utilizados:' },
        { type: 'list', items: ['Análisis de orina o muestras biológicas', 'Contadores de cuerpo entero', 'Medición de órganos específicos'] },
        { type: 'paragraph', text: 'Estos controles permiten estimar la dosis interna recibida y verificar que los trabajadores se mantengan dentro de los límites de protección radiológica.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: monitorización interna', alt: 'Muestras biológicas, contador de cuerpo entero y medición de órganos', caption: 'Archivo sugerido: M3-07-03-monitorizacion-interna.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/9xO7WB1Lrjw'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Cuál es el objetivo principal de la protección frente a la radiación interna?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Evitar únicamente la exposición de cuerpo entero por fuentes externas.',
            'Prevenir la incorporación de radionucleidos al organismo y controlar la contaminación radiactiva.',
            'Sustituir la dosimetría personal externa.',
            'Usar siempre delantales plomados, sin importar el radionucleido.',
          ],
          corrects:
            'Prevenir la incorporación de radionucleidos al organismo y controlar la contaminación radiactiva.',
        },

        {
          type: 'UnicaRespuesta',
          text: '¿Cuál de las siguientes medidas reduce directamente el riesgo de incorporación de radionucleidos en un área de trabajo?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Aumentar el tiempo de permanencia en la zona contaminada.',
            'Trabajar en zonas controladas, usar campanas de extracción, mantener ventilación adecuada y monitorear contaminación superficial y del aire.',
            'Usar únicamente blindaje de concreto.',
            'Apagar los monitores de contaminación para evitar falsas alarmas.',
          ],
          corrects:
            'Trabajar en zonas controladas, usar campanas de extracción, mantener ventilación adecuada y monitorear contaminación superficial y del aire.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'El uso de guantes, batas, mascarillas o respiradores, protección ocular, lavado de manos y prohibición de comer o beber en áreas radiactivas son medidas de higiene radiológica para reducir contaminación interna.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Verdadero',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Un trabajador manipuló material radiactivo no sellado y existe sospecha de incorporación. ¿Cuál de las siguientes acciones corresponde a un programa de monitorización interna?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Medición con contador de cuerpo entero, análisis de orina o medición de órganos específicos.',
            'Únicamente revisar el dosímetro externo de solapa.',
            'Medir solo la temperatura corporal.',
            'Revisar exclusivamente el blindaje de la sala.',
          ],
          corrects:
            'Medición con contador de cuerpo entero, análisis de orina o medición de órganos específicos.',
        },
      ]
    },
    {
      numModulo: 3,
      color: '#5d5491',
      id: 0, name: 'Materiales de radioprotección', type: 'slides',
      text: '<p>Transcripción visual completa de las diapositivas sobre materiales de radioprotección, conservada en el orden del video.</p>',
      contentBlocks: [
        { type: 'heading', text: 'Materiales de radioprotección' },
        { type: 'list', items: ['Plomos para gónadas', 'Collarín plomado', 'Guantes plomados', 'Delantal de plomo', 'Gafas plomadas'] },
        { type: 'image', placeholderLabel: 'Imagen pendiente: materiales de radioprotección', alt: 'Collage de protectores, blindajes, barreras, contenedores y accesorios', caption: 'Archivo sugerido: M3-08-01-materiales-radioproteccion.png' },
        { type: 'heading', text: 'Revisión de delantales' },
        { type: 'paragraph', text: 'Los delantales deben revisarse periódicamente.' },
        { type: 'image', placeholderLabel: 'Imagen pendiente: revisión de delantales', alt: 'Ejemplos visuales y radiográficos de delantales plomados', caption: 'Archivo sugerido: M3-08-02-revision-delantales.png' }
      ],
      finished: false,
      slides: [
        'https://www.youtube.com/embed/p43SdvxK1AM'
      ],
      questionary: [
        {
          type: 'UnicaRespuesta',
          text: '¿Por qué no existe un único material de radioprotección válido para todos los tipos de radiación?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Porque todos los materiales protegen igual.',
            'Porque cada tipo de radiación tiene diferente poder de penetración e interacción con la materia.',
            'Porque el material solo depende del color del equipo de protección.',
            'Porque el blindaje no influye en la dosis.',
          ],
          corrects:
            'Porque cada tipo de radiación tiene diferente poder de penetración e interacción con la materia.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'En una sala de fluoroscopia se dispone de delantales plomados, collarines tiroideos, gafas plomadas y protectores gonadales. ¿Cuál es la finalidad principal de estos elementos?',
          help: 'Pregunta de opción múltiple con única respuesta correcta',
          answers: [
            'Evitar contaminación interna por radionucleidos ingeridos.',
            'Atenuar la radiación dispersa y proteger órganos radiosensibles durante la exposición externa.',
            'Sustituir el control de calidad del equipo.',
            'Eliminar completamente la dosis del paciente.',
          ],
          corrects:
            'Atenuar la radiación dispersa y proteger órganos radiosensibles durante la exposición externa.',
        },

        {
          type: 'UnicaRespuesta',
          text: 'Los delantales plomados y otros elementos de protección deben revisarse periódicamente para verificar que no tengan grietas, rupturas o defectos que reduzcan su capacidad de atenuación.',
          help: 'Pregunta de verdadero o falso',
          answers: [
            'Verdadero',
            'Falso',
          ],
          corrects: 'Verdadero',
        },

        {
          type: 'Drag',
          text: 'Relacione el material o elemento con su uso principal.',
          help: 'Relacionar',
          drags: [
            {
              id: 'A',
              term: 'Delantal plomado',
              definition:
                'Protección corporal frente a radiación dispersa externa.',
            },
            {
              id: 'B',
              term: 'Barrera móvil plomada',
              definition:
                'Protección adicional entre la fuente de radiación y el trabajador.',
            },
            {
              id: 'C',
              term: 'Contenedor blindado',
              definition:
                'Almacenamiento o transporte seguro de fuentes radiactivas.',
            },
            {
              id: 'D',
              term: 'Concreto / bloques de blindaje',
              definition:
                'Protección estructural o blindaje de salas.',
            },
          ],
        },
      ]
    },
  ]
}
