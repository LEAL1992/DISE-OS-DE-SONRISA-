import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smile, 
  Sparkles, 
  CheckCircle2, 
  Calendar, 
  ArrowRight, 
  ShieldCheck, 
  Star, 
  Zap, 
  Heart, 
  ChevronRight,
  Eye,
  Camera,
  MessageCircle,
  Award,
  Layers,
  Box,
  Rotate3d,
  Maximize2,
  Play,
  Pause,
  Volume2,
  VolumeX
} from 'lucide-react';
import { Card3DTilt, Floating3D } from './Motion3D';
import dental3dHero from '../assets/images/dental_3d_hero_1787192869488.jpg';
import veneer3dCraft from '../assets/images/veneer_3d_craft_1787192878859.jpg';
import smile3dMesh from '../assets/images/smile_3d_mesh_1787192887511.jpg';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onOpenRegisterModal: () => void;
  onOpenAssistantModal: () => void;
  totalPeople: number;
}

const OFFICIAL_VIDEO_URL = "https://zwchnnxevxspfczvyqoh.supabase.co/storage/v1/object/sign/imagenes/SONRISA%2021.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yM2I1NjU3OC1kNmRiLTQxM2ItOGVjOC04NmY0ODA0MzA3ZGQiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZW5lcy9TT05SSVNBIDIxLm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODcyNzY4MDYsImV4cCI6MTgxODgxMjgwNn0.sx811HAz5-ulxDWJhIe4POKh3GoaShNyzE3VctKFMm8";

