import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import EasterEgg from './easter-egg';

interface HiddenSurpriseProps {
  method?: 'konami' | 'click' | 'hover' | 'custom';
  triggerCount?: number;
  customTrigger?: () => boolean;
  revealContent: React.ReactNode;
  hiddenContent?: React.ReactNode;
  className?: string;
}

const HiddenSurprise: React.FC<HiddenSurpriseProps> = ({
  method = 'click',
  triggerCount = 1,
  customTrigger,
  revealContent,
  hiddenContent,
  className = '',
}) => {
  const [isRevealed, setIsRevealed] = useState(false);
  
  const handleUnlock = () => {
    setIsRevealed(true);
    
    // Play a sound effect when surprise is revealed
    const audio = new Audio('/surprise.mp3');
    audio.volume = 0.3;
    audio.play().catch(err => {
      // Silently fail if audio can't play (mobile browsers often block)
      console.log('Audio playback prevented:', err);
    });
  };
  
  return (
    <div className={`relative ${className}`}>
      <AnimatePresence mode="wait">
        {isRevealed ? (
          <motion.div
            key="revealed"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ 
              type: 'spring', 
              stiffness: 300, 
              damping: 20
            }}
            className="relative"
          >
            {revealContent}
            
            {/* A button to hide the surprise again if desired */}
            <button
              onClick={() => setIsRevealed(false)}
              className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/20 flex items-center justify-center text-white hover:bg-black/40 transition-colors"
              aria-label="Hide surprise"
            >
              ×
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="hidden"
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            <EasterEgg
              eggId="hidden-gem"
              method={method}
              triggerCount={triggerCount}
              customTrigger={customTrigger}
              onUnlock={handleUnlock}
            >
              {hiddenContent ? (
                hiddenContent
              ) : (
                <div className="cursor-pointer hover:scale-105 transition-transform p-4 flex items-center justify-center">
                  <span className="text-xl opacity-60 hover:opacity-100 transition-opacity">✨</span>
                </div>
              )}
            </EasterEgg>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default HiddenSurprise;