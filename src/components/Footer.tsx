import React, { useState } from 'react';
import { Smile, Mail, Phone, MapPin, Send, CheckCircle2, Heart, ArrowUp, Sparkles, Clock, Calendar, MessageCircle, ShieldCheck } from 'lucide-react';

interface FooterProps {
  brandName?: string;
  onNavigate: (sectionId: string) => void;
  onOpenAssistantModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  brandName = "DISEÑO SONREIR",
  onNavigate,
  onOpenAssistantModal,
}) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="contacto" className="bg-[#0B132B] text-white pt-16 pb-8 border-t border-slate-800 relative overflow-hidden font-outfit">
      
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[300px] bg-gradient-to-t from-cyan-950/30 via-slate-900/20 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          
          {/* Col 1: Brand Info */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-cyan-600 via-blue-600 to-amber-500 flex items-center justify-center text-white shadow-lg shadow-cyan-950/50">
                <Smile className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-black tracking-tight block text-white uppercase font-syne">
                  {brandName}
                </span>
                <span className="text-[10px] text-cyan-300 font-extrabold tracking-widest uppercase block font-mono">
                  Alta Estética Dental & DSD 3D
                </span>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Especialistas en transformaciones estéticas personalizadas con tecnología Digital Smile Design (DSD), carillas cerámicas de alta durabilidad y evaluación fotográfica con IA.
            </p>

            <div className="pt-2 text-xs text-slate-300 space-y-2.5">
              <p className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" /> Av. Médica de Especialistas 102, Piso 4
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-cyan-400" /> citas@disenorsonreir.com
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-cyan-400" /> Lun - Sáb: 8:00 AM - 7:00 PM
              </p>
              <div className="pt-2">
                <a
                  href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20agendar%20una%20cita%20de%20valoraci%C3%B3n%20para%20Dise%C3%B1o%20de%20Sonrisa"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>WhatsApp (+57 321 921 1646)</span>
                </a>
              </div>
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-widest font-syne">
              Navegación
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <button onClick={() => onNavigate('inicio')} className="hover:text-cyan-300 transition cursor-pointer">
                  Inicio
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('servicios')} className="hover:text-cyan-300 transition cursor-pointer">
                  Tratamientos & Procedimientos
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('permisos-legales')} className="hover:text-emerald-300 transition cursor-pointer font-bold text-emerald-400 flex items-center gap-1">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>★ Permisos Legales REPS</span>
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('evaluacion')} className="hover:text-cyan-300 transition cursor-pointer font-bold text-cyan-300">
                  ★ Evaluación Fotográfica IA
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('testimonios-pagos')} className="hover:text-cyan-300 transition cursor-pointer font-bold text-amber-300">
                  ★ Opiniones & Medios de Pago
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('directorio')} className="hover:text-cyan-300 transition cursor-pointer">
                  Historial & Casos
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Treatments */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-widest font-syne">
              Procedimientos 3D
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Carillas Cerámicas E-Max (0.3mm)</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Resinas de Alta Estética Estratificada</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Aclaramiento Dental Philips Zoom Láser</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Gingivoplastia & Recorte de Encía</span>
              </li>
              <li className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Diseño de Sonrisa Digital (DSD 3D)</span>
              </li>
            </ul>
          </div>

          {/* Col 4: AI & Newsletter */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-extrabold text-amber-300 uppercase tracking-widest font-syne">
              Asistente Dental IA 3D
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Resuelve dudas sobre tonos Bleach, materiales cerámicos, valores estimados y facilidades de pago 24/7.
            </p>

            <button
              onClick={onOpenAssistantModal}
              className="w-full py-3 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-black shadow-md transition flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider shadow-cyan-950"
            >
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span>Abrir Chat Inteligente IA</span>
            </button>

            {/* Newsletter */}
            <form onSubmit={handleSubscribe} className="space-y-2 pt-2">
              <span className="text-[11px] text-slate-400 font-semibold block">
                Recibe promociones y guías de cuidado:
              </span>
              <div className="flex gap-1.5">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="tu@correo.com"
                  className="bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 flex-1"
                />
                <button
                  type="submit"
                  className="px-3.5 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold transition cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[10px] text-emerald-300 font-bold block">
                  ✓ ¡Suscrito con éxito!
                </span>
              )}
            </form>
          </div>

        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left">
            <p>© {new Date().getFullYear()} Diseñor Sonreir S.A.S. • NIT 901.482.910-3</p>
            <span className="hidden sm:inline text-slate-600">|</span>
            <span className="text-emerald-400 font-mono text-[11px] font-bold flex items-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 inline" /> Código REPS MinSalud No. 1100109283-01
            </span>
          </div>
          <div className="flex items-center gap-4">
            <button
              onClick={() => onNavigate('permisos-legales')}
              className="hover:text-emerald-300 transition cursor-pointer text-emerald-400 font-bold"
            >
              Resoluciones & Permisos
            </button>
            <span>Privacidad de Datos</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white transition flex items-center gap-1 cursor-pointer font-bold border border-slate-700"
            >
              <ArrowUp className="w-3.5 h-3.5" />
              <span>Subir</span>
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
