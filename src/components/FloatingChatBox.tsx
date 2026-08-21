import React, { useState, useRef, useEffect } from 'react';
import { 
  MessageSquare, 
  Send, 
  X, 
  Bot, 
  User, 
  Loader2, 
  Sparkles, 
  Camera, 
  Mic, 
  MicOff, 
  Maximize2, 
  Minimize2, 
  Trash2, 
  Copy, 
  Check, 
  Calendar, 
  CalendarCheck, 
  ArrowRight, 
  HelpCircle, 
  Smile, 
  Phone, 
  ChevronDown,
  Info,
  ShieldCheck,
  Zap,
  Volume2,
  VolumeX,
  RefreshCw
} from 'lucide-react';
import { ChatMessage, AppointmentBooking } from '../types';

interface FloatingChatBoxProps {
  isOpen: boolean;
  onToggle: () => void;
  onOpenFullModal?: (tab?: 'chat' | 'citas' | 'faq' | 'mis-citas', prompt?: string) => void;
  onOpenBooking?: () => void;
}

const QUICK_QUESTIONS = [
  { label: '🛡️ ¿Qué permisos legales y habilitación tienen?', query: '¿Cuáles son los permisos legales de funcionamiento, resoluciones MinSalud (REPS) y certificados INVIMA de la clínica?' },
  { label: '💰 ¿Qué precio tienen las carillas?', query: '¿Cuáles son los precios estimados de las carillas cerámicas E-Max y las resinas de alta estética?' },
  { label: '🦷 ¿Duele el procedimiento?', query: '¿El diseño de sonrisa duele? ¿Se requiere desgaste dental o tallado?' },
  { label: '✨ ¿Cómo elijo mi tono (BL1, BL2, BL3)?', query: '¿Cuál es la diferencia entre los tonos de blanco BL1, BL2 y BL3, y cuál se ve más natural?' },
  { label: '⏳ ¿Cuánto dura el tratamiento?', query: '¿En cuántas citas o sesiones se completa un diseño de sonrisa en resina vs carillas de porcelana?' },
  { label: '📅 ¿Cómo aparto una cita de valoración?', query: 'Quisiera saber cómo apartar mi cita de valoración con escaneo intraoral 3D.' },
  { label: '💳 ¿Tienen opciones de financiación?', query: '¿Qué medios de pago y planes de financiación sin intereses tienen disponibles?' }
];

