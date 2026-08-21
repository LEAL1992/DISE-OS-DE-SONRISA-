import { PersonRecord, PortfolioItem, BlogPost, LegalPermit } from '../types';

export const initialProjectConfig = {
  nombre_plantilla: "Diseño Sonreir - Alta Estética Dental",
  estilos: {
    tipografia: {
      fuente_principal: "Arial, Helvetica, sans-serif",
      fuente_titulos: "Arial, sans-serif"
    },
    paleta_colores: {
      morado_oscuro: "#4A154B",
      fucsia_principal: "#8C2A6B",
      rosa_acentuado: "#D9529F",
      gris_claro: "#F5F5F7",
      blanco: "#FFFFFF",
      texto_base: "#333333",
      texto_secundario: "#777777"
    }
  },
  estructura_contenido: {
    cabecera: {
      logo: "DISEÑO SONREIR",
      slogan: "Diseño de Sonrisa Digital & Alta Estética Dental",
      menu: [
        { id: "inicio", label: "Inicio" },
        { id: "servicios", label: "Diseños & Tratamientos" },
        { id: "simulador", label: "Simulador de Sonrisa" },
        { id: "evaluacion", label: "Evaluación Digital" },
        { id: "directorio", label: "Pacientes & Casos" },
        { id: "portafolio", label: "Antes y Después" },
        { id: "blog", label: "Consejos & Guías" },
        { id: "contacto", label: "Contacto" }
      ]
    },
    seccion_hero: {
      titulo: "DISEÑO SONREIR",
      subtitulo: "Diseño de Sonrisa Digital y Estética de Precisión",
      descripcion: "Transformamos tu rostro con la armonía dental perfecta. Tecnología 3D Digital Smile Design (DSD), carillas cerámicas ultrafinas, resinas de alta estética y blanqueamiento clínico sin desgaste innecesario.",
      boton_accion: "Evaluación Virtual de Sonrisa",
      boton_secundario: "Ver Casos Antes & Después"
    }
  }
};

export const initialPeopleRecords: PersonRecord[] = [
  {
    id: "pac-001",
    nombre: "Valeria Morales Cárdenas",
    email: "valeria.morales@gmail.com",
    telefono: "+34 612 345 678",
    ciudad: "Madrid, España",
    categoria: "Carillas Cerámicas E-Max",
    motivoConsulta: "Deseo corregir desgaste dental anterior, asimetría en bordes incisales y lograr un tono blanco natural y duradero.",
    tonoDeseado: "BL2 (Blanco Natural Luminoso)",
    numeroDientes: "10 Superiores + 10 Inferiores",
    tags: ["Lentes Cerámicos", "Sin Desgaste", "Tono BL2", "Gingivoplastia"],
    mensaje: "Quiero una sonrisa armónica para mi boda dentro de 3 meses. Prefiero materiales que no se manchen con café o té.",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=300&auto=format&fit=crop&q=80",
    fotoSonrisaUrl: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=80",
    aiAnalysis: {
      diagnosticoEstetico: "Candidata ideal para 10 lentes cerámicos de disilicato de litio E-max con micro-recontorneo gingival estético.",
      tratamientoRecomendado: "Carillas cerámicas ultrafinas estratificadas + blanqueamiento dental inferior complementario.",
      tiempoEstimado: "2 a 3 citas clínicas (12 días hábiles)",
      sugerenciasSeguimiento: [
        "Agendar sesión de mockup 3D en boca para aprobación de forma",
        "Escanear arcada con escáner intraoral iTero / Trios",
        "Presentar simulación digital de proporciones dentofaciales"
      ],
      puntuacionPotencial: 98,
      timestamp: "2026-08-19 14:30"
    },
    createdAt: "2026-08-19 14:30",
    status: "nuevo"
  },
  {
    id: "pac-002",
    nombre: "Carlos Eduardo Mendoza",
    email: "carlos.mendoza@creativestudio.lat",
    telefono: "+52 55 9876 5432",
    ciudad: "Ciudad de México, México",
    categoria: "Diseño en Resina de Alta Estética",
    motivoConsulta: "Cierre de diastemas (espacios entre dientes centrales) y emparejamiento de bordes fracturados por bruxismo.",
    tonoDeseado: "BL3 (Blanco Estético Juvenil)",
    numeroDientes: "8 Superiores",
    tags: ["Resina Estratificada", "Cierre Diastema", "1 Sola Cita", "Placa Miorrelajante"],
    mensaje: "Busco una opción estética de rápida entrega en una sola sesión y protección nocturna para el bruxismo.",
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    fotoSonrisaUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=80",
    aiAnalysis: {
      diagnosticoEstetico: "Diastema interincisal de 1.8mm con pérdida de guía anterior por desgaste. Excelente anatomía gingival.",
      tratamientoRecomendado: "Diseño de sonrisa directo en resinas compuestas de nanotecnología (3M Filtek / Tokuyama) + férula de descarga.",
      tiempoEstimado: "1 sesión clínica (4 horas)",
      sugerenciasSeguimiento: [
        "Diseño digital de proporción áurea para cierre anatómico",
        "Confección de placa miorrelajante de acrílico termocurado"
      ],
      puntuacionPotencial: 94,
      timestamp: "2026-08-19 11:15"
    },
    createdAt: "2026-08-19 11:15",
    status: "en_proceso"
  },
  {
    id: "pac-003",
    nombre: "Dra. Sofía Rincón Varela",
    email: "sofia.rincon@saludconectada.org",
    telefono: "+57 310 456 7890",
    ciudad: "Bogotá, Colombia",
    categoria: "Aclaramiento Dental + Gingivoplastia",
    motivoConsulta: "Pigmentaciones por antibióticos en la infancia y exceso de encía al sonreír (sonrisa gingival).",
    tonoDeseado: "A1 (Natural Máximo Brillo)",
    numeroDientes: "Arcada Completa",
    tags: ["Sonrisa Gingival", "Blanqueamiento Láser", "Recontorneo Encías", "Profilaxis Profunda"],
    mensaje: "Quiero mostrar menos encía y que mis dientes naturales recuperen un tono brillante y blanco sin carillas invasivas.",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    fotoSonrisaUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=80",
    aiAnalysis: {
      diagnosticoEstetico: "Exposición gingival de 3.5mm compatible con erupción pasiva alterada. Dientes bien alineados con saturación cromática A3.",
      tratamientoRecomendado: "Gingivoplastia láser diodo mínimamente invasiva + protocolo de blanqueamiento dual clínico y ambulatorio.",
      tiempoEstimado: "2 sesiones separadas por 10 días de cicatrización",
      sugerenciasSeguimiento: [
        "Evaluación de sondaje periodontal y biotipo gingival",
        "Sesión láser con anestesia computarizada indolora"
      ],
      puntuacionPotencial: 90,
      timestamp: "2026-08-18 16:45"
    },
    createdAt: "2026-08-18 16:45",
    status: "contactado"
  }
];

