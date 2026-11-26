export interface TreatmentDetail {
  slug: string;
  numberStr: string;
  title: string;
  category: 'estetica' | 'prevencion' | 'rehabilitacion' | 'especialidades';
  shortDescription: string;
  metaTitle: string;
  metaDescription: string;
  heroBadge: string;
  heroH1: string;
  heroBajada: string;
  trustPoints: string[];
  ctaText: string;
  ctaLink: string;
  priceNote?: string;
  processNote?: string;
  finalCtaTitle?: string;
  finalCtaText?: string;
  whoIsItForTitle?: string;
  whoIsItForItems?: { title: string; desc: string }[];
  featuresTitle?: string;
  features?: { title: string; desc: string }[];
  processTitle?: string;
  processSteps?: { step: number; title: string; desc: string }[];
  benefitsTitle?: string;
  benefits?: string[];
  faqsTitle?: string;
  faqs?: { question: string; answer: string }[];
}

export interface TeamMember {
  id?: string;
  name: string;
  role: string;
  bio: string;
  photo?: string;
  tags?: string[];
  instagram?: string;
  instagramHandle?: string;
  active?: boolean;
  order?: number;
}

export interface BlogArticle {
  slug: string;
  category: string;
  title: string;
  keyword: string;
  excerpt: string;
  image?: string;
  content?: string;
  date?: string;
  author?: string;
}

export interface PatientReview {
  id?: string;
  name: string;
  treatment: string;
  stars: number;
  comment: string;
  date: string;
  verified: boolean;
  active?: boolean;
  order?: number;
}

export const DENTISALUD_INFO = {
  name: 'DentiSalud Group',
  director: 'Dra. Nathaly Martínez',
  tagline: 'BY NATHALY MARTÍNEZ',
  address: 'Ciudad de la Paz 1965, Belgrano, CABA',
  city: 'Belgrano, CABA',
  hours: 'Lunes a Sábado de 9:00 a 19:30 hs',
  phone: '+54 9 11 2877-9912',
  whatsappGeneral: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20agendar%20un%20turno',
  rating: 5.0,
  reviewsCount: 93,
  consultationPrice: '$40.000',
  googleMapsUrl: 'https://www.google.com/maps/place/Dra.Nathaly+Martinez+%7C+DentiSalud+Group/data=!4m7!3m6!1s0x95bcb59a121939bd:0x579a94e99325d5ca!8m2!3d-34.5638503!4d-58.4565009!16s%2Fg%2F11zhbdgjj5!19sChIJvTkZEpq1vJURytUlk-mUmlc',
  mapsEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3285.453297072551!2d-58.45907582348574!3d-34.56384585557761!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bcb59a121939bd%3A0x579a94e99325d5ca!2sDra.Nathaly%20Martinez%20%7C%20DentiSalud%20Group!5e0!3m2!1ses!2sar!4v1700000000000!5m2!1ses!2sar',
  transports: {
    buses: '29, 41, 44, 57, 59, 60, 63, 65, 67, 68, 80, 113, 114, 151, 152, 161, 168, 184, 194',
    subways: 'José Hernández (Línea D), Juramento (Línea D)',
  },
  socials: {
    instagram: 'https://www.instagram.com/dentisaludgroup/',
    tiktok: 'https://www.tiktok.com/@dentisalud.arg',
  },
  tracking: {
    gaId: 'G-NGY8Z2WY4V',
    pixelId: '2643911116062887',
    gtmId: 'GTM-WXN2GP4X',
  }
};

export const DENTISALUD_TEAM: TeamMember[] = [
  {
    id: 'nathaly',
    name: 'Dra. Nathaly Martínez',
    role: 'Esp. en Implantología, Rehabilitación oral y Estética dental - Cofundadora de DentiSalud Group',
    bio: 'Odontóloga (UCV/UNLP) especialista en Implantología (UCA), Rehabilitación Oral y Estética Dental, con más de 10 años de experiencia, en constante actualización, con formación de primer nivel en la UBA y en instituciones de referencia en Colombia y Brasil, países líderes en estética dental. También se capacitó en el manejo de pacientes infantiles para los tratamientos de odontopediatría. Auxiliar de la cátedra de Operatoria en la UBA.',
    photo: '/images/dentisalud/37_nathaly.png',
    tags: ['Implantología', 'Estética Dental', 'Rehabilitación Oral'],
    instagram: 'https://www.instagram.com/od.nathalymartinez/',
    instagramHandle: '@od.nathalymartinez',
    active: true,
    order: 0
  },
  {
    id: 'norma',
    name: 'Dra. Norma Oviedo',
    role: 'Ortodoncista',
    bio: 'Odontóloga especialista en Ortodoncia y Ortopedia de los Maxilares (UBA). Docente de la cátedra de Ortodoncia en la Universidad de Buenos Aires y certificada en alineadores invisibles. Participa activamente en congresos nacionales e internacionales de la especialidad, y está en continua actualización en su área.',
    photo: '/images/dentisalud/39_norma.png',
    tags: ['Ortodoncia', 'Alineadores Invisibles', 'Docente UBA'],
    active: true,
    order: 1
  },
  {
    id: 'isael',
    name: 'Dr. Isael Cova',
    role: 'Periodoncista y experto en ATM',
    bio: 'Odontólogo especialista en Periodoncia, experto en Trastornos de la Articulación Temporomandibular (ATM) y Dolor Orofacial con enfoque neuromuscular, con más de 10 años de trayectoria clínica. Mantiene formación continua en láser odontológico, cirugía preprotésica e imagenología dentomaxilofacial.',
    photo: '/images/dentisalud/40_isael.png',
    tags: ['Periodoncia', 'ATM & Bruxismo', 'Láser Odontológico'],
    active: true,
    order: 2
  },
  {
    id: 'rasec',
    name: 'Dr. Rasec Guariman',
    role: 'Cirujano Maxilofacial',
    bio: 'Odontólogo especialista en Cirugía Traumatológica Bucomaxilofacial (UCA), con más de 20 años de experiencia en cirugía maxilofacial de alta complejidad, incluyendo extracción de muelas del juicio. Es docente del Curso de Cirugía Dentomaxilar del Ateneo Odontológico Argentino y de la Especialidad de Cirugía Maxilofacial de la Universidad Católica Argentina.',
    photo: '/images/dentisalud/38_rasec.png',
    tags: ['Cirugía Maxilofacial', 'Muelas de Juicio', '+20 años exp', 'Docente UCA'],
    active: true,
    order: 3
  }
];

