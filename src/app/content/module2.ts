import { Module } from "../interfaces/modules.interface"


export const modulo2: Module = {
    id: 0,
    name: 'Retos éticos para Físicos Médicos en el cuidado de la salud',
    titleNavbar: 'Capítulo 2: Retos éticos para Físicos Médicos en el cuidado de la salud',
    color: '#fec72a',
    image: '../../../assets/images/Modulo1/Introduccion.jpg',
    imageSummary: '../../../assets/images/ResumenModulo2.jpeg',
    text: '<p>El ejercicio de la <strong>física médica</strong> en el cuidado de la salud no solo exige conocimientos técnicos y científicos, sino también una profunda comprensión de los <strong>retos éticos</strong> que acompañan cada decisión clínica. En un entorno donde la seguridad del paciente, la calidad de los procedimientos y el trabajo interdisciplinario son fundamentales, el físico médico debe actuar con <strong>responsabilidad, criterio profesional y sensibilidad humana</strong>. Este capítulo invita a reflexionar sobre la importancia de reconocer que detrás de cada protocolo, equipo o cálculo, hay personas cuyas vidas y bienestar dependen de una práctica ética, rigurosa y comprometida.</p> <p>A lo largo de este capítulo se abordarán situaciones en las que los principios de <em>beneficencia, no maleficencia, autonomía y justicia</em> cobran un papel esencial en la labor del físico médico. Además, se explorará cómo enfrentar dilemas relacionados con la confidencialidad, la toma de decisiones, la comunicación con otros profesionales y la responsabilidad frente al uso seguro de las radiaciones y las tecnologías médicas. Más que un complemento teórico, la ética constituye una guía práctica para desempeñarse con integridad dentro del entorno clínico y fortalecer una atención centrada en el paciente.</p>',
    childrens: [
        {
            id: 0,
            numModulo: 2,
            name: 'Introducción',
            type: 'slides',
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'E-book | Guía de adaptación al entorno clínico - UNAL - Maestría en Física Médica' },
                { type: 'heading', content: 'Índice | Capítulo 2' },
                { type: 'text', content: '<ol><li>Introducción</li><li>La ética en el cuidado de la salud</li><li>Responsabilidades y roles del Físico Médico Clínico</li><li>Conducta profesional</li><li>La ética en la investigación</li><li>La ética en la educación</li><li>Dilemas éticos</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: introducción a los retos éticos (M2-01-introduccion-etica.png)', alt: 'Imagen complementaria sobre la introducción a los retos éticos', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Introducción | Capítulo 2 | 01' },
                { type: 'text', content: '<p>Como Físicos Médicos Clínicos, somos parte integral del equipo de salud y estamos directamente implicados en los resultados de la atención al paciente, por lo que compartimos la responsabilidad de la calidad global de la misma.</p><p>Los principios que exploraremos no son un conjunto de leyes rígidas, sino estándares de conducta ética que ofrecen un marco de referencia para guiar nuestras acciones y decisiones respecto a los pacientes, colegas y el público en general.</p>' },
                { type: 'text', content: '<p>La obligación ética principal es que el bienestar del paciente sea nuestra máxima responsabilidad profesional. Este principio debe situarse por encima de otros intereses.</p><p>Analizaremos los principios fundamentales de la bioética, los valores que sustentan nuestro sistema de protección radiológica y exploraremos, a través de escenarios prácticos, los dilemas y retos más comunes en nuestra profesión para fortalecer nuestro juicio ético.</p>' },
                { type: 'heading', content: 'La Importancia de la formación en Ética' },
                { type: 'text', content: '<ol><li>Responsabilidad de Todos</li><li>Enseñanza Específica y Práctica</li><li>Formación Continua</li><li>Un Marco de Aprendizaje</li></ol>' },
                { type: 'callout', content: 'La formación en ética nos empodera para pasar de simplemente saber qué hacer a comprender por qué y cómo se debe hacer de la manera más justa y humana posible.' }
            ],
            text: '<p><strong>Introducción | Capítulo 2 | 01</strong></p>',
            finished: false,
            timeLoading: 3, timeFinished: 5,
            slides: [
                'https://www.youtube.com/embed/FJkS-u_5I7E'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'La ética en el cuidado de la salud',
            type: 'slides',
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'La ética en el campo de la salud | Capítulo 2 | 02' },
                { type: 'text', content: '<p>La ética es la disciplina filosófica que estudia el bien y el mal y sus relaciones con la moral y el comportamiento humano.</p><p>La ética debe guiar las buenas actuaciones, buscando siempre lo más adecuado y correcto.</p><p>Esto no es necesariamente lo que manda la ley o la norma, sino aquello que obtenga el mejor resultado de manera útil y eficiente.</p>' },
                { type: 'callout', content: '<strong>Aristóteles:</strong> “Lo correcto debe ir encaminado a un objetivo adecuado: el bien”.' },
                { type: 'text', content: '<p>Los procedimientos médicos con radiaciones ionizantes deben proporcionar un beneficio neto positivo, considerando su eficacia y eficiencia, así como valorar los beneficios y los riesgos.</p><p>Si la optimización debe ser lo razonable, la justificación debe ser lo racional y lo ético.</p>' },
                { type: 'heading', content: '¿Por qué es importante la ética en la Física Médica?' },
                { type: 'text', content: '<p>Los físicos médicos trabajan en un entorno clínico para garantizar el uso seguro, eficaz y de calidad de la radiación con fines médicos.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: principios éticos en salud (M2-02-etica-cuidado-salud.png)', alt: 'Imagen complementaria sobre principios éticos en salud', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Ética profesional' },
                { type: 'text', content: '<p><strong>IAEA HUMAN HEALTH SERIES No. 25:</strong> Roles and Responsibilities, and Education and Training Requirements for Clinically Qualified Medical Physicists.</p><p><strong>CÓDIGO BIOÉTICO DE LA SOCIEDAD ESPAÑOLA DE FÍSICA MÉDICA PARA EL CUIDADO DEL PACIENTE Y LA PRÁCTICA PROFESIONAL.</strong></p><p><strong>MEDICAL PHYSICS:</strong> Code of ethics for the American Association of Physicists in Medicine (Revised): Report of Task Group 109.</p><p><strong>ICRP Publication 138:</strong> Ethical Foundations of the System of Radiological Protection.</p><p>La ética profesional se refiere a los principios y normas que guían el comportamiento de los individuos en el ejercicio de su profesión.</p><p>Estos principios son fundamentales para fomentar la responsabilidad, la integridad y el respeto en el entorno laboral.</p>' },
                { type: 'heading', content: 'Publicaciones 78 y 157' },
                { type: 'text', content: '<p><strong>IAEA — Guidelines on Professional Ethics for Medical Physicists — TRAINING COURSE SERIES 78.</strong></p><p>La Publicación 78 tiene como objetivo proporcionar a los físicos médicos una visión general de los principios básicos y las aplicaciones de la ética profesional.</p><p><strong>ICRP Publication 157 — Ethics in Radiological Protection for Patients in Diagnosis and Treatment.</strong></p><p>La publicación 157 de la ICRP crea un lenguaje común entre la bioética y la protección radiológica, combinando valores complementarios como dignidad y autonomía, o justicia y solidaridad, en un marco unificado.</p>' },
                { type: 'heading', content: 'Principios éticos' },
                { type: 'text', content: '<p><strong>Beneficencia / no maleficencia.</strong> Equilibrio entre beneficios y riesgos. Principio de Justificación, asegurando que cualquier procedimiento con radiación haga más bien que mal.</p><p><strong>Prudencia / Precaución.</strong> Principio de Optimización (ALARA). Es apropiado tomar medidas para evitar daños graves incluso si existe cierta incertidumbre relacionada con el riesgo de daño.</p><p><strong>Justicia / Solidaridad.</strong> Eficiencia y sostenibilidad del sistema de salud a través de relaciones interpersonales de reconocimiento, reciprocidad y apoyo.</p><p><strong>Dignidad / Autonomía.</strong> Buscar y respetar el consentimiento libre e informado de los pacientes.</p><p><strong>Rendición de cuentas / Honestidad.</strong> Compromiso personal e institucional para fomentar una comprensión precisa de los pacientes en cuanto a su condición médica y las opciones de diagnóstico y/o tratamiento.</p><p><strong>Inclusión / Empatía.</strong> Involucrar activamente al paciente y a las partes interesadas (como la familia) en el proceso de toma de decisiones sobre su diagnóstico o tratamiento.</p>' },
                { type: 'callout', content: 'UNIVERSIDAD NACIONAL DE COLOMBIA' }
            ],
            text: '<p><strong>La ética en el campo de la salud | Capítulo 2 | 02</strong></p>',
            finished: false,
            timeLoading: 3, timeFinished: 5,
            slides: [
                'https://www.youtube.com/embed/oSO6arc8czc'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'Responsabilidades y roles del Físico Médico',
            type: 'slides',
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'Responsabilidades y roles del Físico Médico | Capítulo 2 | 03' },
                { type: 'text', content: '<p>Deben ejercer un juicio autónomo no solo en asuntos técnicos y científicos, sino también en las dinámicas éticas de su entorno.</p><p>Es fundamental que estén preparados y equipados para identificar y deliberar sobre los aspectos éticos relevantes en todas sus actividades.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: responsabilidades del Físico Médico (M2-03-responsabilidades-roles.png)', alt: 'Imagen complementaria sobre responsabilidades y roles', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Principios fundamentales de la ética en la atención sanitaria | Capítulo 2 | 03' },
                { type: 'heading', content: 'BENEFICENCIA Y NO MALEFICENCIA' },
                { type: 'text', content: '<p>La ética nos pide hacer el bien y evitar el daño, pero lo que una persona considera "bueno" puede ser muy diferente para otra.</p><p>La solución es conversar abiertamente. El equipo médico debe explicar con la mejor información disponible qué se puede esperar de cada opción, y el paciente debe expresar qué es lo más importante para él.</p>' },
                { type: 'heading', content: 'PRUDENCIA Y PRECAUCIÓN' },
                { type: 'text', content: '<p>Significa actuar con el máximo cuidado y precaución antes de usar algo nuevo en el campo de la salud.</p><p>La ética exige que cualquier nuevo tratamiento o tecnología sea probado cuidadosamente en estudios para entender a fondo qué tan bien funciona y qué peligros podría tener. La idea es seguir de cerca sus resultados para que, al final, el equipo médico, el paramédico y el paciente puedan decidir juntos si los beneficios realmente superan los riesgos.</p>' },
                { type: 'heading', content: 'JUSTICIA' },
                { type: 'text', content: '<p>La ética médica establece los valores y principios que guían la práctica profesional, y la justicia es la forma en que esos valores se aplican para garantizar equidad y acceso en la atención en salud.</p><p>La ética ofrece criterios morales para orientar las acciones y el objetivo es que todos tengan la misma oportunidad, porque la salud es un derecho básico.</p>' },
                { type: 'heading', content: 'AUTONOMÍA Y DIGNIDAD' },
                { type: 'text', content: '<p>Respetar la autonomía es reconocer que cada persona es la dueña de su propio cuerpo y tiene el derecho de tomar sus propias decisiones sobre su salud.</p><p>La herramienta principal para esto es el consentimiento informado, donde nos aseguramos de que la persona entienda todo antes de aceptar o rechazar un procedimiento. Tratamos al paciente como la persona más importante en el proceso, no como un caso más, respetando sus valores y creencias personales.</p>' },
                { type: 'heading', content: 'RENDICIÓN DE CUENTAS' },
                { type: 'text', content: '<p>Significa que los profesionales y las instituciones de salud deben responder por sus acciones y la calidad de su trabajo.</p><ul><li>La rendición de cuentas es la obligación de ser transparente, de poder explicar por qué se tomó una decisión y cuáles fueron sus consecuencias.</li><li>La responsabilidad es la consecuencia legal si no se actúa con el cuidado debido por parte de todos los profesionales en torno al bienestar del paciente, entre ellos el Físico Médico.</li></ul>' },
                { type: 'heading', content: 'HONESTIDAD Y TRANSPARENCIA' },
                { type: 'text', content: '<p>Significa actuar siempre con la verdad y sin ocultar información.</p><p>La transparencia en la clínica es la práctica de actuar con claridad, honestidad y rendición de cuentas frente a pacientes, familias y sociedad, fortaleciendo la confianza y la calidad en la atención.</p>' },
                { type: 'heading', content: 'INCLUSIÓN' },
                { type: 'text', content: '<p>Es el compromiso significativo con los demás y la valoración de las necesidades, los desafíos y los valores para obtener resultados mutuamente aceptables.</p><p>Cuando hablamos de inclusión en la clínica, nos referimos a un valor ético y organizacional que busca garantizar que todas las personas reciban atención en salud con respeto y equidad, sin importar sus diferencias.</p>' }
            ],
            text: '<p>Deben ejercer un juicio autónomo no solo en asuntos técnicos y científicos, sino también en las dinámicas éticas de su entorno.</p><p>Es fundamental que estén preparados y equipados para identificar y deliberar sobre los aspectos éticos relevantes en todas sus actividades.</p>',
            finished: false,
            timeLoading: 3, timeFinished: 5,
            slides: [
                'https://www.youtube.com/embed/NXuF38fpiP0'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'Conducta profesional',
            type: 'slides',
            redirect: '/detalles/6',
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'Conducta profesional | Capítulo 2' },
                { type: 'text', content: '<p>La conducta profesional es el conjunto de estándares éticos, legales y de comportamiento que guían nuestra práctica diaria.</p><p>No se trata solo de seguir reglas.</p><p><strong>El objetivo es conformar un cuerpo de profesionales que actúe siempre con los más altos estándares.</strong></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: conducta profesional (M2-04-conducta-profesional.png)', alt: 'Imagen complementaria sobre conducta profesional', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'El respeto como valor central' },
                { type: 'text', content: '<p>El respeto es la base sobre la cual se construyen todas nuestras interacciones éticas; no es un principio pasivo, sino una acción constante que se manifiesta en nuestro comportamiento hacia nuestros pacientes, colegas y el público en general.</p><p><strong>El respeto es un valor central en la Física Médica.</strong></p>' },
                { type: 'text', content: '<p><strong>La responsabilidad primordial del profesional es con el paciente.</strong></p><p>Esta responsabilidad se extiende al público y a la institución, respetando sus políticas y promoviendo un ambiente de respeto mutuo.</p>' },
                { type: 'heading', content: 'Respeto al paciente y su familia' },
                { type: 'text', content: '<p>Este respeto materializa los valores de dignidad y autonomía.</p><p>Va más allá de la cortesía; es reconocer al paciente como un socio activo en su propio cuidado. Se caracteriza por:</p><ul><li>Escuchar activamente</li><li>Comunicación clara y honesta</li><li>Toma de decisiones compartidas</li></ul>' },
                { type: 'heading', content: 'Respeto a los colegas y otros profesionales' },
                { type: 'text', content: '<p>Este respeto significa reconocer la dignidad y el valor profesional del otro, mantener una comunicación constructiva y trabajar de manera colaborativa, siempre con el objetivo común de brindar la mejor atención al paciente.</p><p>El código de principios de respeto entre colegas se basa en:</p><ul><li>Trato digno siempre</li><li>Comunicación clara y respetuosa</li><li>Reconocimiento profesional</li><li>Colaboración y apoyo mutuo</li><li>Manejo constructivo de conflictos</li></ul><p>Cada profesional es como un músico con una habilidad única. Solo colaborando y respetándose mutuamente se logra una sinfonía armoniosa (el cuidado seguro del paciente). La envidia o la falta de respeto crean disonancia.</p>' },
                { type: 'callout', content: '<strong>Se debe fomentar un ambiente de trabajo justo y respetuoso</strong>' },
                { type: 'heading', content: 'Respeto al público' },
                { type: 'text', content: '<p>Nuestra responsabilidad ética como Físicos Médicos, también se extiende a cómo nos comunicamos con el público en general.</p><ul><li>Honestidad y Objetividad</li><li>Claridad y Cuidado</li></ul>' },
                { type: 'text', content: '<p>UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            timeLoading: 3, timeFinished: 5,
            text: '<p>La conducta profesional es el conjunto de estándares éticos, legales y de comportamiento que guían nuestra práctica diaria. No se trata solo de seguir reglas.</p><p>El objetivo es conformar un cuerpo de profesionales que actúe siempre con los más altos estándares.</p>',
            finished: false,
            slides: [
                'https://www.youtube.com/embed/c05d5H7Og8o'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'La ética en la investigación',
            type: 'slides',
            redirect: '/detalles/3',
            timeLoading: 3, timeFinished: 5,
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'La ética en la investigación | Capítulo 2' },
                { type: 'text', content: '<p>La integridad en la investigación exige un estricto cumplimiento ético en todas sus fases, desde el diseño hasta la publicación.</p><p>Esto se fundamenta en una gestión de datos correcta, asegurando que sean reales y evitando fraudes como la fabricación, falsificación o el plagio, al tiempo que se respeta su confidencialidad y se define su propiedad.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ética en investigación (M2-05-etica-investigacion.png)', alt: 'Imagen complementaria sobre ética en investigación', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Se manifiesta de dos formas:' },
                { type: 'text', content: '<ul><li>Aplicando los principios de respeto, autonomía, consentimiento informado, beneficencia y justicia.</li><li>Fomentando una ciencia colaborativa con interacciones basadas en el respeto y la confianza mutua.</li></ul>' },
                { type: 'text', content: '<p>La integridad en la publicación se asegura reservando la autoría para contribuciones sustanciales, manteniendo un proceso de revisión por pares que sea objetivo y confidencial, y protegiendo siempre la privacidad del paciente.</p>' },
                { type: 'text', content: '<p>UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            text: '<p>La integridad en la investigación exige un estricto cumplimiento ético en todas sus fases, desde el diseño hasta la publicación.</p><p>Esto se fundamenta en una gestión de datos correcta, asegurando que sean reales y evitando fraudes como la fabricación, falsificación o el plagio, al tiempo que se respeta su confidencialidad y se define su propiedad.</p>',
            finished: false,
            slides: [
                'https://www.youtube.com/embed/oMDyHwOdEOA'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            timeLoading: 3, timeFinished: 5,
            name: 'La ética en la educación',
            type: 'slides',
            redirect: '/detalles/3',
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'La ética en la educación | Capítulo 2 | 06' },
                { type: 'heading', content: 'Educación ética | Capítulo 2' },
                { type: 'text', content: '<p>La principal directriz ética para un educador es actuar como defensor del éxito del estudiante, priorizando su desarrollo intelectual y avance en el programa.</p><p>Este deber implica crear un ambiente de aprendizaje seguro, equitativo y respetuoso, manteniendo estrictos límites profesionales para evitar cualquier tipo de acoso o relación inapropiada.</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ética en educación (M2-06-etica-educacion.png)', alt: 'Imagen complementaria sobre ética en educación', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'text', content: '<p>Asimismo, debe garantizar la integridad académica a través de evaluaciones justas y el correcto reconocimiento del trabajo estudiantil.</p>' },
                { type: 'heading', content: 'Derechos fundamentales' },
                { type: 'text', content: '<p>Derechos fundamentales, como el acceso a sus expedientes, la protección como denunciantes y la claridad sobre los requisitos del programa, asegurando que su trabajo se limite a su formación oficial.</p><p>A su vez, tienen la responsabilidad de actuar con integridad académica, evitando el plagio y el fraude, y de adherirse a las políticas institucionales, lo que incluye respetar la confidencialidad y no utilizar la propiedad intelectual de la institución sin permiso explícito.</p>' },
                { type: 'heading', content: 'Trabajo en equipo' },
                { type: 'text', content: '<p>La ética en el trabajo en equipo dentro de la Física Médica transforma la simple camaradería en una colaboración profesional robusta, donde el respeto mutuo es el pilar fundamental para la seguridad del paciente.</p><p>En el entorno de la Física Médica, la camaradería y el trabajo en equipo no son solo habilidades sociales, sino obligaciones éticas.</p>' },
                { type: 'heading', content: 'Respeto profesional' },
                { type: 'text', content: '<p><strong>El antídoto ético para la envidia o la competencia destructiva es el respeto profesional.</strong></p><p>"El respeto por el conocimiento de los demás es esencial". Esto se traduce en la acción de integrar la experiencia de los compañeros —médicos, tecnólogos, personal de enfermería— en la toma de decisiones.</p><p>Cuando surgen conflictos, la ética dicta que deben resolverse de una "manera colegiada", buscando el diálogo y el entendimiento mutuo.</p>' },
                { type: 'text', content: '<p>UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            text: '<p>La principal directriz ética para un educador es actuar como defensor del éxito del estudiante, priorizando su desarrollo intelectual y avance en el programa.</p><p>Este deber implica crear un ambiente de aprendizaje seguro, equitativo y respetuoso, manteniendo estrictos límites profesionales para evitar cualquier tipo de acoso o relación inapropiada.</p>',
            finished: false,
            slides: [
                'https://www.youtube.com/embed/3IYDslRiupw'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'Dilemas éticos',
            type: 'slides',
            redirect: '/detalles/3',
            timeLoading: 3, timeFinished: 5,
            color: '#fec72a',
            contentBlocks: [
                { type: 'heading', content: 'Dilemas éticos | Capítulo 2 | 07' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: dilemas éticos (M2-07-dilemas-eticos.png)', alt: 'Imagen complementaria sobre dilemas éticos', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Escenario hospitalario 1' },
                { type: 'text', content: '<p><strong>Situación:</strong><br>Orientación al paciente, confusión de rol con el del médico</p><p><strong>Dilema ético:</strong> Orientación sobre efectos de salud durante el tratamiento, el Físico Médico Clínico acompaña e informa u orientar hacia medico tratante</p>' },
                { type: 'heading', content: 'Escenario 1 - Registros en control de calidad' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong> La honestidad y la transparencia, así como la rendición de cuentas y la responsabilidad, guían aquí la respuesta del Físico Médico Cualificado, además de la obligación de notificar e investigar los errores médicos o las situaciones que pudieran haberlos desencadenado.</p>' },
                { type: 'heading', content: 'Escenario 2 - El error y el silencio' },
                { type: 'text', content: '<p><strong>Situación:</strong><br>Complementar información clara desde FM</p><p><strong>Dilema ético:</strong> Apoyo ante dudas relacionadas a la Física Médica, trato humanizado al paciente paciente con mas claridad del proceso</p>' },
                { type: 'heading', content: 'Principios aplicados' },
                { type: 'text', content: '<ul><li><strong>Transparencia y Rendición de Cuentas:</strong> Se violan al no revelar el error. La ocultación impide una evaluación adecuada del impacto y la implementación de acciones correctivas.</li><li><strong>Beneficencia y No Maleficencia:</strong> Aunque el daño no fuera grave, el error comprometió el principio de no hacer daño.</li><li><strong>Prudencia y Justicia:</strong> La falta de una segunda verificación y la decisión de ocultar el error demuestran una falta de prudencia y violan la justicia, ya que se podría repetir el error con otros pacientes.</li></ul>' },
                { type: 'text', content: '<p>UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            text: '<p><strong>Escenario hospitalario 1:</strong> orientación al paciente, confusión de rol con el del médico.</p><p><strong>Escenario 2 - El error y el silencio:</strong> complementar información clara desde FM.</p>',
            finished: false,
            slides: [
                'https://www.youtube.com/embed/HeDTisQdLjU'
            ]
        },
        {
            id: 0,
            numModulo: 2,
            name: 'Ejercicio',
            type: 'questionary',
            redirect: '/detalles/3',
            timeLoading: 3, timeFinished: 5,
            color: '#fec72a',
            text: '<p>EJEMPLOS DE DILEMAS ÉTICOS Y APLICACIÓN DE LOS PRINCIPIOS ÉTICOS EN GENERAL</p><p>RADIOLOGÍA · RADIOTERAPIA · MEDICINA NUCLEAR</p>',
            contentBlocks: [
                { type: 'heading', content: 'Dilemas éticos | Módulo 2 | 07' },
                { type: 'heading', content: 'EJEMPLOS DE DILEMAS ÉTICOS Y APLICACIÓN DE LOS PRINCIPIOS ÉTICOS EN GENERAL' },
                { type: 'text', content: '<p>RADIOLOGÍA</p><p>RADIOTERAPIA</p><p>MEDICINA NUCLEAR</p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: ejercicio del módulo 2 (M2-08-ejercicio.png)', alt: 'Imagen complementaria del ejercicio del módulo 2', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Escenario 1 - Registros en control de calidad' },
                { type: 'text', content: '<p><strong>Situación:</strong><br>Evaluación anual rutinaria de un sistema de mamografía</p><p><strong>Dilema ético:</strong> En tal situación, se contacta con el predecesor para revisar los datos y discutir las preocupaciones. A falta de una explicación convincente de los datos anómalos, el Físico Médico actual actúa como denunciante e informa a la dirección administrativa y clínica de la institución, así como a las autoridades reguladoras pertinentes.</p>' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong> La honestidad y la transparencia, así como la rendición de cuentas y la responsabilidad, guían aquí la respuesta del Físico Médico Cualificado, además de la obligación de notificar e investigar los errores médicos o las situaciones que pudieran haberlos desencadenado.</p>' },
                { type: 'heading', content: 'Escenario 2 - El error y el silencio' },
                { type: 'text', content: '<p><strong>Situación:</strong><br>Error en planeación de BT HDR</p><p><strong>Dilema ético:</strong> El deber de honestidad y transparencia (divulgación abierta del error) choca con el miedo personal a las consecuencias y el daño a su reputación profesional</p><p>https://www.mayoclinic.org/tests-procedures/brachytherapy/about/pac-20385159</p>' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong></p><ul><li><strong>Transparencia y Rendición de Cuentas:</strong> Se violan al no revelar el error. La ocultación impide una evaluación adecuada del impacto y la implementación de acciones correctivas.</li><li><strong>Beneficencia y No Maleficencia:</strong> Aunque el daño no fuera grave, el error comprometió el principio de no hacer daño.</li><li><strong>Prudencia y Justicia:</strong> La falta de una segunda verificación y la decisión de ocultar el error demuestran una falta de prudencia y violan la justicia, ya que se podría repetir el error con otros pacientes.</li></ul>' },
                { type: 'heading', content: 'Escenario 3 - Omisión de un estudio previo' },
                { type: 'text', content: '<p><strong>Situación:</strong><br>Administración de radiofármacos en una paciente embarazada no diagnosticada</p><p><strong>Dilema ético:</strong> Una mujer recibe una gammagrafía ósea con Tecnecio-99m y posteriormente descubre que estaba embarazada. ¿Debe el Físico Médico informar al equipo Médico tratante del riesgo para la paciente y el posible daño al feto?</p>' },
                { type: 'text', content: '<p><strong>Principios aplicados:</strong> Se debe informar inmediatamente al equipo médico tratante, aplicando el principio de honestidad y transparencia y rendición de cuentas, evaluando la dosis fetal absorbida y ofreciendo asesoramiento sobre los posibles riesgos teratogénicos.</p>' },
                { type: 'heading', content: 'La Importancia de la formación en Ética' },
                { type: 'text', content: '<ol><li>Responsabilidad de Todos</li><li>Enseñanza Específica y Práctica</li><li>Formación Continua</li><li>Un Marco de Aprendizaje</li></ol>' },
                { type: 'callout', content: 'La formación en ética nos empodera para pasar de simplemente saber qué hacer a comprender por qué y cómo se debe hacer de la manera más justa y humana posible.' },
                { type: 'text', content: '<p>UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            finished: false,
            slides: [
                'https://www.youtube.com/embed/gH0NIb88LNY?si=KVvvbqoaVI0-7Ses'
            ],
            questionary: [
                {
                    type: 'UnicaRespuesta',
                    text: '¿Cuál es el objetivo fundamental de la ética en el campo de la salud?',
                    help: 'Pregunta de opción múltiple con única respuesta correcta',
                    answers: [
                        'Seguir estrictamente lo que mandan las leyes y normas vigentes.',
                        'Priorizar la velocidad de los procedimientos médicos sobre la reflexión clínica.',
                        'Limitar el uso de radiaciones ionizantes exclusivamente a fines de investigación.',
                        'Obtener el mejor resultado de manera útil y eficiente, encaminado al bien.'],
                    corrects: 'Obtener el mejor resultado de manera útil y eficiente, encaminado al bien.',
                    textoCorrecto: 'La ética guía las buenas actuaciones para lograr un objetivo adecuado: el bien y la eficiencia.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'El principio de Justicia se refiere únicamente a la aplicación de castigos legales por errores médicos.',
                    help: 'Verdadero o Falso',
                    answers: [
                        'Verdadero',
                        'Falso',
                    ],
                    corrects: 'Falso',
                    textoCorrecto: 'La justicia busca garantizar la equidad y el acceso a la atención en salud como un derecho básico para todos.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'El respeto entre colegas. ¿Cuál es el principal \'antídoto\' contra la envidia y la competencia destructiva?',
                    help: 'Pregunta de opción múltiple con única respuesta correcta',
                    answers: [
                        'El respeto profesional por el conocimiento y la dignidad del otro.',
                        'La supervisión administrativa constante.',
                        'El cumplimiento de un horario de trabajo estricto.',
                        'La competencia basada en el número de publicaciones académicas.'],
                    corrects: 'El respeto profesional por el conocimiento y la dignidad del otro.',
                    textoCorrecto: 'Integrar la experiencia de los compañeros y valorar su dignidad es la base de la colaboración robusta.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Ética en la investigación. Relacione la integridad con una de las siguientes acciones fundamentales:',
                    help: 'Pregunta de opción múltiple con única respuesta correcta',
                    answers: [
                        'Inclusión de todos los miembros del departamento como autores, sin importar su aporte.',
                        'Publicación inmediata de resultados antes de la revisión por pares para ganar prioridad.',
                        'Priorización de los intereses del patrocinador sobre la seguridad del paciente.',
                        'Gestión de datos reales evitando la fabricación, falsificación o el plagio.'],
                    corrects: 'Gestión de datos reales evitando la fabricación, falsificación o el plagio.',
                    textoCorrecto: 'La integridad exige que todas las fases de la investigación se basen en datos verídicos y respeto a la propiedad intelectual.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'La principal directriz ética para un educador es actuar como defensor del éxito del estudiante.',
                    help: 'Verdadero o Falso',
                    answers: [
                        'Verdadero',
                        'Falso',
                    ],
                    corrects: 'Verdadero',
                    textoCorrecto: 'El educador debe priorizar el desarrollo intelectual y el avance del estudiante en un ambiente seguro y respetuoso.'
                },
                {
                    type: 'UnicaRespuesta',
                    text: 'Dilema sobre el error y el silencio. Si un físico médico oculta un error en la planeación de un tratamiento, ¿qué principios éticos está violando principalmente?',
                    help: 'Pregunta de opción múltiple con única respuesta correcta',
                    answers: [
                        'Derecho a la propiedad intelectual.',
                        'Transparencia, rendición de cuentas y honestidad.',
                        'Autonomía del personal de enfermería.',
                        'Eficiencia y optimización.'],
                    corrects: 'Transparencia, rendición de cuentas y honestidad.',
                    textoCorrecto: 'Ocultar el error impide la evaluación del impacto y rompe la confianza necesaria en el entorno clínico.'
                },
            ]
        }
    ]
}
