import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import DarkModeToggle from '../ui/DarkModeToggle';

export const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      // Detect which section is in view
      const sections = ['hero', 'about', 'internships', 'skills', 'contact'];
      const scrollPos = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPos >= offsetTop && scrollPos < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'Story' },
    { id: 'internships', label: 'Experience' },
    { id: 'skills', label: 'Skills' },
  ];

  const scrollToSection = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-brand-surface/80 dark:bg-gray-900/80 backdrop-blur-md border-b border-brand-border dark:border-gray-800 shadow-soft'
            : 'bg-transparent'
        }`}
      >
        <div className="container-custom py-4 flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('hero')}
            className="flex items-center font-display font-bold text-lg text-text-primary dark:text-gray-100 hover:text-accent transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 rounded-md px-2 py-1"
            aria-label="Go to home"
          >
            <span>N</span>
            <span className="text-accent">N</span>
          </button>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-1 glass-panel dark:bg-gray-800/80 dark:border-gray-700 px-2 py-2 rounded-full">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-5 py-2 rounded-full text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 ${
                  activeSection === item.id ? 'text-text-primary dark:text-gray-100' : 'text-text-secondary dark:text-gray-400 hover:text-text-primary dark:hover:text-gray-200'
                }`}
                aria-label={`Navigate to ${item.label}`}
                aria-current={activeSection === item.id ? 'page' : undefined}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-accent-soft dark:bg-accent/20 rounded-full"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </button>
            ))}
          </div>

          {/* Desktop Contact CTA */}
          <div className="hidden md:flex items-center space-x-4">
            <DarkModeToggle />
            <button
              onClick={() => scrollToSection('contact')}
              className="group flex items-center space-x-2 text-sm font-semibold px-5 py-2 border border-accent/20 rounded-full bg-accent-soft text-accent hover:bg-accent hover:text-white hover:border-accent transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
              aria-label="Get in touch"
            >
              <span>Get in Touch</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-xl border border-brand-border dark:border-gray-700 bg-brand-surface dark:bg-gray-800 text-text-secondary dark:text-gray-400 hover:text-text-primary dark:hover:text-gray-200 hover:bg-brand-bg dark:hover:bg-gray-700 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-40 bg-black/20 backdrop-blur-sm md:hidden"
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: -20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 24 }}
              className="fixed top-20 right-6 z-50 w-[calc(100vw-3rem)] max-w-sm bg-brand-surface/95 dark:bg-gray-900/95 backdrop-blur-xl border border-brand-border dark:border-gray-700 shadow-soft-xl rounded-2xl p-6 md:hidden"
            >
              {/* Dark Mode Toggle */}
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-brand-border dark:border-gray-800">
                <span className="text-sm font-medium text-text-secondary dark:text-gray-400">Dark Mode</span>
                <DarkModeToggle />
              </div>

              {/* Navigation Links */}
              <div className="flex flex-col space-y-2">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between p-3 rounded-xl transition-all duration-300 w-full text-left group ${
                        isActive
                          ? 'bg-accent-soft text-accent'
                          : 'text-text-secondary hover:text-text-primary hover:bg-brand-bg'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span className="text-sm font-semibold">{item.label}</span>
                      {isActive && (
                        <motion.div
                          layoutId="activeDot"
                          className="w-2 h-2 rounded-full bg-accent"
                          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        />
                      )}
                    </button>
                  );
                })}
              </div>

              {/* CTA Footer */}
              <button
                onClick={() => scrollToSection('contact')}
                className="w-full flex items-center justify-center space-x-2 p-3 rounded-xl bg-accent text-white text-sm font-semibold hover:bg-accent-hover transition-all duration-300 shadow-soft-md hover:shadow-soft-lg focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2 mt-4"
              >
                <span>Get in Touch</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
