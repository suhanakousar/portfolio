import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { useTheme } from '@/lib/theme';

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();

  // Handle scroll event to change navbar style
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };
  
  return (
    <motion.nav 
      className={`fixed top-0 w-full z-40 ${isScrolled ? 'bg-background/90 backdrop-blur-md border-b border-gray-800' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="#hero">
          <a className="flex items-center space-x-2">
            <div className="relative">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-secondary rounded-lg blur opacity-75 group-hover:opacity-100 transition"></div>
              <div className="relative bg-background px-3 py-1.5 rounded-lg border border-gray-700">
                <span className="text-xl font-mono font-bold tracking-tight">Dev<span className="text-primary">Forge</span></span>
              </div>
            </div>
          </a>
        </Link>
        
        {/* Mobile menu button */}
        <button 
          className="md:hidden flex items-center text-foreground focus:outline-none"
          onClick={toggleMobileMenu}
          aria-label="Toggle mobile menu"
        >
          <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
        </button>
        
        {/* Desktop menu */}
        <div className="hidden md:flex items-center space-x-8">
          <a href="#about" className="nav-link relative text-foreground hover:text-primary transition-colors px-2 group">
            <span className="relative z-10">About</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#projects" className="nav-link relative text-foreground hover:text-primary transition-colors px-2 group">
            <span className="relative z-10">Projects</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#resume" className="nav-link relative text-foreground hover:text-primary transition-colors px-2 group">
            <span className="relative z-10">Resume</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <a href="#contact" className="nav-link relative text-foreground hover:text-primary transition-colors px-2 group">
            <span className="relative z-10">Contact</span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
          </a>
          <button 
            onClick={toggleTheme}
            className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <i className="fas fa-moon text-yellow-200"></i>
            ) : (
              <i className="fas fa-sun text-orange-400"></i>
            )}
          </button>
        </div>
      </div>
      
      {/* Mobile menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            className="md:hidden bg-background/95 backdrop-blur-md border-b border-gray-800"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <div className="px-4 py-4 space-y-4">
              <a href="#about" className="block text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>About</a>
              <a href="#projects" className="block text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Projects</a>
              <a href="#resume" className="block text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Resume</a>
              <a href="#contact" className="block text-foreground hover:text-primary transition-colors" onClick={() => setMobileMenuOpen(false)}>Contact</a>
              <div className="flex items-center justify-between pt-4 border-t border-gray-800">
                <span className="text-sm text-muted-foreground">Switch Theme</span>
                <button 
                  onClick={toggleTheme}
                  className="p-2 rounded-full bg-gray-800 hover:bg-gray-700 transition-colors"
                  aria-label="Toggle theme"
                >
                  {theme === 'dark' ? (
                    <i className="fas fa-moon text-yellow-200"></i>
                  ) : (
                    <i className="fas fa-sun text-orange-400"></i>
                  )}
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
};

export default Navbar;