export const initialPortfolio: PortfolioItem[] = [
  {
    id: "sonrisa-1",
    titulo: "Transformación con Lentes Cerámicos E-Max Oficial",
    categoria: "Carillas Cerámicas",
    procedimiento: "10 Lentes Cerámicos Disilicato de Litio",
    duracion: "2 Citas (8 días)",
    tonoAntes: "A3 (Amarillento / Desgastado)",
    tonoDespues: "BL2 (Blanco Radiante Natural)",
    descripcion: "Restauración de armonía dental en paciente con microdoncia y bordes astillados. Planificación digital 3D y carillas de 0.3mm sin tallado agresivo.",
    imagen: "https://zwchnnxevxspfczvyqoh.supabase.co/storage/v1/object/sign/imagenes/video%20pagina%20wed%20(1).jpeg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yM2I1NjU3OC1kNmRiLTQxM2ItOGVjOC04NmY0ODA0MzA3ZGQiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZW5lcy92aWRlbyBwYWdpbmEgd2VkICgxKS5qcGVnIiwic2NvcGUiOiJkb3dubG9hZCIsImlhdCI6MTc4NzE5MTQzOSwiZXhwIjoxODE4NzI3NDM5fQ.6V-xjYBJIeJKKdOvNSj-aaE48RxO0PsD5RQ9ld0p3Gc",
    imagenAntes: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&auto=format&fit=crop&q=80",
    tags: ["E-Max CAD/CAM", "Cero Desgaste", "Brillo Permanente", "DSD 3D", "Ejecutivos & Creadores", "Novias & Eventos"],
    metricas: "100% Satisfacción · Garantía 10 Años",
    testimonio: "Andrea (28 años, Conferencista): «Ocultaba mi sonrisa al reír en fotos y conferencias; hoy hablo ante miles de personas con total seguridad y orgullo.»"
  },
  {
    id: "sonrisa-2",
    titulo: "Diseño en Resinas de Alta Estética Estratificada",
    categoria: "Resinas Compuestas",
    procedimiento: "8 Carillas Directas en Resina Nanohíbrida",
    duracion: "1 Sesión (4 horas)",
    tonoAntes: "A2 (Con Diastemas Centrales)",
    tonoDespues: "BL3 (Blanco Juvenil Pulido)",
    descripcion: "Cierre de diastemas y redefinición de ángulos incisales mediante técnica de estratificación por capas con resina alemana de alto brillo.",
    imagen: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=700&auto=format&fit=crop&q=80",
    imagenAntes: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=700&auto=format&fit=crop&q=80",
    tags: ["Estratificación Directa", "Diastemas / Espacios", "Inmediato", "Resina 3M", "1 Sola Cita"],
    metricas: "Entrega el Mismo Día",
    testimonio: "Mateo (24 años, Diseñador): «Toda mi vida tuve el espacio entre los dientes del frente; en solo 4 horas salí con una sonrisa continua y natural sin desgastar mis dientes.»"
  },
  {
    id: "sonrisa-3",
    titulo: "Armonización Gingival Láser + Blanqueamiento Philips Zoom",
    categoria: "Aclaramiento & Encías",
    procedimiento: "Recontorneo Gingival + Aclaramiento LED",
    duracion: "2 Citas Clínicas",
    tonoAntes: "A3.5 (Manchas Profundas)",
    tonoDespues: "B1 (Blanco Nieve)",
    descripcion: "Corrección de sonrisa gingival asimétrica mediante láser diodo de rápida cicatrización complementado con 3 ciclos de aclaramiento clínico con peróxido de hidrógeno.",
    imagen: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=700&auto=format&fit=crop&q=80",
    imagenAntes: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=700&auto=format&fit=crop&q=80",
    tags: ["Láser Diodo", "Manchas & Color", "Zoom WhiteSpeed", "Novias & Eventos", "Dientes Propios"],
    metricas: "-8 Tonos en la Guía Vita",
    testimonio: "Valeria (29 años, Novia): «Me casaba en dos semanas y no quería carillas; con el recorte láser y el blanqueamiento mi sonrisa lució perfecta en todas las fotos de la boda.»"
  },
  {
    id: "sonrisa-4",
    titulo: "Rehabilitación Estética Total Arcada Superior",
    categoria: "Rehabilitación Integral",
    procedimiento: "12 Coronas y Carillas Monolíticas de Zirconio",
    duracion: "3 Citas Clínicas",
    tonoAntes: "A4 (Restauraciones Antiguas Oscuras)",
    tonoDespues: "BL1 (Hollywood White)",
    descripcion: "Reemplazo de restauraciones desadaptadas y oscurecidas por carillas de zirconio translúcido multicapa con sellado marginal microscópico.",
    imagen: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=700&auto=format&fit=crop&q=80",
    imagenAntes: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=700&auto=format&fit=crop&q=80",
    tags: ["Zirconio Multicapa", "Desgaste & Bruxismo", "Máxima Resistencia", "BL1", "Ejecutivos & Creadores"],
    metricas: "Resistencia > 1200 MPa",
    testimonio: "Dr. Fernando (45 años, Cirujano): «El bruxismo había desgastado mis dientes dejándolos amarillos y pequeños. El cambio funcional y estético me quitó 10 años de encima.»"
  }
];

