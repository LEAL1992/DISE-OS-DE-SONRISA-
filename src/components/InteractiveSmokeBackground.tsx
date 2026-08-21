import React, { useEffect, useRef } from 'react';

interface SmokeParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  baseRadius: number;
  alpha: number;
  maxAlpha: number;
  decay: number;
  color: { r: number; g: number; b: number };
  rotation: number;
  rotationSpeed: number;
}

export const InteractiveSmokeBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    // Color palette matching dental porcelain pearl, ice cyan, slate titanium, and champagne gold
    const smokeColors = [
      { r: 240, g: 246, b: 255 },  // Pearl porcelain white
      { r: 6, g: 182, b: 212 },    // #06B6D4 Ice Cyan
      { r: 2, g: 132, b: 199 },    // #0284C7 Dental Blue
      { r: 245, g: 158, b: 11 },   // #F59E0B Champagne Gold
      { r: 148, g: 163, b: 184 },  // #94A3B8 Titanium Slate
    ];

    const particles: SmokeParticle[] = [];
    const maxParticles = 65;

    const createParticle = (x: number, y: number, isInteractive = false): SmokeParticle => {
      const color = smokeColors[Math.floor(Math.random() * smokeColors.length)];
      const baseRadius = isInteractive ? Math.random() * 55 + 35 : Math.random() * 85 + 50;
      return {
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * (isInteractive ? 1.8 : 0.6),
        vy: (Math.random() - 0.5) * (isInteractive ? 1.8 : 0.6) - 0.3,
        radius: baseRadius,
        baseRadius,
        alpha: 0.01,
        maxAlpha: isInteractive ? Math.random() * 0.22 + 0.12 : Math.random() * 0.12 + 0.05,
        decay: isInteractive ? 0.0035 + Math.random() * 0.003 : 0.0015 + Math.random() * 0.002,
        color,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
      };
    };

    // Seed initial ambient smoke
    for (let i = 0; i < 24; i++) {
      particles.push(
        createParticle(Math.random() * width, Math.random() * height, false)
      );
    }

    let lastMouseX = width / 2;
    let lastMouseY = height / 2;
    let mouseSpeed = 0;

    const handlePointerMove = (clientX: number, clientY: number) => {
      const dx = clientX - lastMouseX;
      const dy = clientY - lastMouseY;
      mouseSpeed = Math.sqrt(dx * dx + dy * dy);
      lastMouseX = clientX;
      lastMouseY = clientY;

      // Spawn puff of smoke if moving
      const count = Math.min(3, Math.floor(mouseSpeed / 8) + 1);
      for (let i = 0; i < count; i++) {
        if (particles.length < maxParticles) {
          particles.push(createParticle(clientX, clientY, true));
        }
      }
    };

    const onMouseMove = (e: MouseEvent) => {
      handlePointerMove(e.clientX, e.clientY);
    };

    const onTouchMove = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length > 0) {
        for (let i = 0; i < 4; i++) {
          if (particles.length < maxParticles) {
            particles.push(createParticle(e.touches[0].clientX, e.touches[0].clientY, true));
          }
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true });

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    let time = 0;

    // Render & Physics Loop
    const render = () => {
      time += 0.01;
      ctx.clearRect(0, 0, width, height);

      // Autonomous gentle background mist spawning (especially for mobile & idle desktop)
      if (Math.random() < 0.08 && particles.length < maxParticles) {
        const autoX = Math.random() * width;
        const autoY = height * 0.4 + Math.sin(time) * (height * 0.3);
        particles.push(createParticle(autoX, autoY, false));
      }

      // Update and draw particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];

        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;
        p.radius += 0.35; // smoke expands as it dissipates

        // Fade in then fade out
        if (p.alpha < p.maxAlpha) {
          p.alpha += 0.008;
        } else {
          p.alpha -= p.decay;
        }

        if (p.alpha <= 0 || p.x < -100 || p.x > width + 100 || p.y < -100 || p.y > height + 100) {
          particles.splice(i, 1);
          continue;
        }

        // Draw radial glowing smoke puff
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);

        const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, p.radius);
        gradient.addColorStop(0, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha})`);
        gradient.addColorStop(0.45, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, ${p.alpha * 0.5})`);
        gradient.addColorStop(1, `rgba(${p.color.r}, ${p.color.g}, ${p.color.b}, 0)`);

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(0, 0, p.radius, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[1] w-full h-full opacity-65 transition-opacity duration-1000"
    />
  );
};
