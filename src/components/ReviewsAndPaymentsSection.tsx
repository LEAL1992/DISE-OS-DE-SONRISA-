import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  Star, 
  CheckCircle2, 
  MessageSquare, 
  CreditCard, 
  DollarSign, 
  ShieldCheck, 
  Sparkles, 
  Heart, 
  ThumbsUp, 
  Send, 
  Filter, 
  Plus, 
  ChevronRight, 
  Wallet, 
  Building2, 
  QrCode, 
  Percent, 
  Calculator, 
  Check, 
  Clock, 
  ArrowRight,
  MessageCircle,
  ExternalLink,
  Users,
  CalendarCheck,
  Calendar,
  Image as ImageIcon,
  Award,
  X
} from 'lucide-react';
import { UserReview, PaymentMethodItem, FinancingPlanItem } from '../types';
import { initialReviews, initialPaymentMethods, initialFinancingPlans } from '../data/initialData';
import { Card3DTilt } from './Motion3D';

interface ReviewsAndPaymentsSectionProps {
  onOpenBooking?: () => void;
  onOpenAssistantModal?: (tab?: 'chat' | 'citas' | 'faqs') => void;
}

export const ReviewsAndPaymentsSection: React.FC<ReviewsAndPaymentsSectionProps> = ({
  onOpenBooking,
  onOpenAssistantModal,
}) => {
  // Reviews state with localStorage persistence
  const [reviews, setReviews] = useState<UserReview[]>(() => {
    const saved = localStorage.getItem('diseno_user_reviews') || localStorage.getItem('disenor_user_reviews');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return initialReviews;
      }
    }
    return initialReviews;
  });

  const [activeTab, setActiveTab] = useState<'experiencias' | 'pagos' | 'financiacion'>('experiencias');
  const [filterRating, setFilterRating] = useState<number | 'all'>('all');
  const [filterTreatment, setFilterTreatment] = useState<string>('all');
  
  // New review form modal state
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNombre, setNewNombre] = useState('');
  const [newCiudad, setNewCiudad] = useState('');
  const [newTratamiento, setNewTratamiento] = useState('Carillas Cerámicas E-Max');
  const [newTono, setNewTono] = useState('BL2 Lumínico');
  const [newRating, setNewRating] = useState(5);
  const [newComentario, setNewComentario] = useState('');
  const [newRecomienda, setNewRecomienda] = useState(true);
  const [formSuccess, setFormSuccess] = useState(false);

  // Financing calculator state
  const [calcAmount, setCalcAmount] = useState<number>(4500000);
  const [calcMonths, setCalcMonths] = useState<number>(3); // 3, 6, 12, 24, 36

  // Save reviews to localStorage
  useEffect(() => {
    localStorage.setItem('disenor_user_reviews', JSON.stringify(reviews));
  }, [reviews]);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNombre.trim() || !newComentario.trim()) return;

    const newRev: UserReview = {
      id: `rev-${Date.now()}`,
      nombre: newNombre.trim(),
      ciudad: newCiudad.trim() || 'Colombia',
      tratamiento: newTratamiento,
      tono: newTono,
      puntuacion: newRating,
      comentario: newComentario.trim(),
      fecha: 'Hoy (Reciente)',
      verificado: true,
      avatarUrl: `https://images.unsplash.com/photo-${1534528741775 + (reviews.length % 5)}?w=150&auto=format&fit=crop&q=80`,
      recomienda: newRecomienda,
      destacado: false,
    };

    setReviews([newRev, ...reviews]);
    setFormSuccess(true);

    setTimeout(() => {
      setIsModalOpen(false);
      setFormSuccess(false);
      setNewNombre('');
      setNewCiudad('');
      setNewComentario('');
    }, 2000);
  };

  const filteredReviews = reviews.filter((r) => {
    const matchRating = filterRating === 'all' || r.puntuacion === filterRating;
    const matchTreatment = filterTreatment === 'all' || r.tratamiento.toLowerCase().includes(filterTreatment.toLowerCase());
    return matchRating && matchTreatment;
  });

  const calculateQuota = () => {
    if (calcMonths <= 3) {
      return Math.round(calcAmount / calcMonths);
    }
    const annualRate = 0.18;
    const monthlyRate = annualRate / 12;
    const quota = (calcAmount * monthlyRate * Math.pow(1 + monthlyRate, calcMonths)) / (Math.pow(1 + monthlyRate, calcMonths) - 1);
    return Math.round(quota);
  };

  const formatCOP = (val: number) => {
    return new Intl.NumberFormat('es-CO', {
      style: 'currency',
      currency: 'COP',
      maximumFractionDigits: 0,
    }).format(val);
  };

  return (
    <section id="testimonios-pagos" className="py-16 lg:py-24 bg-gradient-to-b from-[#0B132B] via-[#0F172A] to-[#0B132B] text-white border-b border-slate-800 scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 text-xs font-bold text-cyan-300 border border-cyan-500/30 shadow-2xs">
            <Heart className="w-3.5 h-3.5 text-cyan-400 fill-current" />
            <span>Confianza, Experiencias & Medios de Financiación</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white font-syne">
            EXPERIENCIAS REALES & <span className="text-holographic">MÉTODOS DE PAGO</span>
          </h2>
          <p className="text-sm text-slate-400 font-outfit">
            Descubre los testimonios de nuestros pacientes, conoce nuestros medios de pago aceptados y aprovecha nuestros planes de financiación flexible hasta a <strong className="text-cyan-300">0% de interés</strong>.
          </p>
        </div>

        {/* Main Navigation Tabs */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-[#1E293B] border border-slate-700 shadow-md flex-wrap justify-center gap-1.5">
            <button
              onClick={() => setActiveTab('experiencias')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'experiencias'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Star className="w-4 h-4 fill-current text-amber-300" />
              <span>Experiencias ({reviews.length})</span>
            </button>

            <button
              onClick={() => setActiveTab('pagos')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'pagos'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <CreditCard className="w-4 h-4 text-cyan-300" />
              <span>Medios de Pago</span>
            </button>

            <button
              onClick={() => setActiveTab('financiacion')}
              className={`px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold transition flex items-center gap-2 cursor-pointer ${
                activeTab === 'financiacion'
                  ? 'bg-cyan-600 text-white shadow-md border border-cyan-400'
                  : 'text-slate-300 hover:bg-slate-800'
              }`}
            >
              <Percent className="w-4 h-4 text-amber-300" />
              <span>Financiación 0% Interés & Calculadora</span>
            </button>
          </div>
        </div>

        {/* ================= TAB 1: EXPERIENCIAS & COMENTARIOS ================= */}
        {activeTab === 'experiencias' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Top Stats & CTA Row */}
            <Card3DTilt maxTilt={4} scaleOnHover={1.01} depth={10}>
              <div className="bg-gradient-to-r from-[#0F172A] via-[#1E293B] to-[#0F172A] rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-6 border border-slate-700 relative overflow-hidden preserve-3d">
                <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
                
                <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left relative z-10">
                  <div className="flex flex-col items-center justify-center p-4 bg-[#0F172A] backdrop-blur-md rounded-2xl border border-slate-700 min-w-[120px] shadow-sm">
                    <span className="text-4xl font-black text-amber-400">4.9</span>
                    <div className="flex items-center gap-1 text-amber-400 mt-1">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-[10px] text-cyan-300 mt-1 font-bold">Puntuación Clínica</span>
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-black text-white font-syne">Más de 3,800+ Sonrisas Transformadas</h3>
                    <p className="text-xs text-slate-300 mt-1 max-w-md font-outfit">
                      El 99.4% de nuestros pacientes califica su experiencia con 5 estrellas y recomienda nuestro protocolo de diseño estético.
                    </p>
                    <div className="flex items-center gap-3 mt-3 flex-wrap justify-center sm:justify-start">
                      <span className="inline-flex items-center gap-1 text-xs font-bold bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/40">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" /> 100% Sin Dolor
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-bold bg-cyan-950/80 text-cyan-300 px-3 py-1 rounded-full border border-cyan-800/40">
                        <ShieldCheck className="w-3.5 h-3.5 text-amber-400" /> Garantía Certificada
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0 relative z-10">
                  <button
                    onClick={() => setIsModalOpen(true)}
                    className="px-5 py-3 rounded-xl bg-cyan-600 text-white hover:bg-cyan-500 text-xs sm:text-sm font-extrabold shadow-lg transition flex items-center gap-2 cursor-pointer hover:scale-105"
                  >
                    <Plus className="w-4 h-4 text-cyan-200" />
                    <span>Compartir mi Experiencia</span>
                  </button>
                  <a
                    href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1or%20Sonreir%2C%20le%C3%AD%20los%20comentarios%20y%20quisiera%20agendar%20mi%20valoraci%C3%B3n"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold shadow-lg transition flex items-center gap-2 cursor-pointer"
                  >
                    <MessageCircle className="w-4 h-4 fill-current" />
                    <span>WhatsApp Oficial</span>
                  </a>
                </div>
              </div>
            </Card3DTilt>

            {/* Filter Bar */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-[#1E293B] p-4 rounded-2xl border border-slate-700 text-xs shadow-xs">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="font-bold text-white flex items-center gap-1">
                  <Filter className="w-3.5 h-3.5 text-cyan-400" /> Filtrar por Calificación:
                </span>
                <button
                  onClick={() => setFilterRating('all')}
                  className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                    filterRating === 'all'
                      ? 'bg-cyan-600 text-white shadow-xs'
                      : 'bg-[#0F172A] text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  Todos ({reviews.length})
                </button>
                <button
                  onClick={() => setFilterRating(5)}
                  className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer flex items-center gap-1 ${
                    filterRating === 5
                      ? 'bg-cyan-600 text-white shadow-xs'
                      : 'bg-[#0F172A] text-slate-300 hover:bg-slate-800'
                  }`}
                >
                  <span>5 Estrellas</span>
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                </button>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-slate-400 font-semibold">Tratamiento:</span>
                <select
                  value={filterTreatment}
                  onChange={(e) => setFilterTreatment(e.target.value)}
                  className="bg-[#0F172A] border border-slate-700 rounded-xl px-3 py-1.5 text-xs text-white font-bold focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                >
                  <option value="all">Todos los tratamientos</option>
                  <option value="Carillas Cerámicas">Carillas Cerámicas E-Max</option>
                  <option value="Resina">Resinas de Alta Estética</option>
                  <option value="Blanqueamiento">Blanqueamiento Láser</option>
                </select>
              </div>
            </div>

            {/* Reviews Grid with 3D Tilt */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredReviews.map((rev) => (
                <Card3DTilt key={rev.id} maxTilt={8} scaleOnHover={1.02} depth={15} className="h-full">
                  <div
                    className="bg-[#1E293B] rounded-3xl p-6 border border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between group h-full preserve-3d"
                  >
                    <div>
                      {/* Review Header: User Info & Stars */}
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div className="flex items-center gap-3">
                          <img
                            src={rev.avatarUrl || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80'}
                            alt={rev.nombre}
                            className="w-11 h-11 rounded-2xl object-cover border border-slate-700 shadow-2xs"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <h4 className="text-sm font-extrabold text-white group-hover:text-cyan-300 transition font-syne">
                                {rev.nombre}
                              </h4>
                              {rev.verificado && (
                                <span title="Paciente Verificado">
                                  <CheckCircle2 className="w-4 h-4 text-emerald-400 fill-emerald-950" />
                                </span>
                              )}
                            </div>
                            <span className="text-[11px] text-slate-400 block font-medium">{rev.ciudad || 'Colombia'}</span>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 text-amber-400">
                          {[...Array(rev.puntuacion)].map((_, i) => (
                            <Star key={i} className="w-3.5 h-3.5 fill-current" />
                          ))}
                        </div>
                      </div>

                      {/* Treatment & Tone Badges */}
                      <div className="flex items-center gap-2 mb-3 flex-wrap">
                        <span className="px-2.5 py-0.5 rounded-full bg-cyan-950/80 text-cyan-300 text-[10px] font-extrabold border border-cyan-800/40">
                          {rev.tratamiento}
                        </span>
                        {rev.tono && (
                          <span className="px-2 py-0.5 rounded-full bg-amber-950/80 text-amber-300 text-[10px] font-extrabold border border-amber-800/40">
                            Tono: {rev.tono}
                          </span>
                        )}
                      </div>

                      {/* Comment text */}
                      <p className="text-xs text-slate-300 leading-relaxed italic mb-4 bg-[#0F172A] p-3.5 rounded-2xl border border-slate-800 font-outfit">
                        "{rev.comentario}"
                      </p>
                    </div>

                    {/* Review Footer with photo preview & Recommendation */}
                    <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400">
                      <span className="flex items-center gap-1 text-emerald-400 font-bold">
                        <ThumbsUp className="w-3.5 h-3.5" /> Recomienda la clínica
                      </span>
                      <span className="text-[10px] text-slate-500 font-mono">{rev.fecha}</span>
                    </div>
                  </div>
                </Card3DTilt>
              ))}
            </div>

          </div>
        )}

        {/* ================= TAB 2: MEDIOS DE PAGO ================= */}
        {activeTab === 'pagos' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {initialPaymentMethods.map((pm) => (
                <Card3DTilt key={pm.id} maxTilt={8} scaleOnHover={1.02} depth={15} className="h-full">
                  <div className="bg-[#1E293B] rounded-3xl p-6 border border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between h-full preserve-3d">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <div className="w-12 h-12 rounded-2xl bg-[#0F172A] text-cyan-400 flex items-center justify-center border border-slate-700">
                          <CreditCard className="w-6 h-6" />
                        </div>
                        <span className="px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 text-[10px] font-black border border-cyan-800/40 uppercase font-mono">
                          {pm.categoria}
                        </span>
                      </div>
                      <h4 className="text-base font-extrabold text-white font-syne">{pm.nombre}</h4>
                      <p className="text-xs text-slate-300 font-outfit">{pm.descripcion}</p>
                    </div>

                    <div className="pt-4 mt-4 border-t border-slate-800 flex items-center justify-between text-xs">
                      <span className="text-emerald-400 font-bold">{pm.badge || 'Inmediato'}</span>
                      <span className="text-slate-500 font-mono text-[10px]">100% Seguro</span>
                    </div>
                  </div>
                </Card3DTilt>
              ))}
            </div>
          </div>
        )}

        {/* ================= TAB 3: FINANCIACIÓN & CALCULADORA ================= */}
        {activeTab === 'financiacion' && (
          <div className="space-y-8 animate-in fade-in duration-300">
            
            {/* Interactive Financing Quota Calculator */}
            <div className="bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0B132B] text-white rounded-3xl p-6 sm:p-10 border border-slate-700 shadow-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="max-w-4xl mx-auto relative z-10">
                <div className="text-center mb-8">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-bold mb-2 border border-cyan-500/30">
                    <Calculator className="w-4 h-4 text-cyan-400" />
                    <span>Calculadora Interactiva 3D de Cuotas</span>
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-white font-syne">
                    SIMULA TU PLAN DE FINANCIACIÓN
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-400 mt-1 font-outfit">
                    Calcula tu cuota mensual estimada para tu diseño de sonrisa y conoce el plan que mejor se adapte a ti.
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  
                  {/* Controls Column */}
                  <div className="lg:col-span-7 space-y-6">
                    {/* Amount Selector */}
                    <div>
                      <div className="flex justify-between items-center text-xs font-extrabold mb-2">
                        <span className="text-slate-300">Valor Estimado del Tratamiento:</span>
                        <span className="text-xl font-black text-amber-400 font-mono">{formatCOP(calcAmount)}</span>
                      </div>
                      <input
                        type="range"
                        min="1000000"
                        max="16000000"
                        step="500000"
                        value={calcAmount}
                        onChange={(e) => setCalcAmount(Number(e.target.value))}
                        className="w-full h-2.5 bg-slate-700 rounded-lg appearance-none cursor-pointer accent-cyan-400"
                      />
                      <div className="flex justify-between text-[10px] text-slate-400 mt-1 font-semibold">
                        <span>$1.000.000</span>
                        <span>$8.000.000</span>
                        <span>$16.000.000</span>
                      </div>

                      {/* Quick Presets */}
                      <div className="flex items-center gap-2 mt-3 flex-wrap">
                        <span className="text-[11px] text-slate-400 font-semibold">Sugeridos:</span>
                        <button
                          type="button"
                          onClick={() => setCalcAmount(2500000)}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white transition border border-slate-700 cursor-pointer"
                        >
                          Blanqueamiento + Bordes ($2.5M)
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcAmount(5500000)}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white transition border border-slate-700 cursor-pointer"
                        >
                          Resinas 10 Carillas ($5.5M)
                        </button>
                        <button
                          type="button"
                          onClick={() => setCalcAmount(11000000)}
                          className="px-3 py-1 rounded-xl bg-slate-800 hover:bg-slate-700 text-[11px] font-bold text-white transition border border-slate-700 cursor-pointer"
                        >
                          Carillas E-Max ($11M)
                        </button>
                      </div>
                    </div>

                    {/* Term Selector */}
                    <div>
                      <span className="text-xs font-extrabold text-slate-300 block mb-2">
                        Selecciona el Número de Cuotas / Meses:
                      </span>
                      <div className="grid grid-cols-5 gap-2">
                        {[
                          { months: 3, label: '3 Cuotas', zero: '0% Interés' },
                          { months: 6, label: '6 Meses', zero: '0% Aliados' },
                          { months: 12, label: '12 Meses', zero: 'Flexible' },
                          { months: 24, label: '24 Meses', zero: 'Addi' },
                          { months: 36, label: '36 Meses', zero: 'Bancario' },
                        ].map((item) => (
                          <button
                            key={item.months}
                            type="button"
                            onClick={() => setCalcMonths(item.months)}
                            className={`p-2.5 rounded-2xl text-center transition cursor-pointer border ${
                              calcMonths === item.months
                                ? 'bg-cyan-600 text-white border-cyan-400 font-black shadow-md'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                            }`}
                          >
                            <span className="block text-xs font-bold">{item.label}</span>
                            <span className="block text-[9px] text-amber-300 font-mono mt-0.5 font-bold">{item.zero}</span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Result Box Column */}
                  <div className="lg:col-span-5 bg-[#0F172A] rounded-3xl p-6 sm:p-8 border border-slate-700 text-center flex flex-col justify-between space-y-4 shadow-lg">
                    <div>
                      <span className="text-xs font-extrabold uppercase tracking-wider text-cyan-300 block mb-1">
                        Tu Cuota Mensual Estimada
                      </span>
                      <div className="text-3xl sm:text-4xl font-black text-white font-mono">
                        {formatCOP(calculateQuota())} <span className="text-xs font-normal text-slate-400">/ mes</span>
                      </div>
                      <span className="inline-block mt-2 px-3.5 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-extrabold">
                        {calcMonths === 3 ? '¡0% Interés con Addi o Pago Directo!' : `Financiación diferida a ${calcMonths} meses`}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400">
                      * El valor exacto final se determina tras el diagnóstico fotográfico y la aprobación de la entidad.
                    </p>

                    <div className="space-y-2 pt-2">
                      <a
                        href={`https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20us%C3%A9%20la%20calculadora%20de%20financiaci%C3%B3n%20para%20un%20tratamiento%20de%20${encodeURIComponent(formatCOP(calcAmount))}%20a%20${calcMonths}%20cuotas%20y%20quisiera%20solicitar%20mi%20pre-aprobaci%C3%B3n`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-3.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs sm:text-sm font-extrabold rounded-xl shadow-lg transition flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <MessageCircle className="w-4 h-4 fill-current" />
                        <span>Pre-Aprobar por WhatsApp</span>
                      </a>

                      <button
                        onClick={onOpenBooking}
                        className="w-full py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer border border-slate-700"
                      >
                        <CalendarCheck className="w-3.5 h-3.5 text-cyan-400" />
                        <span>Apartar Cita de Valoración 3D</span>
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Plans List */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {initialFinancingPlans.map((plan) => (
                <Card3DTilt key={plan.id} maxTilt={6} scaleOnHover={1.02} depth={15} className="h-full">
                  <div className="bg-[#1E293B] rounded-3xl p-6 sm:p-7 border border-slate-800 flex flex-col justify-between h-full preserve-3d">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-lg font-black text-white font-syne">{plan.proveedor}</h4>
                        <span className="px-3 py-1 rounded-full bg-cyan-950/80 text-cyan-300 text-xs font-black border border-cyan-800/40">
                          {plan.interes}
                        </span>
                      </div>
                      <p className="text-xs text-slate-300 mb-4 font-outfit">{plan.descripcion}</p>
                      
                      <div className="space-y-1.5 mb-4">
                        <span className="text-[10px] font-extrabold text-slate-400 uppercase tracking-wider block">
                          Requisitos:
                        </span>
                        {plan.requisitos.map((req, idx) => (
                          <div key={idx} className="flex items-start gap-1.5 text-[11px] text-slate-300">
                            <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                            <span>{req}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-800">
                      <span className="text-[11px] font-extrabold text-cyan-300 block mb-2">
                        Plazo: {plan.plazo}
                      </span>
                      <a
                        href={`https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20quisiera%20postularme%20para%20la%20financiaci%C3%B3n%20con%20${encodeURIComponent(plan.proveedor)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-full py-2.5 bg-slate-800 hover:bg-cyan-600 hover:text-white text-cyan-300 text-xs font-bold rounded-xl transition flex items-center justify-center gap-1.5 cursor-pointer text-center border border-slate-700"
                      >
                        <span>Solicitar con {plan.proveedor}</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </div>
                </Card3DTilt>
              ))}
            </div>

          </div>
        )}

      </div>

      {/* Review Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="bg-[#1E293B] rounded-3xl max-w-lg w-full p-6 sm:p-8 border border-slate-700 shadow-2xl text-white relative"
          >
            <div className="flex items-center justify-between pb-4 border-b border-slate-700">
              <h3 className="text-lg font-black text-white font-syne">Tu Experiencia en Diseñor Sonreir</h3>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {formSuccess ? (
              <div className="py-8 text-center space-y-3">
                <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto">
                  <Check className="w-6 h-6" />
                </div>
                <h4 className="text-base font-bold text-white">¡Gracias por tu reseña!</h4>
                <p className="text-xs text-slate-400">Tu testimonio ha sido publicado exitosamente.</p>
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4 pt-4">
                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Nombre Completo</label>
                  <input
                    type="text"
                    required
                    value={newNombre}
                    onChange={(e) => setNewNombre(e.target.value)}
                    placeholder="Ej. Carolina Gómez"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Ciudad</label>
                    <input
                      type="text"
                      value={newCiudad}
                      onChange={(e) => setNewCiudad(e.target.value)}
                      placeholder="Ej. Medellín / Bogotá"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-bold text-slate-300 block mb-1">Calificación</label>
                    <select
                      value={newRating}
                      onChange={(e) => setNewRating(Number(e.target.value))}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs text-white focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                    >
                      <option value={5}>⭐⭐⭐⭐⭐ (5 Estrellas)</option>
                      <option value={4}>⭐⭐⭐⭐ (4 Estrellas)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-bold text-slate-300 block mb-1">Tu Testimonio</label>
                  <textarea
                    required
                    rows={3}
                    value={newComentario}
                    onChange={(e) => setNewComentario(e.target.value)}
                    placeholder="Cuéntanos cómo fue tu experiencia, el cambio en tu seguridad y la atención..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#0F172A] border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-hidden focus:ring-2 focus:ring-cyan-500/50"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3 bg-cyan-600 hover:bg-cyan-500 text-white text-xs font-bold rounded-xl transition cursor-pointer shadow-lg shadow-cyan-950"
                >
                  Publicar Testimonio
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}

    </section>
  );
};
