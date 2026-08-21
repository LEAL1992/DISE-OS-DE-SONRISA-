import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Smile, 
  ExternalLink, 
  Sparkles, 
  CheckCircle2, 
  SplitSquareVertical, 
  MessageCircle, 
  Star, 
  Box, 
  Award,
  Layers,
  X,
  ChevronRight
} from 'lucide-react';
import { initialPortfolio } from '../data/initialData';
import { PortfolioItem } from '../types';
import { Card3DTilt } from './Motion3D';

export const PortfolioSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<PortfolioItem | null>(null);
  const [activeFilter, setActiveFilter] = useState('Todos');
  const [viewingBeforeMap, setViewingBeforeMap] = useState<Record<string, boolean>>({});

  const filterOptions = [
    { id: 'Todos', label: '✨ Todos los Casos' },
    { id: 'Carillas Cerámicas', label: '💎 Lentes Cerámicos E-Max' },
    { id: 'Resinas Compuestas', label: '⚡ Resinas en 1 Cita' },
    { id: 'Diastemas / Espacios', label: '🎯 Cierre de Diastemas' },
    { id: 'Manchas & Color', label: '🌟 Aclaramiento & Manchas' },
    { id: 'Desgaste & Bruxismo', label: '🛡️ Desgaste & Bruxismo' },
    { id: 'Novias & Eventos', label: '👰 Novias & Eventos' },
    { id: 'Ejecutivos & Creadores', label: '🎙️ Ejecutivos & Creadores' },
  ];

  const filteredItems = initialPortfolio.filter((item) => {
    if (activeFilter === 'Todos') return true;
    if (item.categoria === activeFilter) return true;
    if (item.tags && item.tags.some(tag => tag.toLowerCase().includes(activeFilter.toLowerCase()) || activeFilter.toLowerCase().includes(tag.toLowerCase()))) return true;
    return false;
  });

  const toggleBeforeAfter = (id: string) => {
    setViewingBeforeMap((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section id="portafolio" className="py-16 lg:py-24 bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 text-xs font-bold text-cyan-300 border border-cyan-500/30 shadow-2xs">
            <Smile className="w-3.5 h-3.5 text-cyan-400" />
            <span>Galería Clínica de Casos Reales & Diseños 3D</span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white font-syne">
            TRANSFORMACIONES ANTES & <span className="text-holographic">DESPUÉS</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-400 leading-relaxed font-outfit">
            Resultados auténticos de pacientes que transformaron su seguridad, armonía facial y salud bucal en Diseñor Sonreir.
          </p>
        </div>

        {/* Categories & Problem Filters Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-12 pb-2">
          {filterOptions.map((opt) => (
            <button
              key={opt.id}
              onClick={() => setActiveFilter(opt.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition cursor-pointer shrink-0 ${
                activeFilter === opt.id
                  ? 'bg-cyan-600 text-white shadow-lg shadow-cyan-900/40 scale-105 border border-cyan-400'
                  : 'bg-[#1E293B] text-slate-300 hover:bg-slate-800 border border-slate-700'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Portfolio Grid with 3D Tilt Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredItems.map((item) => {
            const isShowingBefore = !!viewingBeforeMap[item.id];
            const currentImg = isShowingBefore && item.imagenAntes ? item.imagenAntes : item.imagen;

            return (
              <Card3DTilt key={item.id} maxTilt={7} scaleOnHover={1.02} depth={20} className="h-full">
                <div
                  className="bg-[#1E293B] rounded-3xl border border-slate-800 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden flex flex-col justify-between group h-full preserve-3d"
                >
                  {/* Image Container with Before/After Interactive Toggle */}
                  <div className="relative overflow-hidden aspect-video bg-neutral-950">
                    <img
                      src={currentImg}
                      alt={item.titulo}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    
                    {/* Category Pill */}
                    <div className="absolute top-3 left-3 bg-[#0F172A]/90 backdrop-blur-md text-cyan-300 text-[11px] font-black px-3 py-1 rounded-xl border border-cyan-500/30">
                      {item.categoria}
                    </div>

                    {/* Before/After Indicator Badge */}
                    <div className="absolute top-3 right-3 flex items-center gap-2">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleBeforeAfter(item.id);
                        }}
                        className={`px-3 py-1.5 rounded-xl text-xs font-black transition flex items-center gap-1.5 shadow-md cursor-pointer ${
                          isShowingBefore
                            ? 'bg-amber-500 text-slate-950'
                            : 'bg-cyan-500 text-slate-950'
                        }`}
                      >
                        <SplitSquareVertical className="w-3.5 h-3.5" />
                        <span>{isShowingBefore ? 'Viendo ANTES' : 'Viendo DESPUÉS'}</span>
                      </button>
                    </div>

                    {/* Shade Transition Overlay */}
                    {item.tonoAntes && item.tonoDespues && (
                      <div className="absolute bottom-3 left-3 bg-black/85 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-[11px] font-bold flex items-center gap-2 border border-slate-700">
                        <span className="text-slate-400">Inicial: <strong className="text-amber-300">{item.tonoAntes}</strong></span>
                        <span className="text-cyan-400">→</span>
                        <span className="text-cyan-300 font-black">Final: {item.tonoDespues}</span>
                      </div>
                    )}
                  </div>

                  {/* Card Content */}
                  <div className="p-6 sm:p-7 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-black text-white group-hover:text-cyan-300 transition font-syne">
                        {item.titulo}
                      </h3>
                      <span className="text-xs font-extrabold text-cyan-300 bg-cyan-950/80 px-3 py-1 rounded-xl border border-cyan-800/40">
                        {item.duracion}
                      </span>
                    </div>

                    <p className="text-xs text-slate-300 leading-relaxed font-outfit">
                      {item.descripcion}
                    </p>

                    {/* Procedimiento Specs */}
                    <div className="p-3.5 bg-[#0F172A] rounded-2xl text-xs space-y-1.5 border border-slate-800 font-outfit">
                      <div className="font-bold text-white flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>Procedimiento: <strong className="text-cyan-200">{item.procedimiento}</strong></span>
                      </div>
                      {item.testimonio && (
                        <p className="text-[11px] text-slate-400 italic pt-1 border-t border-slate-800 font-medium">
                          "{item.testimonio}"
                        </p>
                      )}
                    </div>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {item.tags.map((tag, i) => (
                        <span key={i} className="text-[10px] font-bold text-cyan-300 bg-cyan-950/70 px-2.5 py-0.5 rounded-lg border border-cyan-800/30">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Footer Action */}
                  <div className="px-6 py-3.5 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between">
                    <span className="text-[11px] font-extrabold text-emerald-400 flex items-center gap-1 bg-emerald-950/60 px-2.5 py-1 rounded-xl border border-emerald-500/30">
                      <Star className="w-3.5 h-3.5 fill-emerald-400 text-emerald-400" />
                      {item.metricas}
                    </span>
                    <button
                      onClick={() => setSelectedItem(item)}
                      className="text-xs font-black text-cyan-400 hover:text-cyan-300 inline-flex items-center gap-1.5 cursor-pointer uppercase tracking-wider transition"
                    >
                      <span>Ficha Clínica 3D</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </Card3DTilt>
            );
          })}
        </div>

        {/* Modal for Case Detail */}
        {selectedItem && (
          <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-[#1E293B] max-w-xl w-full rounded-3xl p-6 sm:p-7 space-y-5 shadow-2xl border border-slate-700 max-h-[85vh] overflow-y-auto text-white relative"
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-xs font-black text-cyan-400 uppercase tracking-wider">{selectedItem.categoria}</span>
                  <h3 className="text-xl font-black text-white mt-1 font-syne">{selectedItem.titulo}</h3>
                  <p className="text-xs text-slate-400 font-semibold">{selectedItem.procedimiento} · {selectedItem.duracion}</p>
                </div>
                <button 
                  onClick={() => setSelectedItem(null)} 
                  className="p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {selectedItem.imagenAntes && (
                  <div className="space-y-1">
                    <span className="text-[10px] uppercase font-black text-amber-400 block">Antes ({selectedItem.tonoAntes})</span>
                    <img src={selectedItem.imagenAntes} alt="Antes" className="w-full h-40 rounded-2xl object-cover border border-slate-700" />
                  </div>
                )}
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-black text-cyan-400 block">Resultado ({selectedItem.tonoDespues})</span>
                  <img src={selectedItem.imagen} alt="Después" className="w-full h-40 rounded-2xl object-cover border-2 border-cyan-500 shadow-md shadow-cyan-950" />
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-outfit">
                {selectedItem.descripcion}
              </p>

              {selectedItem.testimonio && (
                <div className="p-4 bg-[#0F172A] rounded-2xl text-xs text-slate-200 italic border border-slate-800 font-medium">
                  "{selectedItem.testimonio}"
                </div>
              )}

              <div className="flex justify-between items-center pt-3 border-t border-slate-800">
                <a
                  href={`https://wa.me/573219211646?text=${encodeURIComponent(`Hola Diseñor Sonreir, quisiera un tratamiento similar a ${selectedItem.titulo}`)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black rounded-xl transition flex items-center gap-1.5 shadow-md"
                >
                  <MessageCircle className="w-4 h-4 fill-current" />
                  <span>Consultar por WhatsApp</span>
                </a>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="px-5 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-black rounded-xl cursor-pointer transition border border-slate-700"
                >
                  Cerrar
                </button>
              </div>
            </motion.div>
          </div>
        )}

      </div>
    </section>
  );
};
