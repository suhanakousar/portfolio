import { useState, useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import ProjectCard from './project-card';
import { Project } from '@/types';

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'web' | '3d' | 'ai'>('all');
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.1,
    triggerOnce: false
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  const projects: Project[] = [
    {
      id: 1,
      title: "UnifyChat – Real-Time Multilingual Chat",
      description: "Full-stack, real-time multilingual group chat platform using React, Node.js, Express, and Socket.IO with PostgreSQL. Integrated Azure AI Translator and Speech Service for automatic message translation and voice-to-text transcription. Features Google OAuth authentication, file/image sharing, and AI-powered chat summarization.",
      image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&auto=format&fit=crop",
      tags: ["React", "Node.js", "Express", "Socket.IO", "PostgreSQL", "Azure AI"],
      liveLink: "#",
      githubLink: "https://github.com/suhanakousar",
      category: "web"
    },
    {
      id: 2,
      title: "AI-Powered Vehicle Recognition System",
      description: "Real-time vehicle and license plate recognition using YOLOv5 and Tesseract OCR, achieving high-accuracy detection. Implemented Flask-based REST API and React dashboard for analytics and live alerts. Deployed via Docker with automated scaling and monitoring for fault tolerance.",
      image: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=800&auto=format&fit=crop",
      tags: ["Python", "YOLOv5", "Tesseract OCR", "Flask", "React", "Docker"],
      liveLink: "#",
      githubLink: "https://github.com/suhanakousar",
      category: "ai"
    },
    {
      id: 3,
      title: "Full Stack Social Media Application",
      description: "Scalable platform using React, Spring Boot, and MySQL with JWT-based authentication and secure APIs. Implemented real-time notifications, CI/CD workflows, and system health monitoring for optimal performance and reliability.",
      image: "https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=800&auto=format&fit=crop",
      tags: ["React", "Spring Boot", "MySQL", "JWT", "CI/CD"],
      liveLink: "#",
      githubLink: "https://github.com/suhanakousar",
      category: "web"
    },
    {
      id: 4,
      title: "Pose Detection Web Application",
      description: "Real-time pose estimation app using OpenCV and MediaPipe, deployed on Render with fault-tolerant scaling. Features interactive pose tracking and analysis capabilities for fitness and motion tracking applications.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop",
      tags: ["Python", "OpenCV", "MediaPipe", "React", "Render"],
      liveLink: "#",
      githubLink: "https://github.com/suhanakousar",
      category: "ai"
    }
  ];
  
  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);
    
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };
  
  const handleFilterChange = (filter: 'all' | 'web' | '3d' | 'ai') => {
    setActiveFilter(filter);
  };
  
  return (
    <section id="projects" ref={ref} className="py-24 bg-gradient-to-b from-background to-gray-900">
      <div className="container mx-auto px-4 max-w-7xl">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
          }}
        >
          <div className="relative mb-6 inline-block">
            <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-25"></div>
            <div className="relative bg-background px-4 py-2 rounded-lg">
              <h2 className="font-mono text-lg font-semibold text-secondary">My Work</h2>
            </div>
          </div>
          <h3 className="text-4xl md:text-5xl font-bold mb-6">Featured <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Projects</span></h3>
          <p className="max-w-2xl mx-auto text-gray-300 text-lg">Explore my latest work showcasing full-stack applications, AI-powered solutions, and scalable cloud systems.</p>
        </motion.div>
        
        <motion.div 
          className="mb-10"
          initial={{ opacity: 0, y: 20 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0, y: 20 },
            visible: { opacity: 1, y: 0, transition: { duration: 0.5, delay: 0.2 } }
          }}
        >
          <div className="flex flex-wrap items-center justify-center gap-4 mb-10">
            <motion.button 
              className={`px-4 py-2 bg-background border ${activeFilter === 'all' ? 'border-primary text-primary' : 'border-gray-700 text-gray-300'} rounded-lg hover:bg-gray-800 transition-colors`}
              onClick={() => handleFilterChange('all')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              All Projects
            </motion.button>
            <motion.button 
              className={`px-4 py-2 bg-background border ${activeFilter === 'web' ? 'border-primary text-primary' : 'border-gray-700 text-gray-300'} rounded-lg hover:bg-gray-800 transition-colors`}
              onClick={() => handleFilterChange('web')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Web Apps
            </motion.button>
            <motion.button 
              className={`px-4 py-2 bg-background border ${activeFilter === '3d' ? 'border-primary text-primary' : 'border-gray-700 text-gray-300'} rounded-lg hover:bg-gray-800 transition-colors`}
              onClick={() => handleFilterChange('3d')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              3D/Interactive
            </motion.button>
            <motion.button 
              className={`px-4 py-2 bg-background border ${activeFilter === 'ai' ? 'border-primary text-primary' : 'border-gray-700 text-gray-300'} rounded-lg hover:bg-gray-800 transition-colors`}
              onClick={() => handleFilterChange('ai')}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              AI Projects
            </motion.button>
          </div>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </motion.div>
        
        <motion.div 
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          animate={controls}
          variants={{
            hidden: { opacity: 0 },
            visible: { opacity: 1, transition: { delay: 0.6, duration: 0.5 } }
          }}
        >
          <motion.a 
            href="https://github.com/suhanakousar" 
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary/10 transition-colors"
            whileHover={{ scale: 1.05, x: 5 }}
            whileTap={{ scale: 0.95 }}
          >
            <span>View All Projects on GitHub</span>
            <i className="fas fa-arrow-right"></i>
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
