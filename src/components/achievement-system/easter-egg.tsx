import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useAchievements } from './achievement-context';

// Konami code sequence: up, up, down, down, left, right, left, right, b, a
const konamiCode = [
  'ArrowUp', 'ArrowUp',
  'ArrowDown', 'ArrowDown',
  'ArrowLeft', 'ArrowRight',
  'ArrowLeft', 'ArrowRight',
  'KeyB', 'KeyA'
];

interface EasterEggProps {
  eggId: string;
  children?: React.ReactNode;
  onUnlock?: () => void;
  method?: 'konami' | 'click' | 'hover' | 'custom';
  customTrigger?: () => boolean;
  triggerCount?: number;
}

const EasterEgg: React.FC<EasterEggProps> = ({
  eggId,
  children,
  onUnlock,
  method = 'click',
  customTrigger,
  triggerCount = 1
}) => {
  const { unlockAchievement } = useAchievements();
  const [isUnlocked, setIsUnlocked] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [hoverCount, setHoverCount] = useState(0);
  const [konamiProgress, setKonamiProgress] = useState<number[]>([]);
  
  useEffect(() => {
    // Set up konami code listener
    if (method === 'konami') {
      const handleKeyDown = (e: KeyboardEvent) => {
        // Use the code property for consistent key codes
        const key = e.code;
        
        // Check if the key matches the next key in the sequence
        if (key === konamiCode[konamiProgress.length]) {
          const newProgress = [...konamiProgress, konamiProgress.length];
          setKonamiProgress(newProgress);
          
          // If the sequence is complete, unlock the easter egg
          if (newProgress.length === konamiCode.length) {
            handleUnlock();
            setKonamiProgress([]);
          }
        } else {
          // Reset progress if the wrong key is pressed
          setKonamiProgress([]);
        }
      };
      
      window.addEventListener('keydown', handleKeyDown);
      
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
      };
    }
    
    // Set up custom trigger checker
    if (method === 'custom' && customTrigger) {
      const interval = setInterval(() => {
        if (customTrigger()) {
          handleUnlock();
          clearInterval(interval);
        }
      }, 1000);
      
      return () => {
        clearInterval(interval);
      };
    }
  }, [method, konamiProgress, customTrigger]);
  
  const handleUnlock = () => {
    if (!isUnlocked) {
      setIsUnlocked(true);
      unlockAchievement('easter_egg_1');
      if (onUnlock) onUnlock();
      
      // Make hidden element visible with animation
      if (children) {
        // The animation is handled by framer-motion in the render
      }
    }
  };
  
  const handleClick = () => {
    if (method === 'click') {
      const newCount = clickCount + 1;
      setClickCount(newCount);
      
      if (newCount >= triggerCount) {
        handleUnlock();
      }
    }
  };
  
  const handleHover = () => {
    if (method === 'hover') {
      const newCount = hoverCount + 1;
      setHoverCount(newCount);
      
      if (newCount >= triggerCount) {
        handleUnlock();
      }
    }
  };
  
  return (
    <motion.div
      initial={{ opacity: children && !isUnlocked ? 0 : 1 }}
      animate={{ 
        opacity: children && isUnlocked ? 1 : (children ? 0 : 1),
        scale: isUnlocked ? 1.1 : 1,
      }}
      transition={{ duration: 0.5 }}
      onClick={handleClick}
      onMouseEnter={handleHover}
      className="easter-egg"
      data-egg-id={eggId}
    >
      {children}
    </motion.div>
  );
};

export default EasterEgg;