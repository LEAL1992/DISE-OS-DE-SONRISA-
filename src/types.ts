export interface PersonRecord {
  id: string;
  nombre: string;
  email: string;
  telefono: string;
  empresa?: string;
  cargo?: string;
  ciudad: string;
  categoria: string; // e.g. "Carillas de Porcelana / Lentes Cerámicos", "Diseño en Resina de Alta Estética", "Aclaramiento Láser", etc.
  resumenProfesional?: string;
  motivoConsulta: string;
  tonoDeseado?: string; // e.g. "BL1 Ultra Blanco", "BL2 Blanco Natural", "A1 Estético", etc.
  numeroDientes?: string; // e.g. "6 Superiores", "8 Superiores", "10 Superiores", "Arcada Completa (20 dientes)"
  tags: string[];
  mensaje: string;
  avatarUrl?: string;
  fotoSonrisaUrl?: string;
  documentName?: string;
  documentData?: string; // base64
  audioUrl?: string;
  audioTranscription?: string;
  aiAnalysis?: {
    sugerenciasSeguimiento: string[];
    puntuacionPotencial: number; // Puntuación de candidato (1-100)
    compatibilidadWeb?: string;
    diagnosticoEstetico?: string;
    tratamientoRecomendado?: string;
    tiempoEstimado?: string;
    timestamp: string;
  };
  createdAt: string;
  status: 'nuevo' | 'contactado' | 'en_proceso' | 'completado';
}

export interface FeatureItem {
  id: string;
  titulo: string;
  descripcion: string;
  icono: string;
  detalles: string[];
}

export interface PortfolioItem {
  id: string;
  titulo: string;
  categoria: string;
  descripcion: string;
  imagen: string; // after photo or main
  imagenAntes?: string; // before photo
  tonoAntes?: string;
  tonoDespues?: string;
  procedimiento: string;
  duracion: string;
  tags: string[];
  dispositivos?: string[];
  metricas: string;
  testimonio?: string;
}

export interface BlogPost {
  id: string;
  titulo: string;
  extracto: string;
  contenido: string;
  autor: string;
  fecha: string;
  tiempoLectura: string;
  categoria: string;
  imagen: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  timestamp: string;
  image?: {
    previewUrl: string;
    mimeType: string;
  };
  audio?: {
    url: string;
  };
  isThinking?: boolean;
}

export interface AppointmentBooking {
  id: string;
  pacienteNombre: string;
  telefono: string;
  email: string;
  tratamiento: string;
  fecha: string;
  hora: string;
  motivo?: string;
  tonoPreferencia?: string;
  estado: 'confirmada' | 'pendiente' | 'completada';
  creadaEn: string;
}

export interface FAQItem {
  id: string;
  pregunta: string;
  respuesta: string;
  categoria: 'precios' | 'procedimiento' | 'durabilidad' | 'cuidados' | 'citas' | 'tecnologia';
  destacada?: boolean;
}

export type ViewportMode = 'desktop' | 'tablet' | 'mobile';

export interface UserReview {
  id: string;
  nombre: string;
  ciudad?: string;
  tratamiento: string;
  tono?: string;
  puntuacion: number; // 1 to 5
  comentario: string;
  fecha: string;
  verificado: boolean;
  avatarUrl?: string;
  fotoResultadoUrl?: string;
  recomienda: boolean;
  destacado?: boolean;
}

export interface PaymentMethodItem {
  id: string;
  nombre: string;
  categoria: 'tarjetas' | 'digital' | 'billeteras' | 'efectivo' | 'internacional';
  descripcion: string;
  logo: string; // URL or icon descriptor
  badge?: string;
}

export interface FinancingPlanItem {
  id: string;
  proveedor: string;
  logo: string;
  titulo: string;
  descripcion: string;
  plazo: string;
  interes: string;
  requisitos: string[];
  destacado?: boolean;
}

export interface LegalPermit {
  id: string;
  codigo: string;
  entidadEmisora: string;
  nombrePermiso: string;
  tipo: 'habilitacion_salud' | 'invima' | 'radiologia' | 'mercantil' | 'bioseguridad' | 'rethus';
  numeroResolucion: string;
  fechaEmision: string;
  fechaVencimiento: string;
  estado: 'vigente' | 'renovado' | 'auditado';
  alcance: string;
  descripcion: string;
  sede: string;
  documentoUrl?: string;
  inspeccionadoPor: string;
  qrVerificacion: string;
  caracteristicasClave: string[];
}

export type AppModuleId = 
  | 'inicio'
  | 'servicios'
  | 'permisos-legales'
  | 'testimonios-pagos'
  | 'faq-citas'
  | 'simulador'
  | 'evaluacion'
  | 'directorio'
  | 'portafolio'
  | 'blog';