export const HeroSection: React.FC<HeroSectionProps> = ({
  onNavigate,
  onOpenRegisterModal,
  onOpenAssistantModal,
  totalPeople,
}) => {
  const [selectedShade, setSelectedShade] = useState('BL2');
  const [active3dView, setActive3dView] = useState<'video' | 'scan' | 'carilla' | 'mesh'>('video');
  const [isVideoMuted, setIsVideoMuted] = useState(true);
  const [isVideoPlaying, setIsVideoPlaying] = useState(true);

  const shades = [
    { code: 'BL1', label: 'Ultra Blanco', color: '#FFFFFF', desc: 'Blanco Hollywood deslumbrante con luminosidad de diamante' },
    { code: 'BL2', label: 'Blanco Natural', color: '#FCFBF7', desc: 'Translúcido, radiante, elegante y 100% orgánico' },
    { code: 'BL3', label: 'Blanco Juvenil', color: '#F8F6ED', desc: 'Armonía suave y frescura natural de alta estética' },
    { code: 'A1', label: 'Esmalte Puro', color: '#F4EFE0', desc: 'Brillo sutil e hiperrealista con textura adamantina' },
  ];

  const viewData = {
    video: {
      title: 'Video 4K: Transformación Real de Sonrisa',
      subtitle: 'Resultados clínicos en movimiento y brillo natural',
      tag: 'Caso Real en Video 4K',
      badge: '100% Sin Desgaste'
    },
    scan: {
      title: 'Escaneo Holográfico DSD 3D',
      subtitle: 'Mapeo milimétrico de arcada completa',
      image: dental3dHero,
      tag: 'Render 3D CAD/CAM',
      badge: 'Precisión ±0.01 mm'
    },
    carilla: {
      title: 'Lente Cerámico E-Max 3D',
      subtitle: 'Estructura cristalina ultrafina (0.3 mm)',
      image: veneer3dCraft,
      tag: 'Micro-Estratificación 3D',
      badge: 'Translucidez Natural 100%'
    },
    mesh: {
      title: 'Malla Anatómica de Proporción Áurea',
      subtitle: 'Alineación guiada por geometría facial',
      image: smile3dMesh,
      tag: 'Simulación Estética 3D',
      badge: 'Armonía Facial 1:1.618'
    }
  };

  return (
    <section id="inicio" className="relative bg-gradient-to-b from-[#0B132B] via-[#0F172A] to-[#F8FAFC] text-white border-b border-slate-200/50 overflow-hidden perspective-1600">
      
      {/* Radiant Luxury Background Glows & Floating 3D Ambience */}
      <div className="absolute top-0 right-0 -translate-y-12 translate-x-1/4 w-[600px] h-[600px] bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-0 -translate-x-1/4 w-[500px] h-[500px] bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/3 w-[350px] h-[350px] bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Floating 3D Micro-Spheres in Ambient Space */}
      <Floating3D duration={6} distance={15} rotation={5} className="absolute top-20 right-16 hidden lg:block pointer-events-none z-0">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-400/40 to-blue-600/10 backdrop-blur-md border border-cyan-300/40 shadow-lg shadow-cyan-500/20" />
      </Floating3D>

      <Floating3D duration={5} distance={10} rotation={-4} className="absolute bottom-32 left-12 hidden lg:block pointer-events-none z-0">
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-400/30 to-amber-600/10 backdrop-blur-md border border-amber-300/40 shadow-lg shadow-amber-500/20" />
      </Floating3D>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 lg:pt-18 lg:pb-28 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Brand & Hero Copy */}
          <motion.div 
            initial={{ opacity: 0, x: -40, rotateY: 8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            style={{ transformStyle: 'preserve-3d' }}
            className="lg:col-span-7 space-y-6"
          >
            
            {/* Top Pill / Badge with 3D depth */}
            <motion.div 
              whileHover={{ scale: 1.04, rotateX: 3, rotateY: -3 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-badge-translucent text-xs font-extrabold text-cyan-200 shadow-lg border border-white/25 cursor-default transition-all"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="tracking-widest uppercase text-[10px] text-holographic font-black">ALTA ESTÉTICA DENTAL & VISUALIZACIÓN 3D</span>
              <span className="text-white/40">•</span>
              <span className="text-white font-bold">DSD 3D & Gemini IA</span>
            </motion.div>

            {/* Main Headline with Translucent Creative Typography */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black font-syne tracking-tight text-white leading-[1.05] uppercase drop-shadow-md">
                <span className="text-translucent-glass">DISEÑO</span> <br />
                <span className="text-holographic drop-shadow-lg text-5xl sm:text-6xl lg:text-7xl block pt-1">
                  SONREIR
                </span>
              </h1>
              <p className="text-xl sm:text-2xl font-normal font-syne text-slate-200 tracking-tight flex items-center gap-2">
                <span>El arte de la proporción facial, tecnología 3D y la sonrisa perfecta</span>
              </p>
            </div>

            {/* Subtext Description */}
            <p className="text-sm sm:text-base text-slate-200/95 leading-relaxed max-w-2xl font-normal font-outfit">
              Transformamos sonrisas con precisión milimétrica sin desgaste dental innecesario. Diseños virtuales en <strong className="text-white font-bold">Modelado 3D de alta definición</strong>, <strong className="text-white font-bold">Lentes Cerámicos E-Max</strong>, <strong className="text-white font-bold">Resinas Estratificadas</strong> y diagnóstico estético con <strong className="text-amber-300 font-bold">Gemini AI</strong>.
            </p>

            {/* Immediate Social Proof & Promo Hook with 3D Hover */}
            <div className="space-y-2.5 pt-1">
              <motion.div 
                whileHover={{ scale: 1.02, translateZ: 15 }}
                className="inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl glass-badge-translucent text-xs text-white shadow-md border border-white/20"
              >
                <div className="flex -space-x-2 shrink-0">
                  <img className="inline-block h-7 w-7 rounded-full ring-2 ring-slate-800 object-cover" src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80" alt="Paciente 1" />
                  <img className="inline-block h-7 w-7 rounded-full ring-2 ring-slate-800 object-cover" src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80" alt="Paciente 2" />
                  <img className="inline-block h-7 w-7 rounded-full ring-2 ring-slate-800 object-cover" src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=80" alt="Paciente 3" />
                </div>
                <div className="flex flex-col">
                  <div className="flex items-center gap-1">
                    <div className="flex text-amber-400 text-xs">★★★★★</div>
                    <span className="font-black text-amber-300 text-xs">4.9/5 en Google</span>
                  </div>
                  <span className="text-[11px] text-slate-200 font-medium">
                    Más de <strong className="text-white font-bold">1,200 sonrisas transformadas</strong> con satisfacción garantizada
                  </span>
                </div>
              </motion.div>

              {/* Limited Free 3D Scan Banner */}
              <div className="flex items-center gap-2 text-[11px] text-emerald-300 font-bold bg-emerald-950/70 border border-emerald-500/40 px-3.5 py-1.5 rounded-xl w-fit backdrop-blur-md">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>🎁 Valoración y Escaneo 3D sin costo para las primeras 15 citas del mes (¡Quedan 4 cupos!)</span>
              </div>
            </div>

            {/* Action Buttons with 3D Depth */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <motion.a
                whileHover={{ scale: 1.04, y: -2, translateZ: 20 }}
                whileTap={{ scale: 0.98 }}
                href="https://wa.me/573219211646?text=Hola%2C%20quisiera%20agendar%20una%20cita%20y%20conocer%20m%C3%A1s%20sobre%20el%20Dise%C3%B1o%20de%20Sonrisa%203D"
                target="_blank"
                rel="noopener noreferrer"
                className="px-6 py-4 bg-emerald-500 hover:bg-emerald-400 text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-2xl shadow-lg shadow-emerald-950/30 transition-all flex items-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 fill-current" />
                <span>WhatsApp (+57 321 921 1646)</span>
              </motion.a>

              <motion.button
                whileHover={{ scale: 1.04, y: -2, translateZ: 20 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onNavigate('evaluacion')}
                className="px-6 py-4 bg-gradient-to-r from-cyan-600 via-sky-500 to-blue-600 hover:opacity-95 text-white text-xs sm:text-sm font-black uppercase tracking-wider rounded-2xl shadow-lg shadow-cyan-950/40 transition-all flex items-center gap-2 cursor-pointer"
              >
                <Camera className="w-4 h-4 text-cyan-200" />
                <span>Evaluación Fotográfica</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={onOpenAssistantModal}
                className="px-5 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md border border-white/20 text-white text-xs sm:text-sm font-bold rounded-2xl transition flex items-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Chat Especialista IA</span>
              </motion.button>
            </div>

            {/* Trust Highlights Strip with 3D Cards */}
            <div className="pt-6 grid grid-cols-3 gap-4 border-t border-white/15 max-w-xl">
              <motion.div 
                whileHover={{ scale: 1.05, y: -3, rotateX: 4 }}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs transition-all shadow-md"
              >
                <span className="block text-2xl sm:text-3xl font-black text-amber-400 font-syne">+3,800</span>
                <span className="text-[11px] text-slate-300 font-semibold font-outfit">Sonrisas Entregadas</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -3, rotateX: 4 }}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs transition-all shadow-md"
              >
                <span className="block text-2xl sm:text-3xl font-black text-cyan-300 font-syne">10 Años</span>
                <span className="text-[11px] text-slate-300 font-semibold font-outfit">Garantía Cerámica</span>
              </motion.div>
              <motion.div 
                whileHover={{ scale: 1.05, y: -3, rotateX: 4 }}
                className="p-3 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-xs transition-all shadow-md"
              >
                <span className="block text-2xl sm:text-3xl font-black text-emerald-300 font-syne">0% Dolor</span>
                <span className="text-[11px] text-slate-300 font-semibold font-outfit">Mínima Invasión</span>
              </motion.div>
            </div>

          </motion.div>

          {/* Right Column: 3D Holographic Interactive Showcase Card with Card3DTilt */}
          <motion.div 
            initial={{ opacity: 0, x: 40, rotateY: -8 }}
            animate={{ opacity: 1, x: 0, rotateY: 0 }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-4"
          >
            <Card3DTilt maxTilt={8} scaleOnHover={1.01} depth={20} className="w-full">
              <div className="bg-white rounded-3xl border-2 border-slate-200 shadow-2xl overflow-hidden p-5 sm:p-6 space-y-4 relative text-slate-900 preserve-3d">
                
                {/* Card Header with 3D Mode Selector */}
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-900 to-cyan-700 flex items-center justify-center text-white shadow-md">
                      <Box className="w-5 h-5 animate-pulse" />
                    </div>
                    <div>
                      <h3 className="text-sm font-black text-slate-900 font-syne">Visor 3D Interactivo de Sonrisa</h3>
                      <p className="text-[11px] text-slate-500 font-semibold">{viewData[active3dView].subtitle}</p>
                    </div>
                  </div>

                  <span className="px-2.5 py-1 rounded-full bg-cyan-50 text-cyan-800 text-[10px] font-black border border-cyan-200 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
                    HD 3D
                  </span>
                </div>

                {/* Mode Switcher Tabs */}
                <div className="grid grid-cols-4 gap-1 p-1 bg-slate-100 rounded-2xl border border-slate-200 text-[10px] sm:text-[11px]">
                  <button
                    onClick={() => setActive3dView('video')}
                    className={`py-1.5 px-1.5 rounded-xl font-black transition flex items-center justify-center gap-1 cursor-pointer ${
                      active3dView === 'video'
                        ? 'bg-gradient-to-r from-red-600 to-pink-600 text-white shadow-xs'
                        : 'text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    <Play className="w-3 h-3 text-amber-300 fill-current" />
                    <span>Video 4K</span>
                  </button>

                  <button
                    onClick={() => setActive3dView('scan')}
                    className={`py-1.5 px-1.5 rounded-xl font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      active3dView === 'scan'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Sparkles className="w-3 h-3 text-amber-300" />
                    <span>Escaneo 3D</span>
                  </button>

                  <button
                    onClick={() => setActive3dView('carilla')}
                    className={`py-1.5 px-1.5 rounded-xl font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      active3dView === 'carilla'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Layers className="w-3 h-3 text-cyan-400" />
                    <span>Carilla</span>
                  </button>

                  <button
                    onClick={() => setActive3dView('mesh')}
                    className={`py-1.5 px-1.5 rounded-xl font-bold transition flex items-center justify-center gap-1 cursor-pointer ${
                      active3dView === 'mesh'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    <Rotate3d className="w-3 h-3 text-cyan-400" />
                    <span>Malla</span>
                  </button>
                </div>

                {/* Media Display Box (Video or 3D Render) with 3D Depth */}
                <div className="relative aspect-video rounded-2xl overflow-hidden border-2 border-slate-200 bg-black group shadow-lg">
                  {active3dView === 'video' ? (
                    <div className="relative w-full h-full">
                      <video
                        src={OFFICIAL_VIDEO_URL}
                        autoPlay
                        loop
                        muted={isVideoMuted}
                        playsInline
                        className="w-full h-full object-cover"
                      />
                      
                      {/* Video Controls Mini Overlay */}
                      <div className="absolute bottom-2 left-2 right-2 flex items-center justify-between pointer-events-none">
                        <div className="flex items-center gap-1.5 pointer-events-auto">
                          <button
                            type="button"
                            onClick={() => setIsVideoMuted(!isVideoMuted)}
                            className="p-2 bg-black/60 hover:bg-black/80 text-white rounded-xl text-xs backdrop-blur-md border border-white/20 transition cursor-pointer"
                            title={isVideoMuted ? "Activar Sonido" : "Silenciar"}
                          >
                            {isVideoMuted ? <VolumeX className="w-3.5 h-3.5 text-pink-300" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                          </button>
                        </div>
                        <span className="text-[10px] font-black text-white bg-black/60 px-2 py-1 rounded-lg backdrop-blur-md border border-white/15">
                          Caso Clínico Real 4K
                        </span>
                      </div>
                    </div>
                  ) : (
                    <img
                      src={viewData[active3dView].image}
                      alt={viewData[active3dView].title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                  )}
                  
                  {/* 3D Glass Tag Top Left */}
                  <div className="absolute top-3 left-3 bg-slate-900/90 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-md border border-white/20">
                    <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                    <span>{viewData[active3dView].tag}</span>
                  </div>

                  {/* 3D Badge Bottom Right */}
                  <div className="absolute bottom-3 right-3 bg-white/95 text-slate-900 px-3 py-1.5 rounded-xl text-[11px] font-black shadow-md border border-slate-200 flex items-center gap-1">
                    <Award className="w-3.5 h-3.5 text-amber-500" />
                    <span>{viewData[active3dView].badge}</span>
                  </div>
                </div>

                {/* Shade Selector Quick Bar */}
                <div className="space-y-2 pt-1">
                  <div className="flex items-center justify-between">
                    <label className="text-[10px] uppercase font-black text-slate-800 tracking-wider block font-syne">
                      Tonalidad Bleach Recomendada:
                    </label>
                    <span className="text-[10px] font-extrabold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
                      Esmalte Ivoclar E-Max
                    </span>
                  </div>

                  <div className="grid grid-cols-4 gap-2">
                    {shades.map((s) => (
                      <motion.button
                        key={s.code}
                        whileHover={{ scale: 1.05, y: -2 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setSelectedShade(s.code)}
                        className={`p-2 rounded-2xl text-center border-2 transition-all cursor-pointer ${
                          selectedShade === s.code
                            ? 'border-cyan-600 bg-cyan-50 ring-2 ring-cyan-200 shadow-xs'
                            : 'border-slate-200 hover:border-slate-300 bg-white'
                        }`}
                      >
                        <div 
                          className="w-4 h-4 rounded-full mx-auto mb-1 border border-slate-300 shadow-2xs"
                          style={{ backgroundColor: s.color }}
                        />
                        <span className="block text-xs font-black text-slate-900">{s.code}</span>
                        <span className="block text-[8px] text-slate-500 font-bold leading-tight truncate">{s.label}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Quick Card Footer Action */}
                <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 font-bold">
                    <ShieldCheck className="w-4 h-4 text-emerald-600" />
                    <span>Biomaterial 100% biocompatible</span>
                  </div>
                  <button
                    onClick={() => onNavigate('evaluacion')}
                    className="text-xs font-black text-cyan-700 hover:text-cyan-800 flex items-center gap-1 cursor-pointer transition uppercase tracking-wider font-syne"
                  >
                    <span>Probar en mi foto</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            </Card3DTilt>
          </motion.div>

        </div>
      </div>
    </section>
  );
};


