import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { ModularControllerBar } from './components/ModularControllerBar';
import { ModuleCardWrapper } from './components/ModuleCardWrapper';
import { HeroSection } from './components/HeroSection';
import { FeaturesSection } from './components/FeaturesSection';
import { PersonIntakeSection } from './components/PersonIntakeSection';
import { PersonDirectorySection } from './components/PersonDirectorySection';
import { PortfolioSection } from './components/PortfolioSection';
import { BlogSection } from './components/BlogSection';
import { ReviewsAndPaymentsSection } from './components/ReviewsAndPaymentsSection';
import { FAQAndAppointmentsSection } from './components/FAQAndAppointmentsSection';
import { LegalPermitsSection } from './components/LegalPermitsSection';
import { Footer } from './components/Footer';
import { MultimodalAssistantModal } from './components/MultimodalAssistantModal';
import { FloatingChatBox } from './components/FloatingChatBox';
import { MobileQuickActionBar } from './components/MobileQuickActionBar';
import { InteractiveSmokeBackground } from './components/InteractiveSmokeBackground';
import { initialPeopleRecords, initialProjectConfig } from './data/initialData';
import { PersonRecord, ViewportMode, AppointmentBooking, AppModuleId } from './types';
import { 
  Sparkles, 
  Smile, 
  Monitor, 
  RotateCw,
  CalendarCheck,
  MessageCircle,
  Layers,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

export default function App() {
  // Local storage persistence for patient records
  const [people, setPeople] = useState<PersonRecord[]>(() => {
    try {
      const saved = localStorage.getItem('diseno_sonreir_pacientes') || localStorage.getItem('disenor_sonreir_pacientes');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error('Error reading localStorage:', e);
    }
    return initialPeopleRecords;
  });

  const [activeSection, setActiveSection] = useState('inicio');
  const [viewMode, setViewMode] = useState<'full' | 'modular'>('full');
  const [currentModule, setCurrentModule] = useState<AppModuleId>('inicio');
  const [viewportMode, setViewportMode] = useState<ViewportMode>('desktop');
  const [isChatBoxOpen, setIsChatBoxOpen] = useState(false);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [assistantPrompt, setAssistantPrompt] = useState<string>('');
  const [assistantInitialTab, setAssistantInitialTab] = useState<'chat' | 'citas' | 'faq' | 'mis-citas'>('chat');
  const [assistantPersonContext, setAssistantPersonContext] = useState<PersonRecord | null>(null);

  // Sync to local storage whenever people changes
  useEffect(() => {
    try {
      localStorage.setItem('diseno_sonreir_pacientes', JSON.stringify(people));
    } catch (e) {
      console.error('Error saving to localStorage:', e);
    }
  }, [people]);

  // Handler to add a new person
  const handleAddPerson = (newPerson: PersonRecord) => {
    setPeople((prev) => [newPerson, ...prev]);
  };

  // Handler to delete a person
  const handleDeletePerson = (id: string) => {
    setPeople((prev) => prev.filter((p) => p.id !== id));
  };

  // Handler to update person status
  const handleUpdateStatus = (id: string, newStatus: PersonRecord['status']) => {
    setPeople((prev) =>
      prev.map((p) => (p.id === id ? { ...p, status: newStatus } : p))
    );
  };

  // Map any section or alias to an AppModuleId
  const mapSectionToModule = (secId: string): AppModuleId => {
    if (secId === 'personas') return 'evaluacion';
    if (secId === 'contacto') return 'faq-citas';
    if (secId === 'comentarios' || secId === 'testimonios' || secId === 'pagos' || secId === 'financiacion') return 'testimonios-pagos';
    const valid: AppModuleId[] = [
      'inicio',
      'servicios',
      'testimonios-pagos',
      'faq-citas',
      'simulador',
      'evaluacion',
      'directorio',
      'portafolio',
      'blog'
    ];
    return valid.includes(secId as AppModuleId) ? (secId as AppModuleId) : 'inicio';
  };

  // Smooth navigation / module selection handler
  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const targetModule = mapSectionToModule(sectionId);
    setCurrentModule(targetModule);

    if (viewMode === 'modular') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(sectionId) || document.getElementById(`modulo-wrapper-${targetModule}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Isolate a specific module into focused modular view
  const handleIsolateModule = (modId: AppModuleId) => {
    setCurrentModule(modId);
    setActiveSection(modId);
    setViewMode('modular');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Select module from the modular controller bar
  const handleSelectModuleFromBar = (modId: AppModuleId) => {
    setCurrentModule(modId);
    setActiveSection(modId);
    if (viewMode === 'modular') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      const element = document.getElementById(modId) || document.getElementById(`modulo-wrapper-${modId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  // Trigger AI email drafting for a person
  const handleDraftEmailWithAI = (person: PersonRecord) => {
    setAssistantPersonContext(person);
    setAssistantPrompt(
      `Redacta un plan de tratamiento estético y presupuesto formal para el paciente ${person.nombre}, interesado en ${person.categoria} (${person.tonoDeseado || 'Tono BL2'}, ${person.numeroDientes || '10 piezas'}). Motivo de consulta: "${person.motivoConsulta || person.mensaje}".`
    );
    setAssistantInitialTab('chat');
    setIsAssistantOpen(true);
  };

  // Open generic assistant with optional tab and prompt
  const handleOpenAssistant = (tab: 'chat' | 'citas' | 'faq' | 'mis-citas' = 'chat', prompt: string = '') => {
    setAssistantPersonContext(null);
    setAssistantPrompt(prompt);
    setAssistantInitialTab(tab);
    setIsAssistantOpen(true);
  };

  // Render modules based on viewMode
  const renderAppModules = () => {
    // Modular Focused View: Only render the selected independent module
    if (viewMode === 'modular') {
      return (
        <div className="min-h-[80vh] bg-white animate-in fade-in duration-300">
          {currentModule === 'inicio' && (
            <ModuleCardWrapper
              id="inicio"
              moduleNumber="01"
              title="Inicio & Portada Principal"
              subtitle="Hero interactivo, métricas de diseño de sonrisa y accesos directos"
              category="Portada"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <HeroSection
                onNavigate={handleNavigate}
                onOpenRegisterModal={() => handleNavigate('evaluacion')}
                onOpenAssistantModal={handleOpenAssistant}
                totalPeople={people.length}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'servicios' && (
            <ModuleCardWrapper
              id="servicios"
              moduleNumber="02"
              title="Tratamientos & Procedimientos"
              subtitle="Carillas E-Max, Resinas de alta estética, Blanqueamiento láser y Gingivoplastia"
              category="Catálogo Clínico"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <FeaturesSection onOpenRegisterModal={() => handleNavigate('evaluacion')} />
            </ModuleCardWrapper>
          )}

          {currentModule === 'permisos-legales' && (
            <ModuleCardWrapper
              id="permisos-legales"
              moduleNumber="03"
              title="Permisos Legales de Funcionamiento & Habilitación Sanitaria"
              subtitle="Resoluciones oficiales MinSalud (REPS), INVIMA, Seguridad Radiológica y ReTHUS"
              category="Transparencia Legal"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <LegalPermitsSection
                onOpenBookingModal={() => handleOpenAssistant('citas')}
                onOpenAssistantModal={handleOpenAssistant}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'testimonios-pagos' && (
            <ModuleCardWrapper
              id="testimonios-pagos"
              moduleNumber="04"
              title="Experiencias & Medios de Pago"
              subtitle="Opiniones de pacientes, todos los medios de pago y financiación a 0% de interés"
              category="Confianza & Pagos"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <ReviewsAndPaymentsSection
                onOpenBooking={() => handleOpenAssistant('citas')}
                onOpenAssistantModal={handleOpenAssistant}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'faq-citas' && (
            <ModuleCardWrapper
              id="faq-citas"
              moduleNumber="04"
              title="Citas & Preguntas Frecuentes con IA"
              subtitle="Agendamiento interactivo en vivo y resolución de dudas odontológicas"
              category="Atención al Paciente"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <FAQAndAppointmentsSection
                onOpenAssistantModal={handleOpenAssistant}
                onOpenBooking={() => handleOpenAssistant('citas')}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'simulador' && (
            <ModuleCardWrapper
              id="simulador"
              moduleNumber="05"
              title="Simulador de Sonrisa & Tonos"
              subtitle="Configuración personalizada de tonos BL1, BL2, BL3 y cantidad de piezas"
              category="Herramienta Interactiva"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <PersonIntakeSection
                defaultTab="simulador"
                onAddPerson={handleAddPerson}
                onNavigateToDirectory={() => handleNavigate('directorio')}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'evaluacion' && (
            <ModuleCardWrapper
              id="evaluacion"
              moduleNumber="06"
              title="Evaluación Virtual con IA"
              subtitle="Carga de fotografías de sonrisa, notas de voz y diagnóstico con Gemini"
              category="Diagnóstico Clínico"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <PersonIntakeSection
                defaultTab="evaluacion"
                onAddPerson={handleAddPerson}
                onNavigateToDirectory={() => handleNavigate('directorio')}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'directorio' && (
            <ModuleCardWrapper
              id="directorio"
              moduleNumber="07"
              title="Directorio de Pacientes & Presupuestos"
              subtitle="Expedientes clínicos, filtros de estado y redacción con IA"
              category="Gestión Clínica"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <PersonDirectorySection
                people={people}
                onDeletePerson={handleDeletePerson}
                onUpdateStatus={handleUpdateStatus}
                onOpenRegister={() => handleNavigate('evaluacion')}
                onDraftEmailWithAI={handleDraftEmailWithAI}
              />
            </ModuleCardWrapper>
          )}

          {currentModule === 'portafolio' && (
            <ModuleCardWrapper
              id="portafolio"
              moduleNumber="08"
              title="Portafolio Antes & Después"
              subtitle="Comparativas interactivas de transformaciones dentales reales"
              category="Casos de Éxito"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <PortfolioSection />
            </ModuleCardWrapper>
          )}

          {currentModule === 'blog' && (
            <ModuleCardWrapper
              id="blog"
              moduleNumber="09"
              title="Guías Dentales & Cuidados"
              subtitle="Artículos educativos sobre longevidad, higiene y mantenimiento"
              category="Educación Dental"
              isIsolated={true}
              onExitIsolation={() => setViewMode('full')}
            >
              <BlogSection />
            </ModuleCardWrapper>
          )}
        </div>
      );
    }

    // Full Unified Continuous View: Render all modules with modular headers & isolation buttons
    return (
      <div className="space-y-0">
        <ModuleCardWrapper
          id="inicio"
          moduleNumber="01"
          title="Inicio & Portada"
          subtitle="Hero interactivo, estadísticas y accesos directos"
          category="Portada"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <HeroSection
            onNavigate={handleNavigate}
            onOpenRegisterModal={() => handleNavigate('evaluacion')}
            onOpenAssistantModal={handleOpenAssistant}
            totalPeople={people.length}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="servicios"
          moduleNumber="02"
          title="Tratamientos & Procedimientos"
          subtitle="Carillas E-Max, Resinas de alta estética, Blanqueamiento y Gingivoplastia"
          category="Catálogo Clínico"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <FeaturesSection onOpenRegisterModal={() => handleNavigate('evaluacion')} />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="permisos-legales"
          moduleNumber="03"
          title="Permisos Legales de Funcionamiento & Habilitación Sanitaria"
          subtitle="Resoluciones oficiales MinSalud (REPS), INVIMA, Licencias Radiológicas 3D y Talento ReTHUS"
          category="Transparencia Legal"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <LegalPermitsSection
            onOpenBookingModal={() => handleOpenAssistant('citas')}
            onOpenAssistantModal={handleOpenAssistant}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="testimonios-pagos"
          moduleNumber="04"
          title="Experiencias, Medios de Pago & Financiación"
          subtitle="Reseñas reales de pacientes, todos los métodos de pago y planes con 0% de interés"
          category="Confianza & Financiación"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <ReviewsAndPaymentsSection
            onOpenBooking={() => handleOpenAssistant('citas')}
            onOpenAssistantModal={handleOpenAssistant}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="faq-citas"
          moduleNumber="04"
          title="Citas & Preguntas Frecuentes"
          subtitle="Agendamiento en vivo y resolución de dudas con IA"
          category="Atención al Paciente"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <FAQAndAppointmentsSection
            onOpenAssistantModal={handleOpenAssistant}
            onOpenBooking={() => handleOpenAssistant('citas')}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="evaluacion"
          moduleNumber="05 & 06"
          title="Evaluación Virtual & Simulador de Sonrisa"
          subtitle="Diagnóstico con fotos, notas de voz y configurador de tonos"
          category="Diagnóstico Estético"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <PersonIntakeSection
            onAddPerson={handleAddPerson}
            onNavigateToDirectory={() => handleNavigate('directorio')}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="directorio"
          moduleNumber="07"
          title="Directorio Clínico de Pacientes"
          subtitle="Gestión de expedientes, estados y presupuestos automatizados con IA"
          category="Gestión Clínico"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <PersonDirectorySection
            people={people}
            onDeletePerson={handleDeletePerson}
            onUpdateStatus={handleUpdateStatus}
            onOpenRegister={() => handleNavigate('evaluacion')}
            onDraftEmailWithAI={handleDraftEmailWithAI}
          />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="portafolio"
          moduleNumber="08"
          title="Portafolio Antes & Después"
          subtitle="Casos reales comparativos de transformación de sonrisa"
          category="Casos de Éxito"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <PortfolioSection />
        </ModuleCardWrapper>

        <ModuleCardWrapper
          id="blog"
          moduleNumber="09"
          title="Guías Clínicas & Educación"
          subtitle="Mantenimiento, cuidados de carillas e higiene"
          category="Educación Dental"
          isIsolated={false}
          onIsolateModule={handleIsolateModule}
        >
          <BlogSection />
        </ModuleCardWrapper>
      </div>
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-[#333333] font-sans selection:bg-[#8C2A6B] selection:text-white relative">
      {/* Interactive Fluid Smoke / Vapor Canvas Background */}
      <InteractiveSmokeBackground />
      
      {/* Device Viewport Simulation Wrapper */}
      {viewportMode !== 'desktop' ? (
        <div className="min-h-screen bg-neutral-900 py-6 px-2 sm:px-4 flex flex-col items-center justify-start overflow-x-hidden">
          
          {/* Top Bar for Viewport Simulation */}
          <div className="w-full max-w-4xl bg-neutral-800 text-white rounded-xl p-3 mb-4 flex items-center justify-between shadow-lg text-xs">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="font-bold">
                Modo Simulación: {viewportMode === 'tablet' ? 'Tableta (768px)' : 'Móvil (390px)'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewportMode('desktop')}
                className="px-3 py-1.5 bg-neutral-700 hover:bg-neutral-600 rounded-md font-semibold text-white flex items-center gap-1 cursor-pointer transition"
              >
                <Monitor className="w-3.5 h-3.5" />
                <span>Salir a Escritorio</span>
              </button>
              <button
                onClick={() => setViewportMode(viewportMode === 'tablet' ? 'mobile' : 'tablet')}
                className="p-1.5 bg-[#8C2A6B] hover:bg-[#4A154B] rounded-md text-white cursor-pointer transition"
                title="Cambiar dispositivo"
              >
                <RotateCw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Simulated Device Frame */}
          <div
            style={{
              width: viewportMode === 'tablet' ? '768px' : '390px',
              maxWidth: '100%',
              minHeight: '840px',
            }}
            className="bg-white rounded-3xl border-8 border-neutral-800 shadow-2xl overflow-hidden flex flex-col relative transition-all duration-300"
          >
            {/* Mobile / Tablet Camera Notch */}
            <div className="h-6 bg-neutral-800 flex items-center justify-center shrink-0">
              <div className="w-16 h-3 bg-neutral-900 rounded-full" />
            </div>

            {/* Inner Content */}
            <div className="flex-1 overflow-y-auto flex flex-col">
              <Navbar
                activeSection={activeSection}
                onNavigate={handleNavigate}
                peopleCount={people.length}
                viewportMode={viewportMode}
                onSetViewportMode={setViewportMode}
                onOpenRegisterModal={() => handleNavigate('evaluacion')}
                onOpenAssistantModal={handleOpenAssistant}
                brandName={initialProjectConfig.estructura_contenido.cabecera.logo}
              />

              {/* Modular Navigation & Control Bar */}
              <ModularControllerBar
                currentModule={currentModule}
                viewMode={viewMode}
                onSelectModule={handleSelectModuleFromBar}
                onToggleViewMode={setViewMode}
                peopleCount={people.length}
              />

              <main className="flex-1">
                {renderAppModules()}
              </main>

              <Footer
                brandName={initialProjectConfig.estructura_contenido.cabecera.logo}
                onNavigate={handleNavigate}
                onOpenAssistantModal={handleOpenAssistant}
              />
            </div>
          </div>

        </div>
      ) : (
        /* Standard Full-Width Desktop Layout */
        <>
          <Navbar
            activeSection={activeSection}
            onNavigate={handleNavigate}
            peopleCount={people.length}
            viewportMode={viewportMode}
            onSetViewportMode={setViewportMode}
            onOpenRegisterModal={() => handleNavigate('evaluacion')}
            onOpenAssistantModal={handleOpenAssistant}
            brandName={initialProjectConfig.estructura_contenido.cabecera.logo}
          />

          {/* Modular Navigation & Control Bar */}
          <ModularControllerBar
            currentModule={currentModule}
            viewMode={viewMode}
            onSelectModule={handleSelectModuleFromBar}
            onToggleViewMode={setViewMode}
            peopleCount={people.length}
          />

          <main className="flex-1">
            {renderAppModules()}
          </main>

          <Footer
            brandName={initialProjectConfig.estructura_contenido.cabecera.logo}
            onNavigate={handleNavigate}
            onOpenAssistantModal={handleOpenAssistant}
          />
        </>
      )}

      {/* Desktop Floating Action Buttons (Hidden when Chat Box is open or on mobile) */}
      {!isChatBoxOpen && (
        <div className="hidden md:flex fixed bottom-6 right-6 z-40 flex-col items-end gap-3">
          {/* WhatsApp Direct Chat Button */}
          <a
            id="floating-btn-whatsapp"
            href="https://wa.me/573219211646?text=Hola%20Dise%C3%B1o%20Sonreir%2C%20quisiera%20m%C3%A1s%20informaci%C3%B3n%20y%20agendar%20una%20valoraci%C3%B3n%20para%20Dise%C3%B1o%20de%20Sonrisa"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#25D366] hover:bg-[#1EBE5D] text-slate-950 shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105 group border-2 border-white/80 font-syne font-bold"
            title="Contactar por WhatsApp"
          >
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-slate-950 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-slate-950"></span>
            </span>
            <MessageCircle className="w-4 h-4 fill-current" />
            <span className="text-xs whitespace-nowrap">WhatsApp</span>
          </a>

          <div className="flex items-center gap-2">
            <button
              id="floating-btn-citas"
              onClick={() => handleOpenAssistant('citas')}
              className="px-3.5 py-2.5 rounded-full bg-[#0F172A] hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 flex items-center gap-2 shadow-xl hover:shadow-2xl transition-all cursor-pointer transform hover:scale-105 group"
              title="Apartar Cita en Línea"
            >
              <CalendarCheck className="w-4 h-4 text-cyan-400" />
              <span className="text-xs font-bold font-syne">Apartar Cita</span>
            </button>

            <button
              id="floating-btn-assistant"
              onClick={() => setIsChatBoxOpen(true)}
              className="px-4 py-2.5 rounded-full bg-gradient-to-r from-cyan-600 to-cyan-500 hover:from-cyan-500 hover:to-cyan-400 text-white flex items-center gap-2 shadow-xl hover:shadow-cyan-500/20 transition-all cursor-pointer transform hover:scale-105 group font-syne"
              title="Abrir Chat Box de Preguntas con IA"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span className="text-xs font-black tracking-tight">Chat Box IA</span>
              <span className="w-2 h-2 rounded-full bg-emerald-400 border border-[#0F172A]" />
            </button>
          </div>
        </div>
      )}

      {/* Interactive Floating Chat Box Widget */}
      <FloatingChatBox
        isOpen={isChatBoxOpen}
        onToggle={() => setIsChatBoxOpen((prev) => !prev)}
        onOpenFullModal={handleOpenAssistant}
        onOpenBooking={() => handleOpenAssistant('citas')}
      />

      {/* Mobile Persistent Quick Action Bar */}
      <MobileQuickActionBar
        onOpenAssistant={() => setIsChatBoxOpen(true)}
        onNavigateToEvaluation={() => handleNavigate('evaluacion')}
        onOpenBooking={() => handleOpenAssistant('citas')}
      />

      {/* Multimodal Gemini Assistant Modal */}
      <MultimodalAssistantModal
        isOpen={isAssistantOpen}
        onClose={() => setIsAssistantOpen(false)}
        initialPrompt={assistantPrompt}
        initialTab={assistantInitialTab}
        selectedPersonContext={assistantPersonContext}
      />

    </div>
  );
}
