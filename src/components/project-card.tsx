import { motion } from 'framer-motion';
import { Project } from '@/types';
import { useState } from 'react';

interface ProjectCardProps {
  project: Project;
}

const ProjectCard: React.FC<ProjectCardProps> = ({ project }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const tagColors: Record<string, string> = {
    "React": "bg-primary/20 text-primary",
    "TensorFlow.js": "bg-blue-500/20 text-blue-400",
    "D3.js": "bg-green-500/20 text-green-400",
    "Three.js": "bg-purple-500/20 text-purple-400",
    "WebGL": "bg-yellow-500/20 text-yellow-400",
    "Node.js": "bg-green-500/20 text-green-400",
    "OpenAI API": "bg-blue-500/20 text-blue-400",
    "Express": "bg-primary/20 text-primary",
    "Next.js": "bg-primary/20 text-primary",
    "MongoDB": "bg-green-500/20 text-green-400",
    "Stripe": "bg-red-500/20 text-red-400",
    "Socket.io": "bg-blue-500/20 text-blue-400",
    "Firebase": "bg-yellow-500/20 text-yellow-400",
    "SVG": "bg-orange-500/20 text-orange-400"
  };
  
  const cardVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5 }
    },
    hover: { 
      y: -8,
      boxShadow: "0 20px 25px -5px rgba(108, 99, 255, 0.1), 0 10px 10px -5px rgba(108, 99, 255, 0.04)"
    }
  };
  
  const contentVariants = {
    rest: { 
      y: 4,
      opacity: 0.9
    },
    hover: { 
      y: 0,
      opacity: 1,
      transition: { duration: 0.3 }
    }
  };
  
  return (
    <motion.div 
      className="card-project group relative overflow-hidden rounded-2xl bg-gray-900 border border-gray-800 h-[480px] shadow-lg hover:shadow-2xl transition-shadow duration-300"
      variants={cardVariants}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
    >
      <div className="w-full h-full">
        <img 
          src={`${project.image}?q=80&w=1470&auto=format&fit=crop`} 
          alt={project.title} 
          className="w-full h-full object-cover" 
        />
      </div>
      
      <div className="card-overlay absolute inset-0 bg-gradient-to-t from-background via-background/80 to-transparent opacity-70 transition-opacity"></div>
      
      <motion.div 
        className="card-content absolute inset-0 flex flex-col justify-end p-6"
        variants={contentVariants}
        initial="rest"
        animate={isHovered ? "hover" : "rest"}
      >
        <div className="mb-4 flex flex-wrap gap-2">
          {project.tags.map((tag, index) => (
            <span 
              key={index} 
              className={`text-xs px-2 py-1 ${tagColors[tag] || "bg-gray-700/50 text-gray-300"} rounded-full`}
            >
              {tag}
            </span>
          ))}
        </div>
        <h4 className="text-xl font-bold mb-3">{project.title}</h4>
        <p className="text-gray-300 text-sm mb-5 leading-relaxed line-clamp-3">{project.description}</p>
        <div className="flex space-x-4 flex-wrap gap-2">
          {project.liveLink && project.liveLink !== "#" && (
            <motion.a 
              href={project.liveLink} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary hover:text-secondary transition-colors flex items-center"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fas fa-external-link-alt mr-2"></i> 
              <span>Live Demo</span>
            </motion.a>
          )}
          {project.githubLink && (
            <motion.a 
              href={project.githubLink} 
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors flex items-center"
              whileHover={{ x: 2 }}
              whileTap={{ scale: 0.95 }}
            >
              <i className="fab fa-github mr-2"></i> 
              <span>Code</span>
            </motion.a>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ProjectCard;