export const FloatingChatBox: React.FC<FloatingChatBoxProps> = ({
  isOpen,
  onToggle,
  onOpenFullModal,
  onOpenBooking
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome-msg',
      role: 'model',
      text: '¡Hola! 👋 Soy tu **Asistente Experto en Diseño de Sonrisa** de **Diseñor Sonreir**.\n\nPuedo responder cualquier duda sobre **precios, carillas cerámicas E-Max vs resinas, tonos BL1/BL2, duración, dolor o apartar tu cita de valoración con escaneo 3D**.\n\n¿En qué te puedo asesorar hoy?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachedImage, setAttachedImage] = useState<{ base64: string; mimeType: string; preview: string } | null>(null);
  const [isRecording, setIsRecording] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showProactiveBubble, setShowProactiveBubble] = useState(true);
  const [unreadCount, setUnreadCount] = useState(1);
  const [activeCategory, setActiveCategory] = useState<'populares' | 'precios' | 'tratamientos' | 'citas'>('populares');

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);

  // Auto scroll to bottom of chat
  useEffect(() => {
    if (isOpen) {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      setUnreadCount(0);
      setShowProactiveBubble(false);
    }
  }, [isOpen, messages, isLoading]);

  // Hide proactive bubble after 15 seconds if not interacted
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowProactiveBubble(false);
    }, 18000);
    return () => clearTimeout(timer);
  }, []);

  // Handle Send Message
  const handleSendMessage = async (customPrompt?: string) => {
    const query = customPrompt || inputMessage;
    if (!query.trim() && !attachedImage) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: 'user',
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      image: attachedImage ? { previewUrl: attachedImage.preview, mimeType: attachedImage.mimeType } : undefined,
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    const curImg = attachedImage;
    setAttachedImage(null);
    setIsLoading(true);

    try {
      const apiMessages = [...messages, userMessage].map(m => ({
        role: m.role,
        text: m.text,
      }));

      const res = await fetch('/api/gemini/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          currentImage: curImg ? { base64: curImg.base64, mimeType: curImg.mimeType } : null,
          enableThinking: false
        })
      });

      if (!res.ok) {
        throw new Error('Error al contactar con el asistente');
      }

      const data = await res.json();
      const botReplyText = data.reply || 'Gracias por tu consulta. Te recomiendo agendar una valoración personalizada con nuestro especialista.';

      const botMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: botReplyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages(prev => [...prev, botMessage]);
    } catch (err: any) {
      console.error('Error sending message:', err);
      // Fallback response
      let fallbackText = `Comprendo tu consulta sobre **"${query}"**.\n\nEn **Diseñor Sonreir** realizamos un diagnóstico digital previo con **Escaneo Intraoral 3D** para mostrarte una simulación exacta de tu sonrisa antes de comenzar.\n\n- **Carillas Cerámicas E-Max:** Máxima durabilidad (15+ años) y brillo inalterable.\n- **Resinas de Alta Estética:** Realizadas en 1 sola sesión sin desgaste dental.\n- **Tonos Populares:** BL2 (Blanco radiante natural) y BL1 (Hollywood).\n\n¿Te gustaría que apartemos tu cita de valoración o prefieres hablar por WhatsApp con un asesor?`;
      
      const fallbackBotMessage: ChatMessage = {
        id: `bot-${Date.now()}`,
        role: 'model',
        text: fallbackText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages(prev => [...prev, fallbackBotMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle Photo Attachment
  const handleImageFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const mimeType = file.type || 'image/jpeg';
    const reader = new FileReader();
    reader.onload = (ev) => {
      const result = ev.target?.result as string;
      setAttachedImage({
        base64: result,
        mimeType,
        preview: result
      });
    };
    reader.readAsDataURL(file);
  };

  // Handle Voice Recording
  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const recorder = new MediaRecorder(stream);
      
      recorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      recorder.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.onloadend = async () => {
          const base64Audio = reader.result as string;
          setIsLoading(true);
          try {
            const res = await fetch('/api/gemini/transcribe-audio', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ audioBase64: base64Audio, audioMimeType: 'audio/webm' })
            });
            const data = await res.json();
            if (data.success && data.data?.transcripcion) {
              setInputMessage(data.data.transcripcion);
              handleSendMessage(data.data.transcripcion);
            }
          } catch (e) {
            console.error('Audio transcription error:', e);
          } finally {
            setIsLoading(false);
          }
        };
        reader.readAsDataURL(audioBlob);

        // Stop all tracks
        stream.getTracks().forEach(track => track.stop());
      };

      recorder.start();
      mediaRecorderRef.current = recorder;
      setIsRecording(true);
    } catch (err) {
      console.warn('Microphone access not available or denied:', err);
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && isRecording) {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleClearHistory = () => {
    if (window.confirm('¿Deseas reiniciar la conversación del chat?')) {
      setMessages([
        {
          id: 'welcome-msg-reset',
          role: 'model',
          text: 'Conversación reiniciada. ¿En qué más puedo ayudarte sobre tu diseño de sonrisa?',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        }
      ]);
    }
  };

  return (
    <>
      {/* 1. Floating Proactive Greeting Notification Bubble (When closed) */}
      {!isOpen && showProactiveBubble && (
        <div 
          onClick={onToggle}
          className="fixed bottom-24 right-4 sm:right-6 z-40 max-w-xs sm:max-w-sm p-3.5 rounded-2xl bg-[#0F172A]/95 text-white border border-cyan-500/40 shadow-2xl backdrop-blur-xl cursor-pointer hover:border-cyan-400 transition-all transform hover:-translate-y-1 animate-in fade-in slide-in-from-bottom-5 font-outfit"
        >
          <div className="flex items-start gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-600/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shrink-0">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
            <div className="flex-1 text-xs">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-cyan-300 font-syne flex items-center gap-1">
                  <span>Asistente Diseñor Sonreir</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowProactiveBubble(false);
                  }}
                  className="text-slate-400 hover:text-white p-0.5 rounded-md"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-slate-300 mt-1 leading-snug">
                ¿Tienes dudas sobre precios, tonos BL o citas? ¡Haz clic aquí para chatear en vivo!
              </p>
              <div className="mt-2 flex items-center gap-1.5 text-[11px] font-bold text-cyan-400 font-syne">
                <span>Abrir Chat Box</span>
                <ArrowRight className="w-3 h-3" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 2. Floating Launch Trigger Button (When closed) */}
      {!isOpen && (
        <div className="fixed bottom-6 right-4 sm:right-6 z-40 flex items-center gap-3">
          <button
            id="floating-main-chat-trigger"
            onClick={onToggle}
            className="group relative flex items-center gap-2.5 px-4 py-3 rounded-full bg-[#0F172A] hover:bg-slate-900 text-white border-2 border-cyan-500/50 hover:border-cyan-400 shadow-[0_0_25px_rgba(6,182,212,0.35)] transition-all transform hover:scale-105 cursor-pointer font-syne"
            title="Abrir Chat Box de Preguntas con IA"
          >
            <div className="relative">
              <div className="w-8 h-8 rounded-full bg-cyan-600/30 flex items-center justify-center text-cyan-300 border border-cyan-400/40">
                <MessageSquare className="w-4 h-4 fill-cyan-400/20 text-cyan-300 group-hover:scale-110 transition-transform" />
              </div>
              <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0F172A]" />
            </div>

            <div className="text-left pr-1 hidden sm:block">
              <div className="text-[10px] text-cyan-300 font-bold uppercase tracking-wider leading-none">
                ¿Preguntas?
              </div>
              <div className="text-xs font-black text-white leading-tight">
                Chat Box IA
              </div>
            </div>

            <span className="sm:hidden text-xs font-bold">Chat</span>

            {unreadCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-cyan-500 text-slate-950 text-[10px] font-black shadow-xs">
                {unreadCount}
              </span>
            )}
          </button>
        </div>
      )}

      {/* 3. The Interactive Floating Chat Box Container */}
      {isOpen && (
        <div 
          id="interactive-floating-chatbox"
          className="fixed bottom-4 right-2 sm:right-6 sm:bottom-6 z-50 w-[96vw] sm:w-[420px] h-[85vh] sm:h-[620px] max-h-[92vh] bg-[#0B132B] text-white rounded-3xl border border-cyan-500/40 shadow-[0_15px_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden animate-in fade-in zoom-in-95 duration-200 font-outfit"
        >
          
          {/* Header */}
          <div className="bg-[#0F172A] px-4 py-3.5 border-b border-slate-800 flex items-center justify-between shrink-0 shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-2xl bg-cyan-600/20 border border-cyan-400/40 flex items-center justify-center text-cyan-300 shadow-inner">
                  <Bot className="w-5 h-5 text-cyan-400" />
                </div>
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0F172A]" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-black text-white tracking-tight font-syne">
                    Diseñor Sonreir • Chat IA
                  </h3>
                  <span className="text-[9px] bg-cyan-950 text-cyan-300 font-bold px-1.5 py-0.5 rounded-md border border-cyan-800/40 font-mono">
                    24/7
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 inline-block" />
                  <span>Especialista dental en línea</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 text-slate-400">
              {onOpenFullModal && (
                <button
                  onClick={() => {
                    onOpenFullModal('chat');
                    onToggle();
                  }}
                  className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-white transition cursor-pointer"
                  title="Expandir a Pantalla Completa"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              )}

              <button
                onClick={handleClearHistory}
                className="p-1.5 rounded-xl hover:bg-slate-800 hover:text-rose-400 transition cursor-pointer"
                title="Reiniciar Chat"
              >
                <Trash2 className="w-4 h-4" />
              </button>

              <button
                onClick={onToggle}
                className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 hover:text-white transition cursor-pointer border border-slate-700 ml-1"
                title="Minimizar Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Quick FAQ Suggestion Bar */}
          <div className="bg-[#0F172A]/70 px-3 py-2 border-b border-slate-800/80 overflow-x-auto shrink-0 flex items-center gap-1.5 no-scrollbar">
            <span className="text-[10px] font-extrabold uppercase text-cyan-400 shrink-0 font-syne mr-1 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-300" /> Sugerencias:
            </span>
            {QUICK_QUESTIONS.map((q, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(q.query)}
                className="px-2.5 py-1 rounded-lg bg-[#1E293B] hover:bg-cyan-950 hover:border-cyan-500/50 text-slate-200 hover:text-cyan-300 text-[11px] font-medium border border-slate-700 whitespace-nowrap transition cursor-pointer shrink-0 active:scale-95"
              >
                {q.label}
              </button>
            ))}
          </div>

          {/* Messages Scroll Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3.5 bg-[#0B132B]/90">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.role === 'model' && (
                  <div className="w-7 h-7 rounded-xl bg-cyan-950/80 border border-cyan-500/40 text-cyan-300 flex items-center justify-center shrink-0 mt-0.5">
                    <Bot className="w-3.5 h-3.5 text-cyan-300" />
                  </div>
                )}

                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs leading-relaxed space-y-2 ${
                    msg.role === 'user'
                      ? 'bg-cyan-600 text-white rounded-br-none shadow-md'
                      : 'bg-[#1E293B] text-slate-200 border border-slate-700/80 rounded-bl-none shadow-md'
                  }`}
                >
                  {/* Attached photo in message */}
                  {msg.image && (
                    <div className="mb-2 rounded-xl overflow-hidden border border-slate-700 bg-black/40">
                      <img
                        src={msg.image.previewUrl}
                        alt="Foto de Sonrisa Adjunta"
                        className="max-h-48 w-full object-contain"
                      />
                    </div>
                  )}

                  {/* Message body text */}
                  <div className="whitespace-pre-wrap space-y-1.5">
                    {msg.text}
                  </div>

                  {/* Model Action Shortcuts */}
                  {msg.role === 'model' && (
                    <div className="pt-2 border-t border-slate-700/60 flex flex-wrap items-center gap-1.5 text-[10px]">
                      <button
                        onClick={() => {
                          if (onOpenBooking) {
                            onOpenBooking();
                          } else if (onOpenFullModal) {
                            onOpenFullModal('citas');
                          }
                        }}
                        className="px-2.5 py-1 rounded-lg bg-[#0F172A] hover:bg-slate-800 text-cyan-300 font-bold border border-cyan-500/40 flex items-center gap-1 transition cursor-pointer"
                      >
                        <CalendarCheck className="w-3 h-3 text-cyan-400" />
                        <span>Apartar Cita</span>
                      </button>

                      <a
                        href={`https://wa.me/573219211646?text=${encodeURIComponent(
                          'Hola Diseñor Sonreir, estaba usando el chat y quisiera continuar mi consulta con un especialista.'
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 font-bold border border-emerald-500/40 flex items-center gap-1 transition"
                      >
                        <span>WhatsApp</span>
                      </a>

                      <button
                        onClick={() => handleCopy(msg.id, msg.text)}
                        className="px-2 py-1 rounded-lg text-slate-400 hover:text-white flex items-center gap-1 ml-auto transition cursor-pointer"
                        title="Copiar texto"
                      >
                        {copiedId === msg.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-400" />
                            <span className="text-emerald-400">Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  )}

                  <div className="text-[9px] text-slate-400 text-right pt-0.5">
                    {msg.timestamp}
                  </div>
                </div>

                {msg.role === 'user' && (
                  <div className="w-7 h-7 rounded-xl bg-cyan-600 text-white flex items-center justify-center shrink-0 mt-0.5">
                    <User className="w-3.5 h-3.5" />
                  </div>
                )}
              </div>
            ))}

            {isLoading && (
              <div className="flex gap-2.5 justify-start items-center text-xs text-slate-400">
                <div className="w-7 h-7 rounded-xl bg-cyan-950 border border-cyan-500/40 text-cyan-300 flex items-center justify-center shrink-0">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                </div>
                <div className="p-3 bg-[#1E293B] rounded-2xl border border-slate-700/80 shadow-xs flex items-center gap-2 text-slate-300 text-xs">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>El especialista IA está respondiendo...</span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Attached Image Preview bar before sending */}
          {attachedImage && (
            <div className="px-4 py-2 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between text-xs text-slate-200 shrink-0">
              <div className="flex items-center gap-2">
                <img
                  src={attachedImage.preview}
                  alt="Previsualización"
                  className="w-8 h-8 rounded-lg object-cover border border-cyan-500/40"
                />
                <span className="truncate max-w-[200px] text-[11px] font-semibold">
                  Foto de sonrisa lista para análisis
                </span>
              </div>
              <button
                onClick={() => setAttachedImage(null)}
                className="text-slate-400 hover:text-rose-400 p-1 rounded-md cursor-pointer"
                title="Eliminar foto"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Input & Controls Footer */}
          <div className="p-3 bg-[#0F172A] border-t border-slate-800 shrink-0 space-y-2">
            <div className="flex items-center gap-1.5">
              
              {/* Photo Upload */}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageFileChange}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="p-2.5 rounded-xl bg-[#1E293B] hover:bg-slate-700 text-cyan-300 border border-slate-700 transition cursor-pointer"
                title="Adjuntar foto de dientes para evaluar"
              >
                <Camera className="w-4 h-4" />
              </button>

              {/* Voice input */}
              <button
                type="button"
                onClick={isRecording ? stopRecording : startRecording}
                className={`p-2.5 rounded-xl border transition cursor-pointer ${
                  isRecording
                    ? 'bg-rose-600 text-white border-rose-500 animate-pulse'
                    : 'bg-[#1E293B] hover:bg-slate-700 text-cyan-300 border-slate-700'
                }`}
                title={isRecording ? 'Detener grabación' : 'Grabar pregunta por voz'}
              >
                {isRecording ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>

              {/* Main Text Input */}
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
                placeholder={isRecording ? 'Escuchando tu pregunta...' : 'Escribe tu pregunta o duda aquí...'}
                className="flex-1 px-3.5 py-2.5 rounded-xl border border-slate-700 bg-[#1E293B] text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
              />

              {/* Send Button */}
              <button
                type="button"
                onClick={() => handleSendMessage()}
                disabled={isLoading || (!inputMessage.trim() && !attachedImage)}
                className="p-2.5 px-3.5 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl shadow-md transition flex items-center justify-center cursor-pointer disabled:opacity-40"
                title="Enviar mensaje"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-center justify-between text-[10px] text-slate-400 px-1">
              <span className="flex items-center gap-1">
                <ShieldCheck className="w-3 h-3 text-emerald-400" />
                <span>Privacidad garantizada</span>
              </span>
              <a
                href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1or%20Sonreir%2C%20quisiera%20asesor%C3%ADa%20personalizada"
                target="_blank"
                rel="noopener noreferrer"
                className="text-emerald-400 font-bold hover:underline"
              >
                Hablar por WhatsApp →
              </a>
            </div>
          </div>

        </div>
      )}
    </>
  );
};