export const initialBlogPosts: BlogPost[] = [
  {
    id: "blog-1",
    titulo: "¿Carillas de Resina o Lentes Cerámicos? Guía Definitiva 2026",
    extracto: "Conoce las ventajas, durabilidad, costos y diferencias clave entre resina estratificada y porcelana disilicato de litio E-max.",
    contenido: "Al momento de planificar un diseño de sonrisa, la elección del material es uno de los pasos más importantes. Las carillas de resina son directas, reversibles y se realizan en una sola sesión, ideales para pacientes jóvenes o presupuestos moderados. Por otro lado, los lentes cerámicos (porcelana E-max o zirconio) ofrecen máxima longevidad (más de 15 años), estabilidad de color absoluta ante café, vino y tabaco, y una translucidez idéntica al esmalte natural...",
    autor: "Dr. Andrés Valenzuela (Especialista en Estética)",
    fecha: "18 Ago 2026",
    tiempoLectura: "5 min",
    categoria: "Materiales & Procedimientos",
    imagen: "https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "blog-2",
    titulo: "Qué es el Digital Smile Design (DSD) y por qué previene sorpresas",
    extracto: "Descubre cómo la fotografía clínica, el video dinámico y la simulación 3D te permiten ver y probar tu nueva sonrisa antes de tocar un solo diente.",
    contenido: "El concepto Digital Smile Design (DSD) revolucionó la odontología cosmética mundial. Mediante un protocolo de fotografía facial y análisis de la proporción áurea con respecto a la línea de los ojos, labios y mentón, el odontólogo diseña virtualmente la forma y tamaño ideales de tus dientes. Luego, gracias a una maqueta (mockup en boca), el paciente puede verse en el espejo con su nueva sonrisa antes de comenzar el tratamiento...",
    autor: "Dra. Carolina Méndez (Diseñadora de Sonrisas)",
    fecha: "14 Ago 2026",
    tiempoLectura: "4 min",
    categoria: "Tecnología 3D",
    imagen: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=80"
  },
  {
    id: "blog-3",
    titulo: "Cuidados Esenciales para Mantener tu Sonrisa Impecable por Años",
    extracto: "Recomendaciones odontológicas para el cuidado diario, pastas dentales no abrasivas, uso de seda dental y ferula nocturna.",
    contenido: "Un diseño de sonrisa exitoso requiere de un mantenimiento adecuado para preservar su brillo y sellado por décadas. Es fundamental utilizar cepillos de cerdas ultra suaves, evitar pastas blanqueadoras abrasivas que puedan rayar la resina o el pulido cerámico, y asistir a limpiezas profesionales cada 6 meses. Para pacientes con tendencia al bruxismo, una férula nocturna de descarga es indispensable...",
    autor: "Dra. Juliana Ospina (Rehabilitadora Oral)",
    fecha: "08 Ago 2026",
    tiempoLectura: "4 min",
    categoria: "Mantenimiento & Salud",
    imagen: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=80"
  }
];

