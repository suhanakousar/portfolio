import React, { useRef, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useSoundManager } from './sound-manager';

interface MagneticButtonProps {
  children: React.ReactNode;
  className?: string;
  radius?: number;
  strength?: number;
  onClick?: () => void;
  href?: string;
  variant?: 'primary' | 'secondary' | 'ghost' | 'outline';
  playSound?: boolean;
}

const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  className = '',
  radius = 150,
  strength = 25,
  onClick,
  href,
  variant = 'primary',
  playSound = true,
}) => {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [buttonSize, setButtonSize] = useState({ width: 0, height: 0 });
  const { playSound: playSoundEffect } = useSoundManager();
  
  // Get button size on mount
  useEffect(() => {
    if (buttonRef.current) {
      const { width, height } = buttonRef.current.getBoundingClientRect();
      setButtonSize({ width, height });
    }
  }, []);
  
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!buttonRef.current) return;
    
    const rect = buttonRef.current.getBoundingClientRect();
    
    // Calculate distance from mouse to center of button
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    
    // Calculate center of the button
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    // Calculate distance from mouse to center
    const distanceX = mouseX - centerX;
    const distanceY = mouseY - centerY;
    
    // Calculate distance using Pythagorean theorem
    const distance = Math.sqrt(distanceX * distanceX + distanceY * distanceY);
    
    // Only apply magnetic effect if mouse is within the specified radius
    if (distance < radius) {
      // Calculate magnetic pull strength based on distance (closer = stronger)
      const pull = 1 - distance / radius;
      
      // Apply pull to position
      setPosition({
        x: distanceX * pull * (strength / 10),
        y: distanceY * pull * (strength / 10),
      });
    } else {
      // Reset position if outside radius
      setPosition({ x: 0, y: 0 });
    }
  };
  
  const handleClick = () => {
    if (playSound) {
      playSoundEffect('click', 0.2);
    }
    
    if (onClick) {
      onClick();
    }
  };
  
  // Handle mouse enter/leave events
  const handleMouseEnter = () => {
    setIsHovered(true);
    
    if (playSound) {
      playSoundEffect('hover', 0.1);
    }
  };
  
  const handleMouseLeave = () => {
    setIsHovered(false);
    setPosition({ x: 0, y: 0 });
  };
  
  // Get variant styles
  const getVariantClass = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary text-primary-foreground hover:bg-primary/90';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground hover:bg-secondary/90';
      case 'ghost':
        return 'hover:bg-accent hover:text-accent-foreground';
      case 'outline':
        return 'border border-input bg-background hover:bg-accent hover:text-accent-foreground';
      default:
        return 'bg-primary text-primary-foreground hover:bg-primary/90';
    }
  };
  
  // Create the component
  const ComponentToRender = href ? 'a' : 'button';
  const additionalProps = href ? { href, target: "_blank", rel: "noopener noreferrer" } : {};
  
  return (
    <motion.div
      ref={buttonRef}
      className={`relative inline-block ${className}`}
      style={{ perspective: 1000 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      animate={{
        x: position.x,
        y: position.y,
      }}
      transition={{
        type: 'spring',
        stiffness: 350,
        damping: 15,
        mass: 0.1,
      }}
    >
      <ComponentToRender
        className={`relative inline-flex items-center justify-center whitespace-nowrap rounded-md px-4 py-2 font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 ${getVariantClass()}`}
        onClick={handleClick}
        {...additionalProps}
      >
        {children}
        
        {/* Subtle glow effect on hover */}
        {isHovered && (
          <motion.div
            className="absolute inset-0 rounded-md opacity-20"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.2 }}
            exit={{ opacity: 0 }}
            style={{
              background: variant === 'primary' 
                ? 'radial-gradient(circle at center, hsl(var(--primary)) 0%, transparent 70%)' 
                : variant === 'secondary'
                  ? 'radial-gradient(circle at center, hsl(var(--secondary)) 0%, transparent 70%)'
                  : 'radial-gradient(circle at center, hsl(var(--primary)/0.5) 0%, transparent 70%)'
            }}
          />
        )}
      </ComponentToRender>
    </motion.div>
  );
};

export default MagneticButton;