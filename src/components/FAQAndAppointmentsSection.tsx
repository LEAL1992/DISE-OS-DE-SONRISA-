import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  HelpCircle, 
  CalendarCheck, 
  Sparkles, 
  ChevronDown, 
  Search, 
  Clock, 
  ShieldCheck, 
  CheckCircle2, 
  ArrowRight,
  MessageCircle,
  Calendar,
  Smile,
  Bot
} from 'lucide-react';
import { initialFAQs } from '../data/initialData';
import { FAQItem } from '../types';
import { Card3DTilt } from './Motion3D';

interface FAQAndAppointmentsSectionProps {
  onOpenAssistantModal: (tab?: 'chat' | 'citas' | 'faq' | 'mis-citas', prompt?: string) => void;
  onOpenBooking: () => void;
}

export const FAQAndAppointmentsSection: React.FC<FAQAndAppointmentsSectionProps> = ({
  onOpenAssistantModal,
  onOpenBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('todas');
  const [expandedId, setExpandedId] = useState<string | null>('faq-1');

  const categories = [
    { id: 'todas', label: 'Todas las Preguntas' },
    { id: 'durabilidad', label: 'Durabilidad' },
    { id: 'procedimiento', label: 'Procedimiento & Dolor' },
    { id: 'precios', label: 'Precios & Financiación' },
    { id: 'tecnologia', label: 'Tecnología 3D DSD' },
    { id: 'citas', label: 'Citas & Horarios' },
    { id: 'cuidados', label: 'Cuidados' },
  ];

  const filteredFAQs = initialFAQs.filter((faq) => {
    const matchesCat = selectedCategory === 'todas' || faq.categoria === selectedCategory;
    const matchesQuery =
      faq.pregunta.toLowerCase().includes(searchQuery.toLowerCase()) ||
      faq.respuesta.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCat && matchesQuery;
  });

  return (
    <section id="faq-citas" className="py-16 lg:py-24 bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#0F172A] text-white border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-bold border border-cyan-500/30 shadow-2xs">
            <HelpCircle className="w-3.5 h-3.5 text-cyan-400" />
            <span>Centro de Ayuda & Sistema de Citas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-syne">
            Preguntas Frecuentes, <span className="text-holographic">Asistente IA 3D</span> & Citas
          </h2>
          <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-outfit">
            Resuelve todas tus dudas sobre carillas cerámicas E-Max, resinas de alta estética y blanqueamiento, o agenda tu valoración directamente con nuestro asistente digital.
          </p>
        </div>

        {/* 2-Column Bento: Left FAQs, Right Quick Booking & AI Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive FAQ Accordion (7 cols) */}
          <div className="lg:col-span-7 space-y-4">
            
            {/* Search and Filters */}
            <div className="bg-[#1E293B] p-4 rounded-2xl border border-slate-700 shadow-sm space-y-3">
              <div className="relative">
                <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Buscar en preguntas frecuentes (ej: precios, dolor, duración, BL2)..."
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                />
              </div>

              {/* Direct Ask AI Box */}
              <div className="p-3 bg-[#0F172A] rounded-xl border border-cyan-500/30 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 flex-1">
                  <Bot className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span className="text-xs text-slate-300 truncate">
                    ¿No encuentras lo que buscas?
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenAssistantModal('chat', searchQuery ? `Hola, quisiera saber sobre: "${searchQuery}"` : 'Hola, tengo una pregunta sobre el diseño de sonrisa')}
                  className="px-3 py-1.5 rounded-lg bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition flex items-center gap-1 shrink-0 cursor-pointer font-syne"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Preguntar al Chat Box</span>
                </button>
              </div>

              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id)}
                    className={`px-3 py-1.5 rounded-lg font-medium whitespace-nowrap transition cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-cyan-600 text-white font-bold shadow-xs'
                        : 'bg-[#0F172A] text-slate-300 hover:bg-slate-800 border border-slate-700'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Accordion list with 3D touch */}
            <div className="space-y-3">
              {filteredFAQs.map((faq) => {
                const isOpen = expandedId === faq.id;
                return (
                  <div
                    key={faq.id}
                    className="bg-[#1E293B] rounded-2xl border border-slate-800 shadow-sm overflow-hidden transition-all hover:border-slate-700"
                  >
                    <button
                      onClick={() => setExpandedId(isOpen ? null : faq.id)}
                      className="w-full p-4 text-left flex items-center justify-between gap-3 hover:bg-slate-800/40 transition cursor-pointer"
                    >
                      <span className="text-xs sm:text-sm font-bold text-white leading-snug font-syne">
                        {faq.pregunta}
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-cyan-400 transition-transform duration-200 shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 space-y-3 animate-in fade-in font-outfit">
                        <p>{faq.respuesta}</p>

                        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-800">
                          <button
                            onClick={() => onOpenAssistantModal('chat', `Hola, quisiera saber más detalles sobre: "${faq.pregunta}"`)}
                            className="px-3 py-1 bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 text-[11px] font-bold rounded-lg transition flex items-center gap-1 cursor-pointer border border-cyan-800/40"
                          >
                            <Bot className="w-3.5 h-3.5" />
                            <span>Preguntar más a la IA</span>
                          </button>

                          <button
                            onClick={() => onOpenAssistantModal('citas')}
                            className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold rounded-lg transition flex items-center gap-1 cursor-pointer border border-slate-700"
                          >
                            <CalendarCheck className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Apartar Cita para este tratamiento</span>
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

          </div>

          {/* Right Column: Interactive Online Booking Card & AI Promo (5 cols) */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Quick Online Booking Card with 3D Tilt */}
            <Card3DTilt maxTilt={7} scaleOnHover={1.02} depth={15}>
              <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B132B] text-white p-6 sm:p-7 rounded-3xl shadow-xl border border-slate-700 relative overflow-hidden space-y-5 preserve-3d">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-cyan-950/80 text-cyan-300 border border-cyan-500/30 px-2.5 py-1 rounded-full inline-block">
                    Reserva Rápida en Línea
                  </span>
                  <h3 className="text-xl font-bold tracking-tight text-white font-syne">
                    Aparta tu Cita de Valoración 3D
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed font-outfit">
                    Incluye escaneo intraoral 3D, fotografías clínicas y prueba estética en boca (Mockup).
                  </p>
                </div>

                <div className="space-y-2.5 text-xs text-slate-300 bg-[#0F172A] p-3.5 rounded-2xl border border-slate-800 font-outfit">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Sin costo inicial de valoración con escaneo digital.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Horarios de Lunes a Sábado: 8:00 AM - 7:00 PM.</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="w-4 h-4 text-amber-400 shrink-0" />
                    <span>Confirmación inmediata por WhatsApp y recordatorio.</span>
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <button
                    onClick={() => onOpenAssistantModal('citas')}
                    className="w-full py-3.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold uppercase tracking-wider rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <CalendarCheck className="w-4 h-4 text-cyan-200" />
                    <span>Abrir Sistema para Apartar Cita</span>
                  </button>

                  <a
                    href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20quisiera%20apartar%20una%20cita%20de%20valoraci%C3%B3n"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-3 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold uppercase tracking-wider rounded-xl shadow-md transition flex items-center justify-center gap-2 cursor-pointer text-center"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>Apartar por WhatsApp</span>
                  </a>
                </div>
              </div>
            </Card3DTilt>

            {/* AI Assistant Chatbot Promo Card */}
            <Card3DTilt maxTilt={6} scaleOnHover={1.02} depth={10}>
              <div className="bg-[#1E293B] p-5 rounded-3xl border border-slate-700 shadow-md flex items-center gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#0F172A] border border-cyan-500/30 text-cyan-400 flex items-center justify-center shrink-0 shadow-xs">
                  <Sparkles className="w-6 h-6 text-amber-400 animate-pulse" />
                </div>
                <div className="flex-1">
                  <h4 className="text-xs font-bold text-white font-syne">¿Quieres que la IA evalúe tus dientes en 3D?</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5 font-outfit">
                    Sube una foto de tu sonrisa al Chatbot y recibe un diagnóstico estético preliminar con Gemini.
                  </p>
                  <button
                    onClick={() => onOpenAssistantModal('chat')}
                    className="mt-2 text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 cursor-pointer"
                  >
                    <span>Iniciar Chat con IA</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </div>
            </Card3DTilt>

          </div>

        </div>

      </div>
    </section>
  );
};
