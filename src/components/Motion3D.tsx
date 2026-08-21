import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'motion/react';

interface Card3DTiltProps {
  children: React.ReactNode;
  className?: string;
  maxTilt?: number;
  scaleOnHover?: number;
  glareEffect?: boolean;
  depth?: number;
  onClick?: () => void;
  id?: string;
}

/**
 * Card3DTilt: Interactive 3D mouse/touch tilt component with realistic specular glare reflection
 */
export const Card3DTilt: React.FC<Card3DTiltProps> = ({
  children,
  className = '',
  maxTilt = 12,
  scaleOnHover = 1.02,
  glareEffect = true,
  depth = 30,
  onClick,
  id,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.6 };
  const rotateX = useSpring(useTransform(mouseY, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [0, 1], [-maxTilt, maxTilt]), springConfig);
  const glareX = useTransform(mouseX, [0, 1], [0, 100]);
  const glareY = useTransform(mouseY, [0, 1], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <div
      ref={cardRef}
      id={id}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1200 }}
      className={`relative inline-block w-full transition-transform ${onClick ? 'cursor-pointer' : ''}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        animate={{
          scale: isHovered ? scaleOnHover : 1,
          translateZ: isHovered ? depth : 0,
        }}
        transition={{ type: 'spring', damping: 25, stiffness: 220 }}
        className={`relative w-full rounded-2xl ${className}`}
      >
        {children}

        {/* Specular 3D Glare effect overlay */}
        {glareEffect && (
          <motion.div
            className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 overflow-hidden"
            style={{
              opacity: isHovered ? 0.35 : 0,
              background: `radial-gradient(circle 320px at ${glareX.get()}% ${glareY.get()}%, rgba(255,255,255,0.7) 0%, rgba(6,182,212,0.15) 50%, transparent 100%)`,
            }}
          />
        )}
      </motion.div>
    </div>
  );
};

interface Section3DRevealProps {
  children: React.ReactNode;
  className?: string;
  direction?: 'up' | 'down' | 'left' | 'right';
  delay?: number;
  duration?: number;
}

/**
 * Section3DReveal: Smooth 3D entrance reveal on scroll into view
 */
export const Section3DReveal: React.FC<Section3DRevealProps> = ({
  children,
  className = '',
  direction = 'up',
  delay = 0,
  duration = 0.65,
}) => {
  const getInitial = () => {
    switch (direction) {
      case 'up':
        return { opacity: 0, y: 50, rotateX: 14, scale: 0.96 };
      case 'down':
        return { opacity: 0, y: -50, rotateX: -14, scale: 0.96 };
      case 'left':
        return { opacity: 0, x: 50, rotateY: -14, scale: 0.96 };
      case 'right':
        return { opacity: 0, x: -50, rotateY: 14, scale: 0.96 };
    }
  };

  return (
    <motion.div
      initial={getInitial()}
      whileInView={{
        opacity: 1,
        x: 0,
        y: 0,
        rotateX: 0,
        rotateY: 0,
        scale: 1,
      }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration,
        delay,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ perspective: 1200, transformStyle: 'preserve-3d' }}
      className={`w-full ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface Floating3DProps {
  children: React.ReactNode;
  className?: string;
  duration?: number;
  distance?: number;
  rotation?: number;
}

/**
 * Floating3D: Continuous subtle 3D floating animation
 */
export const Floating3D: React.FC<Floating3DProps> = ({
  children,
  className = '',
  duration = 4,
  distance = 12,
  rotation = 3,
}) => {
  return (
    <motion.div
      animate={{
        y: [-distance, distance, -distance],
        rotateX: [-rotation, rotation, -rotation],
        rotateY: [rotation, -rotation, rotation],
        rotateZ: [-1, 1, -1],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
      style={{ transformStyle: 'preserve-3d' }}
      className={className}
    >
      {children}
    </motion.div>
  );
};

/**
 * Interactive 3D Cursor Parallax Container for rich multi-layer depth
 */
export const Parallax3DContainer: React.FC<{
  children: React.ReactNode;
  className?: string;
}> = ({ children, className = '' }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 30, stiffness: 120 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  const rotateX = useTransform(smoothY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-6, 6]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ perspective: 1400 }}
      className={`relative w-full ${className}`}
    >
      <motion.div
        style={{
          rotateX,
          rotateY,
          transformStyle: 'preserve-3d',
        }}
        className="w-full h-full"
      >
        {children}
      </motion.div>
    </div>
  );
};