export const initialFAQs = [
  {
    id: "faq-1",
    pregunta: "¿Cuánto dura un diseño de sonrisa en Carillas Cerámicas vs Resina?",
    respuesta: "Las Carillas Cerámicas (Disilicato de litio E-max) tienen una vida útil de 12 a 20+ años, manteniendo su brillo y color inalterable sin mancharse con café, vino o tabaco. El diseño en Resinas de Alta Estética dura entre 5 a 8 años y requiere un control de pulido anual para conservar su brillo.",
    categoria: "durabilidad",
    destacada: true
  },
  {
    id: "faq-2",
    pregunta: "¿El procedimiento duele o se desgastan mucho los dientes naturales?",
    respuesta: "No, en Diseñor Sonreir aplicamos protocolos mínimamente invasivos y tecnología 'No-Prep' o microdesgaste guiado por microscopio (0.2 - 0.3 mm). El tratamiento es 100% indoloro gracias a anestesia digital computarizada sin agujas molestas.",
    categoria: "procedimiento",
    destacada: true
  },
  {
    id: "faq-3",
    pregunta: "¿Cuáles son las formas de pago y planes de financiamiento?",
    respuesta: "Ofrecemos diversas facilidades: pago en efectivo, transferencias bancarias, tarjetas de crédito (hasta 36 cuotas sin intereses con bancos aliados) y planes de pago directo por fases del tratamiento. Además, la valoración con escaneo 3D puede deducirse del costo total.",
    categoria: "precios",
    destacada: true
  },
  {
    id: "faq-4",
    pregunta: "¿Cómo elijo el tono adecuado? ¿BL1, BL2 o BL3?",
    respuesta: "En la cita de diseño analizamos tu tono de piel, esclerótica de los ojos y preferencias personales: BL1 es el blanco ultra brillante estilo Hollywood; BL2 es nuestro tono más solicitado (blanco radiante con naturalidad lumínica); BL3 es un blanco suave y juvenil; y A1 es el tono natural estándar.",
    categoria: "procedimiento",
    destacada: true
  },
  {
    id: "faq-5",
    pregunta: "¿Puedo ver el resultado antes de comenzar el tratamiento?",
    respuesta: "¡Sí! Con nuestra tecnología Digital Smile Design (DSD) realizamos un escaneo 3D y una prueba física en boca (Mockup estético). Podrás verte en el espejo con tu nueva sonrisa, evaluar la forma de los dientes y hacer cambios antes de la fabricación definitiva.",
    categoria: "tecnologia",
    destacada: true
  },
  {
    id: "faq-6",
    pregunta: "¿Cómo aparto mi cita de valoración y qué incluye?",
    respuesta: "Puedes apartar tu cita directamente en este sistema interactivo o escribirnos a través de nuestro enlace directo de WhatsApp. La cita incluye: escaneo intraoral 3D de alta definición, fotografías clínicas diagnósticas, evaluación facial y plan de tratamiento personalizado.",
    categoria: "citas",
    destacada: true
  },
  {
    id: "faq-7",
    pregunta: "¿Cuánto tiempo toma todo el proceso de transformación?",
    respuesta: "Para diseño en Resina de Alta Estética: se realiza en 1 sola sesión clínica (aproximadamente 3 a 5 horas). Para Carillas Cerámicas E-Max: toma de 2 a 3 citas en un lapso de 5 a 10 días laborables con pruebas estéticas intermedias.",
    categoria: "citas",
    destacada: false
  },
  {
    id: "faq-8",
    pregunta: "¿Qué cuidados debo tener después de mi diseño de sonrisa?",
    respuesta: "Cepillado suave 3 veces al día con crema dental no abrasiva, uso diario de hilo dental o irrigador bucal, uso de placa protectora oclusal (férula nocturna) si sufres de bruxismo, y acudir a tu profilaxis de control cada 6 meses.",
    categoria: "cuidados",
    destacada: false
  }
];

