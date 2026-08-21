import React, { useState, useEffect } from 'react';
import { 
  Smile, 
  Sparkles, 
  Menu, 
  X, 
  Calendar, 
  Camera, 
  MessageCircle,
  ShieldCheck,
  Award,
  ChevronRight
} from 'lucide-react';
import { ViewportMode } from '../types';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
  peopleCount: number;
  viewportMode: ViewportMode;
  onSetViewportMode: (mode: ViewportMode) => void;
  onOpenRegisterModal: () => void;
  onOpenAssistantModal: () => void;
  brandName?: string;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  peopleCount,
  viewportMode,
  onSetViewportMode,
  onOpenRegisterModal,
  onOpenAssistantModal,
  brandName = "DISEÑO SONREIR",
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const navItems = [
    { id: "inicio", label: "Inicio" },
    { id: "servicios", label: "Tratamientos 3D" },
    { id: "permisos-legales", label: "Permisos Legales" },
    { id: "testimonios-pagos", label: "Opiniones & Pagos" },
    { id: "faq-citas", label: "Citas & FAQs" },
    { id: "evaluacion", label: "Evaluación Virtual" },
    { id: "directorio", label: "Pacientes", badge: peopleCount },
    { id: "portafolio", label: "Antes & Después" },
    { id: "blog", label: "Guías" },
  ];

  // Detect scroll for dynamic luxury glass effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header 
      className={`sticky top-0 z-50 w-full transition-all duration-300 select-none ${
        isScrolled
          ? 'bg-[#0B132B]/95 backdrop-blur-xl border-b border-cyan-500/20 shadow-2xl shadow-slate-950/50 py-0.5'
          : 'bg-[#0B132B]/90 backdrop-blur-lg border-b border-slate-800/80 shadow-lg'
      }`}
    >
      {/* Top micro-announcement luxury accent strip */}
      <div className="bg-gradient-to-r from-[#0F172A] via-[#0284C7] to-[#06B6D4] text-white text-[10px] sm:text-[11px] font-black py-1 px-4 text-center tracking-wider uppercase flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 text-amber-300 animate-pulse" />
        <span>Clínica de Alta Estética Dental • Tecnología DSD 3D & Atención Personalizada</span>
        <span className="hidden md:inline text-white/50">•</span>
        <a 
          href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20agendar%20una%20cita%20con%20Dise%C3%B1o%20Sonreir" 
          target="_blank" 
          rel="noopener noreferrer"
          className="hidden md:inline underline hover:text-amber-200 transition font-extrabold"
        >
          WhatsApp: +57 321 921 1646
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-16 sm:h-18 flex items-center justify-between gap-3 lg:gap-6">
          
          {/* Logo and Brand Title (Anchored & High Luxury) */}
          <div 
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center gap-3 cursor-pointer group shrink-0"
            title="Ir a Inicio - DISEÑO SONREIR"
          >
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-br from-[#0284C7] via-[#06B6D4] to-[#F59E0B] p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 group-hover:shadow-cyan-500/40 transition-all duration-300">
              <div className="w-full h-full bg-[#0B132B] rounded-[14px] flex items-center justify-center text-white">
                <Smile className="w-5 h-5 sm:w-6 sm:h-6 text-[#06B6D4] group-hover:text-amber-300 transition-colors" />
              </div>
            </div>

            <div className="flex flex-col">
              <div className="flex items-center gap-2">
                <span className="text-base sm:text-lg lg:text-xl font-black font-syne tracking-tight text-white leading-none group-hover:text-amber-200 transition-colors drop-shadow-sm">
                  <span className="text-translucent-glass">DISEÑO</span> <span className="text-holographic">SONREIR</span>
                </span>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-md text-[9px] font-black bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 uppercase tracking-widest shadow-xs">
                  3D PRO
                </span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
              </div>
              <span className="text-[10px] text-cyan-300 font-extrabold tracking-wider uppercase mt-1 flex items-center gap-1 font-outfit">
                <span>Alta Estética & Lentes Cerámicos 3D</span>
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-white/5 p-1 rounded-2xl border border-white/10 backdrop-blur-xs">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`px-3 py-1.5 text-xs font-bold rounded-xl transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? "text-white bg-gradient-to-r from-[#0284C7] to-[#06B6D4] shadow-md shadow-cyan-950/40 font-extrabold border border-cyan-300/30 scale-102"
                      : "text-slate-200 hover:text-white hover:bg-white/10"
                  }`}
                >
                  <span>{item.label}</span>
                  {typeof item.badge === 'number' && item.badge > 0 && (
                    <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 font-black shadow-xs">
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Action CTAs & Quick Triggers */}
          <div className="hidden sm:flex items-center gap-2 shrink-0">
            
            {/* WhatsApp Contact Link */}
            <a
              href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20Dise%C3%B1o%20de%20Sonrisa%20en%20Dise%C3%B1or%20Sonreir"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-extrabold shadow-sm transition flex items-center gap-1.5 cursor-pointer hover:scale-102"
              title="Chat directo por WhatsApp"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-current" />
              <span>WhatsApp</span>
            </a>

            {/* AI Assistant Trigger Button */}
            <button
              onClick={onOpenAssistantModal}
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 text-white text-xs font-extrabold shadow-md hover:shadow-cyan-500/30 hover:scale-102 transition flex items-center gap-1.5 cursor-pointer border border-cyan-300/30"
              title="Asistente Virtual de Sonrisa Gemini 3.7"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
              <span>Especialista IA</span>
            </button>

            {/* Quick Consultation CTA */}
            <button
              onClick={() => handleLinkClick('evaluacion')}
              className="px-3.5 py-2 rounded-xl bg-white text-slate-900 hover:bg-cyan-50 text-xs font-extrabold transition shadow-sm flex items-center gap-1.5 cursor-pointer hover:scale-102 border border-slate-200"
            >
              <Camera className="w-3.5 h-3.5 text-cyan-600" />
              <span>Valoración</span>
            </button>
          </div>

          {/* Mobile / Tablet Controls */}
          <div className="flex xl:hidden items-center gap-2">
            <a
              href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20Dise%C3%B1o%20de%20Sonrisa"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-xl bg-emerald-600 text-white text-xs flex items-center justify-center shadow-xs"
              title="WhatsApp"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
            </a>
            
            <button
              onClick={onOpenAssistantModal}
              className="p-2 rounded-xl bg-cyan-600 text-white text-xs flex items-center justify-center shadow-xs"
              title="Asistente AI"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white focus:outline-none transition cursor-pointer"
              aria-label="Abrir Menú de Navegación"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-[#0B132B]/98 backdrop-blur-2xl border-t border-slate-800 px-4 pt-3 pb-6 space-y-3 animate-in slide-in-from-top-2 shadow-2xl">
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between transition cursor-pointer ${
                  activeSection === item.id
                    ? "bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-extrabold shadow-md"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`}
              >
                <span>{item.label}</span>
                {typeof item.badge === 'number' && item.badge > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-amber-400 text-slate-950 font-black">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-3 border-t border-slate-800 flex flex-col gap-2">
            <a
              href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20sobre%20el%20Dise%C3%B1o%20de%20Sonrisa"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center justify-center gap-2 shadow-md transition"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Chatear por WhatsApp (+57 321 921 1646)</span>
            </a>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenAssistantModal();
              }}
              className="w-full py-3 rounded-xl bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 text-white text-xs font-extrabold flex items-center justify-center gap-2 shadow-md"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Consultar Especialista Odontológico IA</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onNavigate('evaluacion');
              }}
              className="w-full py-3 rounded-xl bg-white text-slate-900 text-xs font-extrabold flex items-center justify-center gap-2 shadow-md"
            >
              <Camera className="w-4 h-4 text-cyan-600" />
              <span>Valoración Fotográfica & Diagnóstico 3D</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
