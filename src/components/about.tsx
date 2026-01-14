import { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'react-intersection-observer';
import TimelineItem from './timeline-item';

const About: React.FC = () => {
  const [dotActive, setDotActive] = useState<number | null>(null);
  const controls = useAnimation();
  const [ref, inView] = useInView({
    threshold: 0.2,
    triggerOnce: false
  });
  
  useEffect(() => {
    if (inView) {
      controls.start('visible');
    }
  }, [controls, inView]);
  
  const journeyItems = [
    {
      id: 1,
      title: "Software Developer Intern",
      company: "Ceeras IT Services",
      period: "Mar 2025 – June 2025",
      description: "Developed and optimized Linux-based application stacks, improving runtime efficiency by 20%. Built Dockerized microservices and CI/CD pipelines with GitHub Actions. Integrated Prometheus and Grafana for real-time monitoring."
    },
    {
      id: 2,
      title: "Machine Learning Intern",
      company: "Shamgar Software Solutions",
      period: "Jan 2025 – July 2025",
      description: "Automated ML model packaging and deployments using Docker and GitHub Actions. Optimized model serving latency through caching and asynchronous APIs, improving request throughput significantly."
    },
    {
      id: 3,
      title: "AI Intern",
      company: "TechSaksham (Microsoft & SAP)",
      period: "Dec 2024 – Jan 2025",
      description: "Developed deployable ML services aligned with production-grade standards. Collaborated with mentors to improve AI pipelines and performance testing methodologies."
    }
  ];
  
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  };
  
  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };
  
  const handleDotClick = (id: number) => {
    setDotActive(id);
    
    // Reset dot after animation
    setTimeout(() => {
      setDotActive(null);
    }, 1000);
  };
  
  return (
    <section id="about" ref={ref} className="relative py-24 overflow-hidden bg-gradient-to-b from-gray-900 to-background">
      <div className="container mx-auto px-4 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            className="w-full md:w-2/5"
            variants={containerVariants}
            initial="hidden"
            animate={controls}
          >
            <motion.div className="relative mb-6" variants={itemVariants}>
              <div className="absolute -inset-1 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-25"></div>
              <div className="relative bg-background px-4 py-2 rounded-lg inline-block">
                <h2 className="font-mono text-lg font-semibold text-secondary">About Me</h2>
              </div>
            </motion.div>
            <motion.h3 
              className="text-4xl md:text-5xl font-bold mb-8"
              variants={itemVariants}
            >
              Building <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">AI-powered</span> solutions
            </motion.h3>
            
            <motion.div className="space-y-5 text-gray-300 text-lg leading-relaxed" variants={itemVariants}>
              <p>As an innovative Software Engineer and AI undergraduate, I combine strong foundations in computer science with expertise in scalable product development and machine learning.</p>
              <p>My passion lies in designing high-performance, data-driven systems that enhance user experience at scale. I've worked on real-time communication systems, ML model deployments, and cloud automation across multiple internships.</p>
              <p>Currently pursuing B.Tech in AI & Data Science with a CGPA of 9.9/10, I'm always eager to contribute to impactful projects that connect people globally through technology.</p>
            </motion.div>
            
            <motion.div className="mt-10" variants={itemVariants}>
              <h4 className="text-2xl font-bold mb-6">Tech Stack</h4>
              <div className="flex flex-wrap gap-3">
                {["Python", "C++", "Java", "JavaScript", "React", "Node.js", "TensorFlow", "PyTorch", "AWS", "Azure", "Docker", "PostgreSQL", "Spring Boot"].map((tech, index) => (
                  <motion.span 
                    key={tech}
                    className="px-4 py-2 bg-background/80 border border-gray-700 rounded-full text-sm hover:border-primary hover:bg-primary/10 transition-all cursor-default"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={controls}
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { 
                        opacity: 1, 
                        scale: 1,
                        transition: { 
                          delay: index * 0.05,
                          duration: 0.3
                        }
                      }
                    }}
                    whileHover={{ scale: 1.1, y: -2 }}
                  >
                    {tech}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          </motion.div>
          
          <div className="w-full md:w-3/5">
            <div className="relative">
              {/* Easter egg: Click me text that reveals a hidden animation */}
              <div className="absolute -top-6 -right-6 text-xs text-primary/70 hidden md:block animate-pulse">
                <i className="fas fa-hand-pointer mr-1"></i> Psst... click the dots
              </div>
              
              {/* Journey timeline */}
              <motion.div 
                className="relative pl-10 before:absolute before:left-0 before:top-0 before:bottom-0 before:w-0.5 before:bg-gradient-to-b before:from-primary before:to-secondary"
                variants={containerVariants}
                initial="hidden"
                animate={controls}
              >
                {journeyItems.map((item, index) => (
                  <TimelineItem 
                    key={item.id}
                    item={item}
                    isActive={dotActive === item.id}
                    onDotClick={handleDotClick}
                    delay={index * 0.2}
                  />
                ))}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
