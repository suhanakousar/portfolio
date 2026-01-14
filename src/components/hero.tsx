import { motion } from 'framer-motion';
import suhanaPic from '@/assets/images/suhana-pic.jpg';

const Hero: React.FC = () => {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden pt-20 pb-20">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-gray-900 to-background"></div>
      
      {/* Background geometric shapes with smooth animations */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div 
          className="absolute top-20 left-10 w-24 h-24 bg-primary/10 rounded-full blur-xl"
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3]
          }}
          transition={{ 
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <motion.div 
          className="absolute bottom-20 right-10 w-32 h-32 bg-secondary/10 rounded-full blur-xl"
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2]
          }}
          transition={{ 
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        <motion.div 
          className="absolute top-1/3 right-1/4 w-16 h-16 bg-primary/10 rounded-full blur-xl"
          animate={{ 
            scale: [1, 1.1, 1],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />
      </div>
      
      {/* Grid pattern background */}
      <div className="absolute inset-0 bg-grid opacity-30"></div>
      
      <div className="container mx-auto px-4 z-10 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center">
          <motion.div 
            className="w-full md:w-1/2 mb-12 md:mb-0"
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <motion.p 
              className="inline-block px-3 py-1 mb-6 text-sm text-primary border border-primary rounded-full"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
            >
              <span className="animate-pulse inline-block mr-2 w-2 h-2 bg-primary rounded-full"></span>
              Available for freelance work
            </motion.p>
            <motion.h1 
              className="text-5xl md:text-7xl font-bold leading-tight mb-6"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Hi, I'm <span className="text-primary bg-clip-text text-transparent bg-gradient-to-r from-primary to-secondary">Suhana Kousar</span>
            </motion.h1>
            <motion.p 
              className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
            >
              Software Engineer & AI Undergraduate specializing in full-stack development, machine learning, and scalable cloud systems. Passionate about building high-performance, data-driven applications.
            </motion.p>
            
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <motion.a 
                href="#projects" 
                className="btn-primary px-8 py-3 bg-gradient-to-r from-primary to-primary/80 text-white font-medium rounded-lg hover:shadow-lg hover:shadow-primary/50 transition-all transform hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a 
                href="#contact" 
                className="btn-secondary px-8 py-3 bg-transparent border border-gray-600 text-foreground font-medium rounded-lg hover:bg-gray-800 transition-all transform hover:-translate-y-1"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Contact Me
              </motion.a>
            </div>
            
            <motion.div 
              className="mt-12 flex space-x-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 1 }}
            >
              <motion.a 
                href="https://github.com/suhanakousar" 
                className="text-muted-foreground hover:text-primary transition-colors" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="fab fa-github text-2xl"></i>
              </motion.a>
              <motion.a 
                href="https://linkedin.com/in/suhanakousar" 
                className="text-muted-foreground hover:text-primary transition-colors" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="fab fa-linkedin text-2xl"></i>
              </motion.a>
              <motion.a 
                href="mailto:suhanakousar2005@gmail.com" 
                className="text-muted-foreground hover:text-primary transition-colors" 
                target="_blank" 
                rel="noopener noreferrer"
                whileHover={{ scale: 1.2, y: -3 }}
                whileTap={{ scale: 0.9 }}
              >
                <i className="fas fa-envelope text-2xl"></i>
              </motion.a>
            </motion.div>
          </motion.div>
          
          <motion.div 
            className="w-full md:w-1/2 flex justify-center"
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <motion.div 
              className="relative w-64 h-64 md:w-80 md:h-96"
              animate={{ 
                y: [0, -15, 0],
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <motion.div 
                className="absolute inset-0 bg-gradient-to-br from-primary to-secondary opacity-20 rounded-full blur-2xl"
                animate={{ 
                  scale: [1, 1.1, 1],
                  opacity: [0.2, 0.3, 0.2]
                }}
                transition={{ 
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <motion.div
                className="relative w-full h-full rounded-2xl overflow-hidden border-4 border-primary/30 shadow-2xl"
                whileHover={{ scale: 1.05, rotate: 1 }}
                transition={{ duration: 0.4, type: "spring", stiffness: 300 }}
              >
                <img 
                  src={suhanaPic} 
                  alt="Suhana Kousar" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent"></div>
              </motion.div>
              
              {/* Floating tech badges */}
              <motion.div 
                className="absolute -top-6 -left-6 px-4 py-2 bg-background/80 backdrop-blur-md rounded-lg border border-gray-700 shadow-lg z-10"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 1 }}
              >
                <div className="flex items-center space-x-2">
                  <i className="fab fa-python text-blue-400"></i>
                  <span className="text-sm font-medium">Python</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute -bottom-5 -right-4 px-4 py-2 bg-background/80 backdrop-blur-md rounded-lg border border-gray-700 shadow-lg z-10"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 1.5 }}
              >
                <div className="flex items-center space-x-2">
                  <i className="fas fa-brain text-purple-400"></i>
                  <span className="text-sm font-medium">AI/ML</span>
                </div>
              </motion.div>
              
              <motion.div 
                className="absolute top-1/2 -right-10 px-4 py-2 bg-background/80 backdrop-blur-md rounded-lg border border-gray-700 shadow-lg z-10"
                animate={{ y: [0, -10, 0] }}
                transition={{ repeat: Infinity, duration: 2, delay: 2 }}
              >
                <div className="flex items-center space-x-2">
                  <i className="fab fa-react text-cyan-400"></i>
                  <span className="text-sm font-medium">React</span>
                </div>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 text-center">
        <motion.a 
          href="#about" 
          className="text-foreground/70 hover:text-primary transition-colors inline-flex flex-col items-center"
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <span className="text-sm mb-2">Scroll Down</span>
          <i className="fas fa-chevron-down"></i>
        </motion.a>
      </div>
    </section>
  );
};

export default Hero;
