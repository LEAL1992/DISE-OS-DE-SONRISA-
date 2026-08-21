import React from 'react';
import { 
  Layers, 
  Sparkles, 
  Play, 
  Smile, 
  CalendarCheck, 
  SlidersHorizontal, 
  Camera, 
  Users, 
  Image, 
  BookOpen,
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Grid,
  CheckCircle2,
  HeartHandshake,
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import { AppModuleId } from '../types';

export interface ModuleDefinition {
  id: AppModuleId;
  label: string;
  shortLabel: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  num: string;
}

export const APP_MODULES: ModuleDefinition[] = [
  {
    id: 'inicio',
    label: 'Inicio & Portada',
    shortLabel: 'Inicio',
    description: 'Hero, estadísticas clínicas y accesos directos',
    icon: Sparkles,
    color: '#8C2A6B',
    num: '01',
  },
  {
    id: 'servicios',
    label: 'Tratamientos & Procedimientos',
    shortLabel: 'Tratamientos',
    description: 'Carillas E-Max, Resinas, Aclaramiento y Gingivoplastia',
    icon: Smile,
    color: '#D9529F',
    num: '02',
  },
  {
    id: 'permisos-legales',
    label: 'Permisos Legales de Funcionamiento',
    shortLabel: 'Permisos Legales',
    description: 'Habilitación MinSalud REPS, INVIMA, Radiología y ReTHUS',
    icon: ShieldCheck,
    color: '#10B981',
    num: '03',
  },
  {
    id: 'testimonios-pagos',
    label: 'Opiniones & Medios de Pago',
    shortLabel: 'Opiniones & Pagos',
    description: 'Reseñas de pacientes, métodos de pago y financiación 0%',
    icon: CreditCard,
    color: '#EC4899',
    num: '04',
  },
  {
    id: 'faq-citas',
    label: 'Citas & Preguntas Frecuentes',
    shortLabel: 'Citas & FAQs',
    description: 'Agendamiento interactivo en vivo y centro de FAQs con IA',
    icon: CalendarCheck,
    color: '#06B6D4',
    num: '05',
  },
  {
    id: 'simulador',
    label: 'Simulador de Sonrisa & Tonos',
    shortLabel: 'Simulador',
    description: 'Configurador interactivo de tonos BL1, BL2, BL3 y piezas',
    icon: SlidersHorizontal,
    color: '#8C2A6B',
    num: '06',
  },
  {
    id: 'evaluacion',
    label: 'Evaluación Virtual con IA',
    shortLabel: 'Evaluación Virtual',
    description: 'Análisis estético multimodal, fotos y notas de voz',
    icon: Camera,
    color: '#6366F1',
    num: '07',
  },
  {
    id: 'directorio',
    label: 'Directorio de Pacientes',
    shortLabel: 'Pacientes',
    description: 'Expedientes, presupuestos con IA y seguimiento de casos',
    icon: Users,
    color: '#F59E0B',
    num: '08',
  },
  {
    id: 'portafolio',
    label: 'Portafolio Antes & Después',
    shortLabel: 'Casos Reales',
    description: 'Comparativas visuales interactivas de resultados',
    icon: Image,
    color: '#EC4899',
    num: '09',
  },
  {
    id: 'blog',
    label: 'Guías & Cuidados Clínicos',
    shortLabel: 'Guías Dentales',
    description: 'Educación al paciente, longevidad y mantenimiento',
    icon: BookOpen,
    color: '#06B6D4',
    num: '10',
  },
];

interface ModularControllerBarProps {
  currentModule: AppModuleId;
  viewMode: 'full' | 'modular';
  onSelectModule: (moduleId: AppModuleId) => void;
  onToggleViewMode: (mode: 'full' | 'modular') => void;
  peopleCount: number;
}

export const ModularControllerBar: React.FC<ModularControllerBarProps> = ({
  currentModule,
  viewMode,
  onSelectModule,
  onToggleViewMode,
  peopleCount,
}) => {
  const currentIndex = APP_MODULES.findIndex((m) => m.id === currentModule);
  const activeDef = APP_MODULES[currentIndex] || APP_MODULES[0];

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + APP_MODULES.length) % APP_MODULES.length;
    onSelectModule(APP_MODULES[prevIndex].id);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % APP_MODULES.length;
    onSelectModule(APP_MODULES[nextIndex].id);
  };

  return (
    <div className="bg-neutral-900 text-white border-b border-neutral-800 shadow-md sticky top-16 z-30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5">
        
        {/* Main Controls Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          
          {/* Left: View Mode Toggle & Active Module Indicator */}
          <div className="flex items-center gap-3 flex-wrap">
            
            {/* View Mode Switcher Pill */}
            <div className="inline-flex p-0.5 rounded-lg bg-neutral-800 border border-neutral-700/80">
              <button
                onClick={() => onToggleViewMode('full')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  viewMode === 'full'
                    ? 'bg-[#8C2A6B] text-white shadow-xs font-bold'
                    : 'text-neutral-300 hover:text-white'
                }`}
                title="Ver todos los módulos continuos en una sola página"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>Vista Completa (Todos)</span>
              </button>

              <button
                onClick={() => onToggleViewMode('modular')}
                className={`px-3 py-1.5 rounded-md text-xs font-semibold flex items-center gap-1.5 transition cursor-pointer ${
                  viewMode === 'modular'
                    ? 'bg-[#8C2A6B] text-white shadow-xs font-bold'
                    : 'text-neutral-300 hover:text-white'
                }`}
                title="Ver cada módulo de manera 100% independiente y enfocada"
              >
                <Layers className="w-3.5 h-3.5" />
                <span>Módulos Independientes</span>
              </button>
            </div>

            {/* Current Module Breadcrumb / Tag */}
            <div className="flex items-center gap-2 text-xs">
              <span className="px-2 py-0.5 rounded bg-neutral-800 text-neutral-400 font-mono text-[11px]">
                {viewMode === 'modular' ? `MÓDULO ${activeDef.num} / 09` : 'MODO CONTINUO'}
              </span>
              <span className="font-bold text-white flex items-center gap-1.5">
                <activeDef.icon className="w-4 h-4 text-[#D9529F]" />
                <span>{activeDef.label}</span>
              </span>
            </div>
          </div>

          {/* Right: Step Navigation (Prev/Next) when in modular mode */}
          <div className="flex items-center gap-2 justify-end">
            {viewMode === 'modular' && (
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handlePrev}
                  className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-neutral-700"
                  title="Módulo Anterior"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span className="hidden sm:inline">Anterior</span>
                </button>
                <span className="text-[11px] text-neutral-400 font-mono px-1">
                  {currentIndex + 1} / {APP_MODULES.length}
                </span>
                <button
                  onClick={handleNext}
                  className="px-2.5 py-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-semibold flex items-center gap-1 transition cursor-pointer border border-neutral-700"
                  title="Módulo Siguiente"
                >
                  <span className="hidden sm:inline">Siguiente</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Modular Module Pills Scrollbar */}
        <div className="mt-2.5 pt-2 border-t border-neutral-800/80 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {APP_MODULES.map((mod, idx) => {
            const isSelected = currentModule === mod.id;
            const Icon = mod.icon;
            return (
              <button
                key={mod.id}
                onClick={() => {
                  onSelectModule(mod.id);
                }}
                className={`shrink-0 px-2.5 py-1 rounded-lg text-xs font-medium flex items-center gap-1.5 transition cursor-pointer border ${
                  isSelected
                    ? 'bg-neutral-800 text-white border-[#D9529F] font-bold shadow-xs'
                    : 'bg-neutral-900/60 text-neutral-400 hover:text-neutral-200 border-neutral-800 hover:bg-neutral-800/60'
                }`}
              >
                <span className="text-[10px] font-mono text-neutral-500 font-bold">{mod.num}</span>
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-[#D9529F]' : 'text-neutral-400'}`} />
                <span>{mod.shortLabel}</span>
                {mod.id === 'directorio' && peopleCount > 0 && (
                  <span className="px-1.5 py-0.2 rounded-full text-[10px] bg-[#D9529F] text-white font-bold">
                    {peopleCount}
                  </span>
                )}
              </button>
            );
          })}
        </div>

      </div>
    </div>
  );
};