export const TREATMENTS: TreatmentDetail[] = [
  {
    slug: 'consulta-integral',
    numberStr: '01',
    title: 'Consulta integral',
    category: 'prevencion',
    shortDescription: 'Diagnóstico completo y un plan a tu medida con evaluación por cámara intraoral.',
    metaTitle: 'Consulta odontológica en Belgrano | DentiSalud Group',
    metaDescription: 'Consulta integral: evaluación completa, cámara intraoral, plan claro por etapas y presupuesto formal. Agendá hoy tu turno en Belgrano.',
    heroBadge: 'SALUD BUCAL & PREVENCIÓN',
    heroH1: 'Consulta odontológica integral en Belgrano: empezá con una hoja de ruta clara',
    heroBajada: 'En DentiSalud Group te dedicamos el tiempo que merecés. En tu primera visita revisamos tu salud bucal completa, escuchamos qué necesitás y te explicamos las alternativas disponibles para tu caso. Te vas con un plan claro y a medida.',
    trustPoints: ['Evaluación clínica completa', 'Cámara intraoral en vivo', 'Plan claro por etapas', 'Amplio horario de atención'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20agendar%20mi%20consulta%20integral',
    whoIsItForTitle: '¿Para quién es la consulta odontológica integral?',
    whoIsItForItems: [
      { title: 'Quienes hace tiempo no visitan al dentista', desc: 'Un chequeo integral sin juzgar, con explicaciones claras desde cero para recuperar el control de tu salud bucal.' },
      { title: 'Búsqueda de una segunda opinión profesional', desc: 'Evaluación diagnóstica con cámara intraoral para contrastar tratamientos propuestos y resolver dudas con total transparencia.' },
      { title: 'Molestias o dolor incipiente', desc: 'Detección temprana de caries ocultas, retracción gingival, inflamación o problemas de mordida antes de que se compliquen.' },
      { title: 'Deseo de renovar la estética de tu sonrisa', desc: 'Asesoramiento personalizado sobre blanqueamiento, carillas, implantes u ortodoncia según tus facciones y objetivos.' }
    ],
    featuresTitle: 'Qué incluye tu consulta integral',
    features: [
      { title: 'Valoración clínica completa', desc: 'Revisión minuciosa de cada pieza dental, encías, mordida y articulación.' },
      { title: 'Evaluación con cámara intraoral', desc: 'Podés ver en tiempo real en la pantalla el estado exacto de tu boca junto a la doctora.' },
      { title: 'Diagnóstico preciso', desc: 'Identificación de requerimientos de salud, prevención o estética.' },
      { title: 'Plan de tratamiento personalizado', desc: 'Explicación detallada por etapas sin apuros ni imprevistos.' },
      { title: 'Cotización formal', desc: 'Presupuesto formal y transparente ajustado a tus posibilidades.' }
    ],
    processTitle: 'Cómo es tu primera consulta paso a paso',
    processSteps: [
      { step: 1, title: 'Escucha activa y antecedentes', desc: 'Conversamos sobre tu salud general, antecedentes odontológicos y qué te gustaría mejorar.' },
      { step: 2, title: 'Examen clínico minucioso', desc: 'Revisamos cada diente, encías, tejidos blandos y la articulación temporomandibular (ATM).' },
      { step: 3, title: 'Visualización con cámara intraoral', desc: 'Te mostramos en la pantalla del consultorio en alta definición lo que la doctora observa en tu boca.' },
      { step: 4, title: 'Presupuesto formal y hoja de ruta', desc: 'Te entregamos el plan detallado por etapas, priorizando urgencias y salud antes que la estética.' }
    ],
    faqs: [
      { question: '¿Cuánto dura la consulta?', answer: 'Dedicamos entre 40 y 60 minutos para poder evaluar exhaustivamente cada aspecto clínico y responder todas tus dudas con calma.' },
      { question: '¿El valor de la consulta se descuenta del tratamiento?', answer: 'Algunos tratamientos integrales cuentan con reintegro del costo de la consulta. Podés consultar con nuestro equipo de Atención al Paciente al coordinar tu plan.' },
      { question: '¿Cómo reservo mi turno?', answer: 'Escribinos directamente por WhatsApp y coordinamos un día y horario según tu disponibilidad, de lunes a sábados de 9 a 19:30 hs.' },
      { question: '¿Cuánto cuesta la consulta integral?', answer: 'Actualmente tiene un valor de ARS $40.000 e incluye el examen diagnóstico con cámara intraoral y el presupuesto formal.' },
      { question: '¿Qué tengo que llevar a mi primera cita?', answer: 'No es necesario llevar nada especial. Si contás con radiografías panorámicas o tomografías recientes (menos de 6 meses), podés traerlas para complementar el análisis.' }
    ]
  },
  {
    slug: 'limpieza-dental',
    numberStr: '02',
    title: 'Limpieza dental',
    category: 'prevencion',
    shortDescription: 'Limpieza profesional para cuidar la salud de tus dientes y encías.',
    metaTitle: 'Limpieza dental en Belgrano | DentiSalud Group',
    metaDescription: 'Limpieza dental profesional en Belgrano. Elimina sarro y manchas superficiales con ultrasonido sin dolor. Cuidado para tus dientes y encías.',
    heroBadge: 'PREVENCIÓN & HIGIENE DENTAL',
    heroH1: 'Limpieza dental en Belgrano: el primer paso para cuidar tu sonrisa',
    heroBajada: 'Limpieza profesional profunda para eliminar placa bacteriana y sarro calcificado. Cuidamos la salud de tus encías previniendo sangrado, mal aliento y caries.',
    trustPoints: ['Tecnología ultrasónica suave', 'Atención sin apuros ni dolor', 'Pautas de higiene a medida', 'Lunes a sábado de 9 a 19:30 hs'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20una%20limpieza%20dental',
    whoIsItForTitle: '¿Para quién está recomendada la limpieza profesional?',
    whoIsItForItems: [
      { title: 'Pacientes con sangrado de encías o gingivitis', desc: 'Eliminación del sarro subgingival y supragingival que causa inflamación y sangrado al cepillarse.' },
      { title: 'Manchas por café, mate, té o tabaco', desc: 'Remoción de tinciones superficiales devolviendo el brillo y textura natural al esmalte.' },
      { title: 'Mantenimiento preventivo periódico', desc: 'Recomendada cada 4 a 6 meses para prevenir la aparición de caries y pérdida ósea periodontal.' },
      { title: 'Pacientes con ortodoncia, implantes o prótesis', desc: 'Higiene de precisión en zonas de difícil acceso donde el cepillado convencional no llega.' }
    ],
    featuresTitle: 'Por qué elegir nuestra limpieza en Belgrano',
    features: [
      { title: 'Ultrasonido de última generación', desc: 'Desprende el sarro mediante microvibraciones y agua tibia sin desgastar el esmalte ni rayar los dientes.' },
      { title: 'Profilaxis con pastas pulidoras', desc: 'Elimina manchas extrínsecas dejando una superficie lisa que retrasa la nueva adhesión de placa.' },
      { title: 'Enfoque suave y sin dolor', desc: 'Regulamos la potencia y aplicamos geles desensibilizantes en pacientes con cuellos dentales expuestos.' },
      { title: 'Educación y técnica de cepillado', desc: 'Te asesoramos sobre el cepillo, hilo dental y enjuague bucal más indicado para tu anatomía.' }
    ],
    processTitle: 'Cómo es tu sesión de limpieza',
    processSteps: [
      { step: 1, title: 'Revisión y diagnóstico gingival', desc: 'Evaluamos el estado de tus encías, presencia de sangrado y nivel de acumulación de placa y cálculo.' },
      { step: 2, title: 'Limpieza ultrasónica profesional', desc: 'Eliminamos placa bacteriana y sarro con ultrasonido de alta precisión sin agredir el esmalte.' },
      { step: 3, title: 'Pulido dental y destartraje fino', desc: 'Removemos manchas superficiales de mate, té o café dejando los dientes suaves y limpios.' },
      { step: 4, title: 'Topicación con flúor y recomendaciones', desc: 'Aplicamos gel protector mineralizante y te brindamos pautas de cuidado diario personalizadas.' }
    ],
    faqs: [
      { question: '¿Cada cuánto conviene hacerse una limpieza?', answer: 'Recomendamos realizar tu limpieza profesional cada 4 a 6 meses. En pacientes con antecedentes de enfermedad periodontal o fumadores, el intervalo puede ser de 3 a 4 meses.' },
      { question: '¿Duele la limpieza dental?', answer: 'No debería doler. Usamos puntas ultrasónicas modernas con irrigación constante. Si tenés encías inflamadas o sensibilidad en los cuellos dentales, aplicamos anestesia tópica en gel para máxima comodidad.' },
      { question: '¿La limpieza incluye blanqueamiento?', answer: 'No. La limpieza es un procedimiento de salud bucal para eliminar sarro, placa y manchas externas. El blanqueamiento es un tratamiento estético que aclara varios tonos la dentina.' },
      { question: '¿Cuánto tiempo dura la sesión de limpieza?', answer: 'La sesión completa dura aproximadamente entre 35 y 45 minutos, e incluye el destartraje ultrasónico, pulido con pasta profiláctica y topicación de flúor.' },
      { question: '¿Puedo comer inmediatamente después de la limpieza?', answer: 'Sí, podés alimentarte con normalidad. Solo si aplicamos flúor tópico concentrado te sugerimos esperar 30 minutos antes de ingerir alimentos o bebidas calientes.' }
    ]
  },
  {
    slug: 'arreglo-de-caries',
    numberStr: '03',
    title: 'Arreglo de caries',
    category: 'prevencion',
    shortDescription: 'Eliminamos el daño y restauramos tu diente con materiales estéticos y duraderos.',
    metaTitle: 'Arreglo de caries en Belgrano | DentiSalud Group',
    metaDescription: 'Arreglo de caries en Belgrano: eliminamos el daño y restauramos tu diente con resinas estéticas de alta resistencia. Reservá tu consulta.',
    heroBadge: 'SALUD & PREVENCIÓN DENTAL',
    heroH1: 'Arreglo de caries en Belgrano: salvá tu diente a tiempo',
    heroBajada: 'Una caries no se cura sola, por el contrario avanza y puede terminar en dolor y en un tratamiento más complejo. Si la tratamos a tiempo, restauramos tu diente y recuperás su forma, su función y su estética, de manera cómoda y resultados duraderos en el tiempo.',
    trustPoints: ['Materiales de alta resistencia', 'Manejo del dolor', 'Atención personalizada'],
    ctaText: 'Agendar mi consulta',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20un%20arreglo%20de%20caries',
    whoIsItForTitle: '¿Para quién está indicado el arreglo de caries?',
    whoIsItForItems: [
      { title: 'Sensibilidad al frío, calor o dulce', desc: 'Molestias al tomar bebidas frías o comer alimentos azucarados que indican filtración o esmalte lesionado.' },
      { title: 'Manchas oscuras o pequeños orificios', desc: 'Puntos marrones, negros o cavidades visibles detectadas a simple vista o en tu chequeo de rutina.' },
      { title: 'Empastes viejos filtrados o rotos', desc: 'Restauraciones antiguas de amalgama o resina desgastadas que necesitan ser renovadas de forma estética.' },
      { title: 'Molestia al masticar o comida que se engancha', desc: 'Restos de alimentos que quedan retenidos entre los dientes debido a una cavidad de caries interdental.' }
    ],
    featuresTitle: 'Una restauración trabajada para que dure',
    features: [
      {
        title: 'Diagnóstico preciso',
        desc: 'Evaluamos clínicamente para detectar la caries, dándote la posibilidad de verlo por vos mismo gracias a la cámara intraoral.'
      },
      {
        title: 'Restauraciones estéticas',
        desc: 'Usamos materiales que imitan el color para que el arreglo sea prácticamente imperceptible.'
      },
      {
        title: 'Cuidamos tu comodidad',
        desc: 'Creemos que ir al dentista no tiene por qué ser una mala experiencia.'
      },
      {
        title: 'Pensado para durar',
        desc: 'Trabajamos con materiales de alta calidad y técnicas precisas, para que tu diente quede sano y funcional a largo plazo.'
      }
    ],
    processTitle: 'Así es el arreglo de caries',
    processSteps: [
      {
        step: 1,
        title: 'Evaluación',
        desc: 'Revisamos tu diente, vemos qué tan avanzada está la caries y definimos el plan.'
      },
      {
        step: 2,
        title: 'Anestesia y comodidad',
        desc: 'Aplicamos anestesia local para que el procedimiento no te duela, en caso de ser necesario.'
      },
      {
        step: 3,
        title: 'Limpieza de la caries',
        desc: 'Eliminamos solo el tejido dañado, cuidando conservar la mayor cantidad posible de diente sano.'
      },
      {
        step: 4,
        title: 'Restauración',
        desc: 'Rellenamos y reconstruimos el diente devolviéndole su forma, su función y su aspecto natural.'
      }
    ],
    processNote: 'En la mayoría de los casos se resuelve en una sola sesión. Si la caries es muy profunda y llegó al nervio, te explicamos las alternativas, como la endodoncia, para salvar tu diente.',
    faqsTitle: 'Preguntas frecuentes sobre el arreglo de caries',
    faqs: [
      {
        question: '¿Una caries se puede curar sola?',
        answer: 'No. El esmalte no se regenera, así que la caries avanza con el tiempo. Cuanto antes se trate, más simple es el arreglo y más diente sano se conserva.'
      },
      {
        question: '¿Duele el arreglo de caries?',
        answer: 'Usamos anestesia local y técnicas para manejar el dolor, así que durante el procedimiento no deberías sentir molestias. Si tenés alguna inquietud, contanos y vamos a tu ritmo.'
      },
      {
        question: '¿Cuánto dura el tratamiento?',
        answer: 'Generalmente se resuelve en una sola sesión. Si hay varias caries, te proponemos un plan por etapas.'
      },
      {
        question: '¿Cómo sé si tengo una caries?',
        answer: 'A veces no duele. Algunas señales son sensibilidad al frío, al calor o al dulce, manchas oscuras o pequeños orificios en el diente. Con una revisión la detectamos a tiempo.'
      },
      {
        question: '¿Qué pasa si la caries ya llegó al nervio?',
        answer: 'En ese caso puede ser necesaria una endodoncia (tratamiento de conducto) para conservar tu diente natural. Lo evaluamos en tu consulta.'
      },
      {
        question: '¿Atienden a niños?',
        answer: 'Sí, contamos con odontopediatría para cuidar los dientes de los más chicos.'
      }
    ],
    finalCtaTitle: 'Tratá tu caries a tiempo y cuidá tu sonrisa',
    finalCtaText: 'Escribinos por WhatsApp y coordinamos tu consulta, de lunes a sábado de 9 a 20 hs.'
  },
  {
    slug: 'diseno-de-sonrisa',
    numberStr: '04',
    title: 'Diseño de sonrisa',
    category: 'estetica',
    shortDescription: 'Armonía, forma y color pensados para tus facciones y tus expectativas estéticas.',
    metaTitle: 'Diseño de sonrisa en Belgrano | DentiSalud Group',
    metaDescription: 'Diseño de sonrisa natural en Belgrano. Carillas de porcelana, composite, gingivoplastia y planificación digital 3D. Especialistas en estética dental.',
    heroBadge: 'ESTÉTICA DENTAL DE VANGUARDIA',
    heroH1: 'Diseño de sonrisa en Belgrano: natural y a tu medida',
    heroBajada: 'No se trata de una sonrisa estándar o igual a la de otra persona, sino de la tuya en su mejor versión. Planificamos cada detalle en armonía con tus facciones y expectativas. Las carillas son una excelente opción, pero no la única.',
    trustPoints: ['Especialistas en estética dental', 'Plan visual antes de empezar', 'Materiales importados de alta gama', 'Fotografía clínica digital'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20diseno%20de%20sonrisa',
    whoIsItForTitle: '¿Para quién está recomendado el diseño de sonrisa?',
    whoIsItForItems: [
      { title: 'Dientes desgastados o con bordes irregulares', desc: 'Piezas acortadas por bruxismo o fracturas leves que han envejecido la expresión facial.' },
      { title: 'Espacios entre dientes (diastemas)', desc: 'Cierre estético y armónico de separaciones dentales visibles sin necesidad de ortodoncia prolongada.' },
      { title: 'Manchas profundas o alteraciones de color', desc: 'Pigmentaciones por tetraciclinas o esmalte descolorido que no responden al blanqueamiento convencional.' },
      { title: 'Sonrisa gingival o asimetrías de forma', desc: 'Corrección de niveles de encía (gingivoplastia) combinada con carillas para lograr simetría perfecta.' }
    ],
    featuresTitle: 'Por qué elegirnos para tu diseño de sonrisa',
    features: [
      { title: 'De acuerdo a tus expectativas', desc: 'Conversamos qué buscás antes de definir cualquier cambio. Aunque las carillas son una excelente opción, ¡no es la única alternativa!' },
      { title: 'Respeto por tu esmalte', desc: 'Resultados estéticos protegiendo la estructura dentaria con desgastes mínimos o preparaciones cero invasivas.' },
      { title: 'Diseño digital 3D y Mock-up', desc: 'Para carillas de disilicato de litio planificamos digitalmente para que veas la simulación y pruebes en boca antes de avanzar.' },
      { title: 'Diversidad de materiales de elite', desc: 'Carillas de resina compuesta estratificada de alta densidad o disilicato de litio según tus requerimientos.' }
    ],
    processTitle: 'Cómo planificamos tu diseño de sonrisa',
    processSteps: [
      { step: 1, title: 'Evaluación y registro fotográfico', desc: 'Análisis facial, fotográfico y escaneo intraoral para estudiar las proporciones de tus dientes con tus labios.' },
      { step: 2, title: 'Diseño digital y maqueta en boca (Mock-up)', desc: 'Proyectamos la forma ideal y realizamos una prueba provisional en tu boca para que evalúes el resultado frente al espejo.' },
      { step: 3, title: 'Preparación mínimamente invasiva', desc: 'Acondicionamos suavemente las piezas conservando el esmalte sano y tomamos registros de alta definición.' },
      { step: 4, title: 'Confección y cementado definitivo', desc: 'Instalación de las carillas con adhesión micromecánica de alta resistencia y pulido final de brillo espejo.' }
    ],
    processNote: 'En DentiSalud Group priorizamos siempre la odontología mínimamente invasiva. Evaluamos alternativas como blanqueamiento + microdiseño de bordes antes de proponer carillas completas.',
    faqs: [
      { question: '¿Cuánto cuesta un diseño de sonrisa?', answer: 'Cada diseño combina distintas técnicas según tu caso (carillas de resina, carillas de porcelana, gingivoplastia o blanqueamiento). El presupuesto formal se define tras la evaluación en la consulta integral.' },
      { question: '¿Puedo ver cómo va a quedar antes de empezar?', answer: 'Sí. En tratamientos con carillas realizamos una planificación digital previa y una maqueta provisional (mock-up) para probar la estética en tu boca antes de realizar cualquier intervención.' },
      { question: '¿Es necesario desgastar los dientes para colocar carillas?', answer: 'Trabajamos con protocolos mínimamente invasivos. En muchos casos con carillas de resina o lentes de contacto cerámicos el desgaste es nulo o inferior a 0,3 mm, conservando intacto tu esmalte.' },
      { question: '¿Cuánto duran las carillas dentales?', answer: 'Las carillas de disilicato de litio (porcelana) tienen una durabilidad promedio de 10 a 15 años o más con cuidados adecuados. Las carillas de resina compuesta duran entre 5 y 8 años con pulidos periódicos.' },
      { question: '¿Se pueden manchar o romper las carillas?', answer: 'El disilicato de litio es completamente impermeable y no se mancha con mate, café ni tabaco. Para protegerlas de fuerzas excesivas, si tenés bruxismo te indicamos una placa de descanso nocturna.' }
    ]
  },
  {
    slug: 'blanqueamiento-dental',
    numberStr: '05',
    title: 'Blanqueamiento dental',
    category: 'estetica',
    shortDescription: 'Una sonrisa más luminosa con protocolos seguros que cuidan tus dientes y encías.',
    metaTitle: 'Blanqueamiento dental en Belgrano | DentiSalud Group',
    metaDescription: 'Aclaramiento dental en Belgrano cuidando tus dientes y encías. Técnicas LED en consultorio y ambulatorias con cubetas a medida. Recuperá la luminosidad de tu sonrisa.',
    heroBadge: 'ESTÉTICA & LUMINOSIDAD',
    heroH1: 'Blanqueamiento dental en Belgrano: sonrisa luminosa y natural',
    heroBajada: 'Tu sonrisa más blanca sin perder la apariencia natural. Evaluamos minuciosamente tu esmalte antes de indicar la técnica adecuada que minimice la sensibilidad y asegure resultados duraderos.',
    trustPoints: ['Evaluación previa obligatoria', 'Técnica segura para el esmalte', 'Resultados visibles desde la 1ª sesión', 'Mínima o nula sensibilidad'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20blanqueamiento%20dental',
    whoIsItForTitle: '¿Para quién está indicado el blanqueamiento dental?',
    whoIsItForItems: [
      { title: 'Manchas por hábitos cotidianos', desc: 'Dientes oscurecidos o amarillentos por consumo frecuente de café, mate, té, vino tinto, gaseosas o tabaco.' },
      { title: 'Pérdida de brillo por el paso del tiempo', desc: 'Esmalte que ha perdido luminosidad con los años y busca rejuvenecer la expresión de la sonrisa de forma natural.' },
      { title: 'Eventos sociales y ocasiones especiales', desc: 'Pacientes que desean lucir una sonrisa radiante antes de bodas, graduaciones, eventos laborales o producciones.' },
      { title: 'Pacientes con encías y esmalte sanos', desc: 'Indicado para personas sin caries activas ni enfermedad periodontal. Si tenés sarro, realizamos una profilaxis previa.' }
    ],
    featuresTitle: 'Blanqueamiento enfocado en tu salud y confort',
    features: [
      { title: 'Tecnología con mínima sensibilidad', desc: 'Utilizamos geles de última generación con nitrato de potasio y flúor que protegen la dentina y minimizan molestias.' },
      { title: 'Aislamiento y protección gingival', desc: 'Protocolos rigurosos con barreras poliméricas para que el gel actúe únicamente sobre el esmalte sin irritar encías.' },
      { title: 'Luminosidad armónica y natural', desc: 'Buscamos recuperar el brillo propio de tus dientes, evitando tonalidades artificiales o blanco tiza opaco.' },
      { title: 'Supervisión profesional en Belgrano', desc: 'A diferencia de los kits caseros abrasivos, cuidamos la microestructura del esmalte de principio a fin.' }
    ],
    processTitle: 'Cómo es el tratamiento de blanqueamiento paso a paso',
    processSteps: [
      { step: 1, title: 'Evaluación clínica y registro de tono', desc: 'Revisamos encías y esmalte, registramos tu color inicial con muestrario fotográfico VITA y verificamos que no haya caries.' },
      { step: 2, title: 'Aislamiento y protección de encías', desc: 'Colocamos un protector gingival fotopolimerizable para aislar las mucosas y asegurar un procedimiento 100% seguro.' },
      { step: 3, title: 'Aplicación del gel profesional y activación', desc: 'Aplicamos el peróxido de uso odontológico exclusivo, activándolo con luz LED en ciclos controlados de 15 a 20 minutos.' },
      { step: 4, title: 'Remineralización y pautas de cuidado', desc: 'Aplicamos barniz desensibilizante, comparamos el nuevo tono alcanzado y te entregamos la guía de dieta blanca.' }
    ],
    processNote: 'Ofrecemos tres modalidades según tu caso: en consultorio con lámpara LED (resultados inmediatos en 1 o 2 sesiones de 45 min), ambulatorio con cubetas personalizadas a medida para usar en casa, o el protocolo combinado para máxima durabilidad.',
    faqsTitle: 'Preguntas frecuentes sobre blanqueamiento dental',
    faqs: [
      { question: '¿Blanqueamiento en consultorio o ambulatorio con cubetas?', answer: 'Ofrecemos ambas opciones y el protocolo combinado. En consultorio se realiza con lámpara LED en sesiones de 45 minutos con cambios visibles inmediatos. El ambulatorio utiliza cubetas flexibles hechas a tu medida para usar en casa de forma gradual. En la consulta evaluamos cuál es la mejor alternativa para tu rutina y esmalte.' },
      { question: '¿El blanqueamiento desgasta o daña el esmalte dental?', answer: 'No. Los geles de blanqueamiento profesional actúan por oxigenación sobre los pigmentos internos de la dentina y el esmalte sin desgastar ni desmineralizar la estructura del diente, a diferencia de pastas abrasivas o recetas caseras que rayan el esmalte.' },
      { question: '¿Duele o genera sensibilidad en los dientes?', answer: 'Durante el procedimiento no hay dolor. Algunos pacientes pueden experimentar una leve sensibilidad térmica transitoria en las primeras 24-48 horas. Para minimizarlo, utilizamos geles con agentes desensibilizantes y aplicamos barniz remineralizante al finalizar.' },
      { question: '¿Cuánto tiempo dura el efecto del blanqueamiento?', answer: 'El resultado suele durar entre 1 y 3 años, dependiendo fundamentalmente de tus hábitos (consumo de mate, café, té, gaseosas oscuras, cigarrillo) y de tu higiene diaria. Es posible realizar retoques periódicos sencillos para prolongar la luminosidad.' },
      { question: '¿Qué es la "dieta blanca" y por qué se recomienda?', answer: 'Durante las 48 a 72 horas posteriores a la sesión, los microporos del esmalte están más permeables. Recomendamos evitar alimentos y bebidas con pigmentos intensos (café, té, mate, remolacha, salsas rojas, vino) para asegurar que el aclaramiento se fije de manera óptima.' },
      { question: '¿Se pueden blanquear empastes, carillas o coronas ya colocadas?', answer: 'Los geles blanqueadores solo aclaran dientes naturales; no modifican el color de resinas, porcelanas ni coronas. Si tenés restauraciones en el sector visible, planificamos su recambio estético posterior para que coincidan con tu nuevo tono de esmalte.' }
    ]
  },
  {
    slug: 'implantes-dentales',
    numberStr: '06',
    title: 'Implantes dentales',
    category: 'rehabilitacion',
    shortDescription: 'Recuperá piezas dentales ausentes con soluciones pensadas para perdurar en el tiempo.',
    metaTitle: 'Implantes dentales en Belgrano | DentiSalud Group',
    metaDescription: 'Implantes dentales en Belgrano con especialistas en rehabilitación oral. Cirugía guiada, titanio de grado médico y coronas estéticas de zirconio. Recuperá tu sonrisa.',
    heroBadge: 'REHABILITACIÓN ORAL',
    heroH1: 'Implantes dentales en Belgrano: recuperá tu sonrisa con soluciones duraderas',
    heroBajada: 'Los implantes dentales son la mejor solución para reemplazar dientes ausentes con firmeza, estética y funcionalidad natural. Evaluamos tu hueso y diseñamos un plan preciso.',
    trustPoints: ['Cirugía guiada & segura', 'Titanio y zirconio de alta calidad', 'Rehabilitación estética completa', 'Planes de financiación por etapas'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20implantes%20dentales',
    whoIsItForTitle: '¿Para quién son los implantes?',
    whoIsItForItems: [
      { title: 'Si te falta una sola pieza dental', desc: 'Reemplazo individual con corona fija sin necesidad de desgastar los dientes vecinos sanos.' },
      { title: 'Si te faltan varias piezas dentales', desc: 'Puentes fijos sobre implantes que devuelven la fuerza de masticación y la estética sin paladares molestos.' },
      { title: 'Si buscás máxima estabilidad en tu boca', desc: 'Eliminá las prótesis removibles inestables y recuperá la seguridad al hablar, sonreír y comer.' },
      { title: 'Para evitar la pérdida ósea maxilar', desc: 'El implante estimula el hueso evitando el envejecimiento prematuro y el hundimiento facial por falta de piezas.' }
    ],
    featuresTitle: 'Por qué elegirnos para tus implantes en Belgrano',
    features: [
      { title: 'Especialistas formados en UCA y UBA', desc: 'Cirujanos e implantólogos con más de 10 años de experiencia clínica y cientos de cirugías exitosas.' },
      { title: 'Planificación tomográfica digital 3D', desc: 'Estudio tomográfico computarizado para definir la inclinación y profundidad exacta del implante con máxima seguridad.' },
      { title: 'Marcas de implantes líderes mundiales', desc: 'Biomateriales de titanio grado médico con alta tasa de osteointegración y garantía certificada.' },
      { title: 'Coronas estéticas de zirconio y porcelana', desc: 'Piezas diseñadas digitalmente que imitan la transparencia, forma y color exactos de tus dientes naturales.' }
    ],
    processTitle: 'Cómo es el proceso de colocación',
    processSteps: [
      { step: 1, title: 'Consulta integral & Tomografía 3D', desc: 'Evaluación clínica, estudio tomográfico del hueso maxilar y diseño del plan de tratamiento personalizado.' },
      { step: 2, title: 'Planificación digital del implante', desc: 'Determinación milimétrica de la posición tridimensional ideal para garantizar firmeza y estética.' },
      { step: 3, title: 'Colocación quirúrgica del implante', desc: 'Procedimiento ambulatorio rápido con anestesia local idéntica a la de un arreglo de caries, completamente indoloro.' },
      { step: 4, title: 'Osteointegración & Corona definitiva', desc: 'Tras la integración del implante al hueso, colocamos la corona definitiva de porcelana o zirconio idéntica a tu diente.' }
    ],
    faqs: [
      { question: '¿Cuánto tiempo lleva un tratamiento con implantes?', answer: 'La cicatrización e integración ósea suele requerir entre 3 y 5 meses en maxilar inferior y entre 4 y 6 meses en maxilar superior. En casos seleccionados con buena calidad de hueso, es posible colocar coronas provisionales inmediatas el mismo día de la cirugía.' },
      { question: '¿Duele la colocación de un implante dental?', answer: 'No. Se realiza bajo anestesia local potente y es un procedimiento indoloro. El postoperatorio es muy noble y suele ser más leve que el de una extracción convencional, controlándose perfectamente con analgésicos habituales.' },
      { question: '¿Qué pasa si tengo poco hueso para el implante?', answer: 'Contamos con técnicas avanzadas de regeneración ósea guiada, injertos óseos biocompatibles y elevación de seno maxilar para reconstruir el volumen necesario y poder colocar tu implante con total seguridad.' },
      { question: '¿Puede haber rechazo del implante?', answer: 'El titanio es un material biocompatible que no produce rechazo inmunológico. La tasa de éxito de los implantes dentales supera el 98% cuando se siguen las pautas clínicas y los cuidados de higiene correspondientes.' },
      { question: '¿Cómo se cuida un implante dental a largo plazo?', answer: 'Se cuida igual que un diente natural: cepillado adecuado después de cada comida, uso de hilo dental o cepillos interdentales, y controles periódicos de limpieza en consultorio cada 6 meses.' }
    ]
  },
  {
    slug: 'ortodoncia',
    numberStr: '07',
    title: 'Ortodoncia',
    category: 'estetica',
    shortDescription: 'Alineá tu sonrisa y mejorá tu mordida con brackets o alineadores invisibles.',
    metaTitle: 'Ortodoncia en Belgrano | DentiSalud Group',
    metaDescription: 'Ortodoncia en Belgrano: brackets metálicos, cerámicos, de zafiro y alineadores invisibles. Mejorá tu mordida y alineación dental a cualquier edad con especialistas UBA.',
    heroBadge: 'ALINEACIÓN & MORDIDA',
    heroH1: 'Opciones de ortodoncia a tu medida en Belgrano',
    heroBajada: 'Alinear tus dientes mejora la estética pero principalmente cuida la articulación temporomandibular y evita el desgaste prematuro de las piezas. Diagnóstico completo para niños, adolescentes y adultos.',
    trustPoints: ['Brackets estéticos & metálicos', 'Alineadores invisibles de última generación', 'Especialistas docentes UBA', 'Planes de cuotas accesibles'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20ortodoncia',
    whoIsItForTitle: '¿Para quién está recomendada la ortodoncia?',
    whoIsItForItems: [
      { title: 'Dientes apiñados o montados', desc: 'Facilita la higiene diaria, previene la formación de sarro interdental y mejora notablemente la estética de tu sonrisa.' },
      { title: 'Problemas de mordida y masticación', desc: 'Corrección de mordida abierta, cruzada o sobremordida que desgastan prematuramente el esmalte y dañan la articulación (ATM).' },
      { title: 'Espacios entre dientes (diastemas)', desc: 'Cierre armónico y estable de separaciones dentales visibles para lograr una arcada uniforme.' },
      { title: 'Adultos que buscan máxima discreción', desc: 'Alineadores transparentes removibles o brackets de zafiro transparentes para corregir los dientes sin alterar tu vida social o laboral.' }
    ],
    featuresTitle: 'Opciones de ortodoncia a tu medida',
    features: [
      { title: 'Brackets metálicos convencionales', desc: 'Efectividad probada para casos complejos con máxima resistencia y costo accesible.' },
      { title: 'Brackets cerámicos y de zafiro', desc: 'Estética discreta que mimetiza o transparenta sobre el color de tu esmalte durante todo el tratamiento.' },
      { title: 'Alineadores invisibles de última generación', desc: 'Placas transparentes removibles prácticamente imperceptibles que podés quitarte para comer y cepillarte.' },
      { title: 'Seguimiento riguroso por ortodoncista especialista', desc: 'Controles periódicos programados para asegurar avances constantes y tiempos de tratamiento optimizados.' }
    ],
    processTitle: 'Cómo es el tratamiento de ortodoncia paso a paso',
    processSteps: [
      { step: 1, title: 'Estudio ortodóncico integral', desc: 'Fotografías clínicas, análisis facial, radiografía panorámica, teleradiografía y escaneo 3D digital de tus arcadas.' },
      { step: 2, title: 'Planificación y elección del sistema', desc: 'Analizamos las fuerzas requeridas y definimos juntos si tu caso es ideal para alineadores invisibles o brackets estéticos.' },
      { step: 3, title: 'Instalación y controles de avance', desc: 'Colocación precisa del sistema y visitas de control mensuales para calibrar arcos o renovar placas alineadoras.' },
      { step: 4, title: 'Retención y sonrisa definitiva', desc: 'Instalación de retenedores fijos o placas nocturnas para que tus dientes se mantengan alineados de por vida.' }
    ],
    processNote: 'Contamos con ortodoncia convencional metálica, estética (zafiro y cerámica) y alineadores invisibles. En tu primera consulta evaluamos tu mordida y te ayudamos a elegir la mejor opción.',
    faqs: [
      { question: '¿A qué edad se puede hacer ortodoncia?', answer: 'A cualquier edad. Si bien se recomienda una primera evaluación a partir de los 7 u 8 años para guiar el crecimiento óseo, la ortodoncia en adultos es sumamente exitosa gracias a la tecnología de alineadores transparentes y brackets de zafiro.' },
      { question: '¿Cuál es la diferencia entre brackets y alineadores invisibles?', answer: 'Los brackets van adheridos a los dientes durante todo el tratamiento. Los alineadores son férulas plásticas transparentes removibles que podés quitarte para comer y cepillarte los dientes, ofreciendo mayor comodidad, higiene y discreción.' },
      { question: '¿Cuánto dura un tratamiento de ortodoncia?', answer: 'En promedio, los tratamientos duran entre 12 y 24 meses, dependiendo de la complejidad de la mordida y del cumplimiento del paciente con los controles y el uso de los alineadores o elásticos.' },
      { question: '¿Duelen los brackets o los alineadores?', answer: 'No generan dolor intenso. Tras la colocación o cambio de arcos/placas, es normal sentir una leve presión o molestia muscular durante los primeros 2 a 3 días, la cual cede espontáneamente a medida que los dientes se adaptan.' },
      { question: '¿Por qué es obligatorio usar retenedores al terminar?', answer: 'Los dientes tienen memoria elástica en los ligamentos periodontales y tienden a moverse a lo largo de la vida. La fase de retención fija o nocturna es indispensable para consolidar el hueso y garantizar que tu sonrisa se mantenga perfecta.' }
    ]
  },
  {
    slug: 'endodoncia',
    numberStr: '08',
    title: 'Endodoncia',
    category: 'especialidades',
    shortDescription: 'Tratamiento de conducto para conservar tu pieza natural y aliviar el dolor.',
    metaTitle: 'Endodoncia en Belgrano | DentiSalud Group',
    metaDescription: 'Tratamiento de conducto en Belgrano. Salvá tu diente natural y aliviá el dolor con especialistas en endodoncia, localizador apical digital y anestesia sin dolor.',
    heroBadge: 'SALVANDO PIEZAS DENTALES',
    heroH1: 'Endodoncia en Belgrano: aliviá el dolor y conservá tu diente natural',
    heroBajada: 'Si una pieza dental tiene la pulpa o el nervio comprometido, el tratamiento de conducto permite eliminar la infección, aliviar el dolor de forma inmediata y salvar el diente natural evitando su extracción.',
    trustPoints: ['Anestesia efectiva sin dolor', 'Localizadores de ápice digitales', 'Instrumental rotatorio mecanizado', 'Resolución en 1 o 2 sesiones'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20endodoncia',
    whoIsItForTitle: '¿Cuándo es necesario un tratamiento de conducto?',
    whoIsItForItems: [
      { title: 'Dolor dental agudo o punzante', desc: 'Dolor intenso espontáneo o al masticar que no cede con analgésicos habituales y empeora al acostarse.' },
      { title: 'Sensibilidad extrema y prolongada al frío o calor', desc: 'Molestia profunda que permanece varios segundos o minutos después de retirar el estímulo térmico.' },
      { title: 'Caries profundas que llegaron al nervio', desc: 'Infección bacteriana que atravesó el esmalte y la dentina alcanzando la cámara pulpar del diente.' },
      { title: 'Traumatismos, golpes o fisuras dentales', desc: 'Golpes que necrosaron el nervio dental o fracturas coronarias que exponen la pulpa al medio bucal.' }
    ],
    featuresTitle: 'Endodoncia de alta precisión en Belgrano',
    features: [
      { title: 'Instrumental rotatorio mecanizado', desc: 'Sistemas rotatorios de níquel-titanio que limpian y conforman los conductos con máxima eficacia y menor tiempo en el sillón.' },
      { title: 'Localizador apical digital', desc: 'Medición electrónica de la longitud de la raíz para sellar el conducto con precisión milimétrica sin excesos radiográficos.' },
      { title: 'Protocolos de anestesia guiada', desc: 'Técnicas anestésicas profundas para que el procedimiento sea 100% indoloro y confortable de principio a fin.' },
      { title: 'Conservación de tu propia pieza dental', desc: 'Mantener tu diente natural preserva la mordida, el hueso maxilar y evita la necesidad de implantes o puentes.' }
    ],
    processTitle: 'Cómo es el tratamiento de endodoncia paso a paso',
    processSteps: [
      { step: 1, title: 'Diagnóstico radiográfico digital', desc: 'Evaluamos la anatomía de las raíces y la extensión de la lesión periapical mediante radiografía digital de alta resolución.' },
      { step: 2, title: 'Anestesia local y aislamiento absoluto', desc: 'Anestesiamos la zona y aislamos el diente con dique de goma para garantizar un campo quirúrgico estéril y seguro.' },
      { step: 3, title: 'Limpieza y desinfección rotatoria', desc: 'Removemos el tejido pulpar inflamado o infectado e irrigamos los conductos con soluciones antibacterianas de vanguardia.' },
      { step: 4, title: 'Obturación tridimensional hermética', desc: 'Sellamos los conductos con conos de gutapercha biocompatibles y cementos resinosos para evitar futuras reinfecciones.' }
    ],
    processNote: 'La endodoncia es el procedimiento por excelencia para salvar tu propio diente y evitar una extracción. En la gran mayoría de los casos se resuelve en 1 o 2 sesiones de 45 a 60 minutos sin dolor.',
    faqs: [
      { question: '¿Duele un tratamiento de conducto?', answer: 'No. El mito de que la endodoncia duele quedó en el pasado. Hoy aplicamos técnicas anestésicas potentes y efectivas antes de iniciar para que el procedimiento sea completamente indoloro. De hecho, la endodoncia es el tratamiento que elimina el dolor de raíz.' },
      { question: '¿Cuántas sesiones se necesitan para terminar la endodoncia?', answer: 'En la gran mayoría de los casos se resuelve en 1 sola sesión de aproximadamente una hora. Si existe un proceso infeccioso agudo con secreción, colocamos una medicación intraconducto y citamos a una segunda sesión para el sellado definitivo.' },
      { question: '¿Qué pasa después del tratamiento de conducto?', answer: 'Es normal tener una leve molestia al morder durante los primeros 2 o 3 días mientras los tejidos alrededor de la raíz desinflaman, lo cual se controla con analgésicos comunes. Luego se debe restaurar el diente con un perno y corona o incrustación para devolverle su resistencia.' },
      { question: '¿El diente tratado de conducto queda muerto o debilitado?', answer: 'El diente pierde su sensibilidad interna al no tener nervio, pero se mantiene firme y vital gracias al ligamento periodontal que lo une al hueso. Como suele tener pérdida de estructura por la caries previa, es fundamental colocar una restauración estética resistente para evitar fracturas.' },
      { question: '¿Es mejor hacer endodoncia o extraer el diente y poner un implante?', answer: 'Siempre es preferible conservar tu propio diente natural mientras sea viable. La endodoncia preserva la propiocepción masticatoria y la biología ósea con un costo y tiempo mucho menor que una extracción e implante.' }
    ]
  },
  {
    slug: 'protesis-dentales',
    numberStr: '09',
    title: 'Prótesis fijas y removibles',
    category: 'rehabilitacion',
    shortDescription: 'Reemplazá piezas ausentes con soluciones adaptadas a tu caso y anatomía.',
    metaTitle: 'Prótesis dentales en Belgrano | DentiSalud Group',
    metaDescription: 'Prótesis dentales fijas y removibles en Belgrano. Coronas de porcelana y zirconio, prótesis flexibles sin ganchos metálicos y puentes. Rehabilitación oral estética y funcional.',
    heroBadge: 'REHABILITACIÓN ORAL',
    heroH1: 'Prótesis dentales en Belgrano: comodidad y función para tu boca',
    heroBajada: 'Diseñamos prótesis fijas (coronas, puentes sobre dientes) o removibles (flexibles, esqueléticas) enfocadas en recuperar la masticación cómoda, la fonética y la estética facial.',
    trustPoints: ['Laboratorios dentales de precisión', 'Prótesis flexibles e invisibles', 'Ajuste personalizado', 'Materiales biocompatibles'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20protesis%20dentales',
    whoIsItForTitle: '¿Para quién están indicadas las prótesis dentales?',
    whoIsItForItems: [
      { title: 'Pérdida de uno o varios dientes', desc: 'Restituye la capacidad de masticar con firmeza y evita que los dientes vecinos se inclinen o se desplace la mordida.' },
      { title: 'Dientes muy debilitados o destruidos', desc: 'Coronas estéticas de cobertura completa para proteger piezas con tratamientos de conducto o fracturas extensas.' },
      { title: 'Ausencia total de piezas dentales', desc: 'Prótesis completas estéticas o sobredentaduras retenidas que devuelven la fisonomía y el soporte a los labios.' },
      { title: 'Pacientes que buscan alternativas sin ganchos metálicos', desc: 'Prótesis flexibles de poliamida termoplástica que imitan el color de la encía y son prácticamente imperceptibles.' }
    ],
    featuresTitle: 'Rehabilitación protésica funcional y estética',
    features: [
      { title: 'Materiales libres de metal (Metal-free)', desc: 'Coronas de zirconio puro y disilicato de litio que brindan máxima estética, biocompatibilidad y no dejan bordes grises.' },
      { title: 'Prótesis flexibles y livianas', desc: 'Materiales flexibles irrompibles que se adaptan suavemente a los tejidos sin clavarse ni requerir ganchos visibles.' },
      { title: 'Restablecimiento de la función masticatoria', desc: 'Volvé a alimentarte de forma balanceada y sin molestias, distribuyendo la fuerza masticatoria correctamente.' },
      { title: 'Acompañamiento y controles de alivio', desc: 'Te acompañamos en todo el período de adaptación con ajustes periódicos para garantizar máximo confort.' }
    ],
    processTitle: 'Cómo es el proceso hacia tu prótesis definitiva',
    processSteps: [
      { step: 1, title: 'Evaluación clínica y modelos de estudio', desc: 'Revisión de la mordida, soporte óseo y toma de impresiones de alta precisión para el diseño inicial.' },
      { step: 2, title: 'Prueba de estructura y relación intermaxilar', desc: 'Verificamos la altura, soporte de labios y oclusión para que mastiques de manera estable y cómoda.' },
      { step: 3, title: 'Prueba estética y selección de color', desc: 'Elegimos la tonalidad, forma y alineación de las piezas dentarias para que armonicen con tu rostro.' },
      { step: 4, title: 'Instalación y pautas de adaptación', desc: 'Colocación final con controles de alivio y recomendaciones de higiene y conservación.' }
    ],
    processNote: 'Diseñamos prótesis fijas sobre dientes o implantes, y prótesis removibles flexibles o con ataches estéticos sin ganchos metálicos visibles, adaptándonos a tus requerimientos funcionales y económicos.',
    faqs: [
      { question: '¿Cuál es la diferencia entre prótesis fija y removible?', answer: 'Las prótesis fijas (coronas individuales o puentes) van cementadas de forma permanente sobre dientes preparados o implantes, comportándose como piezas naturales. Las removibles se pueden retirar de la boca para su higiene diaria.' },
      { question: '¿Se notan los ganchos de las prótesis removibles?', answer: 'En DentiSalud Group confeccionamos prótesis removibles flexibles (Valplast/Deflex) que utilizan ganchos del mismo color de tus encías, eliminando el clásico metal antiestético al sonreír o hablar.' },
      { question: '¿Cuánto tiempo dura una prótesis dental?', answer: 'Las coronas fijas de porcelana o zirconio suelen durar más de 10 a 15 años. Las prótesis removibles tienen una vida útil promedio de 5 a 8 años, requiriendo rebasados periódicos debido a la remodelación natural del hueso maxilar.' },
      { question: '¿Cuesta acostumbrarse a una prótesis removible?', answer: 'Existe un período inicial de adaptación de 1 a 2 semanas donde la boca se acostumbra al volumen del aparato. Realizamos citas de control para ajustar cualquier punto de presión o roce hasta lograr máxima comodidad.' },
      { question: '¿Cómo se limpian las prótesis dentales removibles?', answer: 'Se deben cepillar después de cada comida con un cepillo específico para prótesis y jabón neutro, evitando pastas dentales abrasivas que rayen el acrílico. Se recomienda sumergirlas en pastillas efervescentes desinfectantes 2 o 3 veces por semana.' }
    ]
  },
  {
    slug: 'atm',
    numberStr: '10',
    title: 'ATM & Bruxismo',
    category: 'especialidades',
    shortDescription: 'Solución para chasquidos, dolor articular, desgaste dental o tensión muscular al masticar.',
    metaTitle: 'Tratamiento de ATM y Bruxismo en Belgrano | DentiSalud Group',
    metaDescription: 'Tratamiento de disfunción de ATM, bruxismo y placas miorrelajantes rígidas en Belgrano. Aliviá el dolor mandibular, cefaleas y protegé tus dientes del desgaste.',
    heroBadge: 'SALUD ARTICULAR & NERVIO',
    heroH1: 'Tratamiento de ATM y Bruxismo en Belgrano: aliviá el dolor mandibular',
    heroBajada: '¿Te levantás con dolor mandibular, dolor de cabeza o desgaste en tus dientes? Evaluamos la articulación temporomandibular y confeccionamos placas rígidas miorrelajantes para proteger tu boca y relajar tu musculatura.',
    trustPoints: ['Placas de descanso de acrílico rígido', 'Alivio del dolor neuromuscular', 'Protección del esmalte dental', 'Especialistas en oclusión'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20un%20tratamiento%20de%20ATM',
    whoIsItForTitle: '¿Cuándo consultar por ATM y Bruxismo?',
    whoIsItForItems: [
      { title: 'Dolor o cansancio en la mandíbula al despertar', desc: 'Sensación de pesadez o fatiga en los músculos masticatorios, mejillas o sienes por la mañana.' },
      { title: 'Chasquidos, ruidos o trabazón articular (clicks)', desc: 'Ruidos secos o arenosos al abrir o cerrar la boca, o episodios de dificultad para abrir completamente la mandíbula.' },
      { title: 'Dolores de cabeza, cuello oídos frecuentes', desc: 'Cefaleas tensionales de origen oclusal provocadas por el apretamiento dentario continuo e inconsciente.' },
      { title: 'Desgaste visible o astillamiento de dientes', desc: 'Bordes dentales desgastados, dientes acortados, pérdida de esmalte o roturas frecuentes de empastes.' }
    ],
    featuresTitle: 'Tratamiento integral de la articulación temporomandibular',
    features: [
      { title: 'Placas miorrelajantes rígidas con aval científico', desc: 'Confeccionamos placas de acrílico transparente rígido termoformado de 2-3 mm, el único dispositivo con eficacia clínica comprobada.' },
      { title: 'Desprogramación neuromuscular efectiva', desc: 'La placa distribuye los contactos de forma simétrica, relajando los músculos maseteros y descomprimiendo la articulación.' },
      { title: 'Protección integral del esmalte y prótesis', desc: 'Evita el desgaste prematuro de dientes naturales, coronas, carillas e implantes dentales frente al apretamiento nocturno.' },
      { title: 'Calibración oclusal periódica', desc: 'Ajustamos periódicamente los contactos de la placa para acompañar la relajación de la mordida sin desalinear los dientes.' }
    ],
    processTitle: 'Cómo tratamos el bruxismo y la disfunción de ATM',
    processSteps: [
      { step: 1, title: 'Evaluación articular y palpación muscular', desc: 'Exploramos la apertura bucal, simetría de movimientos, ruidos articulares y puntos gatillo de dolor muscular.' },
      { step: 2, title: 'Toma de modelos de alta precisión', desc: 'Registramos la mordida exacta de tus arcadas para enviar a laboratorio de precisión oclusal.' },
      { step: 3, title: 'Instalación y calibrado de la placa rígida', desc: 'Ajustamos los puntos de contacto con papel de articular hasta lograr un contacto uniforme y desoclusión suave.' },
      { step: 4, title: 'Control y seguimiento evolutivo', desc: 'Citamos a control para verificar el alivio del dolor y realizar microajustes según la respuesta neuromuscular.' }
    ],
    processNote: 'Utilizamos únicamente placas miorrelajantes rígidas de acrílico termoformado de 2-3 mm, que cuentan con aval científico para desprogramar la musculatura sin generar hábitos masticatorios nocivos.',
    faqs: [
      { question: '¿Cómo sé si tengo bruxismo?', answer: 'Los signos más frecuentes son dolor o tensión en la mandíbula y cuello al despertar, dolores de cabeza tensionales, bordes de los dientes desgastados o astillados, y sensación de dientes apretados durante el día o la noche.' },
      { question: '¿Por qué no se recomiendan las placas blandas o de silicona?', answer: 'Las placas blandas (de goma o silicona) actúan como un mordillo y estimulan el sistema nervioso para que sigas apretando con mayor fuerza, empeorando el dolor muscular. La literatura científica avala exclusivamente el uso de placas miorrelajantes rígidas.' },
      { question: '¿El bruxismo se cura definitivamente?', answer: 'El bruxismo tiene un componente multifactorial estrechamente ligado al estrés, ansiedad y patrones neurológicos del sueño. No se "cura", pero se controla con éxito mediante la placa de descanso rígida, protegiendo los dientes y eliminando los dolores musculares.' },
      { question: '¿Cuándo debo usar la placa miorrelajante?', answer: 'Se indica principalmente para uso nocturno durante las horas de sueño. En pacientes que también aprietan durante el día mientras trabajan frente a la computadora o conducen, recomendamos usarla durante esas horas de mayor tensión.' },
      { question: '¿Cómo se limpia y cuida la placa miorrelajante?', answer: 'Se lava todas las mañanas con agua fría, cepillo suave y jabón blanco neutro (no usar pasta dental abrasiva). Guardala siempre seca en su caja ventilada y traela a tus controles periódicos para su verificación.' }
    ]
  },
  {
    slug: 'cirugia-maxilofacial',
    numberStr: '11',
    title: 'Cirugía maxilofacial',
    category: 'especialidades',
    shortDescription: 'Extracciones complejas, muelas de juicio e intervenciones quirúrgicas con máxima seguridad.',
    metaTitle: 'Cirugía Maxilofacial en Belgrano | DentiSalud Group',
    metaDescription: 'Cirugía maxilofacial y extracción de muelas de juicio en Belgrano. Especialistas con más de 20 años de experiencia, cirugía guiada atraumática y acompañamiento posquirúrgico.',
    heroBadge: 'CIRUGÍA ESPECIALIZADA',
    heroH1: 'Cirugía maxilofacial en Belgrano: procedimiento seguro y recuperación acompañada',
    heroBajada: 'Extracción de terceros molares (muelas de juicio retenidas), piezas complejas, fenestraciones e injertos óseos en un ambiente seguro con cirujanos capacitados de trayectoria universitaria.',
    trustPoints: ['Cirujanos especialistas UCA/UBA', 'Protocolos analgésicos posoperatorios', 'Cirugía atraumática guiada', 'Monitoreo y soporte por WhatsApp'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20cirugia%20maxilofacial',
    whoIsItForTitle: '¿Qué procedimientos abarca la cirugía maxilofacial?',
    whoIsItForItems: [
      { title: 'Extracción de muelas de juicio (terceros molares)', desc: 'Muelas impactadas, inclinadas o retenidas dentro del hueso que provocan dolor, infecciones o apiñamiento dental.' },
      { title: 'Extracciones dentales complejas o restos radiculares', desc: 'Piezas con coronas destruidas o raíces anquilosadas que requieren un abordaje quirúrgico atraumático.' },
      { title: 'Regeneración ósea e injertos para implantes', desc: 'Técnicas de preservación alveolar, injertos óseos y elevación de seno maxilar para recuperar volumen óseo.' },
      { title: 'Frenectomías y cirugía preprotésica', desc: 'Liberación de frenillos linguales o labiales cortos y regularización de rebordes para prótesis o fonación.' }
    ],
    featuresTitle: 'Seguridad, experiencia y contención en cada cirugía',
    features: [
      { title: 'Cirujanos con más de 20 años de experiencia', desc: 'Equipo liderado por cirujanos bucomaxilofaciales docentes universitarios con amplia trayectoria quirúrgica.' },
      { title: 'Técnicas quirúrgicas mínimamente invasivas', desc: 'Instrumental de precisión que preserva el hueso y los tejidos blandos, reduciendo drásticamente la inflamación posoperatoria.' },
      { title: 'Protocolos de analgesia preventiva', desc: 'Medicación analgésica y antiinflamatoria pautada antes y después de la cirugía para una recuperación cómoda y sin dolor.' },
      { title: 'Acompañamiento cercano durante tu recuperación', desc: 'Canal de comunicación directo por WhatsApp para resolver cualquier duda durante tus primeros días en casa.' }
    ],
    processTitle: 'Cómo es el proceso quirúrgico en DentiSalud Group',
    processSteps: [
      { step: 1, title: 'Evaluación clínica y tomografía 3D (CBCT)', desc: 'Analizamos la ubicación exacta de las raíces y su relación con el nervio dentario inferior o seno maxilar.' },
      { step: 2, title: 'Anestesia local guiada y confort total', desc: 'Aplicamos anestesia profunda sin dolor para que no sientas ninguna molestia durante todo el procedimiento.' },
      { step: 3, title: 'Intervención quirúrgica atraumática', desc: 'Realizamos la extracción con técnicas conservadoras y suturas reabsorbibles o de seda de alta precisión.' },
      { step: 4, title: 'Pautas de cuidado y control de cicatrización', desc: 'Te entregamos el kit de indicaciones posoperatorias con hielo, medicación y citamos a control en 7 días.' }
    ],
    processNote: 'Planificamos cada intervención con radiografía panorámica y tomografía computarizada 3D para preservar nervios y estructuras anatómicas. Acompañamos tu posoperatorio paso a paso por WhatsApp.',
    faqs: [
      { question: '¿Es obligatorio extraer las muelas de juicio?', answer: 'No siempre. Si las muelas de juicio están bien posicionadas, erupcionaron completamente, no generan dolor y permiten una correcta higiene, pueden conservarse. Se indica su extracción si están retenidas, causando caries en dientes vecinos, quistes o infecciones recurrentes.' },
      { question: '¿Duele la extracción de una muela de juicio?', answer: 'No. Durante la cirugía estás completamente anestesiado y no sentís dolor; solo una leve sensación de presión o movimiento. Para el postoperatorio te indicamos analgésicos y antiinflamatorios específicos para que pases los días posteriores con total comodidad.' },
      { question: '¿Cuánto tiempo dura la recuperación de una cirugía?', answer: 'La mayor parte de la inflamación cede entre las 48 y 72 horas. La mayoría de los pacientes retoman sus actividades laborales o académicas habituales a las 24-48 horas, evitando esfuerzos físicos intensos durante los primeros 5 a 7 días.' },
      { question: '¿Se pueden sacar las cuatro muelas de juicio en una sola sesión?', answer: 'Sí, es una práctica muy habitual y conveniente si el paciente lo prefiere, ya que permite atravesar un solo postoperatorio y un solo esquema de medicación antibiótica y analgésica.' },
      { question: '¿Qué cuidados debo tener las primeras 48 horas?', answer: 'Aplicar hielo local intermitente en las mejillas, consumir alimentos blandos y fríos (helado, yogur, licuados), no escupir con fuerza, no tomar mate con bombilla ni fumar, y descansar con la cabeza ligeramente elevada.' }
    ]
  },
  {
    slug: 'odontopediatria',
    numberStr: '12',
    title: 'Odontopediatría',
    category: 'especialidades',
    shortDescription: 'Cuidado amoroso y preventivo de la salud bucal de bebés, niños y adolescentes.',
    metaTitle: 'Odontopediatría en Belgrano | DentiSalud Group',
    metaDescription: 'Odontopediatría en Belgrano. Atención dental infantil cálida, lúdica y sin miedos para bebés, niños y adolescentes. Selladores, flúor y prevención con especialistas.',
    heroBadge: 'ODONTOLOGÍA INFANTIL',
    heroH1: 'Odontopediatría en Belgrano: sonrisas sanas desde los primeros años',
    heroBajada: 'Acompañamos el crecimiento dental de los más chicos en un clima cálido, lúdico y sin traumas para que ir al dentista sea una linda experiencia que recuerden con alegría.',
    trustPoints: ['Ambiente adaptado para niños', 'Técnicas de manejo de ansiedad', 'Selladores & fluoración preventiva', 'Acompañamiento a las familias'],
    ctaText: 'Agendar mi turno',
    ctaLink: 'https://wa.me/5491128779912?text=Hola%2C%20quiero%20consultar%20por%20odontopediatria%20para%20mi%20hijo%2Fa',
    whoIsItForTitle: 'Cuidado dental especializado para cada etapa infantil',
    whoIsItForItems: [
      { title: 'Bebés y primera infancia (0 a 3 años)', desc: 'Guía sobre erupción de los primeros dientes de leche, asesoramiento en lactancia/mamadera y prevención de caries tempranas.' },
      { title: 'Niños en edad preescolar y escolar (4 a 11 años)', desc: 'Selladores de fosas y fisuras, limpieza suave, topicación con flúor de rico sabor y arreglo estético de caries en dientes temporarios.' },
      { title: 'Adolescentes en etapa de recambio (12+ años)', desc: 'Detección precoz de problemas de mordida, ortodoncia preventiva y cuidado integral de las piezas permanentes.' },
      { title: 'Atención de traumatismos y caídas', desc: 'Tratamiento prioritario ante golpes en juegos escolares o deportes con fracturas o avulsiones dentales.' }
    ],
    featuresTitle: 'Por qué elegir nuestra odontopediatría en Belgrano',
    features: [
      { title: 'Especialistas con vocación y calidez', desc: 'Odontólogas con formación pediátrica que entienden los tiempos emocionales de los chicos y aplican técnicas sin miedo.' },
      { title: 'Técnica pedagógica Decir-Mostrar-Hacer', desc: 'Le mostramos al niño el instrumental jugando y explicándole de forma divertida para que no sienta temores ni incertidumbre.' },
      { title: 'Enfoque preventivo y mínimamente invasivo', desc: 'Evitamos que aparezcan caries mediante selladores y flúor, priorizando siempre la conservación del diente natural.' },
      { title: 'Alianza y educación con los padres', desc: 'Te enseñamos trucos prácticos de cepillado en casa y pautas sobre meriendas saludables para cuidar sus dientes todos los días.' }
    ],
    processTitle: 'Cómo trabajamos con los más chicos paso a paso',
    processSteps: [
      { step: 1, title: 'Bienvenida lúdica y confianza', desc: 'Rompemos el hielo jugando en el consultorio para que el niño se sienta cómodo, seguro y protagonista de su visita.' },
      { step: 2, title: 'Examen dental interactivo', desc: 'Revisamos la boquita y mostramos en pantalla con la cámara intraoral sus dientes como pequeños exploradores.' },
      { step: 3, title: 'Tratamiento preventivo o curativo suave', desc: 'Realizamos una limpieza suave con cepillo rotatorio, colocación de flúor con sabor a frutas o arreglo con resina.' },
      { step: 4, title: 'Felicitaciones y premio al valor', desc: 'Reconocemos su valentía con un regalito especial y entregamos a los papás las pautas de cuidado para el hogar.' }
    ],
    processNote: 'Aplicamos técnicas pedagógicas de manejo de conducta (Decir-Mostrar-Hacer) para que los niños disfruten su visita al dentista y formen hábitos saludables de por vida.',
    faqs: [
      { question: '¿Cuándo llevar al bebé al dentista por primera vez?', answer: 'Recomendamos la primera visita durante el primer año de vida, coincidiendo con la erupción del primer diente temporal (entre los 6 y 12 meses). Esto permite evaluar la salud de las encías y brindar a los padres pautas de higiene tempranas.' },
      { question: '¿Por qué es importante arreglar una caries en un diente de leche?', answer: 'Los dientes de leche cumplen funciones clave: permiten masticar correctamente, guían la pronunciación de las palabras y guardan el espacio para los dientes permanentes. Una caries no tratada puede causar dolor intenso, infecciones y dañar el diente definitivo que se está formando debajo.' },
      { question: '¿Qué son los selladores de fosas y fisuras?', answer: 'Son finas capas de resina protectora que se aplican sobre los surcos profundos de las muelas de los niños. Crean una barrera lisa e impermeable que impide la acumulación de restos de comida y bacterias, reduciendo hasta un 80% el riesgo de caries.' },
      { question: '¿Qué hacer si mi hijo se golpea la boca y se parte o cae un diente?', answer: 'Mantené la calma. Si se parte un pedacito, guardalo en leche o solución fisiológica y traelo de inmediato. Si se sale un diente de leche entero, no lo reimplantes. Si es un diente permanente, agarrarlo por la corona (sin tocar la raíz), colocarlo en leche y acudir urgente a nuestro consultorio dentro de la primera hora.' },
      { question: '¿A partir de qué edad deben usar pasta dental con flúor?', answer: 'Desde la erupción del primer diente se recomienda pasta con al menos 1000 ppm de flúor: en bebés de 0 a 3 años una cantidad ínfima similar a un granito de arroz crudo, y a partir de los 3 años del tamaño de una arveja, siempre supervisado por un adulto.' }
    ]
  }
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    slug: 'implante-vs-puente-dental',
    category: 'Alternativas',
    title: 'Implante vs. puente dental: ¿cuál te conviene?',
    keyword: 'implante vs puente',
    excerpt: 'Comparamos durabilidad, estética y preservación de dientes vecinos para que elijas con información clara.'
  },
  {
    slug: 'alineadores-vs-brackets',
    category: 'Alternativas',
    title: 'Alineadores vs. brackets: cómo elegir',
    keyword: 'alineadores vs brackets',
    excerpt: 'Ventajas de la ortodoncia invisible y tradicional según tu estilo de vida y tipo de mordida.'
  },
  {
    slug: 'carillas-vs-lentes-de-contacto-dental',
    category: 'Alternativas',
    title: 'Carillas vs. lentes de contacto dental',
    keyword: 'carillas vs lentes de contacto',
    excerpt: 'Conocé las diferencias de espesor, desgaste del esmalte y resultados estéticos.'
  },
  {
    slug: 'costo-implante-dental',
    category: 'Costos',
    title: '¿De qué depende el costo de un implante dental?',
    keyword: 'costo implante dental',
    excerpt: 'Factores que influyen en el valor: tipo de titanio, necesidad de injerto óseo y marca de la corona.'
  },
  {
    slug: 'presupuesto-odontologico-variaciones',
    category: 'Costos',
    title: 'Por qué un presupuesto odontológico varía de una persona a otra',
    keyword: 'presupuesto dental',
    excerpt: 'Cada boca es única: explicamos qué se analiza en una consulta diagnóstica personalizada.'
  },
  {
    slug: 'como-vencer-el-miedo-al-dentista',
    category: 'Primera visita',
    title: 'Cómo vencer el miedo al dentista',
    keyword: 'miedo al dentista',
    excerpt: 'Técnicas de manejo de ansiedad, anestesia moderna y cómo trabajamos en DentiSalud Group.'
  },
  {
    slug: 'que-pasa-en-tu-primera-consulta',
    category: 'Primera visita',
    title: 'Qué pasa en tu primera consulta odontológica',
    keyword: 'primera consulta dentista',
    excerpt: 'Desde la cámara intraoral hasta el plan de tratamiento por escrito. Sin sorpresas.'
  },
  {
    slug: 'cada-cuanto-hacerse-limpieza-dental',
    category: 'Prevención',
    title: 'Cada cuánto hacerse una limpieza dental',
    keyword: 'limpieza dental frecuencia',
    excerpt: 'Descubrí el intervalo ideal según tu acumulación de placa y salud gingival.'
  },
  {
    slug: 'consecuencias-diente-faltante',
    category: 'Prevención',
    title: 'Qué pasa si no reemplazás un diente que te falta',
    keyword: 'diente faltante consecuencias',
    excerpt: 'Desplazamiento dental, pérdida ósea y problemas de masticación que podés evitar a tiempo.'
  }
];

export const PATIENT_REVIEWS: PatientReview[] = [
  {
    name: 'Esteban Perazzo',
    treatment: 'Consulta & Limpieza',
    stars: 5,
    comment: 'No tengo palabras para describir la felicidad que sentís cuando salís del consultorio de Nathaly. Una excelente profesional en todo, la tranquilidad, empatía y el trato humano de ella y su equipo es único.',
    date: 'Hace 1 semana',
    verified: true
  },
  {
    name: 'Matías L. Benítez',
    treatment: 'Tratamiento de Conducto (Endodoncia)',
    stars: 5,
    comment: 'Llegué con un dolor insoportable que no me dejaba dormir. El tratamiento de conducto fue un alivio inmediato. Me explicaron cada paso, anestesiaron de diez y no sentí absolutamente nada de dolor. Salvé la muela, eternamente agradecido con todo el equipo.',
    date: 'Hace 2 semanas',
    verified: true
  },
  {
    name: 'Romina V. Carrizo',
    treatment: 'Endodoncia & Restauración',
    stars: 5,
    comment: 'Le tenía pánico al tratamiento de conducto por malas experiencias pasadas en otros lugares. Acá en DentiSalud la experiencia fue totalmente distinta: súper profesionales, cero dolor, instrumental de primera y un trato humano inigualable.',
    date: 'Hace 3 semanas',
    verified: true
  },
  {
    name: 'Eloradana Villalobos',
    treatment: 'Estética & Ortodoncia',
    stars: 5,
    comment: 'La mejor en lo que hace, tengo aprox 4 años siendo su paciente y sin duda alguna la recomiendo con ojos cerrados! Excelente trabajo y tiene el mejor equipo de trabajo.',
    date: 'Hace 1 mes',
    verified: true
  },
  {
    name: 'Mariana Silva',
    treatment: 'Diseño de Sonrisa',
    stars: 5,
    comment: 'Súper recomendable Nathaly y todo el equipo. Tenía mucho temor al dentista y desde la primera consulta con la cámara intraoral me dio una paz y seguridad enorme. Los resultados del diseño de sonrisa superaron mis expectativas.',
    date: 'Hace 2 semanas',
    verified: true
  },
  {
    name: 'Lucas González',
    treatment: 'Implantes Dentales',
    stars: 5,
    comment: 'Me hice un implante y la verdad fue impecable. Muy cuidados los detalles de higiene, cero dolor y el postoperatorio súper tranquilo. Te entregan todo el plan claro.',
    date: 'Hace 3 semanas',
    verified: true
  },
  {
    name: 'Valeria Rossi',
    treatment: 'Limpieza & Prevención',
    stars: 5,
    comment: 'Atención de 10 estrellas. Te atienden puntual a la hora del turno, el consultorio en Belgrano es hermoso e impecable y la calidez humana de Nathaly marca la diferencia.',
    date: 'Hace 1 mes',
    verified: true
  },
  {
    name: 'Gabriel Fernández',
    treatment: 'Atención Odontológica',
    stars: 5,
    comment: 'Fui a la consulta con una molestia y me atendieron al instante con una calidez y empatía increíbles. Me fui sin dolor y súper tranquilo.',
    date: 'Hace 2 semanas',
    verified: true
  },
  {
    name: 'Carolina M. Benítez',
    treatment: 'Blanqueamiento Dental',
    stars: 5,
    comment: 'Excelente atención de la Dra. Nathaly. El blanqueamiento me quedó impecable y totalmente natural sin nada de sensibilidad. Todo súper limpio y equipado con tecnología de punta.',
    date: 'Hace 3 semanas',
    verified: true
  },
  {
    name: 'Gonzalo R. Martínez',
    treatment: 'Consulta & Conducto',
    stars: 5,
    comment: 'La mejor experiencia odontológica que tuve. Te explica todo paso a paso en la pantalla con la cámara intraoral, sin apuros. Cero dolor en el tratamiento.',
    date: 'Hace 1 mes',
    verified: true
  },
  {
    name: 'Sofía D’Amico',
    treatment: 'Ortodoncia Invisible',
    stars: 5,
    comment: 'Inicié mi tratamiento de ortodoncia con la doctora y la atención es de primer nivel. Puntualidad impecable, ambiente súper lindo en Belgrano y profesionalismo absoluto.',
    date: 'Hace 2 semanas',
    verified: true
  },
  {
    name: 'Martín A. Sola',
    treatment: 'Prótesis & Estética',
    stars: 5,
    comment: 'Le devolvió la estética a mi boca. Nathaly se toma todo el tiempo necesario para escucharte y darte un presupuesto transparente. Muy recomendable!',
    date: 'Hace 1 mes',
    verified: true,
    active: true
  },
  {
    name: 'Oriana Rodríguez',
    treatment: 'Consulta & Estética',
    stars: 5,
    comment: 'Excelente Profesional, siempre atendiendo con mucha paciencia a cada uno de los pacientes, trabaja con materiales de primera y siempre te brinda la mejor solución. Gracias!',
    date: 'Hace 1 mes',
    verified: true,
    active: true
  },
  {
    name: 'Camila V. Soria',
    treatment: 'Diseño de Sonrisa & Estética',
    stars: 5,
    comment: 'Tenía fobia al dentista desde chica y con Nathaly cambió todo por completo. Es un amor de persona, te contiene, te explica con la cámara intraoral y la anestesia ni la sentís. Consultorio hermoso y súper limpio.',
    date: 'Hace 3 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Federico Albarracín',
    treatment: 'Urgencia Odontológica',
    stars: 5,
    comment: 'Me atendieron por una urgencia un sábado que no conseguía turno en ningún lado. Me resolvieron el dolor en el acto, con un profesionalismo increíble y cobrando lo justo. Impecable atención de todo el equipo.',
    date: 'Hace 1 mes',
    verified: true,
    active: true
  },
  {
    name: 'Agustina Gómez',
    treatment: 'Carillas Dentales',
    stars: 5,
    comment: 'Me hice carillas con Nathaly y me cambió la vida, quedaron súper naturales y con un brillo divino. No parecen postizas para nada. Recomiendo 100%!',
    date: 'Hace 2 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Pablo E. Di Marco',
    treatment: 'Tratamiento de ATM & Bruxismo',
    stars: 5,
    comment: 'Excelente clínica odontológica en Belgrano. El Dr. Isael me trató por un problema de bruxismo y ATM que me tenía con dolores de cabeza constantes, y con la placa de descanso noté alivio inmediato.',
    date: 'Hace 3 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Luciana Paredes',
    treatment: 'Odontopediatría',
    stars: 5,
    comment: 'Llevé a mi nena de 6 años para su primer control y la atención fue pura dulzura. Salió feliz y sin miedo. Es fundamental encontrar profesionales con tanta paciencia y vocación para chicos.',
    date: 'Hace 2 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Javier Méndez',
    treatment: 'Ortodoncia con Alineadores',
    stars: 5,
    comment: 'La Dra. Norma me atendió por ortodoncia con alineadores invisibles. La planificación digital en 3D fue impecable y ya en pocos meses vi cambios enormes. La puntualidad de los turnos es para destacar.',
    date: 'Hace 1 mes',
    verified: true,
    active: true
  },
  {
    name: 'Daniela K. Castro',
    treatment: 'Implantes Dentales',
    stars: 5,
    comment: 'Me hice dos implantes con la Dra. Nathaly y el Dr. Rasec y la experiencia fue de diez. Todo el instrumental estéril, quirófano impecable, me hicieron seguimiento por WhatsApp los días posteriores. Muy confiables.',
    date: 'Hace 2 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Ignacio Pereyra',
    treatment: 'Limpieza & Blanqueamiento LED',
    stars: 5,
    comment: 'Hice una limpieza profunda y blanqueamiento dental. El consultorio tiene sillones comodísimos, todo nuevo y tecnología de avanzada. Salí con los dientes impecables y sin nada de sensibilidad.',
    date: 'Hace 3 semanas',
    verified: true,
    active: true
  },
  {
    name: 'Claudia Morales',
    treatment: 'Consulta Integral',
    stars: 5,
    comment: 'El trato humano es insuperable. Te dedican tiempo de verdad en la consulta integral, no te apuran ni te intentan vender cosas innecesarias. Te dan un presupuesto claro y por escrito. 10 puntos.',
    date: 'Hace 1 mes',
    verified: true,
    active: true
  }
];

export const ENDODONCIA_REVIEWS: PatientReview[] = [
  {
    name: 'Matías L. Benítez',
    treatment: 'Tratamiento de Conducto (Endodoncia)',
    stars: 5,
    comment: 'Llegué con un dolor insoportable que no me dejaba dormir. El tratamiento de conducto fue un alivio inmediato. Me explicaron cada paso, anestesiaron de diez y no sentí absolutamente nada de dolor. Salvé la muela, eternamente agradecido con todo el equipo.',
    date: 'Hace 2 semanas',
    verified: true
  },
  {
    name: 'Romina V. Carrizo',
    treatment: 'Endodoncia & Restauración',
    stars: 5,
    comment: 'Le tenía pánico al tratamiento de conducto por malas experiencias pasadas en otros lugares. Acá en DentiSalud la experiencia fue totalmente distinta: súper profesionales, cero dolor, instrumental de primera y un trato humano inigualable.',
    date: 'Hace 3 semanas',
    verified: true
  },
  {
    name: 'Esteban Perazzo',
    treatment: 'Atención Odontológica & Calidez',
    stars: 5,
    comment: 'No tengo palabras para describir la tranquilidad que sentís cuando salís del consultorio de Nathaly. Una excelente profesional en todo, la tranquilidad, empatía y el trato humano de ella y su equipo es único.',
    date: 'Hace 1 semana',
    verified: true
  },
  {
    name: 'Gonzalo R. Martínez',
    treatment: 'Tratamiento de Conducto & Restauración',
    stars: 5,
    comment: 'La mejor experiencia odontológica que tuve. Tenía una pieza comprometida y el tratamiento de conducto con localizador digital de ápice fue impecable. Te explica todo paso a paso en la pantalla con la cámara intraoral, sin apuros. Cero dolor.',
    date: 'Hace 1 mes',
    verified: true
  },
  {
    name: 'Fernando P. Quiroga',
    treatment: 'Tratamiento de Conducto',
    stars: 5,
    comment: 'Me salvaron una muela que en otro consultorio me decían de extraer. El tratamiento de conducto fue súper rápido, no me dolió nada ni durante el procedimiento ni en el posoperatorio. Destaco la puntualidad y la calidez del equipo.',
    date: 'Hace 3 semanas',
    verified: true
  },
  {
    name: 'Mariana Silva',
    treatment: 'Atención & Cuidado Integral',
    stars: 5,
    comment: 'Súper recomendable Nathaly y todo el equipo. Tenía mucho temor al dentista y desde la primera consulta me dio una paz y seguridad enorme. Trabajan con anestesia súper suave y tecnología de punta.',
    date: 'Hace 2 semanas',
    verified: true
  }
];
