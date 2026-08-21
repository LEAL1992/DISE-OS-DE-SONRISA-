import React, { useState, useRef, useEffect } from 'react';
import { 
  Sparkles, 
  Send, 
  Camera, 
  X, 
  Bot, 
  User, 
  Loader2, 
  Brain, 
  CheckCircle, 
  Copy, 
  ChevronRight,
  Smile,
  ShieldCheck,
  Calendar,
  Clock,
  HelpCircle,
  MessageCircle,
  Search,
  CheckCircle2,
  CalendarCheck,
  MapPin,
  Phone,
  ArrowRight,
  ChevronDown,
  Trash2,
  Share2
} from 'lucide-react';
import { ChatMessage, PersonRecord, AppointmentBooking, FAQItem } from '../types';
import { initialFAQs } from '../data/initialData';

interface MultimodalAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialPrompt?: string;
  selectedPersonContext?: PersonRecord | null;
  initialTab?: 'chat' | 'citas' | 'faq' | 'mis-citas';
  onAppointmentBooked?: (appointment: AppointmentBooking) => void;
}

export const MultimodalAssistantModal: React.FC<MultimodalAssistantModalProps> = ({
  isOpen,
  onClose,
  initialPrompt,
  selectedPersonContext,
  initialTab = 'chat',
  onAppointmentBooked,
}) => {
  const [activeTab, setActiveTab] = useState<'chat' | 'citas' | 'faq' | 'mis-citas'>(initialTab);

  // Chatbot State
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-0',
      role: 'model',
      text: '¡Hola! Soy tu Asistente IA Especialista en Diseño de Sonrisa de **Diseño Sonreir**. Puedo evaluar fotos de tus dientes, explicar tratamientos (carillas cerámicas E-Max vs resina), resolver preguntas sobre tonos BL1/BL2 o **apartar tu cita de valoración con escaneo 3D**. ¿En qué puedo orientarte hoy?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [enableThinking, setEnableThinking] = useState(true);
  const [attachedImage, setAttachedImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Appointment Booking State
  const [bookingStep, setBookingStep] = useState<1 | 2 | 3 | 4>(1);
  const [bookingData, setBookingData] = useState({
    tratamiento: 'Carillas Cerámicas E-Max',
    fecha: '',
    hora: '10:00 AM',
    pacienteNombre: '',
    telefono: '',
    email: '',
    tonoPreferencia: 'BL2 (Blanco Natural Luminoso)',
    motivo: '',
  });
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);
  const [confirmedAppointment, setConfirmedAppointment] = useState<AppointmentBooking | null>(null);

  // Appointments in storage
  const [appointmentsList, setAppointmentsList] = useState<AppointmentBooking[]>(() => {
    try {
      const saved = localStorage.getItem('disenor_sonreir_citas');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  // FAQ State
  const [faqSearch, setFaqSearch] = useState('');
  const [selectedFaqCategory, setSelectedFaqCategory] = useState<string>('todas');
  const [expandedFaqId, setExpandedFaqId] = useState<string | null>('faq-1');

  const fileInputRef = useRef<HTMLInputElement>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialTab) {
      setActiveTab(initialTab);
    }
  }, [initialTab, isOpen]);

  useEffect(() => {
    if (initialPrompt) {
      setInputMessage(initialPrompt);
      setActiveTab('chat');
    }
  }, [initialPrompt]);

  useEffect(() => {
    if (selectedPersonContext && isOpen) {
      const prompt = `Por favor redacta un plan de tratamiento estético y presupuesto formal para el paciente ${selectedPersonContext.nombre}, interesado en ${selectedPersonContext.categoria} (${selectedPersonContext.tonoDeseado || 'Tono BL2'}, ${selectedPersonContext.numeroDientes || '10 piezas'}). Motivo de consulta: "${selectedPersonContext.motivoConsulta || selectedPersonContext.mensaje}".`;
      setInputMessage(prompt);
      setBookingData((prev) => ({
        ...prev,
        pacienteNombre: selectedPersonContext.nombre || prev.pacienteNombre,
        telefono: selectedPersonContext.telefono || prev.telefono,
        email: selectedPersonContext.email || prev.email,
        tratamiento: selectedPersonContext.categoria || prev.tratamiento,
        motivo: selectedPersonContext.motivoConsulta || prev.motivo,
      }));
    }
  }, [selectedPersonContext, isOpen]);

  useEffect(() => {
    if (activeTab === 'chat') {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isLoading, activeTab]);

  // Set default appointment date to tomorrow if empty
  useEffect(() => {
    if (!bookingData.fecha) {
      const tomorrow = new Date();
      tomorrow.setDate(tomorrow.getDate() + 1);
      const yyyy = tomorrow.getFullYear();
      const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
      const dd = String(tomorrow.getDate()).padStart(2, '0');
      setBookingData((prev) => ({ ...prev, fecha: `${yyyy}-${mm}-${dd}` }));
    }
  }, []);

  if (!isOpen) return null;

  // Handle image upload for smile analysis
  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const mimeType = file.type || 'image/jpeg';
    const reader = new FileReader();
    reader.onload = (event) => {
      const result = event.target?.result as string;
      setAttachedImage({
        base64: result,
        mimeType,
        preview: result,
      });
    };
    reader.readAsDataURL(file);
  };

  // Send message to Gemini Chatbot
  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMessage;
    if (!textToSend.trim() && !attachedImage) return;

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      role: 'user',
      text: textToSend,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: attachedImage ? { previewUrl: attachedImage.preview, mimeType: attachedImage.mimeType } : undefined,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputMessage('');
    const currentImg = attachedImage;
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const apiMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          currentImage: currentImg ? { base64: currentImg.base64, mimeType: currentImg.mimeType } : null,
          enableThinking,
        }),
      });

      if (!res.ok) {
        throw new Error('Error al conectar con el asistente.');
      }

      const data = await res.json();
      const botMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'model',
        text: data.reply || 'He recibido tu mensaje. ¿Deseas que te agendemos una cita de valoración para evaluar tu caso en persona?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, botMsg]);
    } catch (err: any) {
      // Graceful fallback response
      const fallbackMsg: ChatMessage = {
        id: `msg-${Date.now()}`,
        role: 'model',
        text: `Entendido. Para tu caso de **${bookingData.tratamiento}**, recomendamos iniciar con un **Escaneo 3D intraoral** para planificar la forma y el tono (BL1, BL2 o BL3) sin desgaste dental.\n\n¿Te gustaría apartar tu cita de valoración con escaneo incluido?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyText = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2500);
  };

  // Submit appointment booking
  const handleBookingSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingData.pacienteNombre || !bookingData.telefono || !bookingData.fecha) {
      alert('Por favor completa todos los campos requeridos (Nombre, Teléfono y Fecha).');
      return;
    }

    setIsSubmittingBooking(true);
    try {
      const res = await fetch('/api/citas/crear', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(bookingData),
      });
      const result = await res.json();

      const newAppt: AppointmentBooking = result.data || {
        id: `CITA-${Date.now().toString().slice(-6)}`,
        pacienteNombre: bookingData.pacienteNombre,
        telefono: bookingData.telefono,
        email: bookingData.email,
        tratamiento: bookingData.tratamiento,
        fecha: bookingData.fecha,
        hora: bookingData.hora,
        motivo: bookingData.motivo,
        tonoPreferencia: bookingData.tonoPreferencia,
        estado: 'confirmada',
        creadaEn: new Date().toISOString(),
      };

      const updated = [newAppt, ...appointmentsList];
      setAppointmentsList(updated);
      localStorage.setItem('disenor_sonreir_citas', JSON.stringify(updated));
      setConfirmedAppointment(newAppt);
      setBookingStep(4);

      if (onAppointmentBooked) {
        onAppointmentBooked(newAppt);
      }

      // Add confirmation message into chat log
      const confirmationChatMsg: ChatMessage = {
        id: `msg-book-${Date.now()}`,
        role: 'model',
        text: `🎉 **¡Cita Apartada con Éxito!**\n\nEstimado/a **${newAppt.pacienteNombre}**, hemos reservado tu cita para **${newAppt.tratamiento}** el día **${newAppt.fecha} a las ${newAppt.hora}**.\n\nCódigo de Cita: \`${newAppt.id}\`\nSede: **Av. Médica de Especialistas 102, Piso 4**\n\nPuedes confirmar tu asistencia directamente por WhatsApp. ¡Te esperamos!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, confirmationChatMsg]);

    } catch (err: any) {
      alert('Error al apartar la cita: ' + err.message);
    } finally {
      setIsSubmittingBooking(false);
    }
  };

  const handleCancelAppointment = (id: string) => {
    const updated = appointmentsList.filter((a) => a.id !== id);
    setAppointmentsList(updated);
    localStorage.setItem('disenor_sonreir_citas', JSON.stringify(updated));
  };

  // Filter FAQs
  const filteredFAQs = initialFAQs.filter((faq) => {
    const matchesCategory = selectedFaqCategory === 'todas' || faq.categoria === selectedFaqCategory;
    const matchesSearch = 
      faq.pregunta.toLowerCase().includes(faqSearch.toLowerCase()) ||
      faq.respuesta.toLowerCase().includes(faqSearch.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const availableHours = [
    '08:30 AM', '09:30 AM', '10:30 AM', '11:30 AM', 
    '02:00 PM', '03:30 PM', '04:30 PM', '05:30 PM', '06:30 PM'
  ];

  const treatmentOptions = [
    { title: 'Carillas Cerámicas E-Max', desc: 'Disilicato de litio ultrafino 0.3mm, máxima durabilidad (15+ años), brillo inalterable', duration: '2 citas' },
    { title: 'Diseño en Resina de Alta Estética', desc: 'Estratificación artística directa en 1 sola sesión clínica sin desgaste', duration: '1 sesión (4 hrs)' },
    { title: 'Aclaramiento Dental Láser / Zoom', desc: 'Blanqueamiento clínico de alta potencia, hasta 8 tonos más blancos', duration: '1 sesión (1 hr)' },
    { title: 'Gingivoplastia & Armonización Gingival', desc: 'Recorte estético láser para corrección de sonrisa gingival indoloro', duration: '1 sesión' },
    { title: 'Valoración Integral + Escaneo 3D DSD', desc: 'Fotografía clínica, simulación digital y prueba en boca (Mockup)', duration: '1 sesión (45 min)' }
  ];

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-2 sm:p-4 overflow-hidden animate-in fade-in font-outfit">
      <div className="bg-[#0B132B] w-full max-w-4xl h-[92vh] sm:h-[88vh] rounded-3xl border border-slate-700 shadow-2xl flex flex-col overflow-hidden text-white">
        
        {/* Main Header */}
        <div className="bg-[#0F172A] text-white px-4 sm:px-6 py-4 flex items-center justify-between shrink-0 border-b border-slate-800 shadow-md">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-cyan-600/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 shrink-0 shadow-inner">
              <Smile className="w-5 h-5 text-cyan-300" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="text-base font-black tracking-tight font-syne text-white">DISEÑO SONREIR • ASISTENTE IA</h3>
                <span className="text-[10px] bg-cyan-950/80 text-cyan-300 px-2 py-0.5 rounded-full font-extrabold border border-cyan-500/30 font-mono">
                  Gemini 3.7 Flash
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Asistencia clínica inteligente, agendamiento de citas y respuestas 24/7
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <a
              href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1or%20Sonreir%2C%20quisiera%20asesor%C3%ADa%20personalizada"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-xl transition shadow-xs"
              title="WhatsApp Oficial"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>

            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer border border-slate-700"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Tab Navigation Bar */}
        <div className="bg-[#0F172A]/80 px-4 sm:px-6 py-2.5 border-b border-slate-800 flex items-center justify-between gap-2 overflow-x-auto shrink-0">
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              onClick={() => setActiveTab('chat')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer font-syne ${
                activeTab === 'chat'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Chat con IA</span>
            </button>

            <button
              onClick={() => {
                setActiveTab('citas');
                if (bookingStep === 4) setBookingStep(1);
              }}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer font-syne ${
                activeTab === 'citas'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <CalendarCheck className="w-3.5 h-3.5 text-amber-400" />
              <span>Apartar Cita</span>
            </button>

            <button
              onClick={() => setActiveTab('faq')}
              className={`px-3.5 py-1.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer font-syne ${
                activeTab === 'faq'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
              <span>Preguntas Frecuentes</span>
            </button>

            <button
              onClick={() => setActiveTab('mis-citas')}
              className={`px-3 py-1.5 text-xs font-extrabold rounded-xl transition-all flex items-center gap-1.5 cursor-pointer relative font-syne ${
                activeTab === 'mis-citas'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700 border border-slate-700'
              }`}
            >
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mis Citas</span>
              {appointmentsList.length > 0 && (
                <span className="px-1.5 py-0.2 bg-amber-400 text-slate-950 text-[10px] rounded-full font-bold">
                  {appointmentsList.length}
                </span>
              )}
            </button>
          </div>

          {activeTab === 'chat' && (
            <div className="hidden md:flex items-center gap-1.5 bg-[#1E293B] border border-slate-700 px-3 py-1 rounded-xl text-xs">
              <Brain className="w-3.5 h-3.5 text-cyan-400" />
              <span className="text-[11px] font-bold text-slate-300">Razonamiento Clínico</span>
              <input
                type="checkbox"
                checked={enableThinking}
                onChange={(e) => setEnableThinking(e.target.checked)}
                className="ml-1 cursor-pointer accent-cyan-500"
              />
            </div>
          )}
        </div>

        {/* Tab 1: AI Chatbot */}
        {activeTab === 'chat' && (
          <div className="flex-1 flex flex-col min-h-0 bg-[#0B132B]">
            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
              
              {/* Quick Actions Strip */}
              {messages.length <= 2 && (
                <div className="bg-[#1E293B] p-4 rounded-2xl border border-slate-700 shadow-md space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-cyan-300 uppercase tracking-wider flex items-center gap-1.5 font-syne">
                      <Sparkles className="w-3.5 h-3.5 text-amber-300" /> Accesos Rápidos
                    </span>
                    <button
                      onClick={() => setActiveTab('citas')}
                      className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                    >
                      <span>Apartar Cita en Línea</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    <button
                      onClick={() => handleSendMessage('¿Cuáles son las diferencias entre carillas de resina y lentes cerámicos E-max?')}
                      className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-left text-xs font-medium text-slate-200 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="line-clamp-1">Carillas Cerámicas vs Resinas de Alta Estética</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                    </button>

                    <button
                      onClick={() => handleSendMessage('¿Cómo elijo mi tono de blanco? ¿BL1, BL2 o BL3?')}
                      className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-left text-xs font-medium text-slate-200 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="line-clamp-1">Guía de Tonalidades de Blanco (BL1, BL2, BL3)</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                    </button>

                    <button
                      onClick={() => handleSendMessage('¿El procedimiento de diseño de sonrisa duele o requiere desgaste?')}
                      className="p-2.5 rounded-xl bg-[#0F172A] hover:bg-slate-800 border border-slate-700 text-left text-xs font-medium text-slate-200 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="line-clamp-1">¿Duele el procedimiento o hay desgaste dental?</span>
                      <ChevronRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-400" />
                    </button>

                    <button
                      onClick={() => setActiveTab('citas')}
                      className="p-2.5 rounded-xl bg-cyan-950/80 hover:bg-cyan-900/80 border border-cyan-500/40 text-left text-xs font-bold text-cyan-300 transition flex items-center justify-between group cursor-pointer"
                    >
                      <span className="line-clamp-1">📅 Apartar Cita de Valoración con Escaneo 3D</span>
                      <ChevronRight className="w-3.5 h-3.5 text-cyan-300" />
                    </button>
                  </div>
                </div>
              )}

              {/* Messages list */}
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {msg.role === 'model' && (
                    <div className="w-8 h-8 rounded-xl bg-[#1E293B] border border-cyan-500/40 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <Bot className="w-4 h-4 text-cyan-400" />
                    </div>
                  )}

                  <div
                    className={`max-w-[85%] sm:max-w-[78%] rounded-2xl p-4 text-xs leading-relaxed space-y-2.5 ${
                      msg.role === 'user'
                        ? 'bg-cyan-600 text-white rounded-br-none shadow-md'
                        : 'bg-[#1E293B] text-slate-200 border border-slate-700 rounded-bl-none shadow-md'
                    }`}
                  >
                    {/* Attached Image */}
                    {msg.image && (
                      <div className="mb-2">
                        <img
                          src={msg.image.previewUrl}
                          alt="Foto de Sonrisa Adjunta"
                          className="max-h-52 rounded-xl object-contain border border-slate-700"
                        />
                      </div>
                    )}

                    <div className="whitespace-pre-wrap space-y-2">
                      {msg.text}
                    </div>

                    {/* Quick Booking shortcut on model message */}
                    {msg.role === 'model' && (
                      <div className="pt-2 border-t border-slate-700 flex flex-wrap items-center gap-2">
                        <button
                          onClick={() => setActiveTab('citas')}
                          className="px-2.5 py-1 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                        >
                          <CalendarCheck className="w-3 h-3 text-cyan-400" />
                          <span>Apartar Cita para este caso</span>
                        </button>
                        
                        <a
                          href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20confirmar%20una%20cita%20con%20Dise%C3%B1or%20Sonreir"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="px-2.5 py-1 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-[11px] font-bold transition flex items-center gap-1 cursor-pointer"
                        >
                          <MessageCircle className="w-3 h-3 fill-current" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    )}

                    <div className="flex items-center justify-between pt-1 border-t border-slate-700 text-[10px] text-slate-400">
                      <span>{msg.timestamp}</span>
                      {msg.role === 'model' && (
                        <button
                          onClick={() => handleCopyText(msg.id, msg.text)}
                          className="hover:text-white flex items-center gap-1 cursor-pointer"
                          title="Copiar texto"
                        >
                          {copiedId === msg.id ? (
                            <CheckCircle className="w-3 h-3 text-emerald-400" />
                          ) : (
                            <Copy className="w-3 h-3" />
                          )}
                          <span>{copiedId === msg.id ? 'Copiado' : 'Copiar'}</span>
                        </button>
                      )}
                    </div>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex gap-3 justify-start items-center text-xs text-slate-400 p-2">
                  <div className="w-8 h-8 rounded-xl bg-[#1E293B] border border-cyan-500/40 text-cyan-300 flex items-center justify-center shrink-0">
                    <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                  </div>
                  <div className="p-3 bg-[#1E293B] rounded-xl border border-slate-700 shadow-xs flex items-center gap-2 text-xs text-slate-300">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    <span>Gemini AI está analizando tu consulta y preparando recomendaciones...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 sm:p-4 bg-[#0F172A] border-t border-slate-800 shrink-0 space-y-2">
              
              {/* Image Preview if attached */}
              {attachedImage && (
                <div className="flex items-center gap-2 p-2 rounded-xl bg-[#1E293B] border border-slate-700 text-xs text-white w-fit">
                  <img
                    src={attachedImage.preview}
                    alt="Foto de Sonrisa"
                    className="w-8 h-8 rounded-lg object-cover"
                  />
                  <span className="truncate max-w-xs font-semibold">Foto dental adjunta para diagnóstico estético</span>
                  <button
                    onClick={() => setAttachedImage(null)}
                    className="text-slate-400 hover:text-rose-400 cursor-pointer ml-2"
                  >
                    ✕
                  </button>
                </div>
              )}

              <div className="flex items-center gap-2">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="p-2.5 rounded-xl bg-[#1E293B] hover:bg-slate-700 text-cyan-300 border border-slate-700 transition cursor-pointer"
                  title="Adjuntar foto de dientes para evaluación"
                >
                  <Camera className="w-4 h-4" />
                </button>

                <input
                  type="text"
                  value={inputMessage}
                  onChange={(e) => setInputMessage(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault();
                      handleSendMessage();
                    }
                  }}
                  placeholder="Escribe tu duda, pregunta por precios, citas o adjunta una foto..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-700 bg-[#1E293B] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                />

                <button
                  onClick={() => handleSendMessage()}
                  disabled={isLoading || (!inputMessage.trim() && !attachedImage)}
                  className="p-2.5 px-4 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-1.5 cursor-pointer disabled:opacity-40"
                >
                  <span>Enviar</span>
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="flex items-center justify-between text-[11px] text-slate-400 px-1">
                <span className="flex items-center gap-1">
                  <span>Atención clínica personalizada •</span>
                  <a
                    href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1or%20Sonreir%2C%20quisiera%20asesor%C3%ADa%20personalizada"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-emerald-400 hover:underline"
                  >
                    WhatsApp Oficial
                  </a>
                </span>
                <button
                  onClick={() => setActiveTab('citas')}
                  className="text-cyan-300 font-bold hover:underline cursor-pointer"
                >
                  Ir a Sistema de Citas →
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Interactive Appointment Booking System */}
        {activeTab === 'citas' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0B132B]">
            <div className="max-w-2xl mx-auto space-y-6">
              
              {/* Header card */}
              <div className="bg-[#1E293B] p-5 rounded-2xl border border-slate-700 shadow-md flex items-center justify-between">
                <div>
                  <h4 className="text-base font-bold text-white flex items-center gap-2 font-syne">
                    <CalendarCheck className="w-5 h-5 text-cyan-400" />
                    <span>Sistema para Apartar Cita Odontológica</span>
                  </h4>
                  <p className="text-xs text-slate-400 mt-0.5">
                    Reserva tu valoración con escaneo intraoral 3D y simulación Digital Smile Design.
                  </p>
                </div>
                <div className="hidden sm:block text-right">
                  <span className="text-[10px] uppercase font-bold text-cyan-300 bg-cyan-950/80 px-2.5 py-1 rounded-full border border-cyan-500/30">
                    Paso {bookingStep} de 3
                  </span>
                </div>
              </div>

              {/* Booking Step 1: Treatment and Shade */}
              {bookingStep === 1 && (
                <div className="bg-[#1E293B] p-5 sm:p-6 rounded-2xl border border-slate-700 shadow-md space-y-5">
                  <div>
                    <label className="text-xs font-bold text-cyan-300 uppercase tracking-wider block mb-2 font-syne">
                      1. Selecciona el Tratamiento de Interés:
                    </label>
                    <div className="grid grid-cols-1 gap-2.5">
                      {treatmentOptions.map((t, idx) => (
                        <div
                          key={idx}
                          onClick={() => setBookingData((prev) => ({ ...prev, tratamiento: t.title }))}
                          className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-start justify-between ${
                            bookingData.tratamiento === t.title
                              ? 'border-cyan-400 bg-cyan-950/80 ring-1 ring-cyan-400'
                              : 'border-slate-700 hover:border-slate-600 bg-[#0F172A]'
                          }`}
                        >
                          <div>
                            <div className="flex items-center gap-2">
                              <span className="text-xs font-bold text-white font-syne">{t.title}</span>
                              <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-800 text-cyan-300 font-medium">
                                {t.duration}
                              </span>
                            </div>
                            <p className="text-[11px] text-slate-400 mt-1">{t.desc}</p>
                          </div>
                          <div className={`w-4 h-4 rounded-full border mt-0.5 flex items-center justify-center ${
                            bookingData.tratamiento === t.title ? 'border-cyan-400 bg-cyan-500' : 'border-slate-600'
                          }`}>
                            {bookingData.tratamiento === t.title && (
                              <div className="w-1.5 h-1.5 rounded-full bg-slate-950" />
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-bold text-cyan-300 uppercase tracking-wider block mb-2 font-syne">
                      Tono de Blanco Preferido:
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['BL1 Ultra Blanco', 'BL2 Blanco Natural', 'BL3 Blanco Suave', 'A1 Estético Clásico'].map((tono) => (
                        <button
                          key={tono}
                          type="button"
                          onClick={() => setBookingData((prev) => ({ ...prev, tonoPreferencia: tono }))}
                          className={`p-2.5 text-xs rounded-xl border font-medium transition cursor-pointer text-center ${
                            bookingData.tonoPreferencia.includes(tono.slice(0, 3))
                              ? 'border-cyan-400 bg-cyan-600 text-white font-bold'
                              : 'border-slate-700 bg-[#0F172A] text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          {tono}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer font-syne"
                    >
                      <span>Siguiente: Fecha & Hora</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Booking Step 2: Date & Time */}
              {bookingStep === 2 && (
                <div className="bg-[#1E293B] p-5 sm:p-6 rounded-2xl border border-slate-700 shadow-md space-y-5">
                  <div>
                    <label className="text-xs font-bold text-cyan-300 uppercase tracking-wider block mb-2 font-syne">
                      2. Elige la Fecha para tu Cita:
                    </label>
                    <input
                      type="date"
                      value={bookingData.fecha}
                      min={new Date().toISOString().split('T')[0]}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, fecha: e.target.value }))}
                      className="w-full px-4 py-2.5 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-bold text-cyan-300 uppercase tracking-wider block mb-2 font-syne">
                      Horario Disponible:
                    </label>
                    <div className="grid grid-cols-3 sm:grid-cols-3 gap-2">
                      {availableHours.map((hora) => (
                        <button
                          key={hora}
                          type="button"
                          onClick={() => setBookingData((prev) => ({ ...prev, hora }))}
                          className={`p-2.5 text-xs rounded-xl border font-bold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                            bookingData.hora === hora
                              ? 'border-cyan-400 bg-cyan-600 text-white'
                              : 'border-slate-700 bg-[#0F172A] text-slate-300 hover:bg-slate-800'
                          }`}
                        >
                          <Clock className="w-3 h-3 text-cyan-300" />
                          <span>{hora}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="pt-2 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setBookingStep(1)}
                      className="px-4 py-2 text-slate-400 hover:text-white font-bold text-xs cursor-pointer"
                    >
                      ← Volver
                    </button>
                    <button
                      type="button"
                      onClick={() => setBookingStep(3)}
                      className="px-6 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer font-syne"
                    >
                      <span>Siguiente: Datos del Paciente</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )}

              {/* Booking Step 3: Patient Info Form */}
              {bookingStep === 3 && (
                <form onSubmit={handleBookingSubmit} className="bg-[#1E293B] p-5 sm:p-6 rounded-2xl border border-slate-700 shadow-md space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-700">
                    <h5 className="text-xs font-bold text-cyan-300 uppercase tracking-wider font-syne">
                      3. Confirmación de Datos Personales
                    </h5>
                    <span className="text-[11px] text-slate-400">
                      {bookingData.fecha} • {bookingData.hora}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300 uppercase">Nombre Completo *</label>
                    <input
                      type="text"
                      required
                      value={bookingData.pacienteNombre}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, pacienteNombre: e.target.value }))}
                      placeholder="Ej. Valeria Gómez"
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300 uppercase">Teléfono / WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={bookingData.telefono}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, telefono: e.target.value }))}
                        placeholder="+57 321 921 1646"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[11px] font-bold text-slate-300 uppercase">Correo Electrónico</label>
                      <input
                        type="email"
                        value={bookingData.email}
                        onChange={(e) => setBookingData((prev) => ({ ...prev, email: e.target.value }))}
                        placeholder="valeria@ejemplo.com"
                        className="w-full px-3.5 py-2 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-[11px] font-bold text-slate-300 uppercase">Motivo o Consulta Específica</label>
                    <textarea
                      rows={2}
                      value={bookingData.motivo}
                      onChange={(e) => setBookingData((prev) => ({ ...prev, motivo: e.target.value }))}
                      placeholder="Ej. Deseo evaluar carillas sin desgaste para cambiar tono a BL2..."
                      className="w-full px-3.5 py-2 rounded-xl border border-slate-700 bg-[#0F172A] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                    />
                  </div>

                  <div className="pt-3 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setBookingStep(2)}
                      className="px-4 py-2 text-slate-400 hover:text-white font-bold text-xs cursor-pointer"
                    >
                      ← Volver
                    </button>

                    <button
                      type="submit"
                      disabled={isSubmittingBooking}
                      className="px-6 py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-lg transition flex items-center gap-2 cursor-pointer font-syne"
                    >
                      {isSubmittingBooking ? (
                        <>
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Guardando Cita...</span>
                        </>
                      ) : (
                        <>
                          <CheckCircle2 className="w-4 h-4 text-cyan-200" />
                          <span>Confirmar & Apartar Cita</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}

              {/* Booking Step 4: Success & Confirmation */}
              {bookingStep === 4 && confirmedAppointment && (
                <div className="bg-[#1E293B] p-6 rounded-2xl border border-emerald-500/40 shadow-xl text-center space-y-4 animate-in zoom-in-95">
                  <div className="w-14 h-14 rounded-full bg-emerald-500 text-slate-950 flex items-center justify-center mx-auto text-2xl shadow-lg font-bold">
                    ✓
                  </div>
                  
                  <div>
                    <span className="text-xs font-black text-emerald-400 uppercase tracking-widest block font-mono">
                      Código: {confirmedAppointment.id}
                    </span>
                    <h3 className="text-xl font-black text-white mt-1 font-syne">
                      ¡Tu Cita de Valoración Está Apartada!
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                      Hemos programado tu cita para <strong>{confirmedAppointment.tratamiento}</strong> el día <strong>{confirmedAppointment.fecha}</strong> a las <strong>{confirmedAppointment.hora}</strong>.
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-[#0F172A] border border-slate-700 max-w-md mx-auto text-left text-xs space-y-1.5 text-slate-300">
                    <p className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-cyan-400 shrink-0" />
                      <span>Av. Médica de Especialistas 102, Piso 4</span>
                    </p>
                    <p className="flex items-center gap-2">
                      <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>Incluye Escaneo Intraoral 3D y Prueba Mockup</span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/573219211646?text=${encodeURIComponent(
                        `Hola Diseño Sonreir, acabo de apartar mi cita en línea. Mi código es ${confirmedAppointment.id} para el ${confirmedAppointment.fecha} a las ${confirmedAppointment.hora} a nombre de ${confirmedAppointment.pacienteNombre}.`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer font-syne"
                    >
                      <MessageCircle className="w-4 h-4 fill-current" />
                      <span>Confirmar Asistencia por WhatsApp</span>
                    </a>

                    <button
                      onClick={() => setActiveTab('mis-citas')}
                      className="w-full sm:w-auto px-5 py-3 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition cursor-pointer border border-slate-700"
                    >
                      Ver en "Mis Citas"
                    </button>
                  </div>
                </div>
              )}

            </div>
          </div>
        )}

        {/* Tab 3: FAQ List */}
        {activeTab === 'faq' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0B132B]">
            <div className="max-w-2xl mx-auto space-y-4">
              
              {/* FAQ Search Bar */}
              <div className="relative">
                <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  value={faqSearch}
                  onChange={(e) => setFaqSearch(e.target.value)}
                  placeholder="Buscar preguntas (precios, dolor, tonos BL, garantía)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-700 bg-[#1E293B] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>

              {/* FAQ Categories Filter */}
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                {['todas', 'Diseño de Sonrisa', 'Tonos & Estética', 'Procedimiento & Dolor', 'Precios & Pagos'].map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedFaqCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap transition cursor-pointer ${
                      selectedFaqCategory === cat
                        ? 'bg-cyan-600 text-white shadow-xs'
                        : 'bg-[#1E293B] text-slate-300 hover:bg-slate-700 border border-slate-700'
                    }`}
                  >
                    {cat === 'todas' ? 'Todas las Preguntas' : cat}
                  </button>
                ))}
              </div>

              {/* FAQs Accordion */}
              <div className="space-y-3 pt-2">
                {filteredFAQs.map((faq) => (
                  <div
                    key={faq.id}
                    className="bg-[#1E293B] rounded-2xl border border-slate-700 overflow-hidden shadow-xs transition"
                  >
                    <button
                      onClick={() => setExpandedFaqId(expandedFaqId === faq.id ? null : faq.id)}
                      className="w-full p-4 text-left text-xs font-bold text-white flex items-center justify-between gap-3 hover:bg-slate-800 transition cursor-pointer font-syne"
                    >
                      <span className="flex items-center gap-2">
                        <span className="w-2 h-2 rounded-full bg-cyan-400 shrink-0" />
                        {faq.pregunta}
                      </span>
                      <ChevronDown className={`w-4 h-4 text-slate-400 transition-transform ${expandedFaqId === faq.id ? 'rotate-180 text-cyan-300' : ''}`} />
                    </button>

                    {expandedFaqId === faq.id && (
                      <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-slate-700/60 pt-3 space-y-2 font-outfit">
                        <p>{faq.respuesta}</p>
                        <div className="flex items-center justify-between pt-2 text-[11px] text-slate-400">
                          <span className="text-cyan-300 font-bold uppercase tracking-wider">{faq.categoria}</span>
                          <button
                            onClick={() => handleSendMessage(`Cuéntame más sobre: "${faq.pregunta}"`)}
                            className="text-cyan-400 font-bold hover:underline cursor-pointer"
                          >
                            Preguntarle al Asistente IA →
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

            </div>
          </div>
        )}

        {/* Tab 4: Mis Citas Agendadas */}
        {activeTab === 'mis-citas' && (
          <div className="flex-1 overflow-y-auto p-4 sm:p-6 bg-[#0B132B]">
            <div className="max-w-2xl mx-auto space-y-4">
              
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div>
                  <h4 className="text-sm font-black text-white font-syne uppercase tracking-wider">
                    Historial de Citas Guardadas ({appointmentsList.length})
                  </h4>
                  <p className="text-xs text-slate-400">
                    Citas reservadas en este dispositivo o sesión.
                  </p>
                </div>
                <button
                  onClick={() => {
                    setActiveTab('citas');
                    setBookingStep(1);
                  }}
                  className="px-3.5 py-1.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl shadow-xs transition flex items-center gap-1.5 cursor-pointer font-syne"
                >
                  <CalendarCheck className="w-3.5 h-3.5" />
                  <span>Nueva Cita</span>
                </button>
              </div>

              {appointmentsList.length === 0 ? (
                <div className="bg-[#1E293B] p-8 rounded-2xl border border-slate-700 text-center space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-slate-700 text-slate-500 flex items-center justify-center mx-auto">
                    <Calendar className="w-6 h-6" />
                  </div>
                  <h5 className="text-xs font-bold text-white font-syne">No tienes citas agendadas todavía</h5>
                  <p className="text-xs text-slate-400 max-w-sm mx-auto">
                    Utiliza nuestro sistema interactivo para reservar tu valoración con escaneo 3D incluido.
                  </p>
                  <button
                    onClick={() => {
                      setActiveTab('citas');
                      setBookingStep(1);
                    }}
                    className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition cursor-pointer font-syne"
                  >
                    Apartar Mi Primera Cita
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  {appointmentsList.map((appt) => (
                    <div
                      key={appt.id}
                      className="bg-[#1E293B] p-4 rounded-2xl border border-slate-700 shadow-md space-y-3"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-black px-2 py-0.5 rounded-md bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 font-mono">
                            {appt.id}
                          </span>
                          <span className="text-xs font-bold text-white font-syne">{appt.tratamiento}</span>
                        </div>
                        <span className="text-[10px] uppercase font-bold text-emerald-400 bg-emerald-950/80 px-2 py-0.5 rounded-full border border-emerald-500/30">
                          {appt.estado}
                        </span>
                      </div>

                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 text-xs text-slate-300 pt-1">
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase block font-bold">Fecha & Hora</span>
                          <span className="font-semibold text-white">{appt.fecha} ({appt.hora})</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase block font-bold">Paciente</span>
                          <span className="font-semibold text-white truncate block">{appt.pacienteNombre}</span>
                        </div>
                        <div>
                          <span className="text-[10px] text-slate-500 uppercase block font-bold">Tono Elegido</span>
                          <span className="font-semibold text-cyan-300">{appt.tonoPreferencia}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-slate-700/80 flex items-center justify-between gap-2">
                        <a
                          href={`https://wa.me/573219211646?text=${encodeURIComponent(
                            `Hola Diseño Sonreir, deseo consultar sobre mi cita ${appt.id} (${appt.fecha} a las ${appt.hora}) para ${appt.pacienteNombre}.`
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-current" />
                          <span>Consultar en WhatsApp</span>
                        </a>

                        <button
                          onClick={() => handleCancelAppointment(appt.id)}
                          className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                          <span>Eliminar</span>
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}

      </div>
    </div>
  );
};
