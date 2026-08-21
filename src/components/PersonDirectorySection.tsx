import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Users, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Mail, 
  Phone, 
  MapPin, 
  Sparkles, 
  Trash2, 
  LayoutGrid, 
  List, 
  CheckCircle2, 
  Clock, 
  Send, 
  X,
  Smile,
  ShieldCheck,
  Layers,
  Calendar,
  Camera,
  MessageCircle,
  FileText
} from 'lucide-react';
import { PersonRecord } from '../types';
import { Card3DTilt } from './Motion3D';

interface PersonDirectorySectionProps {
  people: PersonRecord[];
  onDeletePerson: (id: string) => void;
  onUpdateStatus: (id: string, newStatus: PersonRecord['status']) => void;
  onOpenRegister: () => void;
  onDraftEmailWithAI: (person: PersonRecord) => void;
}

export const PersonDirectorySection: React.FC<PersonDirectorySectionProps> = ({
  people,
  onDeletePerson,
  onUpdateStatus,
  onOpenRegister,
  onDraftEmailWithAI,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Todos');
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [selectedPerson, setSelectedPerson] = useState<PersonRecord | null>(null);

  const categories = [
    'Todos',
    'Carillas Cerámicas E-Max',
    'Diseño en Resina de Alta Estética',
    'Aclaramiento Dental + Gingivoplastia',
    'Ortodoncia Invisible + DSD',
    'Rehabilitación Estética Total',
    'Valoración General'
  ];

  // Filter & Search Logic
  const filteredPeople = people.filter((p) => {
    const matchesCategory = selectedCategory === 'Todos' || p.categoria === selectedCategory;
    const q = searchTerm.toLowerCase();
    const matchesSearch =
      p.nombre.toLowerCase().includes(q) ||
      p.email.toLowerCase().includes(q) ||
      (p.ciudad && p.ciudad.toLowerCase().includes(q)) ||
      (p.motivoConsulta && p.motivoConsulta.toLowerCase().includes(q)) ||
      (p.tonoDeseado && p.tonoDeseado.toLowerCase().includes(q)) ||
      p.tags.some((t) => t.toLowerCase().includes(q));

    return matchesCategory && matchesSearch;
  });

  // Export to JSON
  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(filteredPeople, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `pacientes_disenor_sonreir_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Export to CSV
  const handleExportCSV = () => {
    const headers = ["ID", "Nombre", "Email", "Telefono", "Ciudad", "Tratamiento", "Tono Deseado", "Piezas", "Estado", "Tags", "Diagnostico IA", "Fecha"];
    const rows = filteredPeople.map((p) => [
      p.id,
      `"${p.nombre}"`,
      `"${p.email}"`,
      `"${p.telefono}"`,
      `"${p.ciudad}"`,
      `"${p.categoria}"`,
      `"${p.tonoDeseado || 'N/A'}"`,
      `"${p.numeroDientes || 'N/A'}"`,
      `"${p.status}"`,
      `"${p.tags.join(', ')}"`,
      `"${p.aiAnalysis?.diagnosticoEstetico || ''}"`,
      `"${p.createdAt}"`
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `pacientes_disenor_sonreir_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  const getStatusBadge = (status: PersonRecord['status']) => {
    switch (status) {
      case 'nuevo':
        return <span className="px-3 py-1 rounded-full text-[10px] font-black bg-amber-500/20 text-amber-300 border border-amber-500/40">Nueva Cita</span>;
      case 'contactado':
        return <span className="px-3 py-1 rounded-full text-[10px] font-black bg-cyan-500/20 text-cyan-300 border border-cyan-500/40">Contactado</span>;
      case 'en_proceso':
        return <span className="px-3 py-1 rounded-full text-[10px] font-black bg-blue-500/20 text-blue-300 border border-blue-500/40">En Tratamiento</span>;
      case 'completado':
        return <span className="px-3 py-1 rounded-full text-[10px] font-black bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">Sonrisa Entregada</span>;
      default:
        return null;
    }
  };

  return (
    <section id="directorio" className="py-16 lg:py-24 bg-gradient-to-b from-[#0F172A] via-[#0B132B] to-[#0F172A] text-white border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-slate-800">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 text-xs font-bold text-cyan-300 mb-3 border border-cyan-500/30 shadow-2xs">
              <Smile className="w-3.5 h-3.5 text-cyan-400" />
              <span>Expedientes Clínicos & Diagnósticos Fotográficos</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-syne">
              DIRECTORIO DE PACIENTES <span className="text-holographic">& CASOS CLÍNICOS</span>
            </h2>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl font-outfit">
              Gestión centralizada de expedientes, estados de tratamiento, diagnósticos con IA Gemini y seguimiento de diseño de sonrisa.
            </p>
          </div>

          {/* Quick Actions Header */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={handleExportCSV}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition flex items-center gap-1.5 border border-slate-700 cursor-pointer"
            >
              <Download className="w-3.5 h-3.5" />
              <span>CSV</span>
            </button>
            <button
              onClick={handleExportJSON}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition flex items-center gap-1.5 border border-slate-700 cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>JSON</span>
            </button>
            <button
              onClick={onOpenRegister}
              className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-extrabold transition flex items-center gap-1.5 shadow-md shadow-cyan-950/40 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>+ Nuevo Paciente</span>
            </button>
          </div>
        </div>

        {/* Search, Category Filter, and View Controls */}
        <div className="bg-[#1E293B] p-4 sm:p-5 rounded-3xl border border-slate-800 mb-8 space-y-4 shadow-sm">
          <div className="flex flex-col md:flex-row gap-3 items-center justify-between">
            
            {/* Search Input */}
            <div className="relative w-full md:w-80">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por nombre, email, ciudad o tono..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-[#0F172A] rounded-2xl text-xs text-white placeholder:text-slate-500 border border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 w-full md:w-auto">
              <Filter className="w-4 h-4 text-cyan-400 shrink-0" />
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full md:w-auto px-3.5 py-2.5 bg-[#0F172A] rounded-2xl text-xs text-white border border-slate-700 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50 cursor-pointer font-medium"
              >
                {categories.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            {/* Layout Toggle (Cards vs Table) */}
            <div className="flex items-center gap-1 p-1 bg-[#0F172A] rounded-xl border border-slate-700">
              <button
                onClick={() => setViewMode('cards')}
                className={`p-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === 'cards'
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
                title="Vista en Tarjetas"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 rounded-lg text-xs font-bold transition cursor-pointer ${
                  viewMode === 'table'
                    ? 'bg-cyan-600 text-white shadow-xs'
                    : 'text-slate-400 hover:bg-slate-800'
                }`}
                title="Vista en Tabla"
              >
                <List className="w-4 h-4" />
              </button>
            </div>

          </div>
        </div>

        {/* Directory Content */}
        {filteredPeople.length === 0 ? (
          <div className="bg-[#1E293B] p-12 rounded-3xl border border-slate-800 text-center space-y-4 shadow-sm">
            <div className="w-16 h-16 rounded-3xl bg-slate-800 text-cyan-400 flex items-center justify-center mx-auto">
              <Users className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-base font-bold text-white font-syne">No se encontraron pacientes</h3>
              <p className="text-xs text-slate-400 mt-1 max-w-sm mx-auto font-outfit">
                No hay coincidencias con los términos de búsqueda o filtros seleccionados.
              </p>
            </div>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('Todos');
              }}
              className="px-4 py-2 bg-cyan-600 text-white text-xs font-bold rounded-xl cursor-pointer hover:bg-cyan-500 transition"
            >
              Restablecer Filtros
            </button>
          </div>
        ) : viewMode === 'cards' ? (

          /* Cards View Layout with 3D Tilt */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPeople.map((person) => (
              <Card3DTilt key={person.id} maxTilt={9} scaleOnHover={1.02} depth={15} className="h-full">
                <div
                  className="bg-[#1E293B] rounded-3xl border border-slate-800 shadow-md hover:shadow-2xl transition-all overflow-hidden flex flex-col justify-between h-full group preserve-3d"
                >
                  <div className="p-6 space-y-4">
                    
                    {/* Top Avatar & Category */}
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3">
                        <div className="relative">
                          <img
                            src={person.fotoSonrisaUrl || person.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80'}
                            alt={person.nombre}
                            className="w-13 h-13 rounded-2xl object-cover border-2 border-slate-700 shadow-sm"
                          />
                          <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-emerald-500 rounded-full border-2 border-[#1E293B]" />
                        </div>
                        <div>
                          <h4 className="text-sm font-extrabold text-white group-hover:text-cyan-300 transition truncate max-w-[150px] font-syne">
                            {person.nombre}
                          </h4>
                          <span className="text-[11px] font-bold text-cyan-400 block truncate">
                            {person.categoria}
                          </span>
                        </div>
                      </div>

                      <div className="shrink-0">
                        {getStatusBadge(person.status)}
                      </div>
                    </div>

                    {/* Shade and Teeth Count */}
                    <div className="flex items-center gap-2 text-xs text-slate-200 bg-[#0F172A] p-3 rounded-2xl border border-slate-800">
                      <span className="text-[11px] font-extrabold text-cyan-400">Tono:</span>
                      <span className="text-[11px] font-bold text-white truncate">{person.tonoDeseado || 'BL2 Natural'}</span>
                      <span className="text-slate-600">•</span>
                      <span className="text-[11px] text-slate-400 truncate">{person.numeroDientes || '10 Dientes'}</span>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-1.5 text-xs text-slate-400 font-outfit">
                      <div className="flex items-center gap-2 truncate">
                        <Mail className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <a href={`mailto:${person.email}`} className="hover:text-cyan-300 truncate">
                          {person.email}
                        </a>
                      </div>
                      <div className="flex items-center gap-2 truncate">
                        <Phone className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                        <span>{person.telefono}</span>
                      </div>
                      {person.ciudad && (
                        <div className="flex items-center gap-2 truncate">
                          <MapPin className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                          <span className="truncate">{person.ciudad}</span>
                        </div>
                      )}
                    </div>

                    {/* Motive / Diagnostic Summary */}
                    <p className="text-xs text-slate-300 line-clamp-2 leading-relaxed bg-[#0F172A]/70 p-3 rounded-xl border border-slate-800 italic">
                      "{person.motivoConsulta || person.mensaje || 'Desea mejorar su sonrisa con diseño digital.'}"
                    </p>

                    {/* Tags */}
                    {person.tags && person.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {person.tags.slice(0, 3).map((t, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-950/80 text-cyan-300 border border-cyan-800/40"
                          >
                            #{t}
                          </span>
                        ))}
                      </div>
                    )}

                  </div>

                  {/* Card Action Footer */}
                  <div className="px-6 py-3.5 bg-[#0F172A] border-t border-slate-800 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1 text-[11px]">
                      {person.aiAnalysis && (
                        <span className="inline-flex items-center gap-1 text-amber-300 font-extrabold">
                          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                          Score: {person.aiAnalysis.puntuacionPotencial}/100
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedPerson(person)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 transition cursor-pointer"
                        title="Ver Expediente Completo"
                      >
                        <Eye className="w-4 h-4 text-cyan-400" />
                      </button>
                      <button
                        onClick={() => onDraftEmailWithAI(person)}
                        className="p-2 rounded-xl bg-cyan-950/80 hover:bg-cyan-900 text-cyan-300 transition cursor-pointer border border-cyan-800/40"
                        title="Redactar Seguimiento IA"
                      >
                        <Sparkles className="w-4 h-4 text-amber-400" />
                      </button>
                      <button
                        onClick={() => onDeletePerson(person.id)}
                        className="p-2 rounded-xl bg-slate-800 hover:bg-rose-900/40 text-slate-400 hover:text-rose-300 transition cursor-pointer"
                        title="Eliminar Expediente"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </Card3DTilt>
            ))}
          </div>
        ) : (
          /* Table View Layout */
          <div className="bg-[#1E293B] rounded-3xl border border-slate-800 shadow-sm overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-300">
                <thead className="bg-[#0F172A] text-slate-400 uppercase font-black tracking-wider text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="px-6 py-4">Paciente</th>
                    <th className="px-6 py-4">Tratamiento</th>
                    <th className="px-6 py-4">Contacto</th>
                    <th className="px-6 py-4">Tono</th>
                    <th className="px-6 py-4">Estado</th>
                    <th className="px-6 py-4 text-right">Acciones</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800">
                  {filteredPeople.map((person) => (
                    <tr key={person.id} className="hover:bg-slate-800/50 transition">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={person.fotoSonrisaUrl || person.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80'}
                            alt={person.nombre}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-700"
                          />
                          <div>
                            <span className="font-extrabold text-white block">{person.nombre}</span>
                            <span className="text-[11px] text-slate-400">{person.ciudad || 'No especificada'}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 font-bold text-cyan-300">{person.categoria}</td>
                      <td className="px-6 py-4">
                        <span className="block text-slate-200">{person.telefono}</span>
                        <span className="text-[11px] text-slate-400">{person.email}</span>
                      </td>
                      <td className="px-6 py-4 font-bold text-amber-300">{person.tonoDeseado || 'BL2'}</td>
                      <td className="px-6 py-4">
                        <select
                          value={person.status}
                          onChange={(e) => onUpdateStatus(person.id, e.target.value as PersonRecord['status'])}
                          className="px-2.5 py-1 rounded-xl text-[11px] font-bold bg-[#0F172A] border border-slate-700 text-white cursor-pointer"
                        >
                          <option value="nuevo">Nueva Cita</option>
                          <option value="contactado">Contactado</option>
                          <option value="en_proceso">En Tratamiento</option>
                          <option value="completado">Sonrisa Entregada</option>
                        </select>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <button
                            onClick={() => setSelectedPerson(person)}
                            className="p-1.5 rounded-lg bg-slate-800 text-cyan-400 hover:bg-slate-700 transition"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDraftEmailWithAI(person)}
                            className="p-1.5 rounded-lg bg-cyan-950 text-amber-400 hover:bg-cyan-900 transition border border-cyan-800/40"
                          >
                            <Sparkles className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => onDeletePerson(person.id)}
                            className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-rose-400 transition"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

      </div>

      {/* Patient Detail Modal */}
      {selectedPerson && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, rotateX: 10 }}
            animate={{ opacity: 1, scale: 1, rotateX: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="bg-[#1E293B] rounded-3xl border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 shadow-2xl text-white relative"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <div className="flex items-center gap-3">
                <img
                  src={selectedPerson.fotoSonrisaUrl || selectedPerson.avatarUrl || 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200&auto=format&fit=crop&q=80'}
                  alt={selectedPerson.nombre}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-500/40"
                />
                <div>
                  <h3 className="text-lg font-black text-white font-syne">{selectedPerson.nombre}</h3>
                  <p className="text-xs text-cyan-300 font-bold">{selectedPerson.categoria}</p>
                </div>
              </div>

              <button
                onClick={() => setSelectedPerson(null)}
                className="p-2 rounded-full bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3.5 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold block">Tono Deseado:</span>
                <span className="text-sm font-black text-amber-300">{selectedPerson.tonoDeseado || 'BL2'}</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-[#0F172A] border border-slate-800 space-y-1">
                <span className="text-slate-400 font-bold block">Número de Dientes:</span>
                <span className="text-sm font-black text-cyan-300">{selectedPerson.numeroDientes || '10 Dientes'}</span>
              </div>
            </div>

            {selectedPerson.aiAnalysis && (
              <div className="p-4 rounded-2xl bg-cyan-950/40 border border-cyan-500/30 space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-black text-xs">
                  <Sparkles className="w-4 h-4" />
                  <span>Diagnóstico Gemini IA DSD 3D</span>
                </div>
                <p className="text-xs text-slate-200 leading-relaxed">
                  {selectedPerson.aiAnalysis.diagnosticoEstetico}
                </p>
                <div className="pt-2 text-xs text-cyan-300 font-semibold">
                  Plan Sugerido: {selectedPerson.aiAnalysis.tratamientoSugerido}
                </div>
              </div>
            )}

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-700">
              <a
                href={`https://wa.me/${selectedPerson.telefono.replace(/[^0-9]/g, '')}?text=Hola%20${encodeURIComponent(selectedPerson.nombre)}%2C%20te%20escribimos%20de%20Dise%C3%B1o%20Sonreir`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2.5 bg-emerald-500 hover:bg-emerald-400 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Contactar por WhatsApp</span>
              </a>
              <button
                onClick={() => {
                  onDraftEmailWithAI(selectedPerson);
                  setSelectedPerson(null);
                }}
                className="px-4 py-2.5 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Generar Plan Clínico con IA</span>
              </button>
            </div>
          </motion.div>
        </div>
      )}

    </section>
  );
};
