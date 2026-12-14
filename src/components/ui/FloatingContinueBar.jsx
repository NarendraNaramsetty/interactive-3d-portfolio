import React from 'react';
import { motion } from 'framer-motion';
import { usePortfolioStore } from '../../store/usePortfolioStore';
import { ChevronRight, ArrowUp } from 'lucide-react';

const sectionSequence = [
  { id: 'hero', target: 'about', label: 'Story' },
  { id: 'about', target: 'timeline', label: 'Internships' },
  { id: 'timeline', target: 'skills', label: 'Skills' },
  { id: 'skills', target: 'contact', label: 'Contact' },
  { id: 'contact', target: 'hero', label: 'Top' },
];

export const FloatingContinueBar = () => {
  const { activeSection, setActiveSection } = usePortfolioStore();

  const currentConfig = sectionSequence.find(s => s.id === activeSection) || sectionSequence[0];
  const currentIndex = sectionSequence.findIndex(s => s.id === activeSection);
  const isLastSection = activeSection === 'contact';

  const handleContinueClick = () => {
    setActiveSection(currentConfig.target);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 300, damping: 24 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-40 flex items-center space-x-3 glass-panel px-4 py-2.5 rounded-full shadow-soft-lg"
    >
      {/* Page indicator */}
      <span className="text-xs font-mono font-semibold text-text-secondary">
        {String(currentIndex + 1).padStart(2, '0')} / {String(sectionSequence.length).padStart(2, '0')}
      </span>

      {/* Continue button */}
      <motion.button
        onClick={handleContinueClick}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="group flex items-center space-x-2 px-4 py-2 rounded-full bg-accent text-white font-semibold text-sm shadow-soft-md hover:shadow-soft-lg hover:bg-accent-hover transition-all duration-300"
        aria-label={`Continue to ${currentConfig.label}`}
      >
        <span>{currentConfig.label}</span>
        {isLastSection ? (
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" />
        ) : (
          <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
        )}
      </motion.button>
    </motion.div>
  );
};

export default FloatingContinueBar;
