import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Achievement } from './achievement-context';
import { useSoundManager } from '../sound-manager';

interface AchievementNotificationProps {
  achievement: Achievement;
  onClose: () => void;
  duration?: number;
}

const AchievementNotification: React.FC<AchievementNotificationProps> = ({ 
  achievement, 
  onClose, 
  duration = 5000 
}) => {
  const { playSound } = useSoundManager();
  
  // Play achievement sound when the notification appears
  useEffect(() => {
    playSound('achievement', 0.3);
    
    const timeout = setTimeout(() => {
      onClose();
    }, duration);
    
    return () => clearTimeout(timeout);
  }, [onClose, duration, playSound]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ x: '100%', opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        exit={{ x: '100%', opacity: 0 }}
        transition={{ type: 'spring', damping: 15 }}
        className="fixed top-24 right-4 z-50 max-w-sm"
      >
        <div className="bg-card backdrop-blur-md border border-primary/20 shadow-lg rounded-lg overflow-hidden">
          <div className="flex p-4">
            <div className="flex-shrink-0 mr-4 bg-primary/10 rounded-full p-3">
              <span className="text-3xl">{achievement.icon}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-start justify-between">
                <h3 className="text-lg font-semibold text-foreground">
                  Achievement Unlocked!
                </h3>
                <button 
                  onClick={() => {
                    playSound('click', 0.2);
                    onClose();
                  }}
                  className="text-muted-foreground hover:text-foreground transition-colors"
                  aria-label="Close"
                >
                  ✕
                </button>
              </div>
              <h4 className="font-medium text-primary">{achievement.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{achievement.description}</p>
            </div>
          </div>
          
          {/* Animated progress bar for auto-closing */}
          <motion.div 
            initial={{ width: '100%' }}
            animate={{ width: 0 }}
            transition={{ duration: duration / 1000, ease: 'linear' }}
            className="h-1 bg-primary"
          />
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default AchievementNotification;