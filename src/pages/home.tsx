import React, { useEffect } from 'react';
import Hero from '../components/hero';
import About from '../components/about';
import Projects from '../components/projects';
import Resume from '../components/resume';
import Contact from '../components/contact';
import Footer from '../components/footer';
import { motion, AnimatePresence } from 'framer-motion';
import ParticleBackground from '../components/particle-background';
import AnimatedGradientBackground from '../components/animated-gradient-background';
import GlassNavbar from '../components/glass-navbar';
import ParallaxScrollContainer, { ParallaxLayer } from '../components/parallax-scroll-container';
import MorphingDivider from '../components/morphing-divider';
import MaskedText from '../components/masked-text';
import GlassCard from '../components/glass-card';
import { useIsMobile } from '../hooks/use-mobile';


// Section heading with text masking effect
const SectionHeading = ({ title, subtitle }: { title: string; subtitle?: string }) => (
  <div className="mb-10 text-center">
    <MaskedText
      as="h2"
      className="text-4xl sm:text-5xl font-bold mb-4"
      gradientColors={['hsl(var(--primary))', 'hsl(var(--secondary))']}
      direction="left-to-right"
      duration={1.5}
    >
      {title}
    </MaskedText>
    
    {subtitle && (
      <MaskedText
        as="p"
        className="text-lg text-muted-foreground"
        gradientColors={['hsl(var(--muted-foreground))', 'hsl(var(--foreground))']}
        direction="right-to-left"
        delay={0.2}
        duration={1.2}
      >
        {subtitle}
      </MaskedText>
    )}
  </div>
);

const Home: React.FC = () => {
  const isMobile = useIsMobile();
  
  useEffect(() => {
    // Load Font Awesome
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';
    document.head.appendChild(link);
    
    // Add smooth scrolling to the whole page
    document.documentElement.style.scrollBehavior = 'smooth';
    
    return () => {
      // Clean up when component unmounts
      document.head.removeChild(link);
      document.documentElement.style.scrollBehavior = '';
    };
  }, []);
  
  return (
    <AnimatePresence>
      <motion.div
        className="relative min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.5 }}
      >
        {/* Visual effects layers - fixed backgrounds */}
        <div className="fixed inset-0 z-0">
          <AnimatedGradientBackground />
        </div>
        <div className="fixed inset-0 z-10">
          <ParticleBackground />
        </div>
        
        {/* Modern glassmorphism navbar - fixed at top */}
        <div className="sticky top-0 z-50">
          <GlassNavbar />
        </div>
        
        {/* Regular content sections - for SEO and base structure */}
        <div className="relative z-20">
          {/* Hero section */}
          <section id="hero" className="relative">
            <Hero />
            {/* Wave divider at the bottom */}
            <div className="absolute bottom-0 left-0 w-full">
              <MorphingDivider 
                variant="wave" 
                height={120} 
                primaryColor="hsl(var(--primary) / 0.3)" 
                secondaryColor="hsl(var(--primary) / 0.1)" 
              />
            </div>
          </section>
          
          {/* About section */}
          <section id="about" className="relative pt-20">
            <About />
            {/* Blob divider at the bottom */}
            <div className="absolute bottom-0 left-0 w-full">
              <MorphingDivider 
                variant="blob" 
                height={150}
                primaryColor="hsl(var(--secondary) / 0.3)" 
                secondaryColor="hsl(var(--secondary) / 0.1)" 
              />
            </div>
          </section>
          
          {/* Projects section */}
          <section id="projects" className="relative pt-20">
            <Projects />
            {/* Triangle divider at the bottom */}
            <div className="absolute bottom-0 left-0 w-full">
              <MorphingDivider 
                variant="triangle" 
                height={100}
                primaryColor="hsl(var(--primary) / 0.2)" 
                secondaryColor="hsl(var(--accent) / 0.2)" 
              />
            </div>
          </section>
          
          {/* Resume section */}
          <section id="resume" className="relative pt-20">
            <Resume />
            
            {/* Curve divider at the bottom */}
            <div className="absolute bottom-0 left-0 w-full">
              <MorphingDivider 
                variant="curve" 
                height={80}
                primaryColor="hsl(var(--secondary) / 0.3)" 
                secondaryColor="hsl(var(--accent) / 0.1)" 
              />
            </div>
          </section>
          
          {/* Contact section */}
          <section id="contact" className="relative pt-20">
            <Contact />
          </section>
          
          {/* Footer */}
          <Footer />
        </div>
        
        
        {/* Parallax overlay - purely visual effects */}
        <ParallaxScrollContainer className="pointer-events-none z-30">
          {/* Decorative parallax elements for each section */}
          <ParallaxLayer speed={0.2} className="h-screen">
            {/* Hero parallax elements */}
            <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 rounded-full blur-xl"></div>
          </ParallaxLayer>
          
          <ParallaxLayer speed={-0.3} className="h-screen mt-screen">
            {/* About parallax elements */}
            <div className="absolute top-1/2 right-1/3 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
          </ParallaxLayer>
          
          <ParallaxLayer speed={0.4} className="h-screen mt-[200vh]">
            {/* Projects parallax elements */}
            <div className="absolute bottom-1/4 left-1/3 w-80 h-80 bg-accent/10 rounded-full blur-2xl"></div>
          </ParallaxLayer>
          
          <ParallaxLayer speed={-0.2} className="h-screen mt-[300vh]">
            {/* Resume parallax elements */}
            <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary/10 rounded-full blur-xl"></div>
          </ParallaxLayer>
          
          <ParallaxLayer speed={0.3} className="h-screen mt-[400vh]">
            {/* Contact parallax elements */}
            <div className="absolute bottom-1/3 left-1/4 w-48 h-48 bg-secondary/10 rounded-full blur-xl"></div>
          </ParallaxLayer>
        </ParallaxScrollContainer>
      </motion.div>
    </AnimatePresence>
  );
};

export default Home;
