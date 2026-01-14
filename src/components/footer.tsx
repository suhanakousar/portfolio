import { motion } from 'framer-motion';
import { Link } from 'wouter';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background py-10 border-t border-gray-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div 
            className="mb-6 md:mb-0"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link 
              href="#hero"
              className="flex items-center space-x-2"
            >
              <div className="relative">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-50"></div>
                <div className="relative bg-background px-3 py-1.5 rounded-lg border border-gray-700">
                  <span className="text-xl font-mono font-bold tracking-tight">Suhana <span className="text-primary">Kousar</span></span>
                </div>
              </div>
            </Link>
            <p className="mt-4 text-sm text-gray-400">Software Engineer & AI Undergraduate | Building innovative solutions</p>
          </motion.div>
          
          <motion.div 
            className="flex flex-col items-center md:items-end"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="flex space-x-4 mb-4">
              <motion.a 
                href="https://github.com/suhanakousar" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                whileHover={{ y: -3, scale: 1.1, color: "hsl(var(--primary))" }}
              >
                <i className="fab fa-github text-lg"></i>
              </motion.a>
              <motion.a 
                href="https://linkedin.com/in/suhanakousar" 
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-primary transition-colors"
                whileHover={{ y: -3, scale: 1.1, color: "hsl(var(--primary))" }}
              >
                <i className="fab fa-linkedin-in text-lg"></i>
              </motion.a>
              <motion.a 
                href="mailto:suhanakousar2005@gmail.com" 
                className="text-gray-400 hover:text-primary transition-colors"
                whileHover={{ y: -3, scale: 1.1, color: "hsl(var(--primary))" }}
              >
                <i className="fas fa-envelope text-lg"></i>
              </motion.a>
            </div>
            <p className="text-sm text-gray-500">&copy; {new Date().getFullYear()} Suhana Kousar. All rights reserved.</p>
          </motion.div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
