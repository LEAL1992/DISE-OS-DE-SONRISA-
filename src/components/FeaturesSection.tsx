import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smile, 
  Sparkles, 
  Layers, 
  ShieldCheck, 
  Zap, 
  CheckCircle2, 
  ArrowRight, 
  Camera, 
  Palette, 
  Check, 
  SplitSquareVertical,
  Award,
  Box,
  Rotate3d,
  Eye,
  Sliders
} from 'lucide-react';
import smile3dMesh from '../assets/images/smile_3d_mesh_1787192887511.jpg';
import veneer3dCraft from '../assets/images/veneer_3d_craft_1787192878859.jpg';
import crown3dLuxury from '../assets/images/crown_3d_luxury_1787192896119.jpg';
import dental3dHero from '../assets/images/dental_3d_hero_1787192869488.jpg';
import { CinematicVideoShowcase } from './CinematicVideoShowcase';
import { Interactive3DSmileModel } from './Interactive3DSmileModel';
import { Card3DTilt, Section3DReveal } from './Motion3D';

interface FeaturesSectionProps {
  onOpenRegisterModal: () => void;
}

const OFFICIAL_VIDEO_URL = "https://zwchnnxevxspfczvyqoh.supabase.co/storage/v1/object/sign/imagenes/SONRISA%2021.mp4?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV8yM2I1NjU3OC1kNmRiLTQxM2ItOGVjOC04NmY0ODA0MzA3ZGQiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJpbWFnZW5lcy9TT05SSVNBIDIxLm1wNCIsInNjb3BlIjoiZG93bmxvYWQiLCJpYXQiOjE3ODcyNzY4MDYsImV4cCI6MTgxODgxMjgwNn0.sx811HAz5-ulxDWJhIe4POKh3GoaShNyzE3VctKFMm8";