export const initialReviews: import('../types').UserReview[] = [
  {
    id: "rev-1",
    nombre: "Valentina Restrepo M.",
    ciudad: "Medellín, Colombia",
    tratamiento: "Carillas Cerámicas E-Max",
    tono: "BL2 Lumínico",
    puntuacion: 5,
    comentario: "¡La mejor decisión de mi vida! Tenía mucho temor por el desgaste de mis dientes, pero el equipo de Diseñor Sonreir utilizó la tecnología No-Prep. Quedé impresionada con el tono BL2, se ve blanquísimo pero súper natural con la luz. Además, pude financiarlo con Addi a 0% de interés.",
    fecha: "Hace 3 días",
    verificado: true,
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
    fotoResultadoUrl: "https://images.unsplash.com/photo-1588776814546-1ffcf47267a5?w=600&auto=format&fit=crop&q=80",
    recomienda: true,
    destacado: true
  },
  {
    id: "rev-2",
    nombre: "Dr. Carlos Eduardo Meza",
    ciudad: "Bogotá, Colombia",
    tratamiento: "Diseño en Resina de Alta Estética",
    tono: "BL3 Natural",
    puntuacion: 5,
    comentario: "Excelente profesionalismo. Todo el procedimiento de 10 carillas en resina se realizó en una sola sesión de 4 horas sin nada de dolor. La atención del asistente virtual y el agendamiento por WhatsApp fue inmediato.",
    fecha: "Hace 1 semana",
    verificado: true,
    avatarUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80",
    fotoResultadoUrl: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&auto=format&fit=crop&q=80",
    recomienda: true,
    destacado: true
  },
  {
    id: "rev-3",
    nombre: "Mariana Gómez Londoño",
    ciudad: "Cali, Colombia",
    tratamiento: "Carillas Cerámicas E-Max + Gingivoplastia",
    tono: "BL1 Hollywood",
    puntuacion: 5,
    comentario: "Buscaba el tono BL1 estilo Hollywood y el resultado superó mis expectativas. La simulación 3D DSD previa me dio toda la seguridad de cómo iba a quedar. Pagué el 40% inicial por PSE y el resto financiado sin ningún inconveniente.",
    fecha: "Hace 2 semanas",
    verificado: true,
    avatarUrl: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80",
    fotoResultadoUrl: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=600&auto=format&fit=crop&q=80",
    recomienda: true,
    destacado: true
  },
  {
    id: "rev-4",
    nombre: "Juan Pablo Jaramillo",
    ciudad: "Manizales, Colombia",
    tratamiento: "Blanqueamiento Láser + Bordes Incisales",
    tono: "A1 Brillante",
    puntuacion: 5,
    comentario: "Cero sensibilidad post-tratamiento. Tenía manchas por café y en dos sesiones mis dientes se aclararon 4 tonos. Muy recomendada la atención y las opciones de pago con Nequi y tarjeta.",
    fecha: "Hace 3 semanas",
    verificado: true,
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80",
    recomienda: true,
    destacado: false
  },
  {
    id: "rev-5",
    nombre: "Camila Andrea Rojas",
    ciudad: "Bucaramanga, Colombia",
    tratamiento: "Carillas Cerámicas E-Max",
    tono: "BL2 Lumínico",
    puntuacion: 5,
    comentario: "Viajé exclusivamente para realizarme el tratamiento con el equipo de Diseñor Sonreir. En 6 días me entregaron mis carillas definitivas. ¡Son unos artistas de la odontología estética!",
    fecha: "Hace 1 mes",
    verificado: true,
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80",
    fotoResultadoUrl: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=600&auto=format&fit=crop&q=80",
    recomienda: true,
    destacado: false
  }
];

