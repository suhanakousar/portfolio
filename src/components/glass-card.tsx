import React, { useState, useRef, useEffect, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  blur?: number;
  borderRadius?: number;
  border?: boolean;
  intensity?: number;
  tiltEffect?: boolean;
  hoverScale?: number;
  onClick?: () => void;
}

const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  blur = 8,
  borderRadius = 10,
  border = true,
  intensity = 0.2,
  tiltEffect = true,
  hoverScale = 1.02,
  onClick
}) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);
  
  // Calculate relative mouse position for lighting effects
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    setMousePosition({ x, y });
  };
  
  // Calculate lighting gradient based on mouse position
  const calculateGradient = () => {
    const x = mousePosition.x * 100;
    const y = mousePosition.y * 100;
    
    return {
      background: `
        radial-gradient(
          circle at ${x}% ${y}%, 
          rgba(255, 255, 255, ${isHovered ? intensity * 2 : intensity}), 
          rgba(255, 255, 255, 0) 50%
        ),
        rgba(255, 255, 255, 0.03)
      `,
      boxShadow: isHovered 
        ? `0 10px 30px -10px rgba(0, 0, 0, 0.3),
           0 0 20px rgba(255, 255, 255, ${intensity * 0.5}),
           inset 0 0 8px rgba(255, 255, 255, ${intensity * 0.7})`
        : `0 4px 20px -5px rgba(0, 0, 0, 0.2),
           inset 0 0 4px rgba(255, 255, 255, ${intensity * 0.5})`,
    };
  };
  
  // Calculate glass blur effect
  const glassStyles = {
    backdropFilter: `blur(${blur}px)`,
    WebkitBackdropFilter: `blur(${blur}px)`,
    backgroundColor: 'rgba(255, 255, 255, 0.05)',
    borderRadius: `${borderRadius}px`,
    border: border ? '1px solid rgba(255, 255, 255, 0.1)' : 'none',
    ...calculateGradient(),
  };
  
  // Calculate 3D tilt effect
  const calculateTilt = () => {
    if (!tiltEffect || !isHovered) return {};
    
    const tiltX = (mousePosition.y - 0.5) * 15; // Tilt angle X (up/down)
    const tiltY = (mousePosition.x - 0.5) * -15; // Tilt angle Y (left/right)
    
    return {
      transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(${hoverScale})`,
      transition: 'transform 0.1s ease',
    };
  };

  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      style={{
        ...glassStyles,
        ...calculateTilt(),
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      whileHover={{ scale: hoverScale }}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
    >
      {/* Reflective highlight at the top */}
      <div 
        className="absolute top-0 left-0 w-full h-[1px] bg-white opacity-30"
        style={{
          opacity: isHovered ? 0.4 : 0.2,
          background: `linear-gradient(90deg, 
            rgba(255, 255, 255, 0) 0%, 
            rgba(255, 255, 255, ${isHovered ? 0.8 : 0.3}) 50%, 
            rgba(255, 255, 255, 0) 100%)`
        }}
      />
      
      {/* Subtle edge highlight */}
      <div 
        className="absolute inset-0 pointer-events-none"
        style={{
          border: '1px solid rgba(255, 255, 255, 0.1)',
          borderRadius: `${borderRadius - 1}px`,
          opacity: isHovered ? 1 : 0,
          transition: 'opacity 0.3s ease',
        }}
      />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;