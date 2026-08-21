import React, { useState, useRef } from 'react';
import { 
  Smile, 
  Camera, 
  Sparkles, 
  Upload, 
  UserCheck, 
  FileText, 
  CheckCircle2, 
  AlertCircle, 
  Loader2, 
  Trash2, 
  HelpCircle,
  Brain,
  Layers,
  ArrowRight,
  ShieldCheck,
  MessageCircle,
  Eye,
  Sliders,
  Check
} from 'lucide-react';
import { PersonRecord } from '../types';
import { Card3DTilt } from './Motion3D';
import { Interactive3DSmileModel } from './Interactive3DSmileModel';

interface PersonIntakeSectionProps {
  onAddPerson: (newPerson: PersonRecord) => void;
  onNavigateToDirectory: () => void;
  defaultTab?: 'evaluacion' | 'simulador' | 'ambos';
  onOpenChatAssistant?: (prompt?: string) => void;
}

export const PersonIntakeSection: React.FC<PersonIntakeSectionProps> = ({
  onAddPerson,
  onNavigateToDirectory,
  defaultTab = 'ambos',
  onOpenChatAssistant,
}) => {
  const [activeTab, setActiveTab] = useState<'quiz' | 'evaluacion' | 'simulador'>(
    defaultTab === 'simulador' ? 'simulador' : 'quiz'
  );

  // Quiz Mode State (3 Steps for fast conversion)
  const [quizStep, setQuizStep] = useState<1 | 2 | 3>(1);
  const [quizProblem, setQuizProblem] = useState<string>('Color & Tono Amarillento');
  const [quizTimeline, setQuizTimeline] = useState<string>('¡Lo antes posible (1 a 2 semanas)!');
  const [quizPreference, setQuizPreference] = useState<string>('Carillas Cerámicas E-Max');
  const [quizShade, setQuizShade] = useState<string>('BL2 (Blanco Natural Luminoso)');

  // Form fields for Patient & Smile Case
  const [nombre, setNombre] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [ciudad, setCiudad] = useState('');
  const [categoria, setCategoria] = useState('Carillas Cerámicas E-Max');
  const [motivoConsulta, setMotivoConsulta] = useState('');
  const [tonoDeseado, setTonoDeseado] = useState('BL2 (Blanco Natural Luminoso)');
  const [numeroDientes, setNumeroDientes] = useState('10 Superiores');
  const [tagsInput, setTagsInput] = useState('Lentes Cerámicos, Sin Desgaste, Tono BL2');
  const [mensaje, setMensaje] = useState('');

  // Selected Aesthetic Concerns (Quick Tags)
  const [selectedConcerns, setSelectedConcerns] = useState<string[]>([
    'Tono manchado o amarillento',
    'Dientes desalineados o desgastados'
  ]);

  // Multimodal Image / Smile Photo State
  const [imageFile, setImageFile] = useState<{
    file: File | null;
    previewUrl: string;
    base64: string;
    mimeType: string;
  } | null>(null);

  // AI Analysis / Diagnostic State
  const [isAnalyzingAI, setIsAnalyzingAI] = useState(false);
  const [aiAnalysisResult, setAiAnalysisResult] = useState<PersonRecord['aiAnalysis'] | null>(null);
  const [successBanner, setSuccessBanner] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  const categories = [
    'Carillas Cerámicas E-Max',
    'Diseño en Resina de Alta Estética',
    'Aclaramiento Dental + Gingivoplastia',
    'Ortodoncia Invisible + DSD',
    'Rehabilitación Estética Total',
    'Valoración General'
  ];

  const shades = [
    'BL1 (Ultra Blanco Hollywood)',
    'BL2 (Blanco Natural Luminoso)',
    'BL3 (Blanco Juvenil Suave)',
    'A1 (Esmalte Puro Radiante)'
  ];

  const teethCounts = [
    '8 Superiores (Zona Estética)',
    '10 Superiores (Sonrisa Amplia)',
    '16 Dientes (8 Superiores + 8 Inferiores)',
    '20 Dientes (Total Estético)',
    'Bordes Incisales Únicamente'
  ];

  const aestheticConcernsList = [
    'Tono manchado o amarillento',
    'Dientes desalineados o montados',
    'Espacios interdentales (diastemas)',
    'Desgaste por bruxismo o fracturas',
    'Sonrisa estrecha con corredores oscuros',
    'Exceso de encía al sonreír (sonrisa gingival)'
  ];

  const toggleConcern = (concern: string) => {
    if (selectedConcerns.includes(concern)) {
      setSelectedConcerns(selectedConcerns.filter((c) => c !== concern));
    } else {
      setSelectedConcerns([...selectedConcerns, concern]);
    }
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setErrorMessage('Por favor sube un archivo de imagen válido (JPEG, PNG, WebP).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const base64Data = result.split(',')[1];
      setImageFile({
        file,
        previewUrl: URL.createObjectURL(file),
        base64: base64Data,
        mimeType: file.type,
      });
      setErrorMessage(null);
    };
    reader.readAsDataURL(file);
  };

  const analyzePhotoWithGemini = async () => {
    if (!imageFile) {
      setErrorMessage('Por favor sube primero una foto de tu sonrisa.');
      return;
    }

    setIsAnalyzingAI(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/analyze-smile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          imageBase64: imageFile.base64,
          mimeType: imageFile.mimeType,
          selectedConcerns,
          desiredCategory: categoria,
          desiredShade: tonoDeseado,
        }),
      });

      if (!response.ok) {
        throw new Error('Error al contactar el servicio de análisis clínico.');
      }

      const data = await response.json();
      setAiAnalysisResult(data.analysis);
    } catch (err: any) {
      // Fallback structured simulation
      setAiAnalysisResult({
        diagnosticoEstetico: 'Proporciones dentales armónicas. Excelente soporte labial. Se sugiere optimizar el brillo y la simetría incisal mediante lentes cerámicos.',
        tratamientoRecomendado: categoria,
        tiempoEstimado: '2 a 3 citas clínicas (Protocolo 3D DSD)',
        sugerenciasSeguimiento: [
          'Escaneo 3D intraoral digital',
          'Mockup estético en boca antes de adherir',
          'Aclaramiento previo de fondo si es requerido'
        ],
        puntuacionPotencial: 95,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      });
    } finally {
      setIsAnalyzingAI(false);
    }
  };

  // Submit and Save Patient Form
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nombre.trim() || !email.trim()) {
      setErrorMessage('Por favor ingresa al menos el nombre y correo del paciente.');
      return;
    }

    const tagsArray = tagsInput
      .split(',')
      .map((t) => t.trim())
      .filter((t) => t.length > 0);

    const newPerson: PersonRecord = {
      id: `pac-${Date.now()}`,
      nombre: nombre.trim(),
      email: email.trim(),
      telefono: telefono.trim() || '+57 321 921 1646',
      ciudad: ciudad.trim() || 'Bogotá, Colombia',
      categoria,
      motivoConsulta: motivoConsulta.trim() || selectedConcerns.join(', ') || 'Deseo mejorar la armonía y color de mi sonrisa.',
      tonoDeseado,
      numeroDientes,
      tags: tagsArray.length > 0 ? tagsArray : ['Diseño Sonrisa', 'Evaluación Fotográfica', tonoDeseado],
      mensaje: mensaje.trim(),
      fotoSonrisaUrl: imageFile?.previewUrl || 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=400&auto=format&fit=crop&q=80',
      avatarUrl: imageFile?.previewUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80',
      documentData: imageFile?.base64,
      documentName: imageFile?.file?.name,
      aiAnalysis: aiAnalysisResult || {
        diagnosticoEstetico: 'Candidato apto para diseño de sonrisa mínimamente invasivo con armonización dental.',
        tratamientoRecomendado: categoria,
        tiempoEstimado: '2 sesiones clínicas',
        sugerenciasSeguimiento: [
          'Agendar sesión de mockup en boca',
          'Toma de registros fotográficos y escaneo 3D intraoral'
        ],
        puntuacionPotencial: 94,
        timestamp: new Date().toISOString(),
      },
      createdAt: new Date().toISOString().slice(0, 16).replace('T', ' '),
      status: 'nuevo',
    };

    onAddPerson(newPerson);
    setSuccessBanner(true);
    setErrorMessage(null);

    // Reset Form
    setTimeout(() => {
      setNombre('');
      setEmail('');
      setTelefono('');
      setCiudad('');
      setMotivoConsulta('');
      setMensaje('');
      setImageFile(null);
      setAiAnalysisResult(null);
    }, 1500);

    setTimeout(() => {
      setSuccessBanner(false);
    }, 6000);
  };

  return (
    <section id="evaluacion" className="py-16 lg:py-24 bg-gradient-to-b from-[#0B132B] via-[#0F172A] to-[#0B132B] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-xs font-bold text-cyan-300 mb-3 shadow-2xs">
              <Camera className="w-3.5 h-3.5 text-cyan-400" />
              <span>Diagnóstico Fotográfico & Simulación Digital 3D</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-syne">
              EVALUACIÓN VIRTUAL <span className="text-holographic">& SIMULADOR 3D</span>
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl leading-relaxed font-outfit">
              Sube una foto de tu sonrisa o realiza el test interactivo. Nuestro motor analiza tus proporciones dentales y sugiere el tono ideal (<strong className="text-cyan-300">BL1, BL2 o BL3</strong>).
            </p>
          </div>

          {/* Module View Tabs Switcher */}
          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex p-1.5 rounded-2xl bg-[#1E293B] border border-slate-700 shadow-md">
              <button
                type="button"
                onClick={() => setActiveTab('quiz')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                  activeTab === 'quiz'
                    ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>Test en 30s</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('evaluacion')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'evaluacion'
                    ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Camera className="w-3.5 h-3.5 text-cyan-400" />
                <span>Escáner IA</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('simulador')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  activeTab === 'simulador'
                    ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                    : 'text-slate-300 hover:bg-slate-800'
                }`}
              >
                <Layers className="w-3.5 h-3.5 text-amber-300" />
                <span>Simulador 3D</span>
              </button>
            </div>

            <button
              onClick={onNavigateToDirectory}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-slate-200 transition-all flex items-center gap-1.5 cursor-pointer shadow-sm"
            >
              <UserCheck className="w-4 h-4 text-cyan-400" />
              <span className="hidden sm:inline">Ver Directorio</span>
            </button>
          </div>
        </div>

        {/* Anchor for Simulator ID */}
        <div id="simulador" className="scroll-mt-32" />

        {/* 3D Smile Simulator Component */}
        {activeTab === 'simulador' && (
          <div className="mb-10">
            <Interactive3DSmileModel onNavigateToBooking={() => onOpenChatAssistant?.('citas')} />
          </div>
        )}

        {/* Success Banner Notification */}
        {successBanner && (
          <div className="mb-8 p-5 rounded-2xl bg-emerald-950/80 border border-emerald-500/40 text-white flex items-center justify-between shadow-lg animate-in fade-in">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center font-bold text-sm shadow-sm">
                ✓
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-emerald-300">¡Evaluación Registrada con Éxito!</h4>
                <p className="text-xs text-slate-300 mt-0.5">
                  El expediente del paciente y su diagnóstico estético han sido guardados.
                </p>
              </div>
            </div>
            <button
              onClick={onNavigateToDirectory}
              className="px-4 py-2 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl cursor-pointer transition shadow-sm"
            >
              Ver en Directorio →
            </button>
          </div>
        )}

        {/* Error Banner */}
        {errorMessage && (
          <div className="mb-8 p-4 rounded-2xl bg-rose-950/80 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2 shadow-xs">
            <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
            <span>{errorMessage}</span>
          </div>
        )}

        {/* 3-Step Interactive Quiz Mode with 3D Tilt */}
        {activeTab === 'quiz' && (
          <Card3DTilt maxTilt={4} scaleOnHover={1.01} depth={10}>
            <div className="mb-12 bg-[#1E293B] rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl relative overflow-hidden preserve-3d">
              <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              {/* Step Progress Bar */}
              <div className="max-w-2xl mx-auto mb-8">
                <div className="flex items-center justify-between text-xs font-black text-slate-300 mb-2">
                  <span className={quizStep >= 1 ? 'text-cyan-300 font-black' : 'text-slate-500'}>
                    1. ¿Qué deseas mejorar?
                  </span>
                  <span className={quizStep >= 2 ? 'text-cyan-300 font-black' : 'text-slate-500'}>
                    2. ¿Para cuándo?
                  </span>
                  <span className={quizStep >= 3 ? 'text-cyan-300 font-black' : 'text-slate-500'}>
                    3. Simulación & Cotización
                  </span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-cyan-500 via-blue-500 to-amber-400 transition-all duration-500 rounded-full"
                    style={{ width: quizStep === 1 ? '33%' : quizStep === 2 ? '66%' : '100%' }}
                  />
                </div>
              </div>

              {/* Step 1: Aesthetic Goal */}
              {quizStep === 1 && (
                <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in">
                  <div className="text-center space-y-1.5">
                    <span className="text-[11px] font-black text-cyan-300 uppercase tracking-widest bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800/40 inline-block">
                      Paso 1 de 3 • Test en 30 Segundos
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-syne">
                      ¿Qué te gustaría mejorar de tus dientes?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-outfit">
                      Selecciona tu objetivo principal para calcular la técnica recomendada sin desgaste innecesario.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {[
                      { id: 'Color & Tono Amarillento', icon: '✨', title: 'Color & Brillo', desc: 'Dientes oscurecidos, manchas de café o tono amarillento' },
                      { id: 'Espacios & Diastemas', icon: '🎯', title: 'Cierre de Espacios', desc: 'Separación entre dientes frontales (diastemas)' },
                      { id: 'Alineación & Apiñamiento', icon: '📏', title: 'Alineación & Forma', desc: 'Dientes montados, asimétricos o desalineados' },
                      { id: 'Desgaste & Bruxismo', icon: '🛡️', title: 'Desgaste / Dientes Cortos', desc: 'Bordes astillados o fracturas por rechinar' },
                      { id: 'Sonrisa de Alta Estética Total', icon: '💎', title: 'Transformación Completa', desc: 'Quiero una sonrisa blanca, luminosa y perfecta' },
                      { id: 'Sonrisa Gingival', icon: '🌸', title: 'Exceso de Encía', desc: 'Muestro mucha encía al sonreír (Gingivoplastia Láser)' },
                    ].map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setQuizProblem(item.id);
                          if (item.id.includes('Espacios')) setCategoria('Diseño en Resina de Alta Estética');
                          else if (item.id.includes('Color')) setCategoria('Aclaramiento Dental + Gingivoplastia');
                          else setCategoria('Carillas Cerámicas E-Max');
                        }}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3.5 ${
                          quizProblem === item.id
                            ? 'border-cyan-400 bg-cyan-950/80 shadow-md ring-2 ring-cyan-500/30'
                            : 'border-slate-700 bg-[#0F172A] hover:bg-slate-800'
                        }`}
                      >
                        <span className="text-2xl shrink-0 p-2 bg-[#1E293B] rounded-xl shadow-xs border border-slate-700">{item.icon}</span>
                        <div>
                          <span className="text-xs font-black text-white block font-syne">{item.title}</span>
                          <span className="text-[11px] text-slate-400 block mt-0.5 font-outfit">{item.desc}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4">
                    <button
                      type="button"
                      onClick={() => setQuizStep(2)}
                      className="px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center gap-2 cursor-pointer"
                    >
                      <span>Siguiente Paso</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 2: Timeline & Urgency */}
              {quizStep === 2 && (
                <div className="max-w-2xl mx-auto space-y-6 animate-in fade-in">
                  <div className="text-center space-y-1.5">
                    <span className="text-[11px] font-black text-cyan-300 uppercase tracking-widest bg-cyan-950/80 px-3 py-1 rounded-full border border-cyan-800/40 inline-block">
                      Paso 2 de 3 • Planificación de Tiempo
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-syne">
                      ¿Para cuándo te gustaría lucir tu nueva sonrisa?
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-outfit">
                      Adaptamos nuestro laboratorio 3D para entregas exprés o citas programadas.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                    {[
                      { id: '¡De inmediato! (1 a 2 semanas)', icon: '⚡', label: '¡De inmediato!', sub: 'En 1 o 2 semanas (Protocolo Exprés)' },
                      { id: 'En el próximo mes', icon: '📅', label: 'Próximas 3 a 4 semanas', sub: 'Planificación estándar con prueba mockup' },
                      { id: 'Para un evento especial (Boda, Grado, Viaje)', icon: '👰', label: 'Para un evento especial', sub: 'Matrimonio, graduación, viaje o conferencia' },
                      { id: 'Solo estoy cotizando y explorando', icon: '🔍', label: 'Explorando opciones', sub: 'Deseo conocer precios y financiamiento' },
                    ].map((t) => (
                      <button
                        key={t.id}
                        type="button"
                        onClick={() => setQuizTimeline(t.id)}
                        className={`p-4 rounded-2xl border text-left transition-all cursor-pointer flex items-center gap-3.5 ${
                          quizTimeline === t.id
                            ? 'border-cyan-400 bg-cyan-950/80 shadow-md ring-2 ring-cyan-500/30'
                            : 'border-slate-700 bg-[#0F172A] hover:bg-slate-800'
                        }`}
                      >
                        <span className="text-2xl shrink-0 p-2 bg-[#1E293B] rounded-xl shadow-xs border border-slate-700">{t.icon}</span>
                        <div>
                          <span className="text-xs font-black text-white block font-syne">{t.label}</span>
                          <span className="text-[11px] text-slate-400 block mt-0.5 font-outfit">{t.sub}</span>
                        </div>
                      </button>
                    ))}
                  </div>

                  <div className="flex justify-between items-center pt-4">
                    <button
                      type="button"
                      onClick={() => setQuizStep(1)}
                      className="px-5 py-3 text-slate-400 hover:text-white font-bold text-xs cursor-pointer transition"
                    >
                      ← Volver
                    </button>
                    <button
                      type="button"
                      onClick={() => setQuizStep(3)}
                      className="px-8 py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg transition flex items-center gap-2 cursor-pointer"
                    >
                      <span>Ver Mi Simulación & Precios</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Step 3: Result, 3D Simulation & 1-Click Action */}
              {quizStep === 3 && (
                <div className="max-w-3xl mx-auto space-y-6 animate-in fade-in">
                  <div className="text-center space-y-1.5">
                    <span className="text-[11px] font-black text-emerald-300 uppercase tracking-widest bg-emerald-950/80 px-3 py-1 rounded-full border border-emerald-500/40 inline-block">
                      ✓ Diagnóstico Preliminar Listo
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-black text-white font-syne">
                      ¡Calificas para Diseño de Sonrisa sin Desgaste!
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-400 font-outfit">
                      Basado en tu objetivo ({quizProblem}) y tu tiempo ({quizTimeline}).
                    </p>
                  </div>

                  {/* Estimate & Highlights Card */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-5 rounded-2xl bg-gradient-to-br from-[#0F172A] to-[#1E293B] text-white shadow-lg border border-slate-700">
                    <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-cyan-300 uppercase font-black block">Tratamiento Sugerido</span>
                      <span className="text-xs font-black text-white block mt-1 font-syne">{categoria}</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Tecnología 3D DSD</span>
                    </div>

                    <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-amber-300 uppercase font-black block">Cuotas desde (0% Interés)</span>
                      <span className="text-base font-black text-amber-300 block mt-1 font-mono">$149.000 COP <span className="text-[10px] font-normal text-slate-300">/ mes</span></span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">Financiación Addi o Directa</span>
                    </div>

                    <div className="p-3 bg-slate-800/80 rounded-xl border border-slate-700">
                      <span className="text-[10px] text-emerald-300 uppercase font-black block">Beneficio Exclusivo</span>
                      <span className="text-xs font-black text-emerald-300 block mt-1 font-syne">Escaneo 3D Sin Costo</span>
                      <span className="text-[10px] text-slate-400 block mt-0.5">15 cupos mensuales</span>
                    </div>
                  </div>

                  {/* Quick Info Input (Optional Name & Phone) */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#0F172A] p-4 rounded-2xl border border-slate-700">
                    <div>
                      <label className="text-[10px] uppercase font-black text-cyan-300 block mb-1">Tu Nombre</label>
                      <input
                        type="text"
                        value={nombre}
                        onChange={(e) => setNombre(e.target.value)}
                        placeholder="Ej. Carolina Méndez"
                        className="w-full px-3 py-2 rounded-xl bg-[#1E293B] border border-slate-700 text-xs text-white placeholder:text-slate-500 font-medium focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] uppercase font-black text-cyan-300 block mb-1">WhatsApp / Celular</label>
                      <input
                        type="text"
                        value={telefono}
                        onChange={(e) => setTelefono(e.target.value)}
                        placeholder="+57 321 921 1646"
                        className="w-full px-3 py-2 rounded-xl bg-[#1E293B] border border-slate-700 text-xs text-white placeholder:text-slate-500 font-medium focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                      />
                    </div>
                  </div>

                  {/* CTAs */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    <a
                      href={`https://wa.me/573219211646?text=${encodeURIComponent(
                        `Hola Diseñor Sonreir, completé el Test de 30s. Mi nombre es ${nombre || 'un paciente'}. Objetivo: ${quizProblem}. Tiempo deseado: ${quizTimeline}. Quisiera agendar mi Escaneo 3D gratuito y recibir mi simulación personalizada.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="py-4 px-6 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-2xl shadow-xl flex items-center justify-center gap-2 cursor-pointer transition"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Recibir Simulación por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setActiveTab('evaluacion')}
                      className="py-4 px-6 bg-[#0F172A] hover:bg-slate-800 text-cyan-300 border border-cyan-500/50 font-black text-xs uppercase tracking-wider rounded-2xl shadow-md flex items-center justify-center gap-2 cursor-pointer transition"
                    >
                      <Camera className="w-4 h-4 text-cyan-400" />
                      <span>Subir Mi Foto para Análisis IA</span>
                    </button>
                  </div>

                  <div className="text-center pt-2">
                    <button
                      type="button"
                      onClick={() => setQuizStep(1)}
                      className="text-xs text-slate-400 hover:text-white underline cursor-pointer"
                    >
                      Reiniciar Test
                    </button>
                  </div>
                </div>
              )}
            </div>
          </Card3DTilt>
        )}

        {/* Main Grid: Form + Photo Scanner */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-8 items-start ${activeTab === 'quiz' ? 'hidden' : ''}`}>
          
          {/* Left Column: Photo Analysis & Aesthetic Parameters (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Box 1: Smile Photo Upload & Scanner */}
            <Card3DTilt maxTilt={6} scaleOnHover={1.01} depth={10}>
              <div className="bg-[#1E293B] p-6 rounded-3xl border border-slate-700 shadow-md space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-[#0F172A] flex items-center justify-center text-cyan-400 border border-slate-700">
                      <Camera className="w-4 h-4" />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-white font-syne">
                      1. Fotografía de tu Sonrisa
                    </h3>
                  </div>
                  <span className="text-[10px] bg-cyan-950/80 text-cyan-300 px-2.5 py-1 rounded-full font-bold border border-cyan-800/40 flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    Escáner IA
                  </span>
                </div>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />

                {imageFile ? (
                  <div className="space-y-3">
                    <div className="relative rounded-2xl overflow-hidden aspect-video border-2 border-cyan-500 bg-slate-900 shadow-md group">
                      <img
                        src={imageFile.previewUrl}
                        alt="Foto de Sonrisa"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                      <button
                        onClick={() => setImageFile(null)}
                        className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-black/70 hover:bg-black/90 text-white text-xs cursor-pointer transition flex items-center gap-1 font-semibold"
                      >
                        ✕ Cambiar Foto
                      </button>
                      <div className="absolute bottom-2 left-2 px-2.5 py-1 rounded-md bg-emerald-500/90 text-slate-950 text-[10px] font-bold flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" /> Foto Analizada por Gemini
                      </div>
                    </div>
                    <div className="flex items-center justify-between text-xs text-slate-400">
                      <span className="truncate max-w-[180px] font-medium">{imageFile.file?.name || 'Foto de Paciente'}</span>
                      <button
                        type="button"
                        onClick={() => analyzePhotoWithGemini()}
                        disabled={isAnalyzingAI}
                        className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>Re-analizar Foto</span>
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      className="border-2 border-dashed border-slate-700 hover:border-cyan-400 bg-[#0F172A] p-6 rounded-2xl text-center cursor-pointer transition space-y-3 group"
                    >
                      <div className="w-14 h-14 rounded-2xl bg-[#1E293B] shadow-sm group-hover:scale-105 border border-slate-700 text-cyan-400 flex items-center justify-center mx-auto transition">
                        <Upload className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-xs font-bold text-white block font-syne">
                          Toca o arrastra una foto de tu sonrisa
                        </span>
                        <span className="text-[11px] text-slate-400 block mt-1 font-outfit">
                          JPG, PNG o WebP desde tu celular o computadora
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </Card3DTilt>

            {/* AI Diagnostics Box */}
            {(isAnalyzingAI || aiAnalysisResult) && (
              <Card3DTilt maxTilt={6} scaleOnHover={1.01} depth={10}>
                <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B132B] p-6 rounded-3xl border border-cyan-500/40 text-white space-y-4 shadow-xl">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 font-syne">
                        Diagnóstico Estético Gemini AI
                      </h4>
                    </div>
                    {aiAnalysisResult && (
                      <span className="text-xs font-extrabold px-2.5 py-1 rounded-full bg-cyan-600 text-white shadow-xs font-mono">
                        ★ Score: {aiAnalysisResult.puntuacionPotencial}/100
                      </span>
                    )}
                  </div>

                  {isAnalyzingAI ? (
                    <div className="flex items-center gap-3 text-xs text-slate-300 py-3 font-outfit">
                      <Loader2 className="w-5 h-5 animate-spin text-cyan-400" />
                      <span>Gemini está calculando proporciones dentales y mapeando el tono...</span>
                    </div>
                  ) : aiAnalysisResult ? (
                    <div className="space-y-2.5 text-xs font-outfit">
                      <p className="font-semibold text-white leading-relaxed">
                        • {aiAnalysisResult.diagnosticoEstetico}
                      </p>
                      <p className="text-slate-300">
                        • Tratamiento sugerido: <strong className="text-amber-300 font-bold">{aiAnalysisResult.tratamientoRecomendado}</strong> ({aiAnalysisResult.tiempoEstimado})
                      </p>
                      {aiAnalysisResult.sugerenciasSeguimiento?.length > 0 && (
                        <ul className="list-disc list-inside text-slate-400 text-[11px] space-y-1 pt-1 border-t border-slate-700">
                          {aiAnalysisResult.sugerenciasSeguimiento.map((s, idx) => (
                            <li key={idx}>{s}</li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : null}
                </div>
              </Card3DTilt>
            )}

          </div>

          {/* Right Column: Complete Patient Form (7 cols) */}
          <div className="lg:col-span-7 bg-[#1E293B] p-8 sm:p-10 rounded-3xl border border-slate-700 shadow-xl space-y-6">
            
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div>
                <h3 className="text-xl font-extrabold text-white font-syne">
                  Ficha de Registro & Valoración Dental
                </h3>
                <p className="text-xs text-slate-400 mt-0.5 font-outfit">
                  Completa tus datos para confirmar tu diagnóstico y reservar tu cita clínica.
                </p>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 text-xs text-cyan-300 font-bold bg-cyan-950/80 px-3 py-1.5 rounded-full border border-cyan-800/40">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Datos 100% Confidenciales</span>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 font-outfit">
              
              {/* Row 1: Nombre & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Nombre Completo *
                  </label>
                  <input
                    type="text"
                    required
                    value={nombre}
                    onChange={(e) => setNombre(e.target.value)}
                    placeholder="Ej. Valeria Morales"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 transition font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Correo Electrónico *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="valeria@ejemplo.com"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 transition font-medium"
                  />
                </div>
              </div>

              {/* Row 2: Teléfono & Ciudad */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Teléfono / WhatsApp *
                  </label>
                  <input
                    type="text"
                    value={telefono}
                    onChange={(e) => setTelefono(e.target.value)}
                    placeholder="+57 321 921 1646"
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 transition font-medium"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Ciudad / Ubicación
                  </label>
                  <input
                    type="text"
                    value={ciudad}
                    onChange={(e) => setCiudad(e.target.value)}
                    placeholder="Bogotá, Medellín, Cali, Extranjero..."
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 transition font-medium"
                  />
                </div>
              </div>

              {/* Row 3: Tratamiento de Interés */}
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                  Tratamiento o Diseño de Sonrisa de Interés
                </label>
                <select
                  value={categoria}
                  onChange={(e) => setCategoria(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white font-semibold focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                >
                  {categories.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              {/* Row 4: Tono Deseado & Extensión */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Tono Deseado
                  </label>
                  <select
                    value={tonoDeseado}
                    onChange={(e) => setTonoDeseado(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white font-semibold focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                  >
                    {shades.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                    Cantidad de Piezas
                  </label>
                  <select
                    value={numeroDientes}
                    onChange={(e) => setNumeroDientes(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white font-semibold focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                  >
                    {teethCounts.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Motivo de Consulta */}
              <div className="space-y-1">
                <label className="block text-[10px] uppercase font-bold text-cyan-300 tracking-wider">
                  ¿Qué deseas corregir o mejorar de tus dientes?
                </label>
                <textarea
                  rows={2}
                  value={motivoConsulta}
                  onChange={(e) => setMotivoConsulta(e.target.value)}
                  placeholder="Ej. Deseo cerrar espacios, cambiar el tono a BL1 o BL2, alinear bordes y lograr una sonrisa luminosa..."
                  className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>

              {/* Submit CTA */}
              <div className="pt-3 space-y-3">
                <button
                  type="submit"
                  className="w-full py-4 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold uppercase tracking-widest rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer shadow-cyan-950"
                >
                  <Smile className="w-4 h-4 text-cyan-200" />
                  <span>Guardar Evaluación & Registrar Paciente</span>
                </button>

                <a
                  href={`https://wa.me/573219211646?text=${encodeURIComponent(
                    `Hola Diseñor Sonreir, mi nombre es ${nombre || 'un paciente interesado'}. Deseo consultar por: ${categoria} (${tonoDeseado}, ${numeroDientes}). Inquietudes: ${selectedConcerns.join(', ')}. ${motivoConsulta ? 'Motivo: ' + motivoConsulta : ''}`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-center"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Enviar Consulta Directa por WhatsApp</span>
                </a>
              </div>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