export const initialPaymentMethods: import('../types').PaymentMethodItem[] = [
  {
    id: "pm-visa",
    nombre: "Visa Crédito & Débito",
    categoria: "tarjetas",
    descripcion: "Aceptamos todas las tarjetas Visa nacionales e internacionales.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5e/Visa_Inc._logo.svg/200px-Visa_Inc._logo.svg.png",
    badge: "0% Interés hasta 12 meses"
  },
  {
    id: "pm-mastercard",
    nombre: "Mastercard",
    categoria: "tarjetas",
    descripcion: "Transacciones seguras en crédito y débito.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2a/Mastercard-logo.svg/200px-Mastercard-logo.svg.png",
    badge: "Cuotas diferidas"
  },
  {
    id: "pm-amex",
    nombre: "American Express",
    categoria: "tarjetas",
    descripcion: "Tarjetas Amex nacionales e internacionales.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/30/American_Express_logo_%282018%29.svg/200px-American_Express_logo_%282018%29.svg.png",
    badge: "Puntos & Millas"
  },
  {
    id: "pm-pse",
    nombre: "PSE Pagos Seguros en Línea",
    categoria: "digital",
    descripcion: "Débito bancario directo desde cualquier cuenta de ahorros o corriente.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/PSE_Logo.svg/200px-PSE_Logo.svg.png",
    badge: "Sin costo adicional"
  },
  {
    id: "pm-nequi",
    nombre: "Nequi",
    categoria: "billeteras",
    descripcion: "Transferencias inmediatas por código QR o número de cuenta.",
    logo: "https://seeklogo.com/images/N/nequi-logo-2FEA1FD1C4-seeklogo.com.png",
    badge: "Pago Inmediato"
  },
  {
    id: "pm-daviplata",
    nombre: "DaviPlata",
    categoria: "billeteras",
    descripcion: "Pagos ágiles sin costo desde tu app móvil DaviPlata.",
    logo: "https://seeklogo.com/images/D/daviplata-logo-FE15516089-seeklogo.com.png",
    badge: "Instantáneo"
  },
  {
    id: "pm-bancolombia",
    nombre: "Bancolombia QR & Transferencia",
    categoria: "digital",
    descripcion: "Transferencias directas y código QR Bancolombia en recepción.",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Bancolombia_logo.svg/200px-Bancolombia_logo.svg.png",
    badge: "QR disponible"
  },
  {
    id: "pm-efectivo",
    nombre: "Efectivo & Pagos en Clínica",
    categoria: "efectivo",
    descripcion: "Pago en caja física con recibo y factura electrónica oficial.",
    logo: "https://images.unsplash.com/photo-1559526324-4b87b5e36e44?w=100&auto=format&fit=crop&q=80",
    badge: "Descuento especial"
  },
  {
    id: "pm-internacional",
    nombre: "Transferencias Internacionales & Zelle / USDT",
    categoria: "internacional",
    descripcion: "Facilidades para pacientes de turismo dental (Zelle, Swift, USDT).",
    logo: "https://images.unsplash.com/photo-1621416894569-0f39ed31d247?w=100&auto=format&fit=crop&q=80",
    badge: "Turismo Dental"
  }
];

export const initialFinancingPlans: import('../types').FinancingPlanItem[] = [
  {
    id: "fin-addi",
    proveedor: "Addi",
    logo: "https://seeklogo.com/images/A/addi-logo-9A9DFDE6B5-seeklogo.com.png",
    titulo: "Financiación Addi 0% Interés",
    descripcion: "Paga tu diseño de sonrisa a 3 cuotas con 0% de interés y 0% de costos ocultos, o difiere hasta en 24 cuotas con aprobación en 1 minuto.",
    plazo: "3 a 24 cuotas",
    interes: "0% Tasa en 3 cuotas",
    requisitos: [
      "Solo con tu número de cédula colombiana",
      "Número de WhatsApp activo",
      "Sin papeleos ni certificados laborales",
      "Aprobación digital en menos de 2 minutos"
    ],
    destacado: true
  },
  {
    id: "fin-sistecredito",
    proveedor: "Sistecrédito",
    logo: "https://seeklogo.com/images/S/sistecredito-logo-4D6FBBFE11-seeklogo.com.png",
    titulo: "Crédito Rápido Sistecrédito",
    descripcion: "Financia el 100% de tu procedimiento odontológico con cuotas quincenales o mensuales flexibles según tu presupuesto.",
    plazo: "1 a 12 meses",
    interes: "Tasas preferenciales de salud",
    requisitos: [
      "Cédula de ciudadanía física o digital",
      "Sin historial crediticio obligatorio",
      "Respuesta inmediata en clínica"
    ],
    destacado: true
  },
  {
    id: "fin-directa",
    proveedor: "Financiación Directa Clínica",
    logo: "https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=100&auto=format&fit=crop&q=80",
    titulo: "Plan por Fases Clínicas (Sin Intereses)",
    descripcion: "Divide tu tratamiento en 3 pagos cómodos a lo largo de tu evolución clínica sin entidades financieras ni intereses.",
    plazo: "Durante el tratamiento (1 a 3 fases)",
    interes: "0% Intereses garantizado",
    requisitos: [
      "40% en la cita de escaneo y diseño DSD",
      "30% en la sesión de preparación / prueba de Mockup",
      "30% al momento de la cementación y entrega definitiva"
    ],
    destacado: true
  },
  {
    id: "fin-bancaria",
    proveedor: "0% Tasa Bancos Aliados",
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/Bancolombia_logo.svg/200px-Bancolombia_logo.svg.png",
    titulo: "Alianzas Bancarias 0% Interés",
    descripcion: "Difiere tu pago a 6 o 12 meses con tarjetas de crédito participantes (Bancolombia, Davivienda, Scotiabank Colpatria, BBVA).",
    plazo: "6 a 12 meses",
    interes: "0% Interés promocional",
    requisitos: [
      "Tarjeta de crédito de bancos con convenio",
      "Cupo disponible para el valor del procedimiento",
      "Aplica en el datáfono físico de la clínica"
    ],
    destacado: false
  }
];

