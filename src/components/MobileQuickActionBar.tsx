import React from 'react';
import { MessageCircle, Sparkles, Calendar, Camera } from 'lucide-react';

interface MobileQuickActionBarProps {
  onOpenAssistant: () => void;
  onNavigateToEvaluation: () => void;
  onOpenBooking: () => void;
}

export const MobileQuickActionBar: React.FC<MobileQuickActionBarProps> = ({
  onOpenAssistant,
  onNavigateToEvaluation,
  onOpenBooking,
}) => {
  return (
    <aside aria-label="Acciones rápidas móviles" className="fixed bottom-0 left-0 right-0 z-50 md:hidden bg-[#0B132B]/95 backdrop-blur-lg border-t border-slate-800 px-3 py-2.5 shadow-[0_-8px_30px_rgba(0,0,0,0.6)]">
      <div className="flex items-center justify-between gap-2 max-w-md mx-auto">
        
        {/* WhatsApp Direct Action Button */}
        <a
          href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20quisiera%20agendar%20mi%20escaneo%203D%20y%20conocer%20los%20planes%20de%20dise%C3%B1o%20de%20sonrisa"
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 py-2.5 px-3 bg-emerald-500 hover:bg-emerald-400 active:scale-98 text-slate-950 rounded-2xl flex items-center justify-center gap-2 shadow-lg font-black text-xs transition font-syne"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-80"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950"></span>
          </span>
          <MessageCircle className="w-4 h-4 fill-current shrink-0" />
          <span className="truncate">WhatsApp</span>
        </a>

        {/* AI Smile Test & Diagnostic */}
        <button
          type="button"
          onClick={onNavigateToEvaluation}
          className="flex-1 py-2.5 px-3 bg-cyan-600 hover:bg-cyan-500 active:scale-98 text-white rounded-2xl flex items-center justify-center gap-1.5 shadow-lg font-black text-xs transition cursor-pointer font-syne"
        >
          <Camera className="w-4 h-4 shrink-0 text-cyan-200" />
          <span className="truncate">Test en 30s</span>
        </button>

        {/* Quick AI Specialist Chat */}
        <button
          type="button"
          onClick={onOpenAssistant}
          className="p-2.5 bg-[#1E293B] hover:bg-slate-700 active:scale-95 text-white border border-slate-700 rounded-2xl flex items-center justify-center shadow-md transition cursor-pointer shrink-0"
          title="Chat Especialista IA"
        >
          <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
        </button>
      </div>

      {/* Trust Mini Pill */}
      <div className="flex items-center justify-center gap-2 mt-1.5 text-[10px] text-slate-400 font-bold tracking-tight font-outfit">
        <span>★ 4.9/5 en Google (1.200+ Sonrisas)</span>
        <span>•</span>
        <span className="text-cyan-300">Escaneo 3D Gratuito</span>
      </div>
    </aside>
  );
};
