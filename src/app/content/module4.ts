import { Module } from "../interfaces/modules.interface"


export const modulo4: Module = {
      id: 0,
      name: 'Fundamentos de oncología',
      titleNavbar: 'Capítulo 4: Fundamentos de oncología',
      image: '../../../assets/images/ImagenModulo4.png',
      imageSummary: '../../../assets/images/ResumenModulo4.jpeg',
      text: '<h2>Fundamentos de Oncología</h2><p>El capítulo de <strong>Fundamentos de Oncología</strong> constituye una base esencial para la comprensión del entorno clínico en el que se desarrollan los tratamientos oncológicos, especialmente en el contexto de la radioterapia. En este espacio de formación, se abordan los principios biológicos, clínicos y terapéuticos relacionados con el cáncer, con el propósito de proporcionar a los estudiantes una visión integral del proceso oncológico desde el diagnóstico hasta el tratamiento.</p><p>A través de este capítulo, se busca comprender la <em>naturaleza de las enfermedades neoplásicas</em>, su clasificación, mecanismos de progresión y metástasis, así como los principales <strong>factores de riesgo y determinantes clínico-patológicos</strong> que influyen en el pronóstico y abordaje terapéutico. Se introducen también las diferentes <strong>modalidades de tratamiento</strong>, incluyendo cirugía, quimioterapia, radioterapia e inmunoterapia, y se discuten sus indicaciones, secuencia y combinaciones según el tipo y estadio del tumor.</p><p>Este capítulo es particularmente relevante para los profesionales en formación que interactúan con equipos multidisciplinarios en los servicios de oncología. Ofrece herramientas conceptuales necesarias para interpretar decisiones clínicas, colaborar de manera efectiva en el diseño y seguimiento de tratamientos, y contribuir a una atención centrada en el paciente, basada en evidencia y criterios de calidad.</p><p>En suma, <strong>Fundamentos de Oncología</strong> proporciona el marco conceptual necesario para integrarse al entorno clínico con una perspectiva amplia y fundamentada, facilitando la articulación entre los saberes biomédicos y las prácticas clínicas en el contexto del cáncer.</p>',
      //redirect: '/modulo/5',
      childrens: [
        {
          numModulo: 4,
          color: '#4176b5',
          id: 0, name: 'Introducción',type: 'slides',redirect: '/detalles/5', timeLoading: 3, timeFinished: 5,
          text: '<p>Transcripción visual completa de la introducción del capítulo 4, conservada en el orden del video.</p>',
          contentBlocks: [
            { type: 'callout', text: '¿Cómo contribuye el Físico Médico al abordaje integral del cáncer, desde su comprensión biológica hasta el diagnóstico y tratamiento?' },
            { type: 'paragraph', text: 'Capítulo 4 | Fundamentos de Oncología' },
            { type: 'heading', text: 'Índice' },
            { type: 'list', items: ['01 Introducción', '02 Breve definición e historia del cáncer', '03 Epidemiología del cáncer en el mundo y en Colombia', '04 Fundamentos básicos de patología', '05 Generalidades del abordaje diagnóstico del cáncer', '06 Generalidades del tratamiento del cáncer', '07 Tratamiento del cáncer por subsitio', '08 Urgencias oncológicas'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: pregunta introductoria', alt: 'Personaje y pregunta sobre la contribución del Físico Médico', caption: 'Archivo sugerido: M4-01-01-pregunta-introductoria.png' },
            { type: 'heading', text: 'El cáncer como problema global' },
            { type: 'paragraph', text: 'Con el envejecimiento de la población mundial y el aumento de las enfermedades crónicas no transmisibles, el cáncer se ha convertido en un problema de salud pública, económico y social a nivel mundial*.' },
            { type: 'heading', text: 'Datos epidemiológicos (Globocan 2022)' },
            { type: 'paragraph', text: 'Según el último informe del Observatorio Global de Cáncer (IARC), el cáncer es responsable de 1 de cada 4 muertes (22.8%) asociadas a enfermedades no transmisibles*.' },
            { type: 'paragraph', text: '*F. Bray, M. Laversanne, H. Sung et al., “Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries,” CA Cancer J Clin., vol. 74, no. 3, pp. 229–263, 2024, doi: 10.3322/caac.21834.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: cáncer como problema global', alt: 'Iconos de problema global y datos epidemiológicos del cáncer', caption: 'Archivo sugerido: M4-01-02-cancer-problema-global.png' }
          ],
          finished: false,
          slides: [
            'https://www.youtube.com/embed/6W3PQNQoWsA'
          ],
        },
        {
          numModulo: 4,
          color: '#4176b5', //4176b5
          id: 0, name: 'Breve definición e historia del cáncer',type: 'slides',redirect: '/detalles/6',timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas sobre definición e historia del cáncer, conservada en el orden del video.</p>',
          contentBlocks: [
            { type: 'heading', text: '¿Qué es el cáncer?' },
            { type: 'paragraph', text: 'Según el diccionario del Instituto Nacional de Cáncer de los Estados Unidos (NCI), el cáncer es un conjunto de enfermedades en las que células anormales se dividen sin control, invaden tejidos cercanos y pueden diseminarse a otras partes del cuerpo. Se clasifica según el tipo de célula o tejido de origen.' },
            { type: 'paragraph', text: 'El cáncer es un conjunto de enfermedades en las que células anormales se dividen sin control e invaden tejidos cercanos. Puede originarse en cualquier parte del cuerpo y diseminarse por sangre, linfa o contigüidad. Su clasificación depende del tipo de célula o tejido de origen.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: definición del cáncer', alt: 'Definición del cáncer con referencias al NCI y células', caption: 'Archivo sugerido: M4-02-01-definicion-cancer.png' },
            { type: 'heading', text: 'Hitos históricos' },
            { type: 'heading', text: 'Antigüedad' },
            { type: 'list', items: ['3000 a.C. (Egipto): primeras descripciones de tumores.', 'Hipócrates: usa por primera vez el término cáncer, con el latín “Cancrum” que significa cangrejo haciendo referencia a los tentáculos del cangrejo y la capacidad invasora de los tumores.'] },
            { type: 'heading', text: 'Siglos XX-XXI: avances clave' },
            { type: 'list', items: ['1895: Descubrimiento de los rayos X (Roentgen).', '1896: Primer tratamiento con radioterapia (Emil Grubbé).', '1940s: Inicio de la quimioterapia antineoplásica (gas mostaza).', '1953: Avances en la definición del ciclo celular y la descripción del ADN (Watson y Crick).', '1960s: Avances en imagenología médica.', '1990s-actualidad: Oncología molecular y medicina personalizada (Proyecto Genoma Humano).'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: cronología del cáncer', alt: 'Línea de tiempo de la historia del cáncer', caption: 'Archivo sugerido: M4-02-02-cronologia-cancer.png' }
          ],
          finished: false,
          audio:'../../../assets/audios/Modulo2.m4a',
          slides: [
            'https://www.youtube.com/embed/b8FxJ7KBXrc'
          ],
          rateToPass: 100,
          actualCalification: 0,
          cuestionaryTried: false,
          questionary: [
            {
              type: 'Drag',
              text: '¿Cuál de los siguientes eventos marcó el inicio de la radioterapia clínica como tratamiento del cáncer?',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              drags: [
                { id: 'A', term: 'Cáncer', definition: 'Enfermedad caracterizada por la división descontrolada de células…' },
                { id: 'B', term: 'Hipócrates', definition: 'Médico griego que usó por primera vez el término “cáncer”…' },
                { id: 'C', term: 'Radioterapia clínica', definition: 'Modalidad terapéutica que utiliza radiación ionizante…' },
                { id: 'D', term: 'Oncología molecular personalizada', definition: 'Enfoque basado en información genética del tumor.' }
              ],
              corrects: 'Uso terapéutico de rayos X por Emil Grubbé en 1896'
            },
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál de los siguientes eventos marcó el inicio de la radioterapia clínica como tratamiento del cáncer?',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              answers: [
                'Descubrimiento del ADN en 1953',
                'Uso terapéutico de rayos X por Emil Grubbé en 1896',
                'Primera descripción de tumores en Egipto',
                'Introducción de la quimioterapia basada en gas mostaza'],
              corrects: 'Uso terapéutico de rayos X por Emil Grubbé en 1896'
            },
            {
              type: 'MultipleRespuesta',
              help: 'Indique cuáles de las siguientes afirmaciones son verdaderas respecto a la historia del cáncer',
              text: 'Selección múltiple - elija las afirmaciones correctas (puede haber más de una)',
              answers: [
                'El término “cáncer” fue introducido en el siglo XXI.',
                'Hipócrates usó el término “Cancrum” para describir tumores.',
                'La oncología moderna incorpora análisis moleculares como parte del enfoque terapéutico.',
                'El ADN fue descubierto en la misma década que se descubrieron los rayos X.',
                'En los años 60 se desarrollaron tecnologías de imagen que mejoraron el diagnóstico oncológico.'
              ],
              validOptions: [
                'Hipócrates usó el término “Cancrum” para describir tumores.',
                'La oncología moderna incorpora análisis moleculares como parte del enfoque terapéutico.',
                'En los años 60 se desarrollaron tecnologías de imagen que mejoraron el diagnóstico oncológico.'
              ].sort()
            },
            {
              type: 'Rellenar',
              help: 'Complete con una palabra',
              text: 'Escriba la palabra que completa correctamente la frase.',
              textToComplete: 'La radioterapia clínica inició en el año _, cuando Emil Grubbé trató a una paciente con cáncer de mama usando radiación ionizante tras el descubrimiento de los rayos X.',
              validOptions: ['1896']
            }
          ]
          
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 6, name: 'Epidemiología del cáncer en el mundo y en Colombia',type: 'slides',redirect: '/detalles/7',timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
          contentBlocks: [
            { type: 'heading', text: 'Definiciones' },
            { type: 'heading', text: 'Incidencia Acumulada (IA)' },
            { type: 'paragraph', text: 'Cantidad de casos nuevos identificados de una enfermedad o condición por población en riesgo durante un período de tiempo específico.' },
            { type: 'paragraph', text: 'IA = N° de individuos que contraen la enfermedad en un periodo determinado / N° de individuos de la población al inicio del periodo libres de la enfermedad' },
            { type: 'heading', text: 'Prevalencia (P)' },
            { type: 'paragraph', text: 'Población que tiene una característica específica en un periodo de tiempo determinado. Puede expresarse como porcentaje o como número de casos por cada 10.000 o 100.000 personas.' },
            { type: 'paragraph', text: 'P = N° de personas en la muestra con características / N° total de personas en la muestra' },
            { type: 'paragraph', text: 'S. Tenney, S. W. Boktor, “Incidence,” en StatPearls. Treasure Island, FL: StatPearls Publishing, 2025. [En línea]. Disponible: https://www.ncbi.nlm.nih.gov/books/NBK430746/.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: definiciones y fórmulas epidemiológicas', alt: 'Incidencia acumulada y prevalencia con sus fórmulas', caption: 'Archivo sugerido: M4-03-01-definiciones-formulas.png' },
            { type: 'heading', text: 'Tasa de Mortalidad (TM)' },
            { type: 'paragraph', text: 'Número de muertes en un determinado grupo de personas en un determinado período de tiempo. La mortalidad puede informarse de personas que padecen una determinada enfermedad, viven en una zona del país o son de un determinado género, edad o grupo étnico.' },
            { type: 'paragraph', text: 'TM = N° de defunciones en un año y lugar / Población total × 1000' },
            { type: 'paragraph', text: 'S. Tenney, S. W. Boktor, “Incidence,” en StatPearls. Treasure Island, FL: StatPearls Publishing, 2025. [En línea]. Disponible: https://www.ncbi.nlm.nih.gov/books/NBK430746/.' },
            { type: 'heading', text: 'Estadísticas mundiales' },
            { type: 'paragraph', text: 'Para el año 2022, hubo' },
            { type: 'paragraph', text: '20.0 millones' },
            { type: 'paragraph', text: 'de casos nuevos de cáncer' },
            { type: 'paragraph', text: 'en el mundo entre mujeres y hombres' },
            { type: 'heading', text: 'Incidencia' },
            { type: 'list', items: ['África 5.9%', 'Américas 21.1%', 'Europa 22.4%', 'Oceanía 1.4%', 'Asia 49.2%', '20.0 million new cases'] },
            { type: 'heading', text: 'Mortalidad' },
            { type: 'list', items: ['África 7.8%', 'Américas 14.9%', 'Europa 20.4%', 'Oceanía 0.8%', 'Asia 56.1%', '9.7 million deaths'] },
            { type: 'paragraph', text: 'F. Bray, M. Laversanne, H. Sung et al., “Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries,” CA Cancer J. Clin., vol. 74, no. 3, pp. 229–263, 2024, doi: 10.3322/caac.21834.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: estadísticas mundiales', alt: 'Gráficas de incidencia y mortalidad mundial por región', caption: 'Archivo sugerido: M4-03-02-estadisticas-mundiales.png' },
            { type: 'paragraph', text: 'Los 3 cánceres más frecuentemente diagnosticados en hombres fueron, en primer lugar, el cáncer de próstata; en segundo lugar, el cáncer colorectal; y en tercer lugar, el cáncer de estómago. En mujeres, fueron el cáncer de mama, colorectal y de cuello uterino.' },
            { type: 'paragraph', text: 'F. Bray, M. Laversanne, H. Sung et al., “Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries,” CA Cancer J. Clin., vol. 74, no. 3, pp. 229–263, 2024, doi: 10.3322/caac.21834.' },
            { type: 'heading', text: 'En la figura se representan los cánceres más frecuentes en la población colombiana.' },
            { type: 'paragraph', text: 'El número de casos prevalentes en 5 años es de 303.656.' },
            { type: 'heading', text: 'Top 5 cánceres mas frecuentes' },
            { type: 'list', items: ['Hombres: Próstata 29.3%; Colorrectal 9.7%; Estómago 9.7%; Pulmón 7.4%; NHL 4%; Otros 39.9%.', 'Mujeres: Mama 27.7%; Colorecta 9.3%; Cérvix útero 7.4%; Tiroides 6.6%; Estómago 5.7%; Otros 43.3%.'] },
            { type: 'paragraph', text: 'F. Bray, M. Laversanne, H. Sung et al., “Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries,” CA Cancer J. Clin., vol. 74, no. 3, pp. 229–263, 2024, doi: 10.3322/caac.21834.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: cánceres más frecuentes en Colombia', alt: 'Gráficas de los cinco cánceres más frecuentes en hombres y mujeres', caption: 'Archivo sugerido: M4-03-03-canceres-colombia.png' },
            { type: 'paragraph', text: 'El número total de muertes por cáncer en el país fue de 56.719' },
            { type: 'paragraph', text: 'Los cánceres asociados al mayor número de muertes en hombres fueron el cáncer de próstata, estómago y pulmón, y en mujeres el cáncer de mama, colorectal y de estómago.' },
            { type: 'paragraph', text: 'En general y sin diferenciar por sexo, el cáncer más mortal fue el cáncer de estómago, seguido del cáncer de pulmón y el cáncer colorectal.' },
            { type: 'heading', text: 'Número de muertes por cáncer' },
            { type: 'list', items: ['27816 49%', '28903 51%'] },
            { type: 'paragraph', text: 'F. Bray, M. Laversanne, H. Sung et al., “Global cancer statistics 2022: GLOBOCAN estimates of incidence and mortality worldwide for 36 cancers in 185 countries,” CA Cancer J. Clin., vol. 74, no. 3, pp. 229–263, 2024, doi: 10.3322/caac.21834.' },
            { type: 'heading', text: 'Estadísticas en Colombia' },
            { type: 'list', items: ['117.620 casos nuevos', '56.719 muertes', 'Hombres: Casos nuevos 56.224; Riesgo acumulado 18.9%.', 'Mujeres: Casos nuevos 61.396; Riesgo acumulado 17.2%.'] },
            { type: 'paragraph', text: 'El riesgo acumulado de presentar cáncer antes de los 75 años para ambos sexos se estimó en 17.9%.' },
            { type: 'paragraph', text: 'https://gco.iarc.who.int/media/globocan/factsheets/populations/170-colombia-fact-sheet.pdf' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: resumen de Colombia', alt: 'Casos nuevos, muertes y riesgo acumulado en Colombia', caption: 'Archivo sugerido: M4-03-04-resumen-colombia.png' }
          ],
          finished: false,
          audio:'../../../assets/audios/Modulo3.m4a',
          slides: [
            'https://www.youtube.com/embed/tE2wAuOmBcs'
          ],
          rateToPass: 100,
          actualCalification: 0,
          cuestionaryTried: false,
          questionary: [
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál de las siguientes afirmaciones define mejor el concepto de "Incidencia" en epidemiología?',
              textoCorrecto: 'Este es el texto que debe aparecer cuando este bien la respuesta',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              answers: [
                'El número de personas que tienen una enfermedad en una población y momentos específicos',
                'La tasa de nuevos casos de una enfermedad que ocurren durante un período determinado en una población de riesgo',
                'El número de muertes que se registran en una población a lo largo de un año',
                'El porcentaje de la población que se estima desarrollará cáncer a lo largo de su vida'],
              corrects: 'La tasa de nuevos casos de una enfermedad que ocurren durante un período determinado en una población de riesgo'
            },
            {
              type: 'UnicaRespuesta',
              text: 'La "Prevalencia" se refiere al número de personas en una muestra con una característica específica dividido por el número total de personas en esa muestra. ¿Cómo puede expresarse este valor?',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              answers: [
                'Únicamente como un número de casos por cada 1.000 personas',
                'Solo como una fracción simple sin unidades',
                'Como un porcentaje o como el número de casos por cada 10.000 o 100.000 personas',
                'Siempre como el número total de individuos enfermos'],
              corrects: 'Como un porcentaje o como el número de casos por cada 10.000 o 100.000 personas'
            },
            {
              type: 'UnicaRespuesta',
              text: 'A nivel mundial, el cáncer de pulmón no solo es el más diagnosticado, sino también la principal causa de muerte por cáncer. ¿Qué tipo de cáncer le sigue en segundo lugar en términos de mortalidad?',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              answers: [
                'Cáncer de hígado',
                'Cáncer de mama',
                'Cáncer colorrectal',
                'Cáncer de estómago'],
              corrects: 'Cáncer colorrectal'
            },
            {
              type: 'UnicaRespuesta',
              text: 'Según los datos de Globocan 2022 para Colombia, ¿cuáles fueron los tres tipos de cáncer más frecuentemente diagnosticados en la población masculina?',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              answers: [
                'Próstata, pulmón y colorrectal',
                'Estómago, próstata y pulmón',
                'Próstata, colorrectal y estómago',
                'Pulmón, estómago y linfoma no Hodgkin'],
              corrects: 'Próstata, colorrectal y estómago'
            },
          ]
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 7, name: 'Fundamentos básicos de patología',type: 'slides',redirect: '/detalles/8', timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
          contentBlocks: [
            { type: 'heading', text: 'A. Generalidades de las neoplasias' },
            { type: 'paragraph', text: 'Las particularidades que comparten los cánceres se pueden listar de la siguiente manera:' },
            { type: 'heading', text: '1. El cáncer es un trastorno genético.' },
            { type: 'paragraph', text: 'Causado por mutaciones en el ADN, adquiridas espontáneamente o inducidas por factores ambientales. Pueden mostrar variaciones epigenéticas (variaciones en la forma de expresión). Estas variaciones genéticas y epigenéticas van a alterar la expresión de los genes claves (como los genes supresores tumorales, ej: p53, y los protooncogenes, ejemplo: Rb), que regulan los procesos celulares fundamentales de crecimiento y muerte celular.' },
            { type: 'paragraph', text: 'L. S. Robbins, S. R. Cotran, y V. Kumar, Patología estructural y funcional, 3ª ed. México: Interamericana, 1987.' },
            { type: 'heading', text: '2. Las alteraciones genéticas son hereditarias y se transmiten a las células hijas.' },
            { type: 'paragraph', text: 'Estas células hijas se denominarían clonas de la célula madre cancerígena original.' },
            { type: 'heading', text: '3. La acumulación de mutaciones da lugar a un conjunto de propiedades que se han denominado características distintivas del cáncer (ver apartado 4.B).' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: neoplasias y genética', alt: 'ADN, cromosomas y transmisión de alteraciones a células hijas', caption: 'Archivo sugerido: M4-04-01-neoplasias-genetica.png' },
            { type: 'paragraph', text: 'Una neoplasia significa “crecimiento nuevo”.' },
            { type: 'paragraph', text: 'Las células neoplásicas se replican de forma descontrolada sin los mecanismos reguladores del crecimiento celular normal. En el lenguaje médico, una neoplasia se denomina con frecuencia tumor.' },
            { type: 'paragraph', text: 'Existen neoplasias malignas y benignas.' },
            { type: 'list', items: ['CÉLULAS NORMALES', 'CÉLULAS CANCEROSAS'] },
            { type: 'paragraph', text: '“¿Qué es el cáncer?”, Instituto Nacional del Cáncer, 2022. [En línea]. Disponible: https://www.cancer.gov/espanol/cancer/naturaleza/que-es. [Accedido: 12-04-2025].' },
            { type: 'paragraph', text: 'Todos los tumores, están compuestos por:' },
            { type: 'list', items: ['1. El parénquima, que es el tejido funcional del órgano, va a determinar el comportamiento biológico del tumor y de este va a derivar el nombre del tumor.', '2. El estroma, que es el tejido de soporte estructural (tejido conjuntivo, vasos sanguíneos, etc.), va a ser fundamental para el crecimiento del tumor porque es el que va a dar el aporte sanguíneo y base para el crecimiento de las células del parénquima.'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: composición de las neoplasias', alt: 'Células normales y cancerosas, parénquima y estroma', caption: 'Archivo sugerido: M4-04-02-composicion-neoplasias.png' },
            { type: 'heading', text: 'Características de una neoplasia benigna:' },
            { type: 'paragraph', text: 'Se mantendrá localizado, no tiene potencial metastásico, tratado y curado con control local (cirugía o radioterapia).' },
            { type: 'paragraph', text: 'Existen tumores benignos localmente agresivos. Se denominan con el sufijo -oma añadido al tipo celular del que se origina el tumor.' },
            { type: 'heading', text: 'Características de una neoplasia maligna (cáncer):' },
            { type: 'paragraph', text: 'Capacidad de invasión y destrucción local, potencial metastásico.' },
            { type: 'paragraph', text: 'En el apartado 4.C se revisarán los subtipos histológicos más frecuentes.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: neoplasia benigna y maligna', alt: 'Comparación visual de neoplasia benigna y cáncer', caption: 'Archivo sugerido: M4-04-03-benigna-maligna.png' },
            { type: 'heading', text: 'B. Las características distintivas del cáncer' },
            { type: 'paragraph', text: 'Conocidos como “Hallmarks” del cáncer' },
            { type: 'paragraph', text: 'Grupo de habilidades que las células humanas adquieren cuando pasan de un estado normal a uno de crecimiento anormal, habilidades claves para que puedan formar tumores malignos.' },
            { type: 'list', items: ['Sostener una señal proliferativa', 'Evasión de supresor de crecimiento', 'Evitar la destrucción inmunológica', 'Permitir inmortalidad replicativa', 'Inflamación promovida por el tumor', 'Activar invasión y metástasis', 'Inducir la angiogénesis', 'Inestabilidad genómica y mutación', 'Resistir a la muerte celular', 'Desregulación energética celular', 'Características centrales del cáncer'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: características distintivas del cáncer', alt: 'Diagrama circular de los Hallmarks del cáncer', caption: 'Archivo sugerido: M4-04-04-hallmarks.png' },
            { type: 'heading', text: 'C. Subtipos histológicos más frecuentes' },
            { type: 'paragraph', text: 'Los tumores malignos reciben su nombre en función del parénquima o tejido donde se originó la célula cancerígena.' },
            { type: 'heading', text: 'Carcinomas:' },
            { type: 'paragraph', text: 'Originados en los epitelios, que son las capas de células que recubren los órganos huecos y las glándulas.' },
            { type: 'paragraph', text: 'Se pueden dividir según el patrón del crecimiento.' },
            { type: 'list', items: ['Patrón glandular → adenocarcinomas', 'Células escamosas → carcinomas epidermoides o escamocelulares'] },
            { type: 'paragraph', text: 'Cuando los tumores son mal diferenciados y no tienen un patrón específico, se denominan un carcinoma mal diferenciado.' },
            { type: 'list', items: ['Carcinoma in situ', 'Cáncer'] },
            { type: 'paragraph', text: 'https://www.cancer.gov/espanol/publicaciones/diccionarios/diccionario-cancer/def/carcinoma-in-situ' },
            { type: 'heading', text: 'Sarcomas:' },
            { type: 'paragraph', text: 'Originados en tejido mesenquimatoso (hueso, músculos, tendones, grasa, vasos linfáticos y sanguíneos y nervios). Se van a denominar según el tejido mesenquimatoso de origen. Ejemplo: un hueso → osteosarcoma, condrocitos (cartílago) → condrosarcoma.' },
            { type: 'heading', text: 'Linfomas / Leucemias:' },
            { type: 'paragraph', text: 'Originados de las células hematopoyéticas o tejido linfoide.' },
            { type: 'paragraph', text: 'https://my.clevelandclinic.org/health/diseases/21732-soft-tissue-sarcoma' },
            { type: 'paragraph', text: 'https://www.mayoclinic.org/es/diseases-conditions/lymphoma/symptoms-causes/syc-20352638' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: subtipos histológicos', alt: 'Carcinoma, sarcoma, linfoma y leucemia', caption: 'Archivo sugerido: M4-04-05-subtipos-histologicos.png' },
            { type: 'heading', text: 'Nomenclatura de los tumores' },
            { type: 'paragraph', text: 'Tomado de: Patología Humana de Robbins. 9na edición.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: tabla de nomenclatura de tumores', alt: 'Tabla de nombres de tumores benignos y malignos', caption: 'Archivo sugerido: M4-04-06-nomenclatura-tumores.png' }
          ],
          finished: false,
          audio:'../../../assets/audios/Modulo4.m4a',
          slides: [
            'https://www.youtube.com/embed/oQsa-XKhyms'
          ],
          rateToPass: 100,
          actualCalification: 0,
          cuestionaryTried: false,
          questionary: [
            {
              type: 'UnicaRespuesta',
              text: 'Según el texto, el cáncer es fundamentalmente un trastorno genético. ¿Cuál es la causa principal de este trastorno?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'El número total de personas que tienen una enfermedad a) Únicamente variaciones epigenéticas que alteran la expresión de genes',
                'Mutaciones en el ADN, que en su mayoría son adquiridas espontáneamente o inducidas por factores ambientales',
                'La replicación descontrolada del estroma tumoral',
                'Errores en la transmisión de información a las clonas de células madre'
              ],
              corrects: 'Mutaciones en el ADN, que en su mayoría son adquiridas espontáneamente o inducidas por factores ambientales',
              textoCorrecto: 'El cáncer es un trastorno genético "causado por mutaciones en el ADN que son, en su mayor parte, adquiridas espontáneamente o inducidas por factores ambientales". Aunque también pueden existir variaciones epigenéticas, la causa principal descrita son las mutaciones del ADN'
            },
            {
              type: 'UnicaRespuesta',
              text: 'Todos los tumores, tanto benignos como malignos, están compuestos por un parénquima y un estroma. ¿Cuál de estos componentes es el responsable de dar el soporte sanguíneo para el crecimiento del tumor?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'El parénquima, porque es el tejido funcional',
                'El estroma, porque es el que aporta el suministro sanguíneo',
                'Ambos por igual, ya que no pueden crecer el uno sin el otro',
                'Las células neoplásicas, que crean sus propios vasos sanguíneos sin necesidad del estroma'
              ],
              corrects: 'El estroma, porque es el que aporta el suministro sanguíneo',
              textoCorrecto: 'El estroma va a ser fundamental para el crecimiento del tumor porque es el que va a dar el aporte sanguíneo y base para el crecimiento de las células del parénquima'
            },
            {
              type: 'UnicaRespuesta',
              text: 'Utilizando la nomenclatura estándar, un tumor benigno originado en células epiteliales que forman patrones glandulares se denomina Adenoma.',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Falso',
                'Verdadero'
              ],
              corrects: 'Falso',
              textoCorrecto: 'Un adenoma es un tumor benigno (no canceroso). Los adenomas se originan en el tejido epitelial, el tejido que recubre los órganos y las glándulas'
            },
            {
              type: 'UnicaRespuesta',
              text: 'Los tumores malignos que se originan en los epitelios (capas de células que recubren órganos y glándulas) reciben un nombre específico. ¿Cuál es?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Sarcomas',
                'Leucemias',
                'Meningiomas',
                'Carcinomas',
              ],
              corrects: 'Carcinomas',
              textoCorrecto: 'El carcinoma de células escamosas de la piel es un tipo de cáncer que comienza como una proliferación de células en la piel.'
            },
            {
              type: 'UnicaRespuesta',
              text: 'Dentro de los carcinomas, cuando el tumor maligno crece formando un patrón glandular, se subclasifica como:',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Adenocarcinoma',
                'Osteosarcoma',
                'Carcinoma mal diferenciado',
                'Carcinoma epidermoide o escamocelular',
              ],
              corrects: 'Adenocarcinoma',
              textoCorrecto: 'Cáncer que se origina en las células glandulares (secretoras). Las células glandulares se encuentran en el tejido que recubre ciertos órganos internos. La mayoría de los cánceres de mama, páncreas, pulmón, próstata y colon son adenocarcinomas.'
            },
          ]
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 8, name: 'Generalidades del abordaje diagnóstico del cáncer',type: 'slides',redirect: '/detalles/9', timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
          contentBlocks: [
            { type: 'heading', text: 'A. DETECCIÓN TEMPRANA' },
            { type: 'paragraph', text: '“La respuesta adecuada de los médicos o profesionales de la salud a los síntomas que refiere la paciente, o a los signos clínicos identificados en un examen clínico”*.' },
            { type: 'heading', text: 'Tamización' },
            { type: 'paragraph', text: 'Aplicación de pruebas a personas asintomáticas con mayor riesgo. Debe estar dirigida a una población específica y utilizar pruebas con buena sensibilidad y especificidad. Debe garantizar seguimiento, diagnóstico y tratamiento*.' },
            { type: 'paragraph', text: 'En oncología, hay que tener en cuenta que los síntomas pueden ser inespecíficos y se requiere de una adecuada identificación de los signos y síntomas del paciente previo a un diagnóstico de cáncer.' },
            { type: 'paragraph', text: 'Fuente: Manual de Detección Temprana del Cáncer' },
            { type: 'heading', text: 'En Colombia existen programas de tamizaje organizados para algunos tipos de cáncer:' },
            { type: 'heading', text: 'Cáncer de cuello uterino:' },
            { type: 'list', items: ['Para mujeres de 25 a 29 años, se realiza una citología de cuello uterino cada 3 años.', 'Para mujeres de 30 a 65 años, se realizan pruebas de detección del ADN del virus del papiloma humano (VPH) cada 5 años.'] },
            { type: 'heading', text: 'Cáncer de mama:' },
            { type: 'paragraph', text: 'Tamización organizada con mamografía de dos proyecciones cada 2 años entre los 50 y 69 años.' },
            { type: 'heading', text: 'Cáncer de colon y recto:' },
            { type: 'paragraph', text: 'Para personas con riesgo de cáncer, se realiza una prueba de sangre oculta en heces cada 5 años y una colonoscopia cada 10 años, a partir de los 50 años.' },
            { type: 'heading', text: 'Cáncer de próstata:' },
            { type: 'paragraph', text: 'No hace parte del tamizaje organizado, pero se puede hacer una detección temprana mediante el antígeno prostático (PSA) y tacto rectal.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: detección y tamizaje', alt: 'Detección temprana y programas de tamizaje en Colombia', caption: 'Archivo sugerido: M4-05-01-deteccion-tamizaje.png' },
            { type: 'heading', text: 'B. DIAGNÓSTICO' },
            { type: 'paragraph', text: 'El definitivo se hace mediante una confirmación histopatológica realizada del tejido comprometido. Existen diferentes métodos para obtener muestras del tejido sospechoso e idealmente, esto debe ir acompañado de una correlación clínica e imagenológica.' },
            { type: 'heading', text: 'Biopsias del tejido tumoral' },
            { type: 'paragraph', text: 'Una biopsia es el procedimiento que consiste en extraer una muestra de tejido o células del cuerpo para analizarlas en un laboratorio*.' },
            { type: 'heading', text: 'TIPOS DE BIOPSIA' },
            { type: 'list', items: ['EXCISIONAL: Extracción total de la lesión en el momento de la intervención quirúrgica para el diagnóstica.', 'INCISIONAL: Extracción de una parte significativa de la lesión para evaluación histopatológica del tejido.'] },
            { type: 'heading', text: 'Biopsia por aspiración con aguja fina (BACAF)' },
            { type: 'paragraph', text: 'Consiste en la aspiración de células de una masa con una aguja fina, seguido de un examen citológico del material obtenido. Evita la cirugía para la toma de biopsias más grandes.' },
            { type: 'list', items: ['Transductor de la ecografía', 'Aguja de biopsia', 'Área donde se realiza la biopsia', 'Jeringa', 'Tomado de: American Cancer Society'] },
            { type: 'heading', text: 'Biopsia Trucut o biopsia con aguja gruesa' },
            { type: 'paragraph', text: 'Consiste en la utilización de una aguja hueca para extraer fragmentos de tejido sospechoso. Se logra evitar una cirugía y obtener mayor tejido que con una biopsia con aguja fina.' },
            { type: 'list', items: ['Lugar donde se inserta la aguja', 'Aguja gruesa', 'Área donde se realiza la biopsia', 'Tomado de: American Cancer Society'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: biopsias', alt: 'Biopsias excisional, incisional, BACAF y Trucut', caption: 'Archivo sugerido: M4-05-02-biopsias.png' },
            { type: 'heading', text: 'Citología (papanicolau)' },
            { type: 'paragraph', text: 'Útil en células que están vertidas en líquido o secreciones, proporciona una evaluación al microscopio de células. Es particularmente útil en la detección de lesiones premalignas y malignas de cáncer de cuello uterino.' },
            { type: 'paragraph', text: 'Ejemplo de citología de células de cuello uterino. Tomado de: Patología Humana de Robbins. 9na edición.' },
            { type: 'heading', text: 'Inmunohistoquímica (IHQ)' },
            { type: 'paragraph', text: 'La IHQ es un complemento a los estudios de histología. Es un estudio que utiliza anticuerpos para identificar la presencia de proteínas específicas en el tejido. Esto permite evaluar la presencia de marcadores presentes en algunos tipos específicos de cáncer.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: citología e inmunohistoquímica', alt: 'Ejemplos visuales de citología e IHQ', caption: 'Archivo sugerido: M4-05-03-citologia-ihq.png' },
            { type: 'heading', text: 'C. ESTADIFICACIÓN DEL CÁNCER' },
            { type: 'paragraph', text: 'La adecuada estadificación del cáncer es fundamental para que el médico pueda estratificar a los pacientes y decidir la mejor opción de tratamiento en función de esta. El Comité Conjunto Estadounidense sobre el Cáncer, conocido como AJCC por sus siglas en inglés, ha desarrollado un Manual de Estadificación del Cáncer AJCC.' },
            { type: 'list', items: ['AJCC Cancer Staging Manual', 'Eighth Edition'] },
            { type: 'heading', text: 'Sistema de estadificación TNM' },
            { type: 'paragraph', text: 'Es el sistema más utilizado para clasificar el cáncer, desarrollado por la AJCC junto con la UICC.' },
            { type: 'list', items: ['T (Tumor): Tamaño y extensión del tumor primario.', 'N (Nódulos): Afectación de ganglios linfáticos regionales.', 'M (Metástasis): Presencia o ausencia de metástasis a distancia.'] },
            { type: 'paragraph', text: 'Adicionalmente, en los últimos años, en algunos subsitios anatómicos se han ido complementando con otros factores pronósticos y predictivos basados en la evidencia.' },
            { type: 'paragraph', text: 'Es incorrecto hablar de estadio solo en función de alguno de los elementos del TNM; es necesario tener todos los elementos para una clasificación adecuada.' },
            { type: 'paragraph', text: 'Hoy en día existe un algoritmo de estadificación TNM para cánceres de casi todos los sitios anatómicos e histológicos, con la excepción principal de los cánceres pediátricos.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: sistema TNM', alt: 'Componentes y advertencias del sistema TNM', caption: 'Archivo sugerido: M4-05-04-tnm-general.png' },
            { type: 'heading', text: 'Ejemplo del TNM del cáncer de mama — T' },
            { type: 'list', items: ['T1 se define como un tumor de 20 mm o menos en su mayor dimensión. T1mi se define como un tumor de 1 mm o menos en su mayor diámetro (no ilustrado).', 'T1a se define como un tumor de más de 1 mm pero no más de 5 mm en su mayor dimensión;', 'T1b se define como un tumor de más de 5 mm pero no más de 10 mm en su mayor dimensión;', 'T1c se define como un tumor de más de 10 mm pero no más de 20 mm en su mayor dimensión.', 'T2 se define como un tumor de más de 20 mm pero no más de 50 mm en su mayor dimensión.', 'T3 se define como un tumor de más de 50 mm en su mayor dimensión.', 'T4 se define como un tumor de cualquier tamaño con extensión directa a la pared torácica o a la piel (úlcera o nódulos cutáneos).', '(a) T4a es extensión a la pared torácica. La adherencia o invasión del músculo pectoral NO es extensión a la pared torácica y no se clasifica como T4.', '(b) T4b, ilustrado aquí como nódulos cutáneos satélites, se define como edema (incluida la piel de naranja) de la piel o ulceración de la piel mamaria. Nódulos cutáneos satélites confinados en la misma mama.', 'Satellite nodule'] },
            { type: 'heading', text: 'Ejemplo del TNM del cáncer de mama — N' },
            { type: 'list', items: ['cN1 se define como metástasis en ganglios linfáticos axilares ipsilaterales móviles de nivel I, II.', 'N2a — Fixed/matted nodal mass.', 'cN2a se define como metástasis en ganglios linfáticos axilares ipsilaterales de nivel I, II fijados entre sí (enmarañados).', 'cN2b se define como metástasis solo en ganglios mamarios internos ipsilaterales detectados clínicamente y en ausencia de metástasis en ganglios linfáticos axilares de nivel I, II clínicamente evidente.', 'cN3a se define como metástasis en ganglio(s) linfático(s) infraclavicular(es) ipsilateral(es) (axilar de nivel III) con o sin afectación de ganglios linfáticos axilares de nivel I, II.', 'cN3b se define como metástasis en ganglio(s) linfático(s) mamarios internos ipsilaterales detectados clínicamente y ganglio(s) linfático(s) axilares clínicamente evidentes.', 'cN3c se define como metástasis en uno o más ganglios linfáticos supraclaviculares ipsilaterales con o sin afectación de los ganglios linfáticos axilares o mamarios internos.'] },
            { type: 'heading', text: 'Ejemplo del TNM del cáncer de mama — M' },
            { type: 'list', items: ['M0: Sin evidencia clínica ni radiográfica de metástasis a distancia.', 'cM1: Metástasis a distancia detectadas clínica y radiográficamente.'] },
            { type: 'heading', text: 'Puntos a tener en cuenta en la estadificación:' },
            { type: 'list', items: ['El sufijo “c”: Quiere decir que la estadificación se realizó mediante estudios clínicos (imágenes o examen físico). Ejemplo: cT3', 'El sufijo “p”: Quiere decir que la estadificación se realizó mediante un estudio de patología completo del tumor, en la mayoría de los casos la pieza quirúrgica. Ejemplo: pT3'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: TNM del cáncer de mama', alt: 'Diagramas T1 a T4, N1 a N3 y M', caption: 'Archivo sugerido: M4-05-05-tnm-mama.png' },
            { type: 'heading', text: 'D. EL ROL DE LAS IMÁGENES DIAGNÓSTICAS EN LA CLASIFICACIÓN DEL CÁNCER' },
            { type: 'heading', text: 'Ejemplo de recomendaciones de prueba de imagen para cáncer de mama no metastásico:' },
            { type: 'list', items: ['DIAGNÓSTICO', 'ESTUDIOS DE DIAGNÓSTICOS INICIALES', 'ESTADÍO CLÍNICO', 'Cáncer de mama invasivo no metastásico (M0)', 'Anamnesis y exploración física', 'Pruebas de imagen:', 'Mamografía bilateral diagnóstica', 'Ecografía según sea necesaria', 'RM de la mama (opcional), con consideración especial de los tumores mamográficamente ocultos', 'cT0, N+, M0', 'cT1–T3, ≥ cN0, M0'] },
            { type: 'heading', text: 'Ejemplo de recomendaciones de prueba de imagen para cáncer de mama metastásico:' },
            { type: 'list', items: ['Enfermedad recidivante / Estadio IV (M1)', 'ESTADIO CLÍNICO', 'ESTUDIOS DE DIAGNÓSTICOS INICIALES', 'Estadio IV (M1) o Recidiva', 'Pruebas de imagen para estadificación sistémica:', 'TC de diagnóstico de tórax ± contraste', 'TC de diagnóstico abdominal ± pélvico con contraste o RM con contraste', 'RM cerebral con contraste si se sospechan síntomas del SNC', 'RM de columna con contraste si existe dolor de espalda o síntomas de compresión de la médula', 'Gammagrafía ósea o TEP/TC con fluoruro de sodio** (categoría 2B)', 'TEP-FDG/TC* (opcional)', 'Radiografías de huesos sintomáticos y de huesos largos y de carga que hayan presentado anomalías en la gammagrafía ósea'] },
            { type: 'paragraph', text: 'Tomado y modificado de Cáncer de mama NCCN en Español Versión 2.2022, 20/12/21 © 2021 National Comprehensive Cancer Network® (NCCN®).' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: imágenes diagnósticas', alt: 'Recomendaciones para cáncer de mama no metastásico y metastásico', caption: 'Archivo sugerido: M4-05-06-imagenes-diagnosticas.png' }
          ],
          finished: false,
          audio:'../../../assets/audios/Modulo5.m4a',
          slides: [
            'https://www.youtube.com/embed/Oijv-d1OjWA'
          ],
          questionary: [
            {
              type: 'Drag',
              text: 'Relacione correctamente (concepto - definición)',
              help: 'Relacione cada término con su definición.',
              drags: [
                { id: 'A', term: 'Detección temprana', definition: 'Respuesta adecuada del personal de salud ante signos o síntomas clínicos referidos.' },
                { id: 'B', term: 'Tamización', definition: ' Prueba aplicada a personas asintomáticas con riesgo, con seguimiento diagnóstico.' },
                { id: 'C', term: 'Confirmación histopatológica', definition: 'Diagnóstico definitivo basado en el análisis microscópico del tejido comprometido.' },
                { id: 'D', term: 'Imágenes diagnósticas', definition: 'Método complementario que permite determinar localización, extensión y estadío tumoral.' }
              ],
              corrects: 'Uso terapéutico de rayos X por Emil Grubbé en 1896'
            },
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál de las siguientes opciones corresponde a un método diagnóstico utilizado para obtener tejido tumoral sin necesidad de cirugía mayor?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Citología exfoliativa',
                'Biopsia por aspiración con aguja fina (BACAF)',
                'Inmunohistoquímica (IHQ)',
                'Tomografía por emisión de positrones (PET)'
              ],
              corrects: 'Biopsia por aspiración con aguja fina (BACAF)'
            },
            {
              type: 'Rellenar',
              help: 'Complete con una palabra',
              text: 'Escriba la palabra que completa correctamente la frase.',
              textToComplete: 'La _ es una prueba diagnóstica que analiza proteínas específicas en tejidos para caracterizar ciertos tipos de cáncer.',
              validOptions: ['inmunohistoquímica', 'inmunohistoquimica']
            },
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál de las siguientes combinaciones edad-prueba corresponde a un programa de tamización organizado en Colombia?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Mamografía cada año entre los 30 y 45 años',
                'Citología cervical anual en mujeres mayores de 40 años',
                'ADN del VPH cada 5 años entre los 30 y 65 años',
                'PSA y tacto rectal como tamización obligatoria en hombres mayores de 50 años'
              ],
              corrects: 'ADN del VPH cada 5 años entre los 30 y 65 años'
            },
            {
              type: 'VerdaderoFalso',
              help: 'Verdadero o falso',
              text: 'Indique si las siguientes afirmaciones son verdaderas (V) o falsas (F).',
              answers: [
                'La estadificación TNM puede hacerse sólo con uno de los tres componentes si los otros no están disponibles.',
                'El uso de imágenes diagnósticas puede contribuir tanto a la estadificación clínica como a la planificación del tratamiento.',
                'El estadio IV siempre implica enfermedad localizada.',
                'El sistema TNM fue desarrollado por la AJCC en colaboración con la UICC.'
              ],
              validOptions: ['false', 'true', 'false', 'true']
            },
          ]
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 9, name: 'Generalidades del tratamiento del cáncer',type: 'slides',redirect: '/detalles/10', timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
          contentBlocks: [
            { type: 'heading', text: 'TRATAMIENTOS SISTÉMICOS' },
            { type: 'paragraph', text: 'Dependerá de la histología y del estadio. Se pueden dividir en dos grandes grupos:' },
            { type: 'list', items: ['Quimioterapia', 'Hormonoterapia', 'Inmunoterapia', 'Terapia dirigida', 'Terapia metabólica'] },
            { type: 'heading', text: 'TRATAMIENTOS LOCALES' },
            { type: 'list', items: ['Cirugía', 'Radioterapia', 'Fuente: https://app.biorender.com'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: modalidades de tratamiento', alt: 'Tratamientos sistémicos y locales', caption: 'Archivo sugerido: M4-06-01-modalidades-tratamiento.png' },
            { type: 'heading', text: 'A. CIRUGÍA' },
            { type: 'paragraph', text: 'Es el tratamiento de elección en los cánceres localizados diagnosticados en estadios tempranos, en los cuáles se considera que la resección del tumor se hará de forma completa, de lo contrario, realizarla puede sumarle toxicidad al paciente dado que para lograr la curación del tumor el paciente deberá recibir otros tratamientos adicionales.' },
            { type: 'paragraph', text: 'Algunos ejemplos son:' },
            { type: 'paragraph', text: 'La cirugía radical consiste en la extirpación del tumor primario y también puede incluir una disección de los ganglios linfáticos, lo que se conoce como linfadenectomía.' },
            { type: 'paragraph', text: 'Una vez realizada la cirugía es fundamental obtener la pieza quirúrgica.' },
            { type: 'paragraph', text: 'Existen esquemas de tratamiento para los cuales lo ideal es combinar el tratamiento con otras modalidades como la quimioterapia y la radioterapia.' },
            { type: 'paragraph', text: 'La temporalidad de los tratamientos, antes o después de la cirugía, se denominan manejo neoadyuvante y adyuvante, respectivamente.' },
            { type: 'list', items: ['Antes', 'Cirugía', 'Después', 'Tratamiento Neoadyuvante', 'Tratamiento Adyuvante', 'Fuente: https://app.biorender.com'] },
            { type: 'heading', text: 'Elementos claves de la patología quirúrgica' },
            { type: 'list', items: ['La histología del tumor: carcinoma, sarcoma, linfoma, etc', 'El tamaño real del tumor', 'Morfología celular y arquitectura: necrosis, invasión, etc', 'El grado tumoral: dependiente del grado de diferenciación celular', 'La invasión perineural', 'El estado de los márgenes', 'El grado de profundidad', 'La extensión extracapsular en los ganglios', 'A Corte de un carcinoma ductal infiltrante de mama, B imagen microscópica del carcinoma de mama. Tomado de: Patología Humana de Robbins. 10a edición.'] },
            { type: 'paragraph', text: 'En caso de no lograrse resecar la enteridad del tumor, el patólogo reportará el estado de los márgenes esto es fundamental para definir tratamientos complementarios como la radioterapia posoperatoria a dosis altas.' },
            { type: 'list', items: ['Tumor Margin', 'Positive Surgical Margin', 'Close Surgical Margin', 'Negative Surgical Margin'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: cirugía y patología', alt: 'Cirugía radical, temporalidad, pieza quirúrgica y márgenes', caption: 'Archivo sugerido: M4-06-02-cirugia-patologia.png' },
            { type: 'heading', text: 'B. RADIOTERAPIA' },
            { type: 'paragraph', text: 'Es una técnica terapéutica que emplea radiaciones ionizantes para tratar principalmente el cáncer; en algunos casos también se utiliza para afecciones benignas.' },
            { type: 'paragraph', text: 'Su aplicación se basa en dirigir de manera precisa una dosis determinada de radiación sobre tumores definidos dentro de un volumen específico. Como resultado, se puede lograr la eliminación del tumor, lo que podría traducirse en la curación del cáncer, una mejora en la calidad de vida o el alivio y control de los síntomas.' },
            { type: 'paragraph', text: 'https://www.iaea.org/es/newscenter/news/que-es-la-radioterapia' },
            { type: 'paragraph', text: 'Aproximadamente el 60% de las personas con diagnóstico de cáncer requerirán la radioterapia como parte de su tratamiento. Considerando el incremento proyectado en la incidencia del cáncer, se estima que para el año 2035 unos 73.684 pacientes en Colombia necesitarán tratamiento con radioterapia:' },
            { type: 'list', items: ['Estimación de pacientes con tratamiento de radioterapia en Colombia', '2025: 56.760', '2035: 73.684', 'Pacientes (miles)', 'Año', 'Fuente: elaboración propia. Basado en los datos de Gamboa et al. https://doi.org/10.1016/j.adro.2021.100771'] },
            { type: 'paragraph', text: 'A pesar de la alta demanda de este tipo de terapia, su acceso en el país es restringido, concentrándose principalmente en zonas urbanas y capitales departamentales.' },
            { type: 'list', items: ['https://dirac.iaea.org/Data/CountriesLight', 'Tomado de: Caicedo et al. IJROBP.2021'] },
            { type: 'paragraph', text: 'El momento de la radioterapia dependerá del esquema de tratamiento seleccionado. Sin embargo, se puede realizar en diferentes momentos de la enfermedad, dependiendo de si el paciente será operado o no y de la intención del tratamiento.' },
            { type: 'list', items: ['Neoadyuvancia', 'Adyuvancia', 'Manejo exclusivo', 'Oligometastasis', 'Metastásico'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: radioterapia en Colombia', alt: 'Demanda, acceso y temporalidad de la radioterapia', caption: 'Archivo sugerido: M4-06-03-radioterapia-colombia.png' },
            { type: 'heading', text: 'Existen dos grandes técnicas de radioterapia.' },
            { type: 'paragraph', text: 'La teleterapia se realiza mediante el uso de máquinas especiales que son capaces de generar radiación ionizante ya sea por desintegración de algún radio isótopo (Ejemplo: máquinas de cobalto o Gamma Knife), por la aceleración de electrones (ejemplo: aceleradores lineales) o por la aceleración y generación de otras partículas cargadas (ejemplo: protones)' },
            { type: 'list', items: ['Co 60', 'Gamma Knife', 'Linac', 'Protones', 'https://seor.es/wp-content/uploads/2020/05/Capitulo_V_Mirada_Pasado.pdf'] },
            { type: 'paragraph', text: 'La palabra braquiterapia es derivada del griego ‘Brachy’ que significa a corta distancia. En braquiterapia se coloca una fuente de radiación dentro o en contacto directo con el paciente. Según la fuente radiactiva y la tasa de dosis, se clasifica en braquiterapia de alta y baja tasa. Esta modalidad del tratamiento se usa principalmente para el manejo de malignidades ginecológicas y para el cáncer de próstata. Aunque menos disponibles en el país, se pueden utilizar en cabeza y cuello y la braquiterapia epiescleral para el tratamiento del melanoma ocular.' },
            { type: 'list', items: ['Aplicador de placa', 'Tumor', 'Pupila', 'https://www.mayoclinic.org/tests-procedures/brachytherapy/about/pac-20385159'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: técnicas de radioterapia', alt: 'Teleterapia y braquiterapia', caption: 'Archivo sugerido: M4-06-04-tecnicas-radioterapia.png' },
            { type: 'heading', text: 'Mecanismo de acción de la radioterapia' },
            { type: 'paragraph', text: 'El objetivo celular de la radioterapia es el ADN el cual contiene la información genética de las células. Los genes que son transcritos en proteínas, pueden alterarse con mutaciones o cambios epigenéticos en su expresión.' },
            { type: 'paragraph', text: 'La radioterapia puede causar distintos tipos de muerte celular por los daños en el ADN.' },
            { type: 'paragraph', text: 'Imagen modificada de Cox & Ang. Radiation Oncology: Rationale, Technique, Results 7th edition.' },
            { type: 'paragraph', text: 'La acción indirecta se produce por los daños del ADN secundarios a los radicales libres en el agua producidos por la radiación, se estima que en la radioterapia entregada en forma de fraccionamiento convencional, el 70% de la muerte celular del cáncer se hace por este mecanismo.' },
            { type: 'paragraph', text: 'Por otro lado, está la acción directa mecanismo en el cual se genera una ruptura de doble cadena del ADN.' },
            { type: 'list', items: ['INDIRECT ACTION', 'Acción indirecta', 'DIRECT ACTION', 'Acción directa', '2 nm', '4 nm'] },
            { type: 'paragraph', text: 'Las células son más radiosensibles a la radioterapia según el momento del ciclo celular en el que se encuentren.' },
            { type: 'paragraph', text: 'El ciclo celular consta de cuatro fases:' },
            { type: 'list', items: ['G1, se sintetizan enzimas necesarias para la replicación del ADN.', 'S, ocurre la síntesis de ADN.', 'G2, se produce ARN y proteínas.', 'M, ocurre la mitosis y se generan células hijas.', 'Las células en fase G2/M2 son las más radiosensibles, mientras que las células en fase S tardía son las radioresistentes. Esto se debe a los mecanismos de reparación y el estado de los cromosomas en cada fase.', 'Cyclin B cdk1', 'Cyclin D cdk4/6', 'Cyclin A cdk2', 'Cyclin E cdk2'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: radiobiología', alt: 'Daño del ADN, acción directa e indirecta y ciclo celular', caption: 'Archivo sugerido: M4-06-05-radiobiologia.png' },
            { type: 'heading', text: 'C. TERAPIA SISTÉMICA' },
            { type: 'paragraph', text: 'Se basa en el uso de medicamentos que generan una muerte celular y tratan de controlar la enfermedad en todo el cuerpo.' },
            { type: 'paragraph', text: 'Por ejemplo: la quimioterapia, los agentes hormonales, la inmunoterapia, los agentes dirigidos y los conjugados anticuerpo-fármaco (ADC, por sus siglas en inglés) son diferentes formas de terapia sistémica contra el cáncer.' },
            { type: 'paragraph', text: 'La terapia sistémica hace parte fundamental del manejo oncológico.' },
            { type: 'list', items: ['Puede ayudar a controlar la enfermedad micrometastásica (o sea, la enfermedad invisible en el cuerpo).', 'Ayudar a reducir la carga tumoral antes de un tratamiento curativo (ejemplo: en cáncer gástrico antes de la cirugía).', 'Puede actuar como radiosensibilizante como tratamiento concomitante con la radioterapia (ejemplo: el cáncer de cuello uterino y el cáncer de cabeza y cuello).'] },
            { type: 'heading', text: 'Uso clínico de la quimioterapia' },
            { type: 'list', items: ['A. Neoadyuvante: Reduce tamaño tumoral para permitir cirugía → ‘Hacer operable lo inoperable’. Trata micrometástasis tempranas.', 'B. Adyuvante: Reduce riesgo de recaída tras cirugía. Selección basada en factores pronósticos y biomarcadores (ej. Oncotype DX en mama, PD-L1 en pulmón).', 'C. Paliativo: En enfermedad metastásica. Controla síntomas, mejora calidad de vida, y en algunos casos puede prolongar supervivencia.'] },
            { type: 'heading', text: 'Mecanismos de acción de la quimioterapia' },
            { type: 'paragraph', text: 'Está dada por su momento de acción en relación con el ciclo celular. Los fármacos actúan de distintas maneras según la fase:' },
            { type: 'list', items: ['Específicos de fase: solo efectivos en una fase concreta (ej. citarabina - fase S)', 'Específicos de ciclo: activos cuando la célula se divide (ej. doxorrubicina)', 'No específicos de ciclo: efectivos incluso en células en reposo (ej. carmustina)', 'Microtubule inhibitors: Paclitaxel, Docetaxel, Eribulin', 'Topoisomerase II inhibitor: Etoposide', 'Antitumour antibiotics: Bleomycin', 'Topoisomerase I inhibitor: Topotecan', 'Hydroxyurea', 'Vinca alkaloids: Vinblastine, Vincristine, Vinorelbine', 'Enzymes: Asparaginase', 'Antimetabolite', 'Purine analogue: Fludarabine', 'Pyrimidine analogue: Fluorouracil, Cytarabine, Gemcitabine', 'Folic acid analogue: Methotrexate', 'Cell cycle specific agents: Chlorambucil, Cyclophosphamide, Melphalan, Platinum compounds, Cisplatin, Carboplatin, Doxorubicin', 'Cell cycle non-specific agents: Carmustine, Lomustine', 'Roy D, Ahmed S. Principles of systemic anticancer therapy (SACT). Surgery (Oxford). 2024 Mar;42(3):123-8. doi:10.1016/j.mpsur.2023.12.015'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: quimioterapia', alt: 'Uso clínico y mecanismos de acción de la quimioterapia', caption: 'Archivo sugerido: M4-06-06-quimioterapia.png' },
            { type: 'heading', text: 'D. TERAPIA METABÓLICA' },
            { type: 'paragraph', text: 'También conocidos como tratamientos dirigidos, donde se utilizan radiofármacos que se orientan a tumores concretos, como el tiroideo, los linfomas o las metástasis óseas, y administran radiación a las lesiones tumorales como parte de la estrategia terapéutica para curar, mitigar o controlar la enfermedad. Puede aplicarse de forma selectiva a determinadas zonas afectadas o a todo el cuerpo.' },
            { type: 'paragraph', text: 'https://www.iaea.org/es/temas/terapia-con-radionucleidos' },
            { type: 'heading', text: 'Uso clínico' },
            { type: 'paragraph', text: 'Implica el uso de pequeñas moléculas, péptidos y/o anticuerpos como portadores de radionúclidos terapéuticos. Los radionúclidos más adecuados para el tratamiento emiten radiación ionizante sin tener que penetrar profundamente en los tejidos. Los radiofármacos se diseñan para explotar procesos metabólicos específicos o biomarcadores sobreexpresados en células enfermas. Están compuestos por un isótopo radiactivo emisor (radionúclido), una molécula portadora que se dirige a órganos o tejidos específicos y un conector que garantiza un enlace estable entre ambos.' },
            { type: 'list', items: ['Radionúclido', 'Linker', 'Molécula transportadora', 'Emite partículas alfa y beta', 'Péptido u otro elemento que garantiza el transporte al objetivo', 'https://www.iaea.org/es/temas/radiofarmacos-terapeuticos'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: terapia metabólica', alt: 'Composición y uso clínico de radiofármacos terapéuticos', caption: 'Archivo sugerido: M4-06-07-terapia-metabolica.png' }
          ],
          finished: false,
          audio:'../../../assets/audios/Modulo6.m4a',
          slides: [
            'https://www.youtube.com/embed/vUH9P0Z_gYA'
          ],
          questionary: [
            {
              type: 'UnicaRespuesta',
              text: 'En oncología, los tratamientos se pueden administrar en diferentes momentos con relación a una cirugía. ¿Cómo se denomina el tratamiento que se realiza después del procedimiento quirúrgico?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Neoadyuvante',
                'Radical',
                'Adyuvante',
                'Carcinoma epidermoide o escamocelular',
              ],
              corrects: 'Adyuvante',
              textoCorrecto: 'La temporalidad de los tratamientos que se administran posterior a la cirugía se denomina manejo adyuvante. Un ejemplo de su uso es para reducir el riesgo de recaída tras la resección del tumor.'
            },
            {
              type: 'UnicaRespuesta',
              text: 'La radioterapia utiliza radiaciones ionizantes para tratar el cáncer. ¿Cuál es el principal mecanismo de daño celular en la radioterapia convencional?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'La acción directa, donde la radiación rompe la doble cadena de ADN',
                'La acción indirecta, causada por los radicales libres generados en el agua de las células',
                'La inhibición de las ciclinas en la fase G1 del ciclo celular',
                'La destrucción de la membrana celular por efecto térmico',
              ],
              corrects: 'La acción indirecta, causada por los radicales libres generados en el agua de las células',
              textoCorrecto: 'Se estima que aproximadamente el 70% de la muerte celular en la radioterapia con fraccionamiento convencional ocurre por acción indirecta, que es el daño al ADN secundario a los radicales libres producidos por la interacción de la radiación con el agua. El objetivo celular final de ambos mecanismos, directo e indirecto, es el ADN..'
            },
            {
              type: 'UnicaRespuesta',
              text: 'La radiosensibilidad de las células tumorales varía según la fase del ciclo celular en la que se encuentren. ¿En qué fase son más radiosensibles?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'En la fase S tardía, cuando se sintetiza el ADN',
                'En la fase G1, cuando se sintetizan las enzimas',
                'En las fases G2 y M',
                'Son igualmente sensibles en todas las fases',
              ],
              corrects: 'En las fases G2 y M',
              textoCorrecto: 'Las células son más vulnerables a la radiación en las fases G2 y M, mientras que son más resistentes en la fase S tardía. Esta diferencia se debe a los mecanismos de reparación celular y al estado de los cromosomas en cada fase.'
            },
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál es el principio fundamental de la terapia metabólica con radiofármacos?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Utilizar fármacos que detienen el metabolismo de la célula cancerosa',
                'Administrar isótopos que causan toxicidad aguda como náuseas y alopecia',
                'Combinar quimioterapia con radioterapia externa para potenciar su efecto',
                'Usar radiofármacos que se dirigen a tumores concretos para administrarles radiación de forma selectiva',
              ],
              corrects: 'Usar radiofármacos que se dirigen a tumores concretos para administrarles radiación de forma selectiva',
              textoCorrecto: 'Los radiofármacos se diseñan para explotar procesos metabólicos específicos de las células enfermas. Están compuestos por un isótopo radiactivo, una molécula portadora y un conector, lo que les permite transportar dosis de radiación directamente a los tumores y sus metástasis, evitando afectar a los tejidos sanos.'
            },
            {
              type: 'UnicaRespuesta',
              text: '¿En qué escenario se considera la cirugía como el tratamiento de elección por regla general?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'En cánceres localizados y diagnosticados en estadios tempranos',
                'En todos los tipos de cáncer, sin importar el estadio',
                'Únicamente cuando se combina con quimioterapia',
                'En pacientes con enfermedad metastásica para controlar los síntomas',
              ],
              corrects: 'En cánceres localizados y diagnosticados en estadios tempranos',
              textoCorrecto: 'La cirugía es la opción preferente cuando se anticipa que la resección del tumor puede ser completa. Se debe realizar siempre que el cirujano considere que esto es posible, ya que de lo contrario podría añadir toxicidad innecesaria al paciente.'
            },
          ]
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 10, name: 'Tratamiento del cáncer por subsitio',type: 'submodule',redirect: '/detalles/11', timeLoading: 3, timeFinished: 12,
          text: '<p>Este subcapítulo aborda las estrategias terapéuticas específicas según el tipo y localización del cáncer, considerando las características clínicas, histológicas y de estadificación que guían la elección del tratamiento más adecuado para cada subsitio anatómico.</p>',
          contentBlocks: [
            { type: 'heading', text: 'Tratamiento adaptado al subsitio' },
            { type: 'paragraph', text: 'La conducta se define con base en el órgano de origen, la histología, el grado, el estadio, la resecabilidad, la biología tumoral y el estado general del paciente.' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: mapa de subsitios oncológicos', alt: 'Espacio para los subsitios anatómicos', caption: 'Archivo sugerido: M4-07-tratamiento-por-subsitio.png' }
          ],
          finished: false,
          slides: [
            'https://www.canva.com/design/DAGu5SW1LOM/aVY_HZVSTVcQzNwF5Gw4Zg/view?embed'
          ],
          questionary: [
            {
              type: 'Drag',
              text: 'Relacione cada tipo de tumor con la característica básica de su manejo según el subsitio.',
              help: 'Pregunta de opción múltiple con única respuesta correcta',
              drags: [
                { id: 'A', term: 'Gliomas de bajo grado', definition: 'Suelen manejarse con cirugía cuando son resecables; la radioterapia queda reservada para factores pronósticos adversos o irresección.' },
                { id: 'B', term: 'Cáncer de pulmón de célula no pequeña en estadios tempranos', definition: 'Se maneja preferiblemente con cirugía si es resecable; si no lo es, la alternativa es SBRT.' },
                { id: 'C', term: 'Cáncer de mama temprano (I-IIA)', definition: 'El manejo incluye cirugía conservadora o mastectomía + radioterapia adyuvante y hormonoterapia según biología tumoral.' },
                { id: 'D', term: 'Cáncer de recto avanzado (T3/T4 o de alto riesgo)', definition: 'Se trata con esquemas de quimio-radioterapia neoadyuvante, seguidos de cirugía o vigilancia estricta según respuesta.' }
              ],
              corrects: 'Uso terapéutico de rayos X por Emil Grubbé en 1896'
            },
            {
              type: 'UnicaRespuesta',
              text: 'En cáncer de mama temprano, ¿cuál de las siguientes opciones forma parte del manejo estándar cuando el tumor es cN0?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Radioterapia corporal estereotáctica (SBRT)',
                'Cirugía + ganglio centinela, seguida de radioterapia a la mama',
                'QT + RT definitiva sin cirugía',
                'Mastectomía obligatoria en todos los casos',
              ],
              corrects: 'Cirugía + ganglio centinela, seguida de radioterapia a la mama',
            },
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál de las siguientes afirmaciones describe mejor el manejo de gliomas de alto grado?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Se manejan solo con observación posterior a la resección tumoral.',
                'Su tratamiento definitivo suele incluir radioterapia hipofraccionada ± quimioterapia oral.',
                'No son candidatos a cirugía en ningún caso.',
                'El tratamiento estándar es únicamente quimioterapia sistémica.',
              ],
              corrects: 'Su tratamiento definitivo suele incluir radioterapia hipofraccionada ± quimioterapia oral.',
            },
            {
              type: 'MultipleRespuesta',
              help: 'Respecto al tratamiento por subsitio, seleccione todas las afirmaciones verdaderas:',
              text: 'Selección múltiple - elija las afirmaciones correctas (puede haber más de una)',
              answers: [
                'En cáncer de pulmón no pequeño, los tumores no resecables en estadios tempranos pueden tratarse con SBRT.',
                'En cáncer de cuello uterino temprano, sin factores adversos, la conducta puede ser solo observación tras cirugía.',
                'El cáncer de canal anal T1N0 siempre se maneja con quimio-radioterapia.',
                'En el cáncer de esófago, la enfermedad localmente avanzada puede requerir QT + RT como manejo neoadyuvante o definitivo.',
                'En tumores de recto T1 bajo riesgo, la única opción es quimio-radioterapia.'
              ],
              validOptions: [
                'En cáncer de pulmón no pequeño, los tumores no resecables en estadios tempranos pueden tratarse con SBRT.',
                'En cáncer de cuello uterino temprano, sin factores adversos, la conducta puede ser solo observación tras cirugía.',
                'En el cáncer de esófago, la enfermedad localmente avanzada puede requerir QT + RT como manejo neoadyuvante o definitivo.'
              ].sort()
            }
          ],
          childrens: [
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Sistema nervioso central',type: 'slides', timeLoading: 1, timeFinished: 1,
              text: '<p>Transcripción visual completa del algoritmo mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Sistema Nervioso Central (SNC)' },
                { type: 'heading', text: 'Gliomas de bajo grado' },
                { type: 'list', items: ['Tumor maligno de SNC', 'Bajo grado', 'Tumor resecable + paciente en buen estado general', 'Resección quirúrgica', 'Resección quirúrgica completa', 'R0*', 'Pacientes con factores pronósticos adversos para recurrencia', 'Adyuvancia con radioterapia +/- quimioterapia oral', 'Observación', 'Tumor irresecable o paciente en mal estado en general', 'Tratamiento definitivo con radioterapia esquema hipofraccionado +/- quimioterapia oral'] },
                { type: 'heading', text: 'Gliomas de alto grado' },
                { type: 'list', items: ['Tumor maligno de SNC', 'Alto grado', 'Tumor resecable + paciente en buen estado general', 'Resección quirúrgica', 'Adyuvancia con radioterapia +/- quimioterapia oral', 'Tumor irresecable o paciente en mal estado en general', 'Tratamiento definitivo con radioterapia esquema hipofraccionado +/- quimioterapia oral'] },
                { type: 'paragraph', text: '*R0: resección quirúrgica completa' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: sistema nervioso central', alt: 'Algoritmos completos de gliomas de bajo y alto grado', caption: 'Archivo sugerido: M4-07-01-snc.png' }
              ],
              finished: false,
              slides: [
                'https://www.youtube.com/embed/EKwNkAMWLSw?si=gXLkLx8C4CodKZRe'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Cabeza y cuello',type: 'slides', timeLoading: 1, timeFinished: 1,
              text: '<p>Transcripción visual completa de los cinco diagramas mostrados en el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Cabeza y Cuello — Cavidad nasal + senos paranasales' },
                { type: 'list', items: ['Para Nasal Sinus', 'Nasal Cavity', 'Oral Cavity', 'Tongue', 'Epiglottis', 'Larynx', 'Glottis', 'Sub Glottis', 'Nasopharynx', 'Oropharynx', 'Hypopharynx', 'Pharynx', 'Seno maxilar', 'T1-4a: Cirugía', 'RT adyuvante:', 'T1T2N0: CAQ, PNI, LVI o márgen + T3, T4a, N0 N+', 'Cavidad nasal + Etmoidal', 'T1T2: Cirugía (preferida) o RT definida', 'T3-T4, N+: Cirugía (Preferida) o QRT definitiva', 'RT adyuvante: mayor de T2'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cavidad nasal y senos paranasales', alt: 'Rutas de tratamiento para seno maxilar y cavidad nasal-etmoidal', caption: 'Archivo sugerido: M4-07-02-01-cavidad-nasal-senos.png' },
                { type: 'heading', text: 'Faringe' },
                { type: 'list', items: ['Nasofaringe', 'Tratamiento', 'T1N0: Radioterapia definitiva', 'T2-T4, N+: QRT definitiva', 'Orofaringe', 'Base de la lengua', 'Pilares y fosa amigdalina', 'Paladar blando', 'T1-T2/N0-N1: Radioterapia definitiva o TORS', 'T3+ o N2+: QRT definitiva', 'Hipofaringe', 'Candidatos a cirugía de preservación de laringe (cirugía conservadora) (la mayoría T1, N0 y algunos T2, N0)', 'Cáncer avanzado que requiere (o es candidato) faringectomía con laringectomía total', 'T1-3, N0-3', 'T4a, N0-3', 'Enfermedad ganglionar no resecable o No apto para cirugía'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: faringe', alt: 'Rutas terapéuticas de nasofaringe, orofaringe e hipofaringe', caption: 'Archivo sugerido: M4-07-02-02-faringe.png' },
                { type: 'heading', text: 'Laringe' },
                { type: 'list', items: ['Subglotis', 'Glotis', 'Supraglotis', 'Cuerdas vocales falsas', 'Aritenoides', 'Epiglotis', 'Tratamiento', 'Estadio I-II: Radioterapia definitiva', 'Estadio III-IV: Laringectomía', '→ RT adyuvante o QRT'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: laringe', alt: 'Subsitios de laringe y tratamiento por estadio', caption: 'Archivo sugerido: M4-07-02-03-laringe.png' },
                { type: 'heading', text: 'Glándulas salivales' },
                { type: 'list', items: ['Tratamiento', 'Tratamiento de elección = Cirugía', 'Rol RT', 'Criterios de Adyuvancia:', 'Carcinoma Adenoide Quístico', 'Tumores de alto grado', 'Márgenes positivos', 'Invasión perineural', 'Metástasis en los ganglios linfáticos', 'Invasión linfática o vascular', 'Tumor T3-T4'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: glándulas salivales', alt: 'Criterios de adyuvancia en glándulas salivales', caption: 'Archivo sugerido: M4-07-02-04-glandulas-salivales.png' },
                { type: 'heading', text: 'Cavidad oral' },
                { type: 'list', items: ['Tratamiento', 'Tratamiento de elección = Cirugía', 'Rol RT', 'Criterios de Adyuvancia:', 'Características patológicas adversas:', 'Extensión extraganglionar', 'Márgenes positivos', 'Márgenes cercanos', 'pT3 o pT4 primario', 'Enfermedad ganglionar pN2 o pN3', 'Enfermedad ganglionar en niveles IV o V', 'Invasión perineural, invasión vascular e invasión linfática', 'Labios', 'Mucosa bucal', 'Carillo alveolar', 'Trígono retromolar', 'Piso de la boca', 'Paladar duro', '⅔ ant de la lengua'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cavidad oral', alt: 'Subsitios de cavidad oral y criterios de adyuvancia', caption: 'Archivo sugerido: M4-07-02-05-cavidad-oral.png' }
              ],
              finished: false,
              slides: [
                'https://www.youtube.com/embed/86DdDEPGNhg?si=Oqyc8QknThgjg8Cj'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Pulmón',type: 'slides', timeLoading: 1, timeFinished: 1,
              text: '<p>Transcripción visual completa del algoritmo mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Tórax' },
                { type: 'heading', text: 'Cáncer de pulmón — De célula no pequeña' },
                { type: 'heading', text: 'Estadios tempranos' },
                { type: 'list', items: ['Resecables:', 'Cirugía seguida de quimioterapia', 'No resecables:', 'Radioterapia corporal estereotáctica (SBRT)'] },
                { type: 'heading', text: 'Estadios localmente avanzados' },
                { type: 'list', items: ['Resecables:', 'Quimioterapia o inmunoterapia neoadyuvante + Cirugía', 'No resecables:', 'Quimioterapia + Radioterapia, seguido de inmunoterapia de consolidación'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cáncer de pulmón', alt: 'Algoritmo por estadio y resecabilidad', caption: 'Archivo sugerido: M4-07-03-pulmon.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Pulmon.m4a',
              slides: [
                'https://www.youtube.com/embed/wmMTKUjjXeU?si=QN25CL8vdBvqgjqL'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Mama',type: 'slides', timeLoading: 1, timeFinished: 1,
              text: '<p>Transcripción visual completa de los dos algoritmos mostrados en el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Tórax — Cáncer de mama' },
                { type: 'heading', text: 'Estadios tempranos (I-IIA)' },
                { type: 'list', items: ['cN0', 'Mala relación seno-tumor / cN1 / HER2+ / Triple negativo', 'QT neoadyuvante', 'Cuadrantectomía + estadificación axilar con ganglio centinela', 'o vaciamiento axilar', 'Radioterapia adyuvante a la mama (WBRT)', 'Hormonoterapia según biología tumoral'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cáncer de mama temprano', alt: 'Algoritmo de mama I-IIA', caption: 'Archivo sugerido: M4-07-04-01-mama-temprano.png' },
                { type: 'heading', text: 'Estadios localmente avanzados (IIB-IIIC)' },
                { type: 'list', items: ['Quimioterapia neoadyuvante', 'Mastectomía con vaciamiento axilar', 'Radioterapia adyuvante a la reja costal + fosa supraclavicular ± axila (según criterio médico)', 'Hormonoterapia según biología tumoral'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cáncer de mama localmente avanzado', alt: 'Algoritmo de mama IIB-IIIC', caption: 'Archivo sugerido: M4-07-04-02-mama-localmente-avanzado.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Mama.m4a',
              slides: [
                'https://www.youtube.com/embed/v4F1ZxoFmhM?si=K6iJOV4g6pmtC923'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Gastrointestinales',type: 'slides', timeLoading: 1, timeFinished: 1,
              text: '<p>Transcripción visual completa del algoritmo de cáncer de recto mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Gastrointestinales — Cáncer de recto' },
                { type: 'list', items: ['Estadificación RM / TAC', 'Ubicación del tumor', 'Recto alto/medio/bajo', 'Estatus del MMR', 'CRM / EMVI / MRF Afectado'] },
                { type: 'heading', text: 'Estadios tempranos' },
                { type: 'list', items: ['T1 + Bajo riesgo', 'Incisión mesorectal total (TME)', 'T1 + Alto riesgo', 'TME + RT adyuvante', 'T2', 'TME', 'T2 Recto bajo', 'RT + QT (Observación estricta)'] },
                { type: 'heading', text: 'Estadio T (T3 y T4)' },
                { type: 'list', items: ['Tumores de recto bajo con intento de preservar el órgano', 'QT+RT - QT de consolidación, Observa estricta “Watch and Wait”', 'Estadio T (+)', 'Tumores T3 sin riesgo alto', 'QT sola (TME) o QT+RT (TME)'] },
                { type: 'heading', text: 'Tumores de alto riesgo' },
                { type: 'list', items: ['T4, EMVI+, Ganglios mesorectales, ganglios laterales pélvicos, fascia mesorectal (MRF) o riesgo de márgenes comprometidos', '“Terapia Neoadyuvante Total”', 'QT+RT seguido de QT (TME)', 'QT seguido de QT+RT (TME)'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: tumores gastrointestinales', alt: 'Algoritmo completo de cáncer de recto', caption: 'Archivo sugerido: M4-07-05-gastrointestinales.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Recto.m4a',
              slides: [
                'https://www.youtube.com/embed/Lo_I5Xw_H48?si=4DZWOIEu8_RM1jtS'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Cuello uterino',type: 'slides', timeLoading: 1, timeFinished: 12,
              text: '<p>Transcripción visual completa del algoritmo mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Ginecológicos — Cáncer de cuello uterino' },
                { type: 'heading', text: 'Estadios tempranos = I al IB2' },
                { type: 'list', items: ['Cirugía', 'Sin factores adversos en la patología (Observación)', 'Factores de riesgo en la patología', 'Intermedios', 'Radioterapia pélvica adyuvante', 'Altos', 'Radioterapia pélvica adyuvante + Quimioterapia concomitante'] },
                { type: 'heading', text: 'Estadios localmente avanzados >= IB3' },
                { type: 'list', items: ['Quimioterapia', 'Radioterapia pélvica definitiva', '+', 'Refuerzo Braquiterapia'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: cuello uterino', alt: 'Algoritmo completo de tratamiento del cuello uterino', caption: 'Archivo sugerido: M4-07-06-cuello-uterino.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Gineco CCU.m4a',
              slides: [
                'https://www.youtube.com/embed/Sb_DJ__LPf4?si=uhiPFPNsKu_JuQQE'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Endometrio',type: 'slides', timeLoading: 1, timeFinished: 12,
              text: '<p>Transcripción visual completa del algoritmo mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Ginecológicos — Cáncer de endometrio' },
                { type: 'list', items: ['Cirugía', 'Estadificación por grupos de riesgo para la adyuvancia', 'Bajo riesgo', 'Observación', 'Riesgo intermedio', 'Braquiterapia', 'Riesgo intermedio alto', 'Radioterapia pélvica adyuvante', 'Riesgo alto', 'Quimioterapia y radioterapia pélvica adyuvante +/- braquiterapia'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: endometrio', alt: 'Algoritmo de adyuvancia por grupos de riesgo', caption: 'Archivo sugerido: M4-07-07-endometrio.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Gineco Endometrio.m4a',
              slides: [
                'https://www.youtube.com/embed/8Rzf62mDg3w?si=12zyvzXhH3lj9Cdn'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Pélvicos - Próstata',type: 'slides', timeLoading: 3, timeFinished: 12,
              text: '<p>Transcripción visual completa del algoritmo mostrado durante todo el video.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Pélvicos — Cáncer de próstata' },
                { type: 'paragraph', text: 'Clasificación por grupos de riesgo pronósticos' },
                { type: 'heading', text: 'Bajo riesgo' },
                { type: 'list', items: ['Vigilancia activa', 'o', 'Cirugía (Prostatectomía radical + linfadenectomía)', 'o', 'Radioterapia (Braquiterapia, Radiocirugía, RT externa)'] },
                { type: 'heading', text: 'Riesgo intermedio' },
                { type: 'list', items: ['(+) 6 meses de bloqueo hormonal', 'Cirugía (Prostatectomía radical + linfadenectomía)', 'o', 'Radioterapia (Braquiterapia, Radiocirugía, RT externa)'] },
                { type: 'heading', text: 'Riesgo alto' },
                { type: 'list', items: ['(+) 2 años de bloqueo hormonal', 'Cirugía (Prostatectomía radical + linfadenectomía)', 'o', 'Radioterapia (Braquiterapia, Radiocirugía, RT externa)'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: próstata', alt: 'Algoritmo por grupos de riesgo pronóstico', caption: 'Archivo sugerido: M4-07-08-prostata.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Prostata.m4a',
              slides: [
                'https://www.youtube.com/embed/elxqE82Ln_g?si=XV0jBY3jKzMmf0jL'
              ]
            },
            {
              numModulo: 4,
              color: '#4176b5',
              id: 11, name: 'Sarcomas',type: 'slides', timeLoading: 3, timeFinished: 12,
              text: '<p>Transcripción visual de los tres estados del video; las cajas superiores del primer diagrama que quedan fuera del encuadre se documentan como pendientes.</p>',
              contentBlocks: [
                { type: 'heading', text: 'Sarcomas — primer algoritmo' },
                { type: 'list', items: ['Considerar RT neoadyuvante en histologías de alto riesgo de recaída locorregional*', 'Cirugía', 'Primera recaída locorregional ****', 'Observación', 'RT “neoadyuvante” si no la ha recibido previamente', 'RT neoadyuvante', 'Cirugía', 'QMT neoadyuvante en histologías quimiosensibles de alto riesgo de recaída a distancia **', '* Liposarcoma bien diferenciado', '** Liposarcoma desdiferenciado de grados 1 y 2', '** Leiomiosarcoma', '** Liposarcoma desdiferenciado de grados 2 y 3', '** Sarcoma sinovial', '** Tumor maligno de la vaina neural periférica', '*** Definir resecabilidad (R0-R1)', 'Focalidad de la recaída', 'Estado funcional (ECOG)', 'Tiempo de 1ª recaída', 'Diferenciación de la recaída', 'Adaptado de: https://www.revistacancercol.org/index.php/cancer/article/download/372/969/13474'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: sarcomas retroperitoneales', alt: 'Primer algoritmo de sarcomas', caption: 'Archivo sugerido: M4-07-09-01-retroperitoneales.png' },
                { type: 'heading', text: 'Sarcomas de tejidos blandos — grado 1' },
                { type: 'list', items: ['≤ 5 cm o sin factores de riesgo', '> 5 cm o con factores de riesgo', 'R0 resecable', 'Cirugía', 'RT neoadyuvante', 'Resección R1', 'Considerar RT si no la recibió previamente', 'Considerar RIO si recibió RT preoperatoria y es R1 planeado', 'En caso de haber recibido RT preoperatoria', 'Resección R0', 'Si es > 5 cm, la RT es opcional si no se realizó preoperatoriamente', 'Seguimiento'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: sarcomas de tejidos blandos grado 1', alt: 'Algoritmo según tamaño, riesgo y margen', caption: 'Archivo sugerido: M4-07-09-02-tejidos-blandos-grado1.png' },
                { type: 'heading', text: 'Evaluación del riesgo por Sarculator' },
                { type: 'list', items: ['Riesgo alto (Pr-OS 10Y < 60%)', 'RT +/- QMT opcional', 'Riesgo bajo/intermedio (Pr-OS 10Y > 60%)', 'RT', 'Cirugía', 'Resección R1', 'Considerar RT si no la recibió previamente', 'Considerar RIO si recibió RT preoperatoria y es R1 planeado', 'Riesgo alto (Pr-OS 10Y < 60%)', 'Considerar QMT si no la recibió preoperatoriamente', 'Resección R0', 'RT si no se administró preoperatoriamente', 'Seguimiento', 'Adaptado de: https://www.revistacancercol.org/index.php/cancer/article/download/971/970/13475'] },
                { type: 'image', placeholderLabel: 'Imagen pendiente: Sarculator', alt: 'Algoritmo Sarculator y márgenes R0/R1', caption: 'Archivo sugerido: M4-07-09-03-sarculator.png' }
              ],
              finished: false,
              audio:'../../../assets/audios/Sarcomas retroperitoneales.m4a',
              slides: [
                'https://www.youtube.com/embed/Ul3xISn2EoA?si=UzHF0DzIgf7M9xxt'
              ]
            }
          ]
        },
        {
          numModulo: 4,
          color: '#4176b5',
          id: 11, name: 'Urgencias oncológicas',type: 'slides',redirect: '/detalles/12', timeLoading: 3, timeFinished: 12,
          text: '<p>Transcripción visual completa de las diapositivas del video, conservada en el orden en que aparece.</p>',
          contentBlocks: [
            { type: 'heading', text: 'Urgencias oncológicas' },
            { type: 'list', items: ['08', 'EMERGENCY ROOM', 'Oncóloga Radioterápica'] },
            { type: 'paragraph', text: 'En el manejo del cáncer, existen situaciones críticas que demandan una intervención inmediata para preservar la vida o la función neurológica del paciente: las conocemos como urgencias oncológicas' },
            { type: 'image', placeholderLabel: 'Imagen pendiente: portada de urgencias oncológicas', alt: 'Portada y definición de urgencias oncológicas', caption: 'Archivo sugerido: M4-08-01-portada.png' },
            { type: 'heading', text: 'Compresión medular' },
            { type: 'list', items: ['RMN de columna total para el diagnóstico', 'Tto inicial: Corticosteroides (Dexametasona)', '¿Candidato a cirugía?', 'Sí', 'Cirugía de descompresión', 'RT posoperatoria', 'No', 'RT urgente'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: compresión medular', alt: 'Algoritmo de compresión medular', caption: 'Archivo sugerido: M4-08-02-compresion-medular.png' },
            { type: 'heading', text: 'Metástasis óseas' },
            { type: 'list', items: ['Pacientes con metástasis óseas complicadas:', 'Fractura patológica', 'De compresión medular', 'Dolor', '¿Paciente con riesgo de fractura?', 'Sí', 'Cx de fijación profiláctica', 'RT de consolidación', 'No', 'RT paliativa'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: metástasis óseas', alt: 'Algoritmo de metástasis óseas complicadas', caption: 'Archivo sugerido: M4-08-03-metastasis-oseas.png' },
            { type: 'heading', text: 'Síndrome de vena cava superior' },
            { type: 'list', items: ['Compromiso severo', 'Obstrucción de vía aérea', 'Compromiso neurológico', 'Inestabilidad hemodinámica', 'Stent', 'Estable hemodinámicamente', 'Biopsia', 'Estudios', 'Tratamiento dirigido', 'QT', 'RT'] },
            { type: 'image', placeholderLabel: 'Imagen pendiente: síndrome de vena cava superior', alt: 'Algoritmo del síndrome de vena cava superior', caption: 'Archivo sugerido: M4-08-04-vena-cava-superior.png' },
            { type: 'paragraph', text: 'UNIVERSIDAD NACIONAL DE COLOMBIA' }
          ],
          finished: false,
          slides: [
            'https://www.youtube.com/embed/QlSpFUPWlPs'
          ],
          questionary: [
            {
              type: 'UnicaRespuesta',
              text: '¿Cuál es el tratamiento inicial más importante ante la sospecha de síndrome de compresión medular?',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Analgésicos simples',
                'Corticosteroides (como dexametasona)',
                'Cirugía inmediata en todos los casos',
                'Radioterapia hipofraccionada sin diagnóstico previo',
              ],
              corrects: 'Corticosteroides (como dexametasona)',
            },
            {
              type: 'UnicaRespuesta',
              text: 'En un paciente con metástasis óseas y alto riesgo de fractura, la conducta inicial más adecuada es:',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Radioterapia paliativa únicamente',
                'Cirugía de fijación profiláctica',
                'Quimioterapia sistémica',
                'Observación clínica',
              ],
              corrects: 'Cirugía de fijación profiláctica',
            },
            {
              type: 'UnicaRespuesta',
              text: 'En pacientes con síndrome de vena cava superior con compromiso severo (obstrucción de vía aérea, inestabilidad hemodinámica), el manejo prioritario es:',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'Biopsia antes de cualquier intervención',
                'Iniciar quimioterapia inmediatamente',
                'Colocación urgente de un stent',
                'Radioterapia holocraneal',
              ],
              corrects: 'Colocación urgente de un stent',
            },
            {
              type: 'UnicaRespuesta',
              text: 'En un paciente con metástasis cerebrales de número limitado y buen estado funcional, la modalidad de radioterapia preferida para preservar la función cognitiva es:',
              help: 'Selección múltiple con única respuesta correcta',
              answers: [
                'WBRT (radioterapia cerebral total)',
                'Cirugía + WBRT obligatoria',
                'SRS (radiocirugía estereotáctica)',
                'Quimioterapia sola',
              ],
              corrects: 'SRS (radiocirugía estereotáctica)',
            }
          ]
        },
      ] 
    }
