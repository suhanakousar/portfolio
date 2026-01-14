import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { useTheme } from '@/lib/theme';

const GlassNavbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [location] = useLocation();
  const { theme, toggleTheme } = useTheme();

  const navLinks = [
    { name: 'Home', path: '/', icon: 'fas fa-home' },
    { name: 'About', path: '#about', icon: 'fas fa-user' },
    { name: 'Projects', path: '#projects', icon: 'fas fa-laptop-code' },
    { name: 'Resume', path: '#resume', icon: 'fas fa-file-alt' },
    { name: 'Contact', path: '#contact', icon: 'fas fa-envelope' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const offset = window.scrollY;
      setIsScrolled(offset > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking a link
  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  const navbarVariants = {
    initial: { opacity: 0, y: -20 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  const mobileMenuVariants = {
    closed: { opacity: 0, x: '100%', transition: { duration: 0.3 } },
    open: { opacity: 1, x: 0, transition: { duration: 0.3 } },
  };

  const linkVariants = {
    initial: { opacity: 0, y: 10 },
    animate: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.5, delay: i * 0.1 }
    }),
    hover: { scale: 1.05, color: '#6C63FF' },
  };

  return (
    <>
      <motion.nav
        className={`fixed top-0 left-0 right-0 z-50 py-4 px-8 ${
          isScrolled 
            ? 'bg-background/80 backdrop-blur-lg backdrop-saturate-150 border-b border-gray-800/50 shadow-xl' 
            : 'bg-transparent'
        } transition-all duration-300`}
        variants={navbarVariants}
        initial="initial"
        animate="animate"
      >
        <div className="container mx-auto">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <motion.div 
              className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary to-purple-500"
              whileHover={{ scale: 1.05 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              PortXFolio
            </motion.div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  custom={index}
                  variants={linkVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                >
                  <Link 
                    href={link.path}
                    className={`flex items-center space-x-2 ${
                      (location === link.path || (location === '/' && link.path === '/')) 
                        ? 'text-primary font-medium' 
                        : 'text-foreground/80 hover:text-primary'
                    } transition-colors`}
                  >
                    <i className={link.icon} />
                    <span>{link.name}</span>
                  </Link>
                </motion.div>
              ))}

              {/* Theme toggle */}
              <motion.button
                className="p-2 rounded-full bg-gray-800/50 hover:bg-primary/20 text-foreground/80 hover:text-primary transition-colors"
                whileHover={{ scale: 1.1, rotate: 180 }}
                transition={{ type: 'spring', stiffness: 300 }}
                onClick={toggleTheme}
              >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`} />
              </motion.button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <motion.button
                className="p-2 rounded-md bg-gray-800/50 text-foreground"
                whileTap={{ scale: 0.95 }}
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </motion.button>
            </div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-background/90 backdrop-blur-lg pt-24 px-6"
            variants={mobileMenuVariants}
            initial="closed"
            animate="open"
            exit="closed"
          >
            <div className="flex flex-col space-y-6">
              {navLinks.map((link, index) => (
                <motion.div
                  key={link.name}
                  custom={index}
                  variants={linkVariants}
                  initial="initial"
                  animate="animate"
                  whileHover="hover"
                >
                  <Link 
                    href={link.path}
                    className={`flex items-center space-x-4 text-xl py-3 px-4 rounded-lg ${
                      (location === link.path || (location === '/' && link.path === '/')) 
                        ? 'bg-primary/20 text-primary font-medium' 
                        : 'text-foreground hover:bg-gray-800/50'
                    } transition-colors`}
                    onClick={handleLinkClick}
                  >
                    <i className={`${link.icon} w-6`} />
                    <span>{link.name}</span>
                  </Link>
                </motion.div>
              ))}

              {/* Theme toggle in mobile menu */}
              <motion.button
                className="flex items-center space-x-4 text-xl py-3 px-4 rounded-lg text-foreground hover:bg-gray-800/50 transition-colors"
                onClick={toggleTheme}
                variants={linkVariants}
                custom={navLinks.length}
                initial="initial"
                animate="animate"
              >
                <i className={`fas ${theme === 'dark' ? 'fa-sun' : 'fa-moon'} w-6`} />
                <span>{theme === 'dark' ? 'Light Mode' : 'Dark Mode'}</span>
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default GlassNavbar;