export const FeaturesSection: React.FC<FeaturesSectionProps> = ({
  onOpenRegisterModal,
}) => {
  // Simulator State
  const [shade, setShade] = useState<'BL1' | 'BL2' | 'BL3' | 'A1'>('BL2');
  const [toothShape, setToothShape] = useState<'natural' | 'hollywood' | 'suave' | 'dominante'>('hollywood');
  const [material, setMaterial] = useState<'ceramica' | 'resina' | 'blanqueamiento'>('ceramica');
  const [toothCount, setToothCount] = useState<'6' | '8' | '10' | '20'>('10');
  const [sliderPosition, setSliderPosition] = useState(50);
  const [active3DGalleryItem, setActive3DGalleryItem] = useState(0);

  const gallery3D = [
    {
      title: '1. Modelado 3D Digital Smile Design (DSD)',
      desc: 'Escaneo intraoral sin moldes. Reconstrucción tridimensional de arcada en software CAD/CAM de máxima precisión.',
      image: dental3dHero,
      tag: 'Escaneo CAD/CAM 3D',
      spec: 'Resolución 20 micras',
    },
    {
      title: '2. Lente de Cerámica E-Max Estratificada',
      desc: 'Microestructura de disilicato de litio translúcido (0.3 mm). Reflejo idéntico al esmalte natural y 0% de manchas.',
      image: veneer3dCraft,
      tag: 'Micro-Cerámica 3D',
      spec: 'Resistencia 500 MPa',
    },
    {
      title: '3. Mapeo Facial con Proporción Áurea 3D',
      desc: 'Alineación anatómica computarizada con el eje bipupilar y comisuras labiales para una sonrisa armónica con tu rostro.',
      image: smile3dMesh,
      tag: 'Geometría Facial 3D',
      spec: 'Ratio Áureo 1:1.618',
    },
    {
      title: '4. Corona & Rehabilitación Estética 3D',
      desc: 'Biomateriales de zirconio y cerámica multicapa con acabado Diamond Gloss para máxima naturalidad.',
      image: crown3dLuxury,
      tag: 'Biomateriales 3D',
      spec: 'Acabado Diamond Gloss',
    },
  ];

  const materialsData = {
    ceramica: {
      nombre: 'Lentes Cerámicos E-Max (Disilicato de Litio)',
      duracion: '15 a 20+ años',
      citas: '2 a 3 citas clínicas',
      resistencia: 'Máxima (400-500 MPa)',
      manchas: '100% Inmune a café, vino y tabaco',
      desgaste: 'Cero o micro-preparación (0.3 mm)',
      ventaja: 'Brillo y translucidez idéntica al esmalte natural.'
    },
    resina: {
      nombre: 'Resina de Alta Estética Estratificada',
      duracion: '5 a 8 años',
      citas: '1 sola sesión (4 horas)',
      resistencia: 'Media-Alta (150-200 MPa)',
      manchas: 'Requiere pulido anual preventivo',
      desgaste: '100% Sin tallado, totalmente reversible',
      ventaja: 'Transformación inmediata en una sola cita.'
    },
    blanqueamiento: {
      nombre: 'Aclaramiento Clínico Philips Zoom + Láser',
      duracion: '2 a 3 años (con mantenimiento)',
      citas: '1 a 2 sesiones de 45 min',
      resistencia: 'Esmalte propio intacto',
      manchas: 'Mejora hasta 8 tonos VITA',
      desgaste: 'Sin desgaste, remineralizante',
      ventaja: 'Brillo y blancura sobre tus propios dientes naturales.'
    }
  };

  const getSmileImage = () => {
    if (material === 'ceramica') {
      return veneer3dCraft;
    } else if (material === 'resina') {
      return crown3dLuxury;
    } else {
      return smile3dMesh;
    }
  };

  return (
    <section id="servicios" className="py-16 lg:py-24 bg-gradient-to-b from-slate-900 via-[#0B132B] to-slate-900 border-b border-slate-800 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 text-xs font-bold text-cyan-300 border border-cyan-500/30 shadow-2xs">
            <Box className="w-3.5 h-3.5 text-cyan-400" />
            <span>Tecnología 3D & Procedimientos de Alta Gama</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            INGENIERÍA & <span className="text-holographic">DISEÑO DE SONRISA 3D</span>
          </h2>
          <p className="text-base text-slate-300 leading-relaxed">
            Combinamos diagnóstico facial computarizado, modelado tridimensional y biomateriales de última generación para lograr una sonrisa que realce tu personalidad.
          </p>
        </div>

        {/* 3 Pillars Cards with Embedded 3D Renders and Card3DTilt */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: DSD 3D */}
          <Card3DTilt maxTilt={10} scaleOnHover={1.02} depth={20} className="h-full">
            <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col justify-between h-full preserve-3d">
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img 
                  src={smile3dMesh} 
                  alt="Diseño de Sonrisa Digital 3D" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#0B132B]/90 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-xl border border-white/20">
                  01 • ESCANEO 3D
                </div>
                <div className="absolute bottom-3 right-3 bg-cyan-950/90 text-cyan-200 text-[10px] font-bold px-2.5 py-1 rounded-xl backdrop-blur-xs border border-cyan-800/40">
                  Mapeo Áureo Facial
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition">
                    Diseño de Sonrisa Digital (DSD 3D)
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Escaneo intraoral 3D sin pastas incómodas. Analizamos la proporción de tus labios, ojos y línea de sonrisa para previsualizar tu resultado en 3D antes de tocar un solo diente.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-3 border-t border-slate-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Simulación en vivo en pantalla HD</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                    <span>Mockup 3D de prueba en boca</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card3DTilt>

          {/* Card 2: Lentes Cerámicos E-Max */}
          <Card3DTilt maxTilt={10} scaleOnHover={1.02} depth={20} className="h-full">
            <div className="bg-[#0F172A] rounded-3xl border-2 border-cyan-500/50 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col justify-between h-full preserve-3d">
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img 
                  src={veneer3dCraft} 
                  alt="Lentes Cerámicos E-Max 3D" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-cyan-600 text-white text-[10px] font-black px-2.5 py-1 rounded-xl shadow-md border border-cyan-300/40">
                  02 • LENTES CERÁMICOS 3D
                </div>
                <div className="absolute top-3 right-3 bg-amber-400 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-xl shadow-md">
                  ★ Más Elegido
                </div>
                <div className="absolute bottom-3 right-3 bg-black/80 text-white text-[10px] font-bold px-2.5 py-1 rounded-xl backdrop-blur-xs">
                  Disilicato E-Max 0.3mm
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition">
                    Lentes Cerámicos E-Max
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Láminas de disilicato de litio ultrafinas (0.3 mm) adheridas con tecnología micromecánica. Máxima resistencia a fracturas y 100% resistentes a manchas de café o vino.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-3 border-t border-slate-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Durabilidad superior a 15-20 años</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Tonos Bleach BL1, BL2 y BL3</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card3DTilt>

          {/* Card 3: Resinas y Coronas Biomiméticas */}
          <Card3DTilt maxTilt={10} scaleOnHover={1.02} depth={20} className="h-full">
            <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group flex flex-col justify-between h-full preserve-3d">
              <div className="relative aspect-video overflow-hidden bg-slate-950">
                <img 
                  src={crown3dLuxury} 
                  alt="Resinas Estratificadas y Coronas 3D" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-3 left-3 bg-[#0B132B]/90 backdrop-blur-md text-white text-[10px] font-black px-2.5 py-1 rounded-xl border border-white/20">
                  03 • RESINAS & BIOMATERIALES
                </div>
                <div className="absolute bottom-3 right-3 bg-cyan-950/90 text-cyan-200 text-[10px] font-bold px-2.5 py-1 rounded-xl backdrop-blur-xs border border-cyan-800/40">
                  Misma Sesión (4 hrs)
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-2">
                  <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition">
                    Resinas Estratificadas & Coronas
                  </h3>
                  <p className="text-xs text-slate-400 leading-relaxed font-normal">
                    Diseño de sonrisa artesanal en una sola sesión clínica. Aplicación capa por capa imitando la anatomía y translucidez del esmalte natural sin ningún tallado innecesario.
                  </p>
                </div>

                <ul className="space-y-2 text-xs text-slate-300 font-semibold pt-3 border-t border-slate-800">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Resultado listo en el mismo día</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                    <span>Procedimiento 100% reversible</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card3DTilt>

        </div>

        {/* High-Impact Cinematic Video Showcase */}
        <CinematicVideoShowcase
          videoUrl={OFFICIAL_VIDEO_URL}
          onNavigateToEvaluation={onOpenRegisterModal}
        />

        {/* 3D WebGL Interactive Realtime Smile & Porcelain Model Explorer */}
        <Interactive3DSmileModel 
          initialShade={shade === 'A1' ? 'BL2' : shade}
          onNavigateToBooking={onOpenRegisterModal}
        />

        {/* Interactive 3D Technology Showcase Strip */}
        <div className="bg-[#0B132B] text-white rounded-3xl p-6 sm:p-10 border border-slate-800 shadow-2xl relative overflow-hidden">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-blue-600/15 rounded-full blur-3xl pointer-events-none" />

          <div className="relative z-10 space-y-8">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-black uppercase tracking-wider mb-2 border border-white/10">
                  <Rotate3d className="w-3.5 h-3.5" />
                  <span>Galería de Modelado & Precisión 3D</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black">
                  EXPLORA LA ANATOMÍA DENTAL EN 3D
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-xl">
                  Selecciona una etapa tecnológica para visualizar el detalle micrométrico de nuestras carillas y simulaciones digitales.
                </p>
              </div>

              <button
                onClick={onOpenRegisterModal}
                className="px-5 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white text-xs font-black uppercase tracking-wider rounded-xl shadow-lg transition flex items-center gap-2 self-start md:self-auto cursor-pointer"
              >
                <Camera className="w-4 h-4 text-cyan-200" />
                <span>Solicitar Simulación 3D</span>
              </button>
            </div>

            {/* 3D Interactive Viewer and Details */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              
              {/* Big 3D Image Display Container */}
              <div className="lg:col-span-7 relative aspect-video rounded-2xl overflow-hidden border-2 border-cyan-500/30 shadow-2xl bg-black group">
                <img
                  src={gallery3D[active3DGalleryItem].image}
                  alt={gallery3D[active3DGalleryItem].title}
                  className="w-full h-full object-cover transition-all duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />

                <div className="absolute top-3 left-3 bg-black/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-xs font-black border border-white/20 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                  <span>{gallery3D[active3DGalleryItem].tag}</span>
                </div>

                <div className="absolute bottom-3 right-3 bg-slate-900/90 text-white px-3 py-1.5 rounded-xl text-xs font-extrabold backdrop-blur-md border border-cyan-300/30 flex items-center gap-1.5 shadow-lg">
                  <Award className="w-3.5 h-3.5 text-amber-300" />
                  <span>{gallery3D[active3DGalleryItem].spec}</span>
                </div>
              </div>

              {/* Selector List */}
              <div className="lg:col-span-5 space-y-3">
                {gallery3D.map((item, idx) => (
                  <button
                    key={item.title}
                    onClick={() => setActive3DGalleryItem(idx)}
                    className={`w-full text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                      active3DGalleryItem === idx
                        ? 'bg-white/15 border-cyan-400 shadow-lg ring-2 ring-cyan-400/40'
                        : 'bg-white/5 border-white/10 hover:bg-white/10'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black shrink-0 ${
                      active3DGalleryItem === idx ? 'bg-cyan-500 text-slate-950 shadow-xs' : 'bg-white/10 text-slate-300'
                    }`}>
                      0{idx + 1}
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-sm font-black text-white">{item.title}</h4>
                      <p className="text-xs text-slate-300 leading-relaxed font-normal">{item.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

            </div>
          </div>
        </div>

        {/* Section 3: Interactive Treatment & Shade Visualizer Tool */}
        <div className="bg-[#0F172A] rounded-3xl border border-slate-800 shadow-md p-8 sm:p-10 space-y-8">
          
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-950/60 text-cyan-300 text-xs font-bold mb-2 border border-cyan-800/40">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                <span>Configurador Clínico Interactivo</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
                PERSONALIZA TU SONRISA IDEAL
              </h3>
              <p className="text-xs sm:text-sm text-slate-400 mt-1">
                Elige el material, tono y cantidad de piezas para ver los beneficios específicos de cada opción.
              </p>
            </div>

            <button
              onClick={onOpenRegisterModal}
              className="px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:opacity-95 text-white text-xs font-extrabold uppercase tracking-wider rounded-xl shadow-md transition flex items-center gap-2 cursor-pointer shrink-0"
            >
              <Camera className="w-4 h-4" />
              <span>Evaluar con mi foto</span>
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Controls (Left Column) */}
            <div className="lg:col-span-6 space-y-6">
              
              {/* Material Switcher */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-extrabold text-cyan-400 tracking-widest block">
                  1. Material del Tratamiento:
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => setMaterial('ceramica')}
                    className={`p-3 rounded-2xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                      material === 'ceramica'
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-200 shadow-xs'
                        : 'border-slate-800 hover:border-slate-700 text-slate-300 bg-slate-900/50'
                    }`}
                  >
                    Porcelana E-Max
                  </button>
                  <button
                    onClick={() => setMaterial('resina')}
                    className={`p-3 rounded-2xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                      material === 'resina'
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-200 shadow-xs'
                        : 'border-slate-800 hover:border-slate-700 text-slate-300 bg-slate-900/50'
                    }`}
                  >
                    Resina de Alta Estética
                  </button>
                  <button
                    onClick={() => setMaterial('blanqueamiento')}
                    className={`p-3 rounded-2xl text-xs font-extrabold border-2 transition-all cursor-pointer ${
                      material === 'blanqueamiento'
                        ? 'border-cyan-400 bg-cyan-950/40 text-cyan-200 shadow-xs'
                        : 'border-slate-800 hover:border-slate-700 text-slate-300 bg-slate-900/50'
                    }`}
                  >
                    Blanqueamiento Láser
                  </button>
                </div>
              </div>

              {/* Tooth Count */}
              <div className="space-y-2">
                <label className="text-[10px] uppercase font-extrabold text-cyan-400 tracking-widest block">
                  2. Cantidad de Dientes a Diseñar:
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {[
                    { count: '6', label: '6 Superiores' },
                    { count: '8', label: '8 Superiores' },
                    { count: '10', label: '10 Superiores' },
                    { count: '20', label: 'Arcada Total' },
                  ].map((item) => (
                    <button
                      key={item.count}
                      onClick={() => setToothCount(item.count as any)}
                      className={`p-2.5 rounded-2xl border-2 text-center transition-all cursor-pointer ${
                        toothCount === item.count
                          ? 'border-cyan-400 bg-cyan-600 text-white font-extrabold shadow-xs'
                          : 'border-slate-800 bg-slate-900/50 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <span className="block text-sm font-black">{item.count}</span>
                      <span className="block text-[9px] opacity-80 leading-tight font-semibold">Piezas</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Material Specs Box */}
              <div className="p-5 rounded-3xl bg-slate-900/80 border border-slate-800 space-y-3 text-xs">
                <div className="flex items-center justify-between text-white font-extrabold">
                  <span>{materialsData[material].nombre}</span>
                  <span className="text-cyan-300 bg-slate-800 px-2.5 py-0.5 rounded-full border border-slate-700">{materialsData[material].duracion}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 text-[11px] text-slate-300">
                  <div>• Citas: <strong className="text-white">{materialsData[material].citas}</strong></div>
                  <div>• Resistencia: <strong className="text-white">{materialsData[material].resistencia}</strong></div>
                  <div>• Manchas: <strong className="text-white">{materialsData[material].manchas}</strong></div>
                  <div>• Desgaste: <strong className="text-white">{materialsData[material].desgaste}</strong></div>
                </div>
              </div>

            </div>

            {/* Visualizer Display (Right Column) */}
            <div className="lg:col-span-6 space-y-4">
              
              <div className="relative rounded-3xl overflow-hidden border-2 border-slate-700 shadow-lg bg-slate-900 aspect-video group">
                <img
                  src={getSmileImage()}
                  alt="Resultado de Sonrisa 3D"
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                />

                {/* Badge Overlay */}
                <div className="absolute top-3 left-3 bg-[#0B132B]/90 backdrop-blur-md text-white px-3.5 py-2 rounded-2xl text-xs font-bold space-y-0.5 border border-white/20 shadow-md">
                  <div className="flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>Tono {shade} · {toothCount} Piezas</span>
                  </div>
                  <div className="text-[10px] text-cyan-200 font-normal">
                    {material === 'ceramica' ? 'Porcelana E-Max CAD/CAM 3D' : material === 'resina' ? 'Resina Estratificada 3M' : 'Aclaramiento Philips Zoom'}
                  </div>
                </div>

                <div className="absolute bottom-3 right-3 bg-slate-900/95 text-white px-3 py-1.5 rounded-xl text-xs font-extrabold shadow-md border border-slate-700">
                  Proporción Áurea 100%
                </div>
              </div>

              {/* Interactive Before/After Comparison Bar */}
              <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-extrabold text-white">
                  <span className="flex items-center gap-1.5">
                    <SplitSquareVertical className="w-4 h-4 text-cyan-400" />
                    <span>Control de Transición Antes / Después</span>
                  </span>
                  <span className="text-[11px] text-cyan-300">
                    {sliderPosition < 50 ? 'Visualizando Estado Inicial' : 'Visualizando Diseño Final 3D'}
                  </span>
                </div>

                <div className="relative flex items-center gap-3">
                  <span className="text-[10px] font-extrabold text-slate-400">Antes</span>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={sliderPosition}
                    onChange={(e) => setSliderPosition(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                  <span className="text-[10px] font-extrabold text-cyan-400">Después</span>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

