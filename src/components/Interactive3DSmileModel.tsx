import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Rotate3d, Sparkles, Layers, Sliders, ShieldCheck, Maximize2, Zap } from 'lucide-react';

interface Interactive3DSmileModelProps {
  initialShade?: 'BL1' | 'BL2' | 'BL3';
  onNavigateToBooking?: () => void;
}

export const Interactive3DSmileModel: React.FC<Interactive3DSmileModelProps> = ({
  initialShade = 'BL2',
  onNavigateToBooking,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const [selectedShade, setSelectedShade] = useState<'BL1' | 'BL2' | 'BL3'>(initialShade);
  const [isWireframe, setIsWireframe] = useState<boolean>(false);
  const [autoRotate, setAutoRotate] = useState<boolean>(true);
  const [activeLayer, setActiveLayer] = useState<'enamel' | 'dentin' | 'light'>('enamel');

  // Shade RGB colors for porcelain material
  const shadeColors = {
    BL1: { base: 0xffffff, emissive: 0x221133, specular: 0xffffff, roughness: 0.12 },
    BL2: { base: 0xfdfaf5, emissive: 0x1a0f28, specular: 0xfffcf0, roughness: 0.16 },
    BL3: { base: 0xf7f2e7, emissive: 0x140a20, specular: 0xfff5db, roughness: 0.22 },
  };

  const teethGroupRef = useRef<THREE.Group | null>(null);
  const toothMaterialsRef = useRef<THREE.MeshPhysicalMaterial[]>([]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth;
    const height = container.clientHeight;

    // Scene
    const scene = new THREE.Scene();

    // Camera
    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 1000);
    camera.position.set(0, 0.4, 4.2);

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    container.innerHTML = '';
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffeedd, 2.4);
    keyLight.position.set(3, 4, 5);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xd946ef, 3.0); // Fuchsia rim light
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    const cyanLight = new THREE.PointLight(0x06b6d4, 2.5, 10); // Cyan enamel reflection
    cyanLight.position.set(0, -3, 3);
    scene.add(cyanLight);

    const goldLight = new THREE.PointLight(0xf59e0b, 1.8, 8); // Gold reflection
    goldLight.position.set(3, -2, 2);
    scene.add(goldLight);

    // Group for Teeth Arch
    const teethGroup = new THREE.Group();
    scene.add(teethGroup);
    teethGroupRef.current = teethGroup;

    // Build stylized 3D Anatomical Dental Arch & Veneers
    const toothMaterials: THREE.MeshPhysicalMaterial[] = [];
    toothMaterialsRef.current = toothMaterials;

    const currentShadeCfg = shadeColors[selectedShade];

    // Create 8 Front Aesthetic Veneer Teeth (Central incisors, laterals, canines, premolars)
    const teethCount = 8;
    const archRadius = 2.2;

    for (let i = 0; i < teethCount; i++) {
      const angle = ((i - (teethCount - 1) / 2) * 0.26); // curved dental arch
      const x = Math.sin(angle) * archRadius;
      const z = Math.cos(angle) * archRadius - archRadius;

      // Tooth geometry with natural anatomical curvature
      const isCentral = i === 3 || i === 4;
      const isLateral = i === 2 || i === 5;
      const isCanine = i === 1 || i === 6;

      const scaleX = isCentral ? 0.38 : isLateral ? 0.30 : isCanine ? 0.34 : 0.32;
      const scaleY = isCentral ? 0.62 : isLateral ? 0.52 : isCanine ? 0.65 : 0.48;
      const scaleZ = 0.28;

      const geometry = new THREE.BoxGeometry(scaleX, scaleY, scaleZ, 12, 12, 8);

      // Taper and curve vertices for natural tooth/veneer morphology
      const pos = geometry.attributes.position;
      for (let v = 0; v < pos.count; v++) {
        const vx = pos.getX(v);
        const vy = pos.getY(v);
        const vz = pos.getZ(v);

        // Taper neck at gingival margin
        const neckFactor = (vy + 0.3) * 0.25;
        pos.setX(v, vx * (1 - neckFactor * 0.3));

        // Incisal curve
        if (vy < -0.1) {
          pos.setZ(v, vz + Math.sin(vx * 4) * 0.04);
        }
      }
      geometry.computeVertexNormals();

      // Ultra-realistic Porcelain E-Max Material
      const material = new THREE.MeshPhysicalMaterial({
        color: currentShadeCfg.base,
        emissive: currentShadeCfg.emissive,
        roughness: currentShadeCfg.roughness,
        metalness: 0.05,
        clearcoat: 0.95,
        clearcoatRoughness: 0.08,
        transmission: 0.25, // Translucent porcelain glassiness
        ior: 1.54, // Porcelain refractive index
        specularIntensity: 1.0,
        wireframe: isWireframe,
      });

      toothMaterials.push(material);

      const toothMesh = new THREE.Mesh(geometry, material);
      toothMesh.position.set(x, 0, z);
      toothMesh.rotation.y = angle * 0.85;
      toothMesh.rotation.x = 0.08;
      toothMesh.castShadow = true;
      toothMesh.receiveShadow = true;

      teethGroup.add(toothMesh);
    }

    // Add holographic orbital particles around 3D smile
    const particleCount = 120;
    const particleGeometry = new THREE.BufferGeometry();
    const particlePositions = new Float32Array(particleCount * 3);
    const particleColors = new Float32Array(particleCount * 3);

    for (let p = 0; p < particleCount; p++) {
      const radius = 1.8 + Math.random() * 1.5;
      const theta = Math.random() * Math.PI * 2;
      const phi = (Math.random() - 0.5) * Math.PI;

      particlePositions[p * 3] = radius * Math.cos(theta) * Math.cos(phi);
      particlePositions[p * 3 + 1] = radius * Math.sin(phi);
      particlePositions[p * 3 + 2] = radius * Math.sin(theta) * Math.cos(phi);

      // Shimmering purple and gold sparks
      const isGold = Math.random() > 0.5;
      particleColors[p * 3] = isGold ? 0.96 : 0.85;
      particleColors[p * 3 + 1] = isGold ? 0.62 : 0.27;
      particleColors[p * 3 + 2] = isGold ? 0.07 : 0.94;
    }

    particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
    particleGeometry.setAttribute('color', new THREE.BufferAttribute(particleColors, 3));

    const particleMaterial = new THREE.PointsMaterial({
      size: 0.04,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      blending: THREE.AdditiveBlending,
    });

    const particles = new THREE.Points(particleGeometry, particleMaterial);
    teethGroup.add(particles);

    // Mouse & Touch Drag Controls
    let isDragging = false;
    let previousMousePosition = { x: 0, y: 0 };
    let targetRotationY = 0;
    let targetRotationX = 0;

    const handlePointerDown = (clientX: number, clientY: number) => {
      isDragging = true;
      previousMousePosition = { x: clientX, y: clientY };
    };

    const handlePointerMove = (clientX: number, clientY: number) => {
      if (isDragging && teethGroupRef.current) {
        const deltaX = clientX - previousMousePosition.x;
        const deltaY = clientY - previousMousePosition.y;

        targetRotationY += deltaX * 0.008;
        targetRotationX += deltaY * 0.006;
        targetRotationX = Math.max(-0.6, Math.min(0.6, targetRotationX));

        previousMousePosition = { x: clientX, y: clientY };
      } else if (!isDragging && teethGroupRef.current) {
        // Subtle Parallax Hover
        const rect = container.getBoundingClientRect();
        const normX = (clientX - rect.left) / rect.width - 0.5;
        const normY = (clientY - rect.top) / rect.height - 0.5;
        targetRotationY = normX * 0.4;
        targetRotationX = normY * 0.3;
      }
    };

    const handlePointerUp = () => {
      isDragging = false;
    };

    // DOM event listeners
    const onMouseDown = (e: MouseEvent) => handlePointerDown(e.clientX, e.clientY);
    const onMouseMove = (e: MouseEvent) => handlePointerMove(e.clientX, e.clientY);
    const onMouseUp = () => handlePointerUp();

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) handlePointerDown(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
    };
    const onTouchEnd = () => handlePointerUp();

    container.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mousemove', onMouseMove);
    window.addEventListener('mouseup', onMouseUp);

    container.addEventListener('touchstart', onTouchStart, { passive: true });
    container.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchend', onTouchEnd);

    // Resize Handler
    const handleResize = () => {
      if (!container || !rendererRef.current) return;
      const newWidth = container.clientWidth;
      const newHeight = container.clientHeight;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      rendererRef.current.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', handleResize);

    // Animation Loop
    let animationId: number;
    let clock = new THREE.Clock();

    const animate = () => {
      animationId = requestAnimationFrame(animate);
      const elapsedTime = clock.getElapsedTime();

      if (teethGroupRef.current) {
        if (autoRotate && !isDragging) {
          teethGroupRef.current.rotation.y += (targetRotationY + Math.sin(elapsedTime * 0.8) * 0.25 - teethGroupRef.current.rotation.y) * 0.05;
          teethGroupRef.current.rotation.x += (targetRotationX + Math.cos(elapsedTime * 0.6) * 0.08 - teethGroupRef.current.rotation.x) * 0.05;
        } else {
          teethGroupRef.current.rotation.y += (targetRotationY - teethGroupRef.current.rotation.y) * 0.08;
          teethGroupRef.current.rotation.x += (targetRotationX - teethGroupRef.current.rotation.x) * 0.08;
        }

        // Float particles
        particles.rotation.y = elapsedTime * 0.12;
      }

      renderer.render(scene, camera);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationId);
      container.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseup', onMouseUp);
      container.removeEventListener('touchstart', onTouchStart);
      container.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('resize', handleResize);
      renderer.dispose();
    };
  }, [autoRotate, isWireframe]);

  // Update shade material dynamically without reconstructing scene
  useEffect(() => {
    const cfg = shadeColors[selectedShade];
    toothMaterialsRef.current.forEach((mat) => {
      mat.color.setHex(cfg.base);
      mat.emissive.setHex(cfg.emissive);
      mat.roughness = cfg.roughness;
      mat.wireframe = isWireframe;
      mat.needsUpdate = true;
    });
  }, [selectedShade, isWireframe]);

  return (
    <div className="relative w-full rounded-3xl overflow-hidden bg-[#0B132B] border-2 border-slate-700 p-4 sm:p-6 shadow-2xl text-white my-6">
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      {/* Top Header bar with Translucent Glass Badges */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-white/15">
        <div className="space-y-1">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full glass-badge-translucent text-xs font-black uppercase tracking-wider text-cyan-300">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 animate-spin" />
            <span className="text-holographic font-black">HOLOGRÁFICO 3D EN TIEMPO REAL</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black font-syne tracking-tight text-white flex items-center gap-2">
            <span>Explorador 3D de Cerámica E-Max</span>
          </h3>
          <p className="text-xs text-slate-300">
            Gira en 360° con tu mouse o dedo para evaluar translucidez, reflejos de luz y brillo de esmalte.
          </p>
        </div>

        {/* 3D Interaction Mode Toggles */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsWireframe(!isWireframe)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
              isWireframe
                ? 'bg-cyan-500 text-slate-950 border-cyan-300 shadow-md font-black'
                : 'glass-badge-translucent text-slate-300 hover:text-white border-white/20'
            }`}
          >
            <Rotate3d className="w-3.5 h-3.5" />
            <span>{isWireframe ? 'Malla Holográfica ON' : 'Malla 3D'}</span>
          </button>

          <button
            type="button"
            onClick={() => setAutoRotate(!autoRotate)}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all border flex items-center gap-1.5 cursor-pointer ${
              autoRotate
                ? 'bg-cyan-600 text-white border-cyan-300 shadow-md'
                : 'glass-badge-translucent text-slate-300 hover:text-white border-white/20'
            }`}
          >
            <Zap className="w-3.5 h-3.5 text-amber-300" />
            <span>{autoRotate ? 'Auto-Rotación' : 'Pausado'}</span>
          </button>
        </div>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div className="relative w-full h-[360px] sm:h-[430px] rounded-2xl overflow-hidden my-3 border border-white/15 bg-gradient-to-b from-black/80 via-slate-950/90 to-black shadow-inner group">
        <div ref={containerRef} className="w-full h-full cursor-grab active:cursor-grabbing" />

        {/* Drag Hint overlay */}
        <div className="absolute top-3 left-3 pointer-events-none glass-badge-translucent px-3 py-1.5 rounded-xl text-[11px] font-bold text-white flex items-center gap-2">
          <Rotate3d className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
          <span>Arrastra para girar en 3D</span>
        </div>

        {/* Live Shade & Translucency Indicator */}
        <div className="absolute top-3 right-3 pointer-events-none glass-badge-translucent px-3 py-1.5 rounded-xl text-[11px] font-bold text-amber-300 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span>Esmalte: {selectedShade} ({selectedShade === 'BL1' ? 'Ultra Blanco' : selectedShade === 'BL2' ? 'Natural Brillante' : 'Marfil Estético'})</span>
        </div>

        {/* Bottom Shading Controls inside 3D Box */}
        <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2 pointer-events-auto">
          {/* Shade Tone Pills */}
          <div className="flex items-center gap-1.5 p-1 rounded-2xl glass-badge-translucent border border-white/20">
            <span className="text-[10px] uppercase tracking-wider font-black text-cyan-300 px-2">Tono:</span>
            {(['BL1', 'BL2', 'BL3'] as const).map((shade) => (
              <button
                key={shade}
                type="button"
                onClick={() => setSelectedShade(shade)}
                className={`px-3 py-1.5 rounded-xl text-xs font-black transition-all cursor-pointer flex items-center gap-1.5 ${
                  selectedShade === shade
                    ? 'bg-gradient-to-r from-cyan-600 to-blue-600 text-white shadow-lg scale-105 border border-white/40'
                    : 'text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-black/40"
                  style={{
                    backgroundColor: shade === 'BL1' ? '#ffffff' : shade === 'BL2' ? '#fdfaf5' : '#f7f2e7',
                  }}
                />
                <span>{shade}</span>
              </button>
            ))}
          </div>

          {/* Quick CTA */}
          <a
            href={`https://wa.me/573219211646?text=${encodeURIComponent(
              `Hola Diseño Sonreir, estuve interactuando con el modelo 3D en tono ${selectedShade} y me encantó la simulación. Quisiera agendar mi Escaneo 3D y valoración.`
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-emerald-600 hover:from-emerald-400 hover:to-emerald-500 text-white font-black text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center gap-2 transition cursor-pointer"
          >
            <span>Pedir Este Tono en WhatsApp</span>
          </a>
        </div>
      </div>

      {/* 3 Key Clinical Guarantees */}
      <div className="relative z-10 grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/10 text-xs">
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
          <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="text-slate-200 font-bold">Porcelana E-Max Reforzada con Disilicato</span>
        </div>
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
          <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="text-slate-200 font-bold">Resistencia a Manchas de Café & Vino</span>
        </div>
        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-white/5 border border-white/10">
          <Zap className="w-4 h-4 text-cyan-300 shrink-0" />
          <span className="text-slate-200 font-bold">Biocompatible · Cero Desgaste Dental</span>
        </div>
      </div>
    </div>
  );
};
