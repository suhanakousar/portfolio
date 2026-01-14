import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// Define achievement data structure
export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  unlocked: boolean;
  secret?: boolean;
  progress?: number;
  maxProgress?: number;
}

interface AchievementContextType {
  achievements: Achievement[];
  unlockAchievement: (id: string) => void;
  incrementProgress: (id: string, amount?: number) => void;
  totalUnlocked: number;
  totalAchievements: number;
  percentageComplete: number;
}

// Create the context
const AchievementContext = createContext<AchievementContextType | undefined>(undefined);

// Initial achievements
const initialAchievements: Achievement[] = [
  {
    id: 'explorer',
    title: 'Explorer',
    description: 'Visited all sections of the portfolio',
    icon: '🧭',
    unlocked: false,
    progress: 0,
    maxProgress: 5 // Hero, About, Projects, Resume, Contact
  },
  {
    id: 'curious',
    title: 'Curious Mind',
    description: 'Clicked on 3 different projects',
    icon: '🔍',
    unlocked: false,
    progress: 0,
    maxProgress: 3
  },
  {
    id: 'interactive',
    title: 'Interactive User',
    description: 'Played with an interactive element for more than 5 seconds',
    icon: '🖱️',
    unlocked: false
  },
  {
    id: 'contact',
    title: 'Let\'s Connect',
    description: 'Filled out the contact form',
    icon: '✉️',
    unlocked: false
  },
  {
    id: 'night_owl',
    title: 'Night Owl',
    description: 'Visited the portfolio after 10 PM',
    icon: '🦉',
    unlocked: false
  },
  {
    id: 'easter_egg_1',
    title: 'Hidden Gem Finder',
    description: 'Found a hidden surprise in the portfolio',
    icon: '💎',
    unlocked: false,
    secret: true
  },
  {
    id: 'scrollmaster',
    title: 'Scroll Master',
    description: 'Scrolled through the entire portfolio without stopping',
    icon: '📜',
    unlocked: false
  }
];

// Provider component
export const AchievementProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Get achievements from localStorage or use initial ones
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    const saved = localStorage.getItem('portfolio-achievements');
    return saved ? JSON.parse(saved) : initialAchievements;
  });

  // Calculate stats
  const totalUnlocked = achievements.filter(a => a.unlocked).length;
  const totalAchievements = achievements.length;
  const percentageComplete = Math.round((totalUnlocked / totalAchievements) * 100);

  // Save achievements to localStorage when they change
  useEffect(() => {
    localStorage.setItem('portfolio-achievements', JSON.stringify(achievements));
  }, [achievements]);

  // Function to unlock an achievement
  const unlockAchievement = (id: string) => {
    setAchievements(prevAchievements => 
      prevAchievements.map(achievement => 
        achievement.id === id 
          ? { ...achievement, unlocked: true, progress: achievement.maxProgress } 
          : achievement
      )
    );
  };

  // Function to increment progress on an achievement
  const incrementProgress = (id: string, amount = 1) => {
    setAchievements(prevAchievements => 
      prevAchievements.map(achievement => {
        if (achievement.id === id && achievement.progress !== undefined && achievement.maxProgress !== undefined) {
          const newProgress = Math.min(achievement.progress + amount, achievement.maxProgress);
          const newUnlocked = newProgress >= achievement.maxProgress;
          
          return { 
            ...achievement, 
            progress: newProgress,
            unlocked: newUnlocked
          };
        }
        return achievement;
      })
    );
  };

  return (
    <AchievementContext.Provider value={{ 
      achievements, 
      unlockAchievement, 
      incrementProgress,
      totalUnlocked,
      totalAchievements,
      percentageComplete
    }}>
      {children}
    </AchievementContext.Provider>
  );
};

// Custom hook to use the achievement context
export const useAchievements = () => {
  const context = useContext(AchievementContext);
  if (context === undefined) {
    throw new Error('useAchievements must be used within an AchievementProvider');
  }
  return context;
};