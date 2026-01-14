import React, { useRef, ReactNode } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

interface MaskedTextProps {
  children: ReactNode;
  as?: keyof JSX.IntrinsicElements;
  className?: string;
  gradientColors?: string[];
  direction?: 'left-to-right' | 'right-to-left' | 'top-to-bottom' | 'bottom-to-top' | 'radial';
  duration?: number;
  delay?: number;
  triggerOnce?: boolean;
  threshold?: number;
}

const MaskedText: React.FC<MaskedTextProps> = ({
  children,
  as: Component = 'h2',
  className = '',
  gradientColors = ['hsl(var(--primary))', 'hsl(var(--secondary))'],
  direction = 'left-to-right',
  duration = 1,
  delay = 0,
  triggerOnce = true,
  threshold = 0.2
}) => {
  const textRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: textRef,
    offset: ['start end', 'end start'],
  });
  
  // Scale the reveal effect based on scroll
  const revealProgress = useTransform(
    scrollYProgress,
    [0, threshold, threshold + 0.3, 1], 
    [0, 0, 1, 1]
  );

  // Generate gradient based on direction
  const getGradientDirection = () => {
    switch (direction) {
      case 'left-to-right': return 'to right';
      case 'right-to-left': return 'to left';
      case 'top-to-bottom': return 'to bottom';
      case 'bottom-to-top': return 'to top';
      case 'radial': return 'radial-gradient(circle, ';
      default: return 'to right';
    }
  };

  // Create gradient string
  const createGradient = () => {
    if (direction === 'radial') {
      return `${gradientColors.join(', ')})`;
    }
    return `linear-gradient(${getGradientDirection()}, ${gradientColors.join(', ')})`;
  };

  return (
    <div ref={textRef} className={`relative overflow-hidden ${className}`}>
      {/* Base text (invisible, only for layout) */}
      <Component
        className="opacity-0 whitespace-pre-line"
        aria-hidden="true"
      >
        {children}
      </Component>
      
      {/* Background text (shown before reveal) */}
      <Component
        className="absolute top-0 left-0 bg-clip-text text-transparent whitespace-pre-line"
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(100,100,100,0.2), rgba(100,100,100,0.1))',
          WebkitBackgroundClip: 'text',
        }}
      >
        {children}
      </Component>
      
      {/* Masked text with gradient */}
      <motion.div
        className="absolute top-0 left-0 h-full"
        style={{
          width: revealProgress.get() * 100 + '%',
          overflow: 'hidden',
        }}
        initial={{ width: 0 }}
        animate={{ width: triggerOnce ? '100%' : revealProgress.get() * 100 + '%' }}
        transition={{ 
          duration: duration, 
          delay: delay,
          ease: [0.43, 0.13, 0.23, 0.96] // Custom easing
        }}
      >
        <Component
          className="text-transparent bg-clip-text whitespace-pre-line"
          style={{
            backgroundImage: createGradient(),
            WebkitBackgroundClip: 'text',
            width: 'max-content',
            maxWidth: '100vw',
          }}
        >
          {children}
        </Component>
      </motion.div>
    </div>
  );
};

export default MaskedText;