import React, { useState, useEffect } from 'react';
import { useAchievements, Achievement } from './achievement-context';
import AchievementNotification from './achievement-notification';
import AchievementProgress from './achievement-progress';

interface AchievementManagerProps {
  children: React.ReactNode;
}

const AchievementManager: React.FC<AchievementManagerProps> = ({ children }) => {
  const { achievements, unlockAchievement, incrementProgress } = useAchievements();
  const [notification, setNotification] = useState<Achievement | null>(null);
  const [queuedNotifications, setQueuedNotifications] = useState<Achievement[]>([]);
  
  // Track visited sections
  const [visitedSections, setVisitedSections] = useState<Set<string>>(new Set());
  
  // Track clicked projects
  const [clickedProjects, setClickedProjects] = useState<Set<number>>(new Set());
  
  // Reference to track scroll position
  const [scrollDirection, setScrollDirection] = useState<'up' | 'down' | null>(null);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [continuousScroll, setContinuousScroll] = useState(0);
  
  // Set up intersection observers to detect when sections are visited
  useEffect(() => {
    const sections = document.querySelectorAll('section[id]');
    
    const observerCallback = (entries: IntersectionObserverEntry[]) => {
      entries.forEach(entry => {
        if (entry.isIntersecting && entry.target.id) {
          const sectionId = entry.target.id;
          
          if (!visitedSections.has(sectionId)) {
            // Add to visited sections
            setVisitedSections(prev => {
              const newSet = new Set(prev);
              newSet.add(sectionId);
              
              // Check if all sections have been visited with this new addition
              if (newSet.size >= 5) {
                // If we now have 5 or more sections visited, unlock the explorer achievement
                setTimeout(() => unlockAchievement('explorer'), 0);
              } else {
                // Otherwise just increment the progress
                setTimeout(() => incrementProgress('explorer'), 0);
              }
              
              return newSet;
            });
          }
        }
      });
    };
    
    const observer = new IntersectionObserver(observerCallback, {
      threshold: 0.5 // At least 50% of the section needs to be visible
    });
    
    sections.forEach(section => observer.observe(section));
    
    return () => {
      sections.forEach(section => observer.unobserve(section));
    };
  }, [visitedSections]);
  
  // Track scrolling behavior
  useEffect(() => {
    let scrollTimer: number | null = null;
    
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      
      // Determine scroll direction
      if (currentScrollY > lastScrollY) {
        setScrollDirection('down');
      } else if (currentScrollY < lastScrollY) {
        setScrollDirection('up');
      }
      
      // Track continuous scrolling
      if (
        (scrollDirection === 'down' && currentScrollY > lastScrollY) ||
        (scrollDirection === 'up' && currentScrollY < lastScrollY)
      ) {
        const newCount = continuousScroll + 1;
        setContinuousScroll(newCount);
        
        // Check if user scrolled continuously enough to unlock the scroll master achievement
        if (newCount > 20 && scrollTimer === null) {
          // Use a timer to prevent multiple rapid calls
          scrollTimer = window.setTimeout(() => {
            unlockAchievement('scrollmaster');
            scrollTimer = null;
          }, 300);
        }
      } else {
        setContinuousScroll(0);
      }
      
      setLastScrollY(currentScrollY);
    };
    
    window.addEventListener('scroll', handleScroll);
    
    return () => {
      if (scrollTimer) {
        window.clearTimeout(scrollTimer);
      }
      window.removeEventListener('scroll', handleScroll);
    };
  }, [lastScrollY, scrollDirection]);
  
  // Check for night owl achievement
  useEffect(() => {
    const checkTime = () => {
      const currentHour = new Date().getHours();
      if (currentHour >= 22 || currentHour < 5) {
        setTimeout(() => unlockAchievement('night_owl'), 0);
      }
    };
    
    checkTime();
    const interval = setInterval(checkTime, 60000); // Check every minute
    
    return () => clearInterval(interval);
  }, []);
  
  // Listen for project clicks using a custom event
  useEffect(() => {
    const handleProjectClick = (e: CustomEvent) => {
      const projectId = e.detail.projectId;
      
      if (!clickedProjects.has(projectId)) {
        setClickedProjects(prev => {
          const newSet = new Set(prev);
          newSet.add(projectId);
          
          // Check if we've clicked enough unique projects
          if (newSet.size >= 3) {
            setTimeout(() => unlockAchievement('curious'), 0);
          } else {
            setTimeout(() => incrementProgress('curious'), 0);
          }
          
          return newSet;
        });
      }
    };
    
    window.addEventListener('projectClick' as any, handleProjectClick as any);
    
    return () => {
      window.removeEventListener('projectClick' as any, handleProjectClick as any);
    };
  }, [clickedProjects]);
  
  // Listen for form submissions
  useEffect(() => {
    const handleContactSubmit = () => {
      setTimeout(() => unlockAchievement('contact'), 0);
    };
    
    window.addEventListener('contactSubmit', handleContactSubmit);
    
    return () => {
      window.removeEventListener('contactSubmit', handleContactSubmit);
    };
  }, []);
  
  // Track achievement unlocks to show notifications
  useEffect(() => {
    const newlyUnlocked = achievements.filter(achievement => 
      achievement.unlocked && 
      !queuedNotifications.some(q => q.id === achievement.id) && 
      (!notification || notification.id !== achievement.id)
    );
    
    if (newlyUnlocked.length > 0) {
      setQueuedNotifications(prev => [...prev, ...newlyUnlocked]);
    }
  }, [achievements, notification]);
  
  // Show the next notification from the queue
  useEffect(() => {
    if (queuedNotifications.length > 0 && !notification) {
      setNotification(queuedNotifications[0]);
      setQueuedNotifications(prev => prev.slice(1));
    }
  }, [queuedNotifications, notification]);
  
  // Add function to manually dispatch events for achievements
  const dispatchProjectClick = (projectId: number) => {
    const event = new CustomEvent('projectClick', { 
      detail: { projectId } 
    });
    window.dispatchEvent(event);
  };
  
  const dispatchContactSubmit = () => {
    const event = new Event('contactSubmit');
    window.dispatchEvent(event);
  };
  
  // Make dispatchProjectClick and dispatchContactSubmit available globally
  useEffect(() => {
    const unlockEasterEgg = () => unlockAchievement('easter_egg_1');
    const unlockInteractive = () => unlockAchievement('interactive');
    
    (window as any).unlockAchievements = {
      projectClick: dispatchProjectClick,
      contactSubmit: dispatchContactSubmit,
      easterEgg: unlockEasterEgg,
      interactive: unlockInteractive
    };
    
    // Cleanup on unmount
    return () => {
      (window as any).unlockAchievements = undefined;
    };
  }, []);
  
  return (
    <>
      {children}
      
      {/* Achievement notification component */}
      {notification && (
        <AchievementNotification 
          achievement={notification}
          onClose={() => setNotification(null)}
        />
      )}
      
      {/* Achievement progress indicator */}
      <AchievementProgress />
    </>
  );
};

export default AchievementManager;