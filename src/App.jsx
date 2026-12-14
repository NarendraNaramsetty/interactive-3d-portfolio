import React, { useEffect } from 'react';
import { usePortfolioStore } from './store/usePortfolioStore';
import { Navbar } from './components/layout/Navbar';
import { Hero } from './components/sections/Hero';
import { About } from './components/sections/About';
import { Internships } from './components/sections/Internships';
import { Skills } from './components/sections/Skills';
import { Contact } from './components/sections/Contact';
import { motion } from 'framer-motion';

// Section Divider Component
const SectionDivider = ({ index }) => {
  return (
    <div className="relative h-32 flex items-center justify-center overflow-hidden">
      {/* Gradient fade */}
      <div className="absolute inset-0 bg-gradient-to-b from-brand-bg via-transparent to-brand-bg" />
      
      {/* Animated line */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.8, ease: "easeInOut" }}
        className="relative w-full max-w-xs h-px bg-gradient-to-r from-transparent via-accent to-transparent"
      />
      
      {/* Page number indicator */}
      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="absolute flex items-center justify-center w-10 h-10 rounded-full bg-brand-surface border-2 border-accent/20 shadow-soft dark:shadow-soft-md"
      >
        <span className="text-xs font-bold text-accent">0{index}</span>
      </motion.div>
      
      {/* Decorative dots */}
      <div className="absolute left-1/2 -translate-x-1/2 flex gap-2">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 0.5 + (i * 0.1) }}
            className="w-1.5 h-1.5 rounded-full bg-accent/30"
          />
        ))}
      </div>
    </div>
  );
};

function App() {
  const { setScrollPercent, isDarkMode } = usePortfolioStore();

  // Initialize dark mode on mount
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // Track scroll position
  useEffect(() => {
    const handleScroll = () => {
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const scrollPos = window.scrollY;
      const percent = docHeight > 0 ? (scrollPos / docHeight) * 100 : 0;
      setScrollPercent(percent);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [setScrollPercent]);

  return (
    <div className="min-h-screen bg-brand-bg">
      <Navbar />

      <main className="relative">
        {/* All sections with dividers */}
        <Hero />
        
        <SectionDivider index={1} />
        <About />
        
        <SectionDivider index={2} />
        <Internships />
        
        <SectionDivider index={3} />
        <Skills />
        
        <SectionDivider index={4} />
        <Contact />
      </main>
    </div>
  );
}

export default App;
