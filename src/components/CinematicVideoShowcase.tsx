import React, { useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Sparkles, MessageCircle, ShieldCheck, Award, Maximize2 } from 'lucide-react';

interface CinematicVideoShowcaseProps {
  videoUrl: string;
  onNavigateToEvaluation?: () => void;
}

export const CinematicVideoShowcase: React.FC<CinematicVideoShowcaseProps> = ({
  videoUrl,
  onNavigateToEvaluation,
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [isMuted, setIsMuted] = useState<boolean>(true);

  const togglePlay = () => {
    if (!videoRef.current) return;
    if (isPlaying) {
      videoRef.current.pause();
      setIsPlaying(false);
    } else {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !isMuted;
    setIsMuted(!isMuted);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[#0B132B] via-[#0F172A] to-[#1E293B] border-2 border-slate-700 shadow-2xl p-4 sm:p-7 text-white my-8">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/15">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-badge-translucent text-xs font-black uppercase tracking-wider text-amber-300 border border-white/20">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-pulse" />
            <span className="text-holographic font-black">TRANSFORMACIÓN CLÍNICA EN VIDEO OFICIAL</span>
          </div>
          <h2 className="text-xl sm:text-3xl font-black font-syne tracking-tight text-white leading-snug">
            <span className="text-translucent-glass">EL ARTE DE LA</span> <span className="text-holographic">SONRISA PERFECTA</span> EN ACCIÓN
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 font-medium font-outfit">
            Observa la precisión, brillo natural y armonía facial de nuestros tratamientos en video de alta definición.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20vi%20el%20video%20de%20transformaci%C3%B3n%20en%20la%20p%C3%A1gina%20y%20quisiera%20agendar%20mi%20cita%20de%20dise%C3%B1o%20de%20sonrisa"
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-3 bg-emerald-500 hover:bg-emerald-400 active:scale-95 text-white font-black text-xs uppercase tracking-wider rounded-2xl shadow-lg flex items-center gap-2 transition"
          >
            <MessageCircle className="w-4 h-4 fill-current" />
            <span>Agendar Cita en WhatsApp</span>
          </a>
        </div>
      </div>

      {/* Video Cinema Container */}
      <div className="relative z-10 mt-5 rounded-2xl overflow-hidden border-2 border-white/20 shadow-2xl bg-black aspect-video max-h-[580px] mx-auto group">
        <video
          ref={videoRef}
          src={videoUrl}
          autoPlay
          loop
          muted={isMuted}
          playsInline
          className="w-full h-full object-cover cursor-pointer"
          onClick={togglePlay}
        />

        {/* Live Status Badge */}
        <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-md text-white px-3.5 py-1.5 rounded-xl text-xs font-black border border-white/20 flex items-center gap-2 shadow-lg">
          <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
          <span className="uppercase tracking-widest text-[10px] text-cyan-300">VIDEO 4K • CASO REAL</span>
        </div>

        {/* Overlay Controls */}
        <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between pointer-events-none">
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              type="button"
              onClick={togglePlay}
              className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl text-white transition active:scale-90 border border-white/20 shadow-md cursor-pointer"
              title={isPlaying ? "Pausar Video" : "Reproducir Video"}
            >
              {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
            </button>

            <button
              type="button"
              onClick={toggleMute}
              className="p-3 bg-white/20 hover:bg-white/30 backdrop-blur-md rounded-2xl text-white transition active:scale-90 border border-white/20 shadow-md cursor-pointer"
              title={isMuted ? "Activar Audio" : "Silenciar Audio"}
            >
              {isMuted ? <VolumeX className="w-5 h-5 text-slate-300" /> : <Volume2 className="w-5 h-5 text-emerald-300" />}
            </button>
          </div>

          <div className="hidden sm:flex items-center gap-2 bg-black/70 backdrop-blur-md text-white px-4 py-2 rounded-2xl text-xs font-bold border border-white/20 pointer-events-auto">
            <Award className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Diseño de Sonrisa Personalizado · 100% Cero Desgaste Innecesario</span>
          </div>
        </div>

        {/* Play/Pause Central Touch Overlay Indicator when paused */}
        {!isPlaying && (
          <div 
            onClick={togglePlay}
            className="absolute inset-0 bg-black/40 flex items-center justify-center cursor-pointer transition"
          >
            <div className="w-20 h-20 rounded-full bg-white/20 backdrop-blur-md border-2 border-white flex items-center justify-center text-white shadow-2xl scale-110 animate-pulse">
              <Play className="w-10 h-10 fill-current ml-1" />
            </div>
          </div>
        )}
      </div>

      {/* Feature Highlights beneath video */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3.5 pt-5 mt-4 border-t border-white/10 text-xs">
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-slate-200 font-semibold">Garantía de 10 Años en Cerámica E-Max</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="text-slate-200 font-semibold">Tonos Bleach BL1 & BL2 de Máxima Luminosidad</span>
        </div>
        <div className="flex items-center gap-2.5 p-3 rounded-xl bg-white/5 border border-white/10">
          <Award className="w-4 h-4 text-cyan-300 shrink-0" />
          <span className="text-slate-200 font-semibold">Tecnología Digital Smile Design (DSD 3D)</span>
        </div>
      </div>
    </div>
  );
};
