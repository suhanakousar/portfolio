import { useRef, useEffect } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';

interface MorphingDividerProps {
  className?: string;
  position?: 'top' | 'bottom';
  variant?: 'wave' | 'blob' | 'triangle' | 'curve';
  height?: number;
  primaryColor?: string;
  secondaryColor?: string;
  animate?: boolean;
}

const MorphingDivider: React.FC<MorphingDividerProps> = ({
  className = '',
  position = 'bottom',
  variant = 'wave',
  height = 100,
  primaryColor = 'hsl(var(--primary) / 0.5)',
  secondaryColor = 'hsl(var(--primary) / 0.2)',
  animate = true
}) => {
  const dividerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ 
    target: dividerRef,
    offset: ["start end", "end start"] 
  });
  
  // Control points for SVG paths
  const springConfig = { stiffness: 100, damping: 30, restDelta: 0.001 };

  // Morphing values with spring physics for smoother animation
  const controlPoint1 = useSpring(useTransform(scrollYProgress, [0, 1], [0.25, 0.75]), springConfig);
  const controlPoint2 = useSpring(useTransform(scrollYProgress, [0, 1], [0.75, 0.25]), springConfig);
  const controlPoint3 = useSpring(useMotionValue(0.5), springConfig);
  const controlPoint4 = useSpring(useMotionValue(0.5), springConfig);
  
  // Random movement for more organic feel when animate=true
  useEffect(() => {
    if (!animate) return;
    
    // Create subtle random movement
    const interval = setInterval(() => {
      controlPoint3.set(0.5 + (Math.random() * 0.2 - 0.1));
      controlPoint4.set(0.5 + (Math.random() * 0.2 - 0.1));
    }, 2000);
    
    return () => clearInterval(interval);
  }, [animate, controlPoint3, controlPoint4]);
  
  // Generate SVG path based on variant
  const generatePath = () => {
    switch (variant) {
      case 'wave':
        return {
          d: `M0,${position === 'top' ? height : 0} 
              C${controlPoint1.get() * 100}%,${position === 'top' ? 0 : height} 
              ${controlPoint2.get() * 100}%,${position === 'top' ? height : 0} 
              100%,${position === 'top' ? 0 : height} 
              L100%,${position === 'top' ? height : 0} 
              L0,${position === 'top' ? height : 0} Z`
        };
      case 'blob':
        return {
          d: `M0,${position === 'top' ? height/2 : height/2} 
              Q${controlPoint3.get() * 50}%,${position === 'top' ? 0 : height} 
              50%,${position === 'top' ? height/4 : height*3/4} 
              T100%,${position === 'top' ? height/2 : height/2} 
              V${position === 'top' ? height : 0} 
              H0 Z`
        };
      case 'triangle':
        return {
          d: `M0,${position === 'top' ? height : 0} 
              L${controlPoint1.get() * 100}%,${position === 'top' ? 0 : height} 
              L100%,${position === 'top' ? height : 0} Z`
        };
      case 'curve':
      default:
        return {
          d: `M0,${position === 'top' ? height : 0} 
              Q50%,${position === 'top' ? 0 : height} 
              100%,${position === 'top' ? height : 0} 
              L100%,${position === 'top' ? height : 0} 
              L0,${position === 'top' ? height : 0} Z`
        };
    }
  };

  return (
    <div 
      ref={dividerRef}
      className={`relative w-full overflow-hidden ${className}`} 
      style={{ height: `${height}px` }}
    >
      <motion.svg
        className="absolute w-full h-full"
        viewBox={`0 0 100 ${height}`}
        preserveAspectRatio="none"
        initial="initial"
        animate="animate"
      >
        {/* Gradient definition */}
        <defs>
          <linearGradient id="dividerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={primaryColor} />
            <stop offset="100%" stopColor={secondaryColor} />
          </linearGradient>
        </defs>
        
        {/* Main shape */}
        <motion.path
          fill="url(#dividerGradient)"
          d={generatePath().d}
          initial={false}
          animate={generatePath()}
          transition={{ duration: 1 }}
        />
        
        {/* Secondary decorative shape */}
        <motion.path
          fill={secondaryColor}
          opacity={0.4}
          d={generatePath().d}
          initial={false}
          animate={generatePath()}
          transition={{ duration: 1.2, delay: 0.1 }}
          style={{ scale: 0.95, translateY: position === 'top' ? 5 : -5 }}
        />
      </motion.svg>
    </div>
  );
};

export default MorphingDivider;