export const initialLegalPermits: LegalPermit[] = [
  {
    id: "permiso-reps-salud",
    codigo: "REPS-1100109283-01",
    entidadEmisora: "Ministerio de Salud y Protección Social / Secretaría de Salud",
    nombrePermiso: "Registro Especial de Prestadores de Servicios de Salud (REPS)",
    tipo: "habilitacion_salud",
    numeroResolucion: "Resolución No. 004829 de Habilitación Sanitaria",
    fechaEmision: "15 de Enero de 2024",
    fechaVencimiento: "15 de Enero de 2029 (Vigente)",
    estado: "vigente",
    alcance: "Prestación de Servicios de Odontología General, Estética Dental de Alta Complejidad, Rehabilitación Oral y Periodoncia.",
    descripcion: "Certificado oficial de cumplimiento del Sistema Único de Habilitación (SUH), garantizando que las instalaciones, equipos, esterilización, talento humano y procesos clínicos cumplen con los más estrictos estándares de seguridad del paciente.",
    sede: "Sede Principal: Av. Médica de Especialistas 102, Piso 4",
    inspeccionadoPor: "Comisión Técnica de Vigilancia y Control en Salud",
    qrVerificacion: "https://prestadores.minsalud.gov.co/habilitacion/consultas/prestador.aspx?cod=1100109283",
    caracteristicasClave: [
      "Código de Habilitación Activo en el REPS Nacional",
      "Infraestructura clínica con ventilación y bioseguridad grado hospitalario",
      "Central de Esterilización automatizada con autoclave clase B y monitoreo biológico",
      "Auditoría técnica de habilitación aprobada con 100% de conformidad"
    ]
  },
  {
    id: "permiso-invima-materiales",
    codigo: "INVIMA-DM-2023-0019482",
    entidadEmisora: "INVIMA (Instituto Nacional de Vigilancia de Medicamentos y Alimentos)",
    nombrePermiso: "Certificado Sanitario de Dispositivos Médicos y Biomateriales Dentales",
    tipo: "invima",
    numeroResolucion: "Registro Sanitario INVIMA No. 2023DM-0019482-R1",
    fechaEmision: "04 de Febrero de 2023",
    fechaVencimiento: "04 de Febrero de 2028 (Vigente)",
    estado: "vigente",
    alcance: "Importación, almacenamiento, trazabilidad y uso clínico de Disilicato de Litio IPS e.max® Ivoclar, Resinas Tokuyama Dental® Estelite Asteria y Geles Zoom® Philips.",
    descripcion: "Acredita que el 100% de los biomateriales cerámicos, resinas nanohíbridas y agentes blanqueadores empleados en los diseños de sonrisa cuentan con registro sanitario INVIMA original, trazabilidad de lote y certificado de autenticidad del fabricante.",
    sede: "Laboratorio Clínico y Quirófano Estético",
    inspeccionadoPor: "Dirección de Dispositivos Médicos y Otras Tecnologías - INVIMA",
    qrVerificacion: "https://consultaregistro.invima.gov.co/Consultas/registrosanitario?reg=2023DM-0019482",
    caracteristicasClave: [
      "100% Cerámica Original Ivoclar IPS e.max CAD / Press con código de autenticidad",
      "Resinas fotopolimerizables nanorrellenas certificadas biocompatibles",
      "Trazabilidad de lote entregada en el carnet de garantía de cada paciente",
      "Cero uso de polímeros o resinas no autorizadas para uso intraoral"
    ]
  },
  {
    id: "permiso-rx-radiologia",
    codigo: "LPR-RAD-2023-8841",
    entidadEmisora: "Secretaría Distrital de Salud - Subdirección de Vigilancia Radiológica",
    nombrePermiso: "Licencia de Práctica Médica y Seguridad Radiológica (Rayos X y CBCT 3D)",
    tipo: "radiologia",
    numeroResolucion: "Licencia No. 2023-RAD-08841",
    fechaEmision: "10 de Noviembre de 2023",
    fechaVencimiento: "10 de Noviembre de 2027 (Vigente)",
    estado: "vigente",
    alcance: "Operación de Equipos de Radiodiagnóstico Odontológico Digital, Sensor Intraoral HD y Escáner Tomográfico CBCT 3D.",
    descripcion: "Autorización para el funcionamiento de equipos emisores de radiación ionizante para diagnóstico maxilofacial, con blindaje plomado certificado, control dosimétrico periódico del personal y mínima dosis de radiación para el paciente.",
    sede: "Unidad de Imagenología Digital y Escaneo 3D",
    inspeccionadoPor: "Oficina de Seguridad y Protección Radiológica",
    qrVerificacion: "https://saludcapital.gov.co/proteccion-radiologica/licencias?id=2023-RAD-08841",
    caracteristicasClave: [
      "Salas blindadas con láminas de plomo y vidrios plomados certificados",
      "Dosimetría mensual continua del personal asistencial",
      "Sensores digitales con tecnología de reducción de radiación del 80% (ALARA)",
      "Mantenimiento preventivo y calibración semestral de emisores"
    ]
  },
  {
    id: "permiso-mercantil-ccb",
    codigo: "NIT-901482910-3",
    entidadEmisora: "Cámara de Comercio de Bogotá / SuperSociedades",
    nombrePermiso: "Matrícula Mercantil y Registro de Empresa de Salud",
    tipo: "mercantil",
    numeroResolucion: "Matrícula Mercantil No. 03492819 / RUES",
    fechaEmision: "12 de Marzo de 2021",
    fechaVencimiento: "Renovación Anual Ordinaria Marzo 2026 (Al Día)",
    estado: "renovado",
    alcance: "Sociedad Comercial dedicada legalmente a la Operación de Clínicas Odontológicas Especializadas, Diseño de Sonrisa y Odontología Digital.",
    descripcion: "Personería jurídica formalmente constituida, al día con obligaciones tributarias (DIAN), parafiscales y comerciales bajo la denominación Diseñor Sonreir S.A.S.",
    sede: "Av. Médica de Especialistas 102, Piso 4",
    inspeccionadoPor: "Superintendencia de Industria y Comercio / DIAN",
    qrVerificacion: "https://rues.org.co/consulta-empresarial?nit=9014829103",
    caracteristicasClave: [
      "Facturación Electrónica DIAN con soporte legal para seguros y deducción fiscal",
      "Póliza de Responsabilidad Civil Extracontractual y Médica Profesional vigente",
      "Contratación directa y formal del equipo clínico y administrativo",
      "Cumplimiento del Estatuto del Consumidor (Ley 1480 de 2011)"
    ]
  },
  {
    id: "permiso-rethus-colegio",
    codigo: "RETHUS-ODONT-COL-9481",
    entidadEmisora: "Colegio Odontológico Colombiano & Ministerio de Salud",
    nombrePermiso: "Inscripción en el Registro Único Nacional de Talento Humano en Salud (ReTHUS)",
    tipo: "rethus",
    numeroResolucion: "Resolución Profesional MinSalud No. 12948-TP",
    fechaEmision: "Registro Permanente Vigente",
    fechaVencimiento: "Habilitación Activa Continua",
    estado: "vigente",
    alcance: "Certificación de Odontólogos Especialistas en Rehabilitación Oral, Ortodoncia, Periodoncia y Estética Dental Avanzada.",
    descripcion: "Garantía de que todo el cuerpo facultativo de especialistas cuenta con títulos convalidados, registro en ReTHUS nacional, colegiatura activa y más de 12 años de experiencia en diseño de sonrisa.",
    sede: "Dirección Médica y Cuerpo Asistencial",
    inspeccionadoPor: "Tribunal de Ética Odontológica",
    qrVerificacion: "https://web.sispro.gov.co/rethus/WebConsultas/ConsultarTalentoHumano.aspx",
    caracteristicasClave: [
      "100% Especialistas con postgrado universitario certificado",
      "Membresías activas en Sociedades Científicas de Odontología Estética",
      "Pólizas de Seguro Médico de Responsabilidad Profesional por $1.000 Millones",
      "Educación médica continua internacional y actualización anual en DSD"
    ]
  },
  {
    id: "permiso-pgirh-ambiental",
    codigo: "PGIRH-RES-2024-5109",
    entidadEmisora: "Secretaría de Ambiente & Empresa Especializada de Gestión Ambiental",
    nombrePermiso: "Plan de Gestión Integral de Residuos Hospitalarios y Similares (PGIRH / RH1)",
    tipo: "bioseguridad",
    numeroResolucion: "Certificado Ambiental No. AMB-2024-05109",
    fechaEmision: "02 de Enero de 2024",
    fechaVencimiento: "Auditoría Continua Semestral (Vigente)",
    estado: "auditado",
    alcance: "Manejo, desactivación y disposición final de residuos biológicos, cortopunzantes, químicos y amalgamas con operador certificado.",
    descripcion: "Compromiso ecológico y normativo para el tratamiento responsable de residuos médicos, garantizando cero contaminación ambiental y máxima asepsia dentro de las clínicas.",
    sede: "Central de Bioseguridad y Desechos Asistenciales",
    inspeccionadoPor: "Autoridad Ambiental y Sanitaria",
    qrVerificacion: "https://ambientebogota.gov.co/pgirh-verificacion?cert=AMB-2024-05109",
    caracteristicasClave: [
      "Ruta de recolección especializada con empresa gestora autorizada RH1",
      "Contenedores de cortopunzantes de seguridad con sellado hermético",
      "Trampa ecológica de partículas y filtración de aire HEPA en gabinetes",
      "Trazabilidad de manifiestos de incineración y disposición final"
    ]
  }
];


