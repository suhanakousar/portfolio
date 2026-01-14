import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface AnimatedGradientBackgroundProps {
  className?: string;
}

const AnimatedGradientBackground: React.FC<AnimatedGradientBackgroundProps> = ({ className }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  // Update container dimensions on mount and resize
  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight
        });
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    
    return () => {
      window.removeEventListener('resize', updateDimensions);
    };
  }, []);

  // Track mouse movement
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: e.clientX,
        y: e.clientY
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Calculate gradient positions based on mouse location
  const gradientX = mousePosition.x / dimensions.width * 100;
  const gradientY = mousePosition.y / dimensions.height * 100;
  
  // Slightly delay the second color for a more fluid effect
  const secondGradientX = Math.max(0, Math.min(100, gradientX + 20));
  const secondGradientY = Math.max(0, Math.min(100, gradientY - 30));
  
  // Get third position for third color
  const thirdGradientX = Math.max(0, Math.min(100, gradientX - 40));
  const thirdGradientY = Math.max(0, Math.min(100, gradientY + 40));

  return (
    <div 
      ref={containerRef}
      className={`fixed inset-0 -z-20 overflow-hidden ${className || ''}`}
    >
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br opacity-30"
        animate={{
          background: `radial-gradient(
            circle at ${gradientX}% ${gradientY}%, 
            rgba(108, 99, 255, 0.4) 0%, 
            rgba(90, 103, 216, 0.2) 25%, 
            rgba(0, 0, 0, 0) 50%
          ),
          radial-gradient(
            circle at ${secondGradientX}% ${secondGradientY}%, 
            rgba(236, 72, 153, 0.4) 0%, 
            rgba(201, 55, 157, 0.2) 25%, 
            rgba(0, 0, 0, 0) 50%
          ),
          radial-gradient(
            circle at ${thirdGradientX}% ${thirdGradientY}%, 
            rgba(14, 165, 233, 0.4) 0%, 
            rgba(34, 211, 238, 0.2) 25%, 
            rgba(0, 0, 0, 0) 50%
          )`
        }}
        transition={{ duration: 2, ease: "easeOut" }}
      />
      <div className="absolute inset-0 bg-background/90" />
    </div>
  );
};

export default AnimatedGradientBackground;