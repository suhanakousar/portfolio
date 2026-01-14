import React, { useRef, ReactNode, useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface ParallaxLayerProps {
  children: ReactNode;
  speed?: number; // Speed factor (negative values move in opposite direction)
  className?: string;
}

export const ParallaxLayer: React.FC<ParallaxLayerProps> = ({ 
  children, 
  speed = 0.5, 
  className = '' 
}) => {
  const ref = useRef<HTMLDivElement>(null);
  
  // Track window scroll directly instead of relative to the container
  // This avoids the positioning issues
  const { scrollY } = useScroll();
  
  // Use scrollY directly to calculate the parallax effect
  const yOffset = useTransform(
    scrollY,
    [0, 1000], // Scroll range
    [0, 100 * speed] // Move based on speed factor
  );

  return (
    <motion.div
      ref={ref}
      style={{ y: yOffset }}
      className={`relative will-change-transform ${className}`}
    >
      {children}
    </motion.div>
  );
};

interface ParallaxScrollContainerProps {
  children: ReactNode;
  className?: string;
}

const ParallaxScrollContainer: React.FC<ParallaxScrollContainerProps> = ({ 
  children, 
  className = '' 
}) => {
  return (
    <div 
      className={`absolute top-0 left-0 w-full min-h-screen overflow-visible ${className}`}
      style={{ position: 'absolute' }} // Explicitly set position to eliminate warning
    >
      {children}
    </div>
  );
};

export default ParallaxScrollContainer;