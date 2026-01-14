import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAchievements, Achievement } from './achievement-context';
import { Progress } from '@/components/ui/progress';

interface AchievementProgressProps {
  className?: string;
}

const AchievementProgress: React.FC<AchievementProgressProps> = ({ className }) => {
  const { achievements, totalUnlocked, totalAchievements, percentageComplete } = useAchievements();
  const [isExpanded, setIsExpanded] = useState(false);

  // Filter achievements to only show unlocked ones or non-secret ones
  const displayedAchievements = achievements.filter(
    achievement => achievement.unlocked || !achievement.secret
  );

  return (
    <div className={`fixed bottom-4 left-4 z-50 ${className}`}>
      <div className="relative">
        {/* Main progress button */}
        <button 
          onClick={() => setIsExpanded(!isExpanded)}
          className="flex items-center space-x-2 p-2 pl-3 pr-4 bg-card border border-primary/20 rounded-full shadow-lg backdrop-blur-md"
        >
          <div className="w-8 h-8 flex items-center justify-center bg-primary/10 rounded-full">
            <span className="text-primary font-bold">{totalUnlocked}</span>
          </div>
          <div className="flex-1 w-40">
            <span className="text-xs text-muted-foreground block">Portfolio Explorer</span>
            <Progress value={percentageComplete} className="h-2 w-full" />
          </div>
        </button>

        {/* Expanded achievements panel */}
        <AnimatePresence>
          {isExpanded && (
            <motion.div
              initial={{ opacity: 0, y: 10, height: 0 }}
              animate={{ opacity: 1, y: 0, height: 'auto' }}
              exit={{ opacity: 0, y: 10, height: 0 }}
              transition={{ duration: 0.2 }}
              className="absolute bottom-full mb-2 w-64 p-4 bg-card border border-primary/20 rounded-lg shadow-lg backdrop-blur-md"
            >
              <h3 className="text-sm font-semibold mb-3">Achievements ({totalUnlocked}/{totalAchievements})</h3>
              
              <div className="space-y-3 max-h-60 overflow-y-auto pr-2 custom-scrollbar">
                {displayedAchievements.map(achievement => (
                  <AchievementItem 
                    key={achievement.id} 
                    achievement={achievement} 
                  />
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

// Individual achievement item component
interface AchievementItemProps {
  achievement: Achievement;
}

const AchievementItem: React.FC<AchievementItemProps> = ({ achievement }) => {
  const isLocked = !achievement.unlocked;
  
  return (
    <div 
      className={`flex items-center p-2 rounded-lg transition-colors ${
        isLocked ? 'opacity-50' : 'bg-primary/10'
      }`}
    >
      <div className="flex-shrink-0 mr-3">
        <span className="text-xl">{achievement.icon}</span>
      </div>
      <div className="flex-1">
        <h4 className="text-sm font-medium">
          {achievement.title}
        </h4>
        <p className="text-xs text-muted-foreground">
          {achievement.description}
        </p>
        
        {/* Progress bar for achievements with progress */}
        {achievement.progress !== undefined && achievement.maxProgress !== undefined && (
          <div className="mt-1">
            <Progress
              value={(achievement.progress / achievement.maxProgress) * 100}
              className="h-1 w-full"
            />
            <div className="flex justify-between mt-1">
              <span className="text-[10px] text-muted-foreground">
                {achievement.progress}/{achievement.maxProgress}
              </span>
              {isLocked && (
                <span className="text-[10px] text-muted-foreground">In progress</span>
              )}
            </div>
          </div>
        )}
      </div>
      
      {achievement.unlocked && (
        <div className="ml-2 text-primary text-sm">✓</div>
      )}
    </div>
  );
};

export default AchievementProgress;