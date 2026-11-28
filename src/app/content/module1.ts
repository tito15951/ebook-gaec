import { Module } from "../interfaces/modules.interface"


export const modulo1: Module = {
    id: 0,
    name: 'Entorno clínico en prácticas hospitalarias',
    color: '#6cbce1',
    titleNavbar: 'Capítulo 1: Entorno clínico en prácticas hospitalarias',
    image: '../../../assets/images/Introduccion/Introduccion.jpg',
    imageSummary: '../../../assets/images/ResumenModulo1.jpeg',
    text: '<p>El entorno clínico es un espacio complejo en el que la formación académica se encuentra con las dinámicas reales del hospital. Este capítulo presenta los fundamentos de la guía, el proceso de integración del estudiante, la comunicación interpersonal, el aprendizaje hospitalario y las estrategias que facilitan la adaptación.</p><p>Los contenidos combinan el video original con una versión editorial de los textos visibles en sus diapositivas. Cada lección reserva un espacio para incorporar posteriormente las imágenes definitivas.</p>',
    childrens: [
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Introducción',
            text: '<p>La Guía de adaptación al entorno clínico acompaña la inmersión inicial del estudiante de Física Médica en el entorno hospitalario. Busca que el estudiante llegue mejor preparado a las prácticas clínicas y reconozca desde el comienzo el contexto humano, técnico y profesional en el que desarrollará su formación.</p><p>La Maestría en Física Médica fue creada mediante el Acuerdo 039 del Consejo Superior Universitario en el año 2006, en la Universidad Nacional de Colombia, Sede Bogotá. El programa cuenta con acreditación de la International Organization for Medical Physics (IOMP) para la formación de maestría en Física Médica.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Índice | Capítulo 1' },
                { type: 'text', content: '<ol><li>Introducción</li><li>Fundamentos de la creación de la guía</li><li>¿Qué es un entorno clínico?</li><li>Procesos de aprendizaje en el entorno hospitalario</li><li>Importancia de la comunicación interpersonal</li><li>Integración vs. adaptación</li><li>Estrategias</li><li>Testimonios</li></ol>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: pregunta introductoria (M1-01-pregunta-introductoria.png)', alt: 'Imagen complementaria de la pregunta introductoria', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'callout', content: '¿Cómo facilita la GUÍA la inmersión inicial del Físico Médico Clínico en el entorno hospitalario?' },
                { type: 'heading', content: 'Capítulo 1 | Inmersión del Estudiante de Física Médica en el Entorno Clínico' },
                { type: 'heading', content: 'Introducción | 01' },
                { type: 'text', content: '<p>La Maestría en Física Médica creada por el acuerdo 039 del Consejo Superior Universitario del año 2006 en la Universidad Nacional de Colombia, Sede Bogotá.</p><p><strong>UNIVERSIDAD NACIONAL DE COLOMBIA</strong></p>' },
                { type: 'heading', content: 'International Organization for Medical Physics (IOMP)' },
                { type: 'text', content: '<p><strong>CERTIFICATE OF ACCREDITATION</strong></p><p><strong>Master in Medical Physics (MSc-MP)</strong><br>Universidad Nacional de Colombia, Bogotá, Colombia</p><p>The IOMP accreditation board certifies that the Master in Medical Physics (MSc-MP) at Universidad Nacional de Colombia, Bogotá, Colombia having met its requirements is granted accreditation commencing 1st November 2024 until 31st October 2029.</p><p><strong>Master Level Program — ACCREDITED</strong></p>' },
                { type: 'text', content: '<p>Tiene un carácter profesional y su misión es lograr en los egresados una capacitación integral que le permita dar solución a problemas en el uso y manejo de las radiaciones ionizantes y no ionizantes en el campo médico; así como el formular planteamientos teóricos que logren la optimización de procedimientos y técnicas para el diagnóstico y tratamiento de las enfermedades.</p>' },
                { type: 'callout', content: 'La GUÍA busca que el estudiante adquiera las herramientas necesarias para su desempeño en las prácticas clínicas.' },
                { type: 'callout', content: '<strong>Texto ilegible pendiente (01:05):</strong> nombres manuscritos y cargos impresos bajo las firmas del certificado IOMP.' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/iphiYqYTtQM']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Fundamentos de la creación de la Guía',
            text: '<p>La integración al entorno clínico es crucial porque muchos estudiantes provienen de distintas áreas de la física y encuentran un ambiente hospitalario completamente nuevo. Las prácticas clínicas constituyen un espacio de aprendizaje en el que intervienen motivaciones, expectativas, temores y experiencias.</p><p>El desempeño profesional requiere articular el saber, el saber hacer y el deber ser: comprender la aplicación de las radiaciones, usar ese conocimiento correctamente dentro de equipos interdisciplinarios y actuar con una base ética y humana orientada a la seguridad del paciente.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Fundamentos para la creación de la Guía de Adaptación al Entorno Clínico | 02' },
                { type: 'text', content: '<p><strong>GUÍA DE ADAPTACIÓN AL ENTORNO CLÍNICO</strong><br><strong>MAESTRÍA EN FÍSICA MÉDICA</strong></p>' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: fundamentos de la guía (M1-02-fundamentos-guia.png)', alt: 'Imagen complementaria sobre los fundamentos de la guía', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Fundamentos de la creación de la Guía' },
                { type: 'text', content: '<p>La integración al entorno clínico es crucial, pues la mayoría de estudiantes provienen de distintas áreas de la física y el ambiente hospitalario suele ser completamente <strong>NUEVO</strong> para ellos.</p><p>De acuerdo con Galicia Ayala et al*:</p><p>“El alumno a partir de la integración encontrará en sus prácticas clínicas un espacio rico en interacciones donde entran en juego sus motivaciones, expectativas, temores y experiencias, las cuales conforman un saber válido que le puede aportar innumerables posibilidades de aprendizaje”.</p><p><small>*Leo Cesar Galicia Ayala, Sofía Rodríguez Jiménez M.Sc, Margarita Cárdenas Jiménez. “El proceso de integración del alumno al entorno clínico para el aprendizaje reflexivo”. Revista Enfermería Universitaria. ENEO-UNAM, Vol. 7, Número 4, 201[último dígito ilegible].</small></p>' },
                { type: 'callout', content: '<strong>Teresa Eudaldo* (profesional en Física Médica de España):</strong><br>“Respecto a las prácticas hospitalarias, creo que son imprescindibles si se quiere conseguir profesionales implicados en el trabajo hospitalario, en donde el paciente es el objeto fundamental de dedicación y en donde una buena práctica profesional es el único medio de garantizar la seguridad del paciente...”.' },
                { type: 'text', content: '<p><small>*Eudaldo T., Huizenga H., Lamm I.L., Mackenzie A., Milano F., Schlegel W., Thwaites D., Heeren G. “Guidelines for education and training of medical physicists in radiotherapy”, Radiotherapy and Oncology. ESTRO, Vol. 70, Número 2, Pag: 125-135.</small></p>' },
                { type: 'heading', content: 'SABER' },
                { type: 'text', content: '<p>Sobre la aplicación de la física de las radiaciones ionizantes y no ionizantes</p>' },
                { type: 'heading', content: 'SABER HACER' },
                { type: 'text', content: '<p>En el correcto uso y manejo de éstas para que en forma interdisciplinaria colabore en el diagnóstico y tratamiento de los pacientes.</p>' },
                { type: 'heading', content: 'DEBER SER' },
                { type: 'text', content: '<p>Que garantice que su parte ética y humana, sean vitales en el ámbito clínico.</p>' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/Z5tbo4T-Zy8?si=WHljq27GSR22qbMi']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: '¿Qué es un entorno clínico?',
            text: '<p>El entorno clínico es un espacio complejo y multifactorial en el que influyen factores físicos, psicológicos, sociales y culturales. Para el estudiante representa un escenario distinto al aula o al laboratorio, con equipos de alta tecnología, pacientes y profesionales de la salud.</p><p>Integrarse significa establecer vínculos, participar activamente y adaptarse a nuevas dinámicas. Esa experiencia permite afrontar la incertidumbre, aplicar conocimientos en situaciones reales y consolidar la identidad profesional.</p>',
            contentBlocks: [
                { type: 'heading', content: '¿Qué es un entorno clínico? | 03' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: entorno clínico (M1-03-entorno-clinico.png)', alt: 'Imagen complementaria del entorno clínico', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Entorno clínico' },
                { type: 'text', content: '<p>El entorno clínico es un espacio complejo y multifactorial donde influyen factores físicos, psicológicos, sociales y culturales que condicionan la práctica profesional.</p><p>Al ingresar a la práctica hospitalaria, el estudiante se enfrenta a un escenario distinto al aula o al laboratorio, con equipos de alta tecnología, pacientes y profesionales de la salud.</p><p>Este contexto exige reconfigurar el rol profesional, asumir responsabilidades reales y abrirse a experiencias que potencien el aprendizaje significativo.</p>' },
                { type: 'text', content: '<p>El entorno clínico no es solo un espacio físico, sino un sistema de interacción, en el que integrarse implica establecer vínculos, participar activamente y adaptarse a dinámicas nuevas.</p><p>A través de esta experiencia, el estudiante consolida su identidad profesional al enfrentarse a la incertidumbre, aplicar conocimientos en situaciones reales y transformar la teoría en práctica auténtica.</p>' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/1pV-LB-E4zs']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Procesos de aprendizaje en el entorno hospitalario',
            text: '<p>El aprendizaje hospitalario equilibra el conocimiento teórico adquirido en un entorno estructurado con su aplicación práctica en un ambiente dinámico. Lo aprendido debe ponerse en acción ante situaciones concretas, imprevistas y de alta responsabilidad.</p><p>La primera aproximación al hospital puede ser más amplia y desafiante de lo imaginado. Además de aplicar protocolos, el estudiante debe desenvolverse entre factores técnicos, humanos y organizativos, desarrollar competencias interpersonales y construir su identidad profesional.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Procesos de aprendizaje en el entorno hospitalario | 04' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: aprendizaje hospitalario (M1-04-aprendizaje-hospitalario.png)', alt: 'Imagen complementaria sobre el aprendizaje hospitalario', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Equilibrando la teoría y la práctica en la educación médica' },
                { type: 'text', content: '<p><strong>Aula</strong></p><ul><li>Enfoque en el aprendizaje teórico</li><li>Entorno de aprendizaje estructurado</li></ul><p><strong>Hospital</strong></p><ul><li>Aplicación práctica del conocimiento</li><li>Entorno de aprendizaje dinámico</li></ul>' },
                { type: 'callout', content: 'Lo aprendido en la teoría debe ponerse en acción en situaciones concretas, imprevistas y de alta responsabilidad' },
                { type: 'heading', content: 'COMPLEJIDAD OCULTA EN EL ENTORNO HOSPITALARIO' },
                { type: 'text', content: '<p>La primera aproximación del estudiante al hospital suele ser más amplia y desafiante de lo imaginado en la universidad.</p><p>No se trata solo de aplicar protocolos, sino de aprender a desenvolverse en un ambiente donde convergen factores técnicos, humanos y organizativos.</p><p><strong>Desafíos iniciales:</strong> La primera aproximación del estudiante es desafiante.</p><p><strong>Factores técnicos:</strong> Aplicación de protocolos y habilidades técnicas.</p><p><strong>Factores humanos:</strong> Interacción con pacientes y personal.</p><p><strong>Factores organizativos:</strong> Navegación de la estructura y cultura hospitalaria.</p>' },
                { type: 'text', content: '<p><small>Galicia Ayala, L. C., Rodríguez Jiménez, S., &amp; Cárdenas Jiménez, M. (2010). El proceso de integración del alumno al entorno clínico para el aprendizaje reflexivo. Enfermería Universitaria, 7(4), 187–193.</small></p>' },
                { type: 'heading', content: 'Competencias en Física Médica' },
                { type: 'text', content: '<p>Desde lo técnico hasta lo interpersonal</p><p><strong>Medicina Nuclear:</strong> Maneja equipos, interpreta imágenes</p><p><strong>Radioterapia:</strong> Planifica tratamientos, asegura la precisión</p><p><strong>Radiología:</strong> Adquiere imágenes, realiza intervenciones</p><p><strong>Protección Radiológica:</strong> Implementa protocolos de seguridad, minimiza la exposición</p><p><strong>Habilidades Blandas:</strong> Se comunica efectivamente, gestiona el tiempo</p><p><strong>Interpersonales</strong></p>' },
                { type: 'callout', content: '<strong>IMPORTANTE</strong><br><strong>Aprendizaje significativo e identidad profesional</strong><br>Este aprendizaje conecta experiencias con conocimientos previos y los transforma en aprendizaje significativo.<br>El estudiante no solo aplica teoría, sino que construye su identidad profesional, comprendiendo cómo su rol se inserta en el sistema de salud.' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/cCZLSBPV6go']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Importancia de la comunicación interpersonal',
            text: '<p>El tutor clínico actúa como mediador entre el estudiante y el hospital. Facilita la integración mediante relaciones con otros profesionales y brinda seguridad al reducir la incertidumbre inicial.</p><p>La calidad del clima social influye directamente en el aprendizaje. Un ambiente abierto, colaborativo y de confianza favorece la participación activa; la comunicación permite transmitir información, construir confianza y desarrollar sentido de pertenencia.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Importancia de la comunicación interpersonal | 05' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: comunicación interpersonal (M1-05-comunicacion-interpersonal.png)', alt: 'Imagen complementaria sobre comunicación interpersonal', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'El tutor clínico facilita la integración del estudiante' },
                { type: 'text', content: '<p><strong>Integración</strong><br>Establece relaciones con profesionales</p><p><strong>Seguridad</strong><br>Reduce la inseguridad del estudiante</p><p><strong>Tutor clínico</strong><br>Mediador entre estudiante y hospital</p>' },
                { type: 'text', content: '<p>Vizcaya Moreno et al. (2005) subrayan que la calidad del clima social dentro del entorno clínico afecta directamente el aprendizaje.</p><p>Actitudes autoritarias, rígidas o paternalistas pueden generar barreras y obstaculizar la integración, mientras que un ambiente abierto, colaborativo y de confianza favorece la participación activa del estudiante.</p>' },
                { type: 'heading', content: 'Secuencia visible 1–2–3' },
                { type: 'text', content: '<ol><li><strong>Conocimiento académico:</strong> Estudiante con conocimiento teórico</li><li><strong>Comunicación interpersonal:</strong> Establecer relaciones de respeto</li><li><strong>Participación activa:</strong> Participar en el trabajo interdisciplinar</li></ol>' },
                { type: 'callout', content: 'La comunicación, en este sentido, no es solo un medio para transmitir información, sino una herramienta para construir confianza y sentido de pertenencia.' },
                { type: 'text', content: '<p><small>Vizcaya Moreno, M. F., Juan, H. J., &amp; Pérez Cañaveras, R. M. (2005). El clima social: valoración del entorno de aprendizaje clínico desde la perspectiva de los estudiantes de enfermería. En Premios nacionales de investigación educativa 2004 (pp. 293–306). Ministerio de Educación, Cultura y Deporte.</small></p>' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/4IeBzU8Hf3Y']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Integración vs. Adaptación',
            text: '<p>La integración al entorno clínico avanza desde una comprensión inicial limitada hasta la participación activa, el entendimiento de las reglas y las interacciones interdisciplinarias. El resultado esperado es una identidad profesional sólida y significativa.</p><p>La adaptación es un ciclo: el estudiante se involucra con el entorno, asimila datos nuevos, acomoda o transforma sus esquemas previos y modifica sus prácticas académicas y profesionales.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Integración vs. Adaptación | 06' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: integración y adaptación (M1-06-integracion-adaptacion.png)', alt: 'Imagen complementaria sobre integración y adaptación', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'INTEGRACIÓN AL ENTORNO CLÍNICO' },
                { type: 'text', content: '<ol><li><strong>Estudiante no integrado:</strong> Falta de comprensión del entorno clínico</li><li><strong>Participación activa:</strong> Vinculación con las dinámicas del entorno</li><li><strong>Comprensión de reglas:</strong> Entendiendo reglas implícitas y explícitas</li><li><strong>Interacciones interdisciplinarias:</strong> Participación en interacciones interdisciplinarias</li><li><strong>Estudiante integrado:</strong> Identidad profesional sólida y significativa</li></ol>' },
                { type: 'text', content: '<p><small>Galicia Ayala, L. C., Rodríguez Jiménez, S., &amp; Cárdenas Jiménez, M. (2010). El proceso de integración del alumno al entorno clínico para el aprendizaje reflexivo. Enfermería Universitaria, 7(4), 187–193.</small></p>' },
                { type: 'heading', content: 'CICLO DE ADAPTACIÓN DEL ESTUDIANTE' },
                { type: 'text', content: '<ol><li><strong>Integración:</strong> El estudiante se involucra con el nuevo entorno.</li><li><strong>Asimilación:</strong> Los nuevos datos se integran en los esquemas existentes.</li><li><strong>Acomodación:</strong> Los nuevos datos transforman los esquemas previos.</li><li><strong>Modificación:</strong> Ajustes a las prácticas académicas y profesionales.</li></ol>' },
                { type: 'text', content: '<p><small>Córdova-León, K., &amp; Fernández-Huerta, L. (2019). Percepción del estudiante sobre el entorno educativo clínico en asignaturas prácticas en programas. Revista Educación las Américas, 8, 1–12.<br>https://doi.org/10.35811/rea.v8i0.8</small></p>' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/Tgq6r4_stKw']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Estrategias',
            text: '<p>La adaptación al entorno hospitalario requiere escuchar y observar, respetar las dinámicas institucionales y seguir orientaciones. La colaboración interdisciplinaria es esencial porque la Física Médica trabaja junto con médicos, enfermeros, tecnólogos y otros profesionales de la salud.</p><p>El estudiante debe cultivar una actitud abierta, flexible y resiliente. También necesita gestionar el estrés asociado con pacientes reales y responsabilidades clínicas mediante estrategias de autocuidado y organización del tiempo.</p>',
            contentBlocks: [
                { type: 'heading', content: 'Estrategias | 07' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: estrategias de adaptación (M1-07-estrategias.png)', alt: 'Imagen complementaria sobre estrategias de adaptación', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'Estrategias para la adaptación al entorno clínico' },
                { type: 'text', content: '<p><strong>Actitudes y habilidades profesionales requeridas</strong></p><p><strong>Adaptación al Entorno Hospitalario</strong></p><ol><li>Escuchar y Observar</li><li>Respetar las Dinámicas Institucionales</li><li>Seguir Orientaciones</li></ol>' },
                { type: 'callout', content: 'La colaboración interdisciplinar es esencial: la Física Médica actúa junto a médicos, enfermeros, tecnólogos y otros profesionales de la salud.' },
                { type: 'heading', content: 'Actitudes y habilidades profesionales requeridas' },
                { type: 'text', content: '<p>El estudiante debe cultivar una actitud abierta, flexible y resiliente frente a situaciones imprevistas.</p><p>En el entorno hospitalario, lo inesperado forma parte de la rutina; adaptarse a distintos estilos de trabajo es clave para la integración.</p><p>La gestión del estrés es fundamental:</p><ul><li>Enfrentar pacientes reales y asumir responsabilidades clínicas.</li><li>Aplicar estrategias de autocuidado como la respiración, la relajación o la organización del tiempo.</li></ul>' },
                { type: 'text', content: '<p><strong>Cierre:</strong> UNIVERSIDAD NACIONAL DE COLOMBIA</p>' }
            ],
            slides: ['https://www.youtube.com/embed/miC6b-B9NgI']
        },
        {
            id: 0, type: 'slides', finished: false, color: '#6cbce1', numModulo: 1,
            name: 'Testimonios',
            text: '<p><strong>Testimonios | 08</strong></p>',
            contentBlocks: [
                { type: 'heading', content: 'Testimonios | 08' },
                { type: 'image', placeholderLabel: 'Imagen pendiente: testimonios (M1-08-testimonios.png)', alt: 'Imagen complementaria de los testimonios', caption: 'Espacio reservado para la imagen suministrada por el usuario.' },
                { type: 'heading', content: 'M.Sc. Johana Velazco, Medicina Nuclear' },
                { type: 'text', content: '<ol><li>¿Cómo describiría su experiencia al ingresar por primera vez a una institución clínica?</li><li>¿Cómo describiría su experiencia al explicar conceptos de física médica a otros profesionales de la salud?</li><li>¿Tiene alguna anécdota que recuerde de esos primeros momentos?</li></ol>' },
                { type: 'heading', content: 'M.Sc. Diego Montufar, Radioterapia' },
                { type: 'text', content: '<p>Diego Montufar Hidalgo</p><ol><li>¿Considera que su formación lo preparó adecuadamente para iniciar sus prácticas clínicas?</li><li>¿Cómo describiría su experiencia al explicar conceptos de física médica a otros profesionales de la salud?</li></ol>' },
                { type: 'heading', content: 'M.Sc. Jairo Fernando Poveda, Radiología y Medicina Nuclear' },
                { type: 'text', content: '<ol><li>¿Cómo fue tu experiencia al llegar por primera vez a una institución clínica?</li><li>¿Cómo fue para ti explicar conceptos de física médica a otros profesionales de la salud?</li><li>¿Tienes alguna anécdota que recuerdes de esos primeros momentos?</li></ol>' },
                { type: 'heading', content: 'M.Sc. Nathaly Barbosa, Medicina Nuclear y Radiología' },
                { type: 'text', content: '<ol><li>¿Cómo describiría su experiencia al ingresar por primera vez a una institución clínica?</li><li>¿Cómo describiría su experiencia al explicar conceptos de física médica a otros profesionales de la salud?</li><li>¿Tiene alguna anécdota que recuerde de esos primeros momentos?</li></ol>' }
            ],
            slides: ['https://www.youtube.com/embed/OX_TWj0rXTQ']
        }
    ]
}
