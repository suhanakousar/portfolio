import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Project } from '@/types';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import { useAchievements } from './achievement-system/achievement-context';
import HiddenSurprise from './achievement-system/hidden-surprise';

interface InteractiveProjectCardProps {
  project: Project;
  index: number;
}

const InteractiveProjectCard: React.FC<InteractiveProjectCardProps> = ({ project, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [interactionTime, setInteractionTime] = useState(0);
  const interactionTimerRef = useRef<number | null>(null);
  const cardRef = useRef<HTMLDivElement>(null);
  const { unlockAchievement } = useAchievements();

  // Handle mouse movement for the 3D tilt effect
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    // Calculate position relative to the center of the card
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    
    setMousePosition({
      x: (x - centerX) / centerX,
      y: (y - centerY) / centerY,
    });
  };

  // Reset position when mouse leaves
  const handleMouseLeave = () => {
    setIsHovered(false);
    setMousePosition({ x: 0, y: 0 });
    
    // Stop the interaction timer
    if (interactionTimerRef.current) {
      window.clearInterval(interactionTimerRef.current);
      interactionTimerRef.current = null;
    }
    setInteractionTime(0);
  };
  
  // Start interaction timer when hovering
  const handleMouseEnter = () => {
    setIsHovered(true);
    
    // Start a timer to track how long the user interacts with this card
    interactionTimerRef.current = window.setInterval(() => {
      setInteractionTime(prev => {
        const newTime = prev + 1;
        // If interaction time reaches 5 seconds, unlock the interactive achievement
        if (newTime === 5) {
          unlockAchievement('interactive');
        }
        return newTime;
      });
    }, 1000);
  };
  
  // Cleanup timer on unmount
  useEffect(() => {
    return () => {
      if (interactionTimerRef.current) {
        window.clearInterval(interactionTimerRef.current);
      }
    };
  }, []);

  // Animation variants for the card components
  const cardVariants = {
    initial: { 
      opacity: 0, 
      y: 50 
    },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.6, 
        delay: index * 0.2 
      }
    },
    hover: { 
      scale: 1.03,
      boxShadow: '0 25px 50px -12px rgba(108, 99, 255, 0.25)'
    }
  };

  const glowVariants = {
    initial: {
      background: 'radial-gradient(circle at 50% 50%, rgba(108, 99, 255, 0), rgba(108, 99, 255, 0))',
    },
    hover: {
      background: 'radial-gradient(circle at var(--x) var(--y), rgba(108, 99, 255, 0.2), rgba(108, 99, 255, 0) 50%)',
    }
  };

  const contentVariants = {
    initial: { opacity: 0, y: 20 },
    animate: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.3, 
        delay: 0.2 
      }
    }
  };

  // Update CSS variable for glow effect position
  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.setProperty('--x', `${50 + mousePosition.x * 50}%`);
      cardRef.current.style.setProperty('--y', `${50 + mousePosition.y * 50}%`);
    }
  }, [mousePosition]);
  
  // Handle project click for the 'curious' achievement
  const handleProjectClick = () => {
    // Dispatch a custom event that will be caught by the AchievementManager
    const event = new CustomEvent('projectClick', { 
      detail: { projectId: project.id } 
    });
    window.dispatchEvent(event);
  };

  // Determine if this project should have an easter egg (only for project with ID 3 for example)
  const hasEasterEgg = project.id === 3;

  return (
    <motion.div
      ref={cardRef}
      className="relative rounded-xl overflow-hidden group h-[450px]"
      style={{
        transformStyle: 'preserve-3d',
        transform: isHovered ? 
          `perspective(1000px) rotateY(${mousePosition.x * 5}deg) rotateX(${-mousePosition.y * 5}deg)` : 
          'perspective(1000px) rotateY(0deg) rotateX(0deg)'
      }}
      initial="initial"
      whileInView="animate"
      whileHover="hover"
      viewport={{ once: true, amount: 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      variants={cardVariants}
      onClick={handleProjectClick}
    >
      {/* Project image with overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-transparent z-10" />
        <motion.div
          className="absolute inset-0 z-0"
          initial={{ scale: 1.1 }}
          animate={{ scale: isHovered ? 1.05 : 1 }}
          transition={{ duration: 0.6 }}
        >
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover"
          />
        </motion.div>
      </div>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 z-0 opacity-0 group-hover:opacity-100"
        variants={glowVariants}
        transition={{ duration: 0.3 }}
      />
      
      {/* Easter egg (only for specific project) */}
      {hasEasterEgg && (
        <div className="absolute top-4 right-4 z-20">
          <HiddenSurprise
            method="click"
            triggerCount={3}
            hiddenContent={
              <div className="p-2 rounded-full bg-primary/20 backdrop-blur-md">
                <span className="text-xl">✨</span>
              </div>
            }
            revealContent={
              <div className="p-4 bg-card/80 backdrop-blur-md rounded-lg border border-primary/20 shadow-xl">
                <h4 className="text-lg font-bold mb-2">Secret Project Detail!</h4>
                <p className="text-sm">You've discovered a hidden feature of this project! This was actually built during a 48-hour hackathon and won first place.</p>
              </div>
            }
          />
        </div>
      )}
      
      {/* Content container */}
      <motion.div 
        className="relative z-10 h-full flex flex-col justify-end p-6 pb-8"
        variants={contentVariants}
      >
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag, idx) => (
            <Badge key={idx} variant="secondary" className="bg-primary/20 text-primary hover:bg-primary/30">
              {tag}
            </Badge>
          ))}
        </div>
        
        <h3 className="text-2xl font-bold mb-2">{project.title}</h3>
        <p className="text-gray-300 mb-6 line-clamp-3">{project.description}</p>
        
        <div className="flex items-center gap-3 mt-auto">
          {project.liveLink && (
            <Button size="sm" className="gap-2" onClick={handleProjectClick}>
              <ExternalLink size={16} />
              Live Demo
            </Button>
          )}
          
          {project.githubLink && (
            <Button size="sm" variant="outline" className="gap-2" onClick={handleProjectClick}>
              <Github size={16} />
              Code
            </Button>
          )}
          
          <Button size="sm" variant="ghost" className="ml-auto" onClick={handleProjectClick}>
            Details <ArrowRight size={16} className="ml-1" />
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default InteractiveProjectCard;