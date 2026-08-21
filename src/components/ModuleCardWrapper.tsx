import React from 'react';
import { motion } from 'motion/react';
import { Layers, Maximize2, Minimize2, Sparkles } from 'lucide-react';
import { AppModuleId } from '../types';

interface ModuleCardWrapperProps {
  id: AppModuleId;
  moduleNumber: string;
  title: string;
  subtitle: string;
  category: string;
  isIsolated?: boolean;
  onIsolateModule?: (id: AppModuleId) => void;
  onExitIsolation?: () => void;
  children: React.ReactNode;
}

export const ModuleCardWrapper: React.FC<ModuleCardWrapperProps> = ({
  id,
  moduleNumber,
  title,
  subtitle,
  category,
  isIsolated = false,
  onIsolateModule,
  onExitIsolation,
  children,
}) => {
  return (
    <motion.div
      id={`modulo-wrapper-${id}`}
      initial={{ opacity: 0, y: 30, rotateX: 6 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      style={{ perspective: 1400, transformStyle: 'preserve-3d' }}
      className={`relative transition-all duration-300 ${
        isIsolated
          ? 'py-6 min-h-[70vh]'
          : 'border-b border-slate-200/80'
      }`}
    >
      {/* Module Header Bar */}
      <div className="bg-slate-900/95 backdrop-blur-md border-y border-slate-800 py-2.5 px-4 sm:px-6 lg:px-8 text-white">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-2">
          
          {/* Module Identification with 3D Badge */}
          <div className="flex items-center gap-2.5">
            <div className="px-2.5 py-0.5 rounded-lg bg-gradient-to-r from-cyan-600 to-blue-600 text-white font-mono text-[10px] font-black tracking-wider uppercase shadow-md flex items-center gap-1.5 border border-cyan-400/30">
              <Sparkles className="w-2.5 h-2.5 text-amber-300 animate-pulse" />
              <span>MÓDULO {moduleNumber}</span>
            </div>
            <span className="text-xs font-black text-slate-100 font-syne">
              {title}
            </span>
            <span className="hidden md:inline text-xs text-slate-500">•</span>
            <span className="hidden md:inline text-xs text-slate-400 font-outfit">{subtitle}</span>
          </div>

          {/* Module Control Actions */}
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline-block px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 border border-cyan-800/50 text-[10px] font-bold">
              {category}
            </span>

            {isIsolated ? (
              <button
                onClick={onExitIsolation}
                className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-cyan-300 border border-slate-700 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs"
                title="Volver a la vista completa de todos los módulos"
              >
                <Minimize2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Ver Todos los Módulos</span>
              </button>
            ) : (
              onIsolateModule && (
                <button
                  onClick={() => onIsolateModule(id)}
                  className="px-3 py-1 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-[11px] font-bold flex items-center gap-1.5 transition cursor-pointer shadow-xs hover:border-cyan-500/50"
                  title="Aislar y ver únicamente este módulo"
                >
                  <Maximize2 className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Aislar Módulo</span>
                </button>
              )
            )}
          </div>
        </div>
      </div>

      {/* Module Content */}
      <div className="relative">
        {children}
      </div>
    </motion.div>
  );
};

