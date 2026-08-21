import React, { useState } from 'react';
import { 
  ShieldCheck, 
  Award, 
  FileCheck2, 
  CheckCircle2, 
  ExternalLink, 
  Search, 
  Building2, 
  QrCode, 
  Sparkles, 
  Lock, 
  Activity, 
  FileText, 
  Calendar, 
  UserCheck, 
  AlertCircle, 
  BadgeCheck, 
  Download, 
  Eye, 
  X,
  Stethoscope,
  Microscope,
  Cpu,
  Layers,
  ChevronRight,
  Printer
} from 'lucide-react';
import { LegalPermit } from '../types';
import { initialLegalPermits } from '../data/initialData';

interface LegalPermitsSectionProps {
  onOpenBookingModal?: () => void;
  onOpenAssistantModal?: (tab?: 'chat' | 'citas' | 'faq' | 'mis-citas', prompt?: string) => void;
}

export const LegalPermitsSection: React.FC<LegalPermitsSectionProps> = ({
  onOpenBookingModal,
  onOpenAssistantModal
}) => {
  const [permits] = useState<LegalPermit[]>(initialLegalPermits);
  const [selectedType, setSelectedType] = useState<string>('todos');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activePermitModal, setActivePermitModal] = useState<LegalPermit | null>(null);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  const categories = [
    { id: 'todos', label: 'Todos los Permisos', icon: ShieldCheck },
    { id: 'habilitacion_salud', label: 'Habilitación MinSalud (REPS)', icon: Stethoscope },
    { id: 'invima', label: 'Biomateriales INVIMA', icon: Microscope },
    { id: 'radiologia', label: 'Seguridad Radiológica 3D', icon: Cpu },
    { id: 'rethus', label: 'Talento ReTHUS', icon: UserCheck },
    { id: 'mercantil', label: 'Registro Mercantil & DIAN', icon: Building2 },
    { id: 'bioseguridad', label: 'Bioseguridad & PGIRH', icon: Activity },
  ];

  const filteredPermits = permits.filter((permit) => {
    const matchesCategory = selectedType === 'todos' || permit.tipo === selectedType;
    const matchesSearch = 
      permit.nombrePermiso.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permit.codigo.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permit.entidadEmisora.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permit.numeroResolucion.toLowerCase().includes(searchQuery.toLowerCase()) ||
      permit.descripcion.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleCopyCode = (codigo: string) => {
    navigator.clipboard.writeText(codigo);
    setCopiedCode(codigo);
    setTimeout(() => setCopiedCode(null), 2500);
  };

  const handlePrintDossier = () => {
    window.print();
  };

  return (
    <section id="permisos-legales" className="py-20 bg-[#0B132B] text-white relative overflow-hidden font-outfit border-t border-slate-800">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-[550px] h-[550px] bg-cyan-950/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-[450px] h-[450px] bg-emerald-950/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold font-syne tracking-wide uppercase shadow-inner">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>Habilitación Sanitaria & Transparencia Legal</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black font-syne text-white tracking-tight leading-tight">
            Permisos Legales de <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-amber-300">Funcionamiento</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            Tu salud y tu sonrisa en manos 100% legales y certificadas. Contamos con todas las resoluciones vigentes del <strong className="text-white">Ministerio de Salud (REPS)</strong>, registros sanitarios <strong className="text-white">INVIMA</strong>, licencias de radiología y talento humano acreditado en <strong className="text-white">ReTHUS</strong>.
          </p>
        </div>

        {/* Live Authority Trust Badges Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {[
            {
              entidad: "MinSalud REPS",
              codigo: "No. 1100109283-01",
              status: "Habilitado Oficial",
              color: "border-emerald-500/40 bg-emerald-950/20 text-emerald-300",
              dotColor: "bg-emerald-400"
            },
            {
              entidad: "INVIMA Biomateriales",
              codigo: "Reg. 2023DM-0019482",
              status: "100% Original E-Max",
              color: "border-cyan-500/40 bg-cyan-950/20 text-cyan-300",
              dotColor: "bg-cyan-400"
            },
            {
              entidad: "Licencia Radiológica",
              codigo: "2023-RAD-08841",
              status: "CBCT 3D Seguro",
              color: "border-blue-500/40 bg-blue-950/20 text-blue-300",
              dotColor: "bg-blue-400"
            },
            {
              entidad: "Cámara de Comercio",
              codigo: "NIT 901.482.910-3",
              status: "Matrícula Al Día",
              color: "border-amber-500/40 bg-amber-950/20 text-amber-300",
              dotColor: "bg-amber-400"
            },
            {
              entidad: "Talento ReTHUS",
              codigo: "Especialistas Postgrado",
              status: "Colegiatura Activa",
              color: "border-purple-500/40 bg-purple-950/20 text-purple-300",
              dotColor: "bg-purple-400"
            },
            {
              entidad: "Gestión PGIRH RH1",
              codigo: "Cert. AMB-2024",
              status: "Bioseguridad Grado A",
              color: "border-teal-500/40 bg-teal-950/20 text-teal-300",
              dotColor: "bg-teal-400"
            },
          ].map((item, idx) => (
            <div 
              key={idx}
              className={`p-3.5 rounded-2xl border ${item.color} backdrop-blur-md flex flex-col justify-between transition-all hover:scale-102 hover:shadow-lg`}
            >
              <div className="flex items-center justify-between gap-1 mb-1.5">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 font-syne truncate">
                  {item.entidad}
                </span>
                <span className={`w-2 h-2 rounded-full ${item.dotColor} animate-pulse shrink-0`} />
              </div>
              <div className="text-xs font-black text-white font-mono truncate">
                {item.codigo}
              </div>
              <div className="mt-1 text-[10px] font-semibold text-slate-400 flex items-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="truncate">{item.status}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Search & Category Filter Toolbar */}
        <div className="p-4 sm:p-5 rounded-3xl bg-[#0F172A]/90 border border-slate-800 shadow-xl space-y-4">
          <div className="flex flex-col md:flex-row gap-3 items-stretch md:items-center justify-between">
            {/* Search input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar por código (ej: REPS, INVIMA, 1100109283, radiología, NIT)..."
                className="w-full pl-10 pr-4 py-2.5 bg-[#1E293B] border border-slate-700 rounded-xl text-xs sm:text-sm text-white placeholder-slate-400 focus:outline-hidden focus:ring-2 focus:ring-emerald-500/50"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={handlePrintDossier}
                className="px-3.5 py-2.5 rounded-xl bg-[#1E293B] hover:bg-slate-700 text-slate-200 hover:text-white border border-slate-700 text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
                title="Imprimir o guardar expediente legal en PDF"
              >
                <Printer className="w-4 h-4 text-cyan-400" />
                <span className="hidden sm:inline">Imprimir Expediente</span>
              </button>

              <button
                onClick={() => {
                  if (onOpenAssistantModal) {
                    onOpenAssistantModal('chat', '¿Cuáles son los permisos legales de habilitación sanitaria y certificados INVIMA de la clínica?');
                  }
                }}
                className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 hover:from-emerald-500 hover:to-cyan-500 text-white text-xs font-bold transition flex items-center gap-1.5 cursor-pointer shadow-md font-syne"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Consultar con Asistente IA</span>
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
            {categories.map((cat) => {
              const IconComp = cat.icon;
              const isSelected = selectedType === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedType(cat.id)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer shrink-0 ${
                    isSelected
                      ? 'bg-emerald-500 text-slate-950 font-black shadow-md scale-102'
                      : 'bg-[#1E293B] text-slate-300 hover:text-white hover:bg-slate-700 border border-slate-700/60'
                  }`}
                >
                  <IconComp className={`w-3.5 h-3.5 ${isSelected ? 'text-slate-950' : 'text-emerald-400'}`} />
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Permits Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPermits.map((permit) => {
            const isHealth = permit.tipo === 'habilitacion_salud';
            const isInvima = permit.tipo === 'invima';

            return (
              <div
                key={permit.id}
                className="rounded-3xl bg-[#0F172A] border border-slate-800 hover:border-emerald-500/50 transition-all duration-300 p-6 flex flex-col justify-between group shadow-xl relative overflow-hidden"
              >
                {/* Header Tag */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1E293B] border border-slate-700 text-[11px] font-extrabold text-emerald-400 font-mono">
                      <BadgeCheck className="w-3.5 h-3.5 text-emerald-400" />
                      <span>{permit.codigo}</span>
                    </div>

                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                      <span>{permit.estado.toUpperCase()}</span>
                    </span>
                  </div>

                  <div>
                    <span className="text-[11px] text-cyan-300 font-bold uppercase tracking-wider block font-syne">
                      {permit.entidadEmisora}
                    </span>
                    <h3 className="text-base font-black text-white group-hover:text-emerald-300 transition-colors font-syne mt-0.5 leading-snug">
                      {permit.nombrePermiso}
                    </h3>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed line-clamp-3">
                    {permit.descripcion}
                  </p>

                  {/* Resolution & Dates Box */}
                  <div className="p-3 rounded-xl bg-[#1E293B]/70 border border-slate-800 space-y-1 text-[11px]">
                    <div className="text-slate-300 font-medium flex items-center justify-between">
                      <span className="text-slate-400">Resolución:</span>
                      <span className="font-semibold text-white truncate max-w-[170px] text-right font-mono">
                        {permit.numeroResolucion}
                      </span>
                    </div>
                    <div className="text-slate-300 font-medium flex items-center justify-between">
                      <span className="text-slate-400">Vigencia:</span>
                      <span className="font-semibold text-emerald-300">
                        {permit.fechaVencimiento}
                      </span>
                    </div>
                    <div className="text-slate-300 font-medium flex items-center justify-between">
                      <span className="text-slate-400">Ubicación / Sede:</span>
                      <span className="text-slate-200 truncate max-w-[170px]">
                        {permit.sede}
                      </span>
                    </div>
                  </div>

                  {/* Bullet Key Compliance Points */}
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400 block font-syne">
                      Garantías Normativas:
                    </span>
                    {permit.caracteristicasClave.slice(0, 2).map((feat, idx) => (
                      <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300 leading-tight">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Card Actions */}
                <div className="pt-5 mt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
                  <button
                    onClick={() => setActivePermitModal(permit)}
                    className="flex-1 py-2 px-3 rounded-xl bg-[#1E293B] hover:bg-emerald-600 hover:text-white text-emerald-300 border border-slate-700 hover:border-emerald-500 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer font-syne shadow-xs"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>Ver Certificado Oficial</span>
                  </button>

                  <button
                    onClick={() => handleCopyCode(permit.codigo)}
                    className="p-2 rounded-xl bg-[#1E293B] hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 text-xs transition cursor-pointer"
                    title="Copiar código de registro oficial"
                  >
                    {copiedCode === permit.codigo ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                    ) : (
                      <FileText className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Clinical Compliance & Patient Safety Checklist Banner */}
        <div className="rounded-3xl bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] border border-cyan-500/30 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex items-center gap-2">
                <Award className="w-6 h-6 text-amber-400" />
                <h3 className="text-xl sm:text-2xl font-black font-syne text-white">
                  Auditoría y Estándares de Seguridad del Paciente
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Todas nuestras instalaciones superan periódicamente las visitas de inspección, vigilancia y control sanitario con calificación del <strong className="text-emerald-400">100% de cumplimiento</strong> en esterilización grado hospitalario, trazabilidad de biomateriales y consentimientos informados.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-xs text-slate-200">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Historia Clínica Digital Protegida (Ley Habeas Data)</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Autoclave Clase B con Monitoreo Biológico Diario</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Póliza de Responsabilidad Médica Profesional Vigente</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Carnet de Garantía Original con Lote y Serie E-Max</span>
                </div>
              </div>
            </div>

            <div className="shrink-0 flex flex-col sm:flex-row gap-3 w-full lg:w-auto">
              <button
                onClick={() => {
                  if (onOpenBookingModal) {
                    onOpenBookingModal();
                  } else if (onOpenAssistantModal) {
                    onOpenAssistantModal('citas');
                  }
                }}
                className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-lg cursor-pointer font-syne"
              >
                <Calendar className="w-4 h-4" />
                <span>Agendar Valoración Oficial 3D</span>
              </button>

              <a
                href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20quisiera%20solicitar%20el%20expediente%20de%20habilitaci%C3%B3n%20sanitaria%20y%20garant%C3%ADa%20de%20materiales"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3.5 rounded-2xl bg-[#0F172A] hover:bg-slate-800 text-emerald-300 border border-emerald-500/40 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2 cursor-pointer font-syne"
              >
                <span>Solicitar por WhatsApp</span>
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Official Certificate Detailed Modal View */}
      {activePermitModal && (
        <div 
          id="legal-certificate-modal"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in"
          onClick={() => setActivePermitModal(null)}
        >
          <div 
            className="w-full max-w-2xl bg-[#0F172A] border-2 border-emerald-500/50 rounded-3xl p-6 sm:p-8 text-white shadow-[0_20px_70px_rgba(16,185,129,0.3)] space-y-6 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={() => setActivePermitModal(null)}
              className="absolute top-5 right-5 p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Modal Header */}
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-400/40 flex items-center justify-center text-emerald-400 shrink-0">
                <FileCheck2 className="w-6 h-6" />
              </div>
              <div className="space-y-1 pr-8">
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-emerald-400 font-syne">
                  {activePermitModal.entidadEmisora}
                </span>
                <h3 className="text-xl sm:text-2xl font-black font-syne text-white leading-tight">
                  {activePermitModal.nombrePermiso}
                </h3>
                <div className="flex items-center gap-2 pt-1">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-950 text-emerald-300 font-mono text-xs font-bold border border-emerald-800/60">
                    {activePermitModal.codigo}
                  </span>
                  <span className="text-xs text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Estado Vigente
                  </span>
                </div>
              </div>
            </div>

            {/* Official Document Preview Simulation Card */}
            <div className="p-5 rounded-2xl bg-[#1E293B] border border-slate-700 space-y-4 font-mono text-xs">
              <div className="border-b border-slate-700 pb-3 flex items-center justify-between text-slate-300">
                <span className="text-[11px] uppercase tracking-widest text-slate-400">Expediente Oficial:</span>
                <span className="font-bold text-white">{activePermitModal.numeroResolucion}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-slate-300 text-[11px]">
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Fecha de Emisión:</span>
                  <span className="font-semibold text-white">{activePermitModal.fechaEmision}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Vencimiento / Control:</span>
                  <span className="font-semibold text-emerald-300">{activePermitModal.fechaVencimiento}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Sede Asistencial:</span>
                  <span className="font-semibold text-white">{activePermitModal.sede}</span>
                </div>
                <div>
                  <span className="text-slate-400 block text-[10px] uppercase">Inspeccionado Por:</span>
                  <span className="font-semibold text-white">{activePermitModal.inspeccionadoPor}</span>
                </div>
              </div>

              <div className="border-t border-slate-700 pt-3 text-[11px] text-slate-200 space-y-1 font-outfit">
                <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block font-mono">
                  Alcance Clínico Habilitado:
                </span>
                <p className="leading-relaxed">
                  {activePermitModal.alcance}
                </p>
              </div>

              {/* Verified Checklist */}
              <div className="border-t border-slate-700 pt-3 space-y-1.5 font-outfit">
                <span className="text-[10px] font-bold uppercase tracking-wider text-emerald-400 block font-mono">
                  Condiciones Auditadas y Aprobadas:
                </span>
                {activePermitModal.caracteristicasClave.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2 text-xs text-slate-300">
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2 text-xs text-slate-400">
                <Lock className="w-4 h-4 text-emerald-400" />
                <span>Documento público con validez jurídica legal</span>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleCopyCode(activePermitModal.codigo)}
                  className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold transition flex items-center justify-center gap-1.5 cursor-pointer font-syne"
                >
                  <FileText className="w-4 h-4" />
                  <span>{copiedCode === activePermitModal.codigo ? '¡Código Copiado!' : 'Copiar Registro'}</span>
                </button>

                <button
                  onClick={() => setActivePermitModal(null)}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black transition cursor-pointer font-syne"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
