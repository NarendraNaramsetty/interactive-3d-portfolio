import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { Button } from '../ui/Button';
import narendraImage from '../../assets/narendra.jpg';

// Animation variants
const fadeInUp = {
  hidden: { opacity: 0, y: 60 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { 
    opacity: 1, 
    scale: 1,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export const Hero = () => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section id="hero" className="section-padding min-h-[calc(100vh-5rem)] flex items-center relative overflow-hidden pt-20 bg-brand-bg dark:bg-gray-950 transition-colors duration-300">
      {/* Animated gradient background */}
      <motion.div 
        className="absolute inset-0 bg-gradient-to-br from-accent/5 via-transparent to-accent/5 dark:from-accent/10 dark:via-transparent dark:to-accent/10 -z-10"
        animate={{
          backgroundPosition: ['0% 0%', '100% 100%'],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          repeatType: 'reverse'
        }}
      />
      
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          
          {/* Left: Text Content with staggered animations */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-8 z-10"
          >
            {/* Greeting */}
            <motion.div variants={fadeInUp} className="space-y-4">
              <motion.p 
                className="text-text-secondary dark:text-gray-400 font-normal text-2xl sm:text-3xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                Hi, I'm
              </motion.p>
              
              <motion.h1 
                className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gradient-accent leading-tight"
                style={{ letterSpacing: '-0.01em', lineHeight: '1.1' }}
              >
                Narendra Naramsetty
              </motion.h1>
            </motion.div>

            {/* Description */}
            <motion.p 
              variants={fadeInUp}
              className="text-lg sm:text-xl text-text-secondary dark:text-gray-400 leading-relaxed max-w-2xl"
            >
              Software Developer with hands-on experience in Full Stack Development and AI. 
              Built enterprise HR, Expense & Facility Management modules at ZDotApps. 
              Specializing in Django, React.js, Python, Machine Learning, and GenAI technologies.
            </motion.p>

            {/* Three Key Areas with hover effects */}
            <motion.div 
              variants={staggerContainer}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4"
            >
              {[
                {
                  emoji: '🤖',
                  title: 'AI Integration',
                  description: 'Semantic search, speech recognition, and LLM workflows'
                },
                {
                  emoji: '⚡',
                  title: 'Full-Stack Core',
                  description: 'Modern React frontends with secure Django REST APIs'
                },
                {
                  emoji: '🗄️',
                  title: 'Systems & DBs',
                  description: 'Relational databases and clean architecture patterns'
                }
              ].map((item, index) => (
                <motion.div
                  key={index}
                  variants={scaleIn}
                  whileHover={{ 
                    y: -8, 
                    scale: 1.03,
                    transition: { type: "spring", stiffness: 300, damping: 20 }
                  }}
                  className="glass-card dark:bg-gray-800/50 dark:border-gray-700 p-6 space-y-3 cursor-pointer group"
                >
                  <motion.div 
                    className="w-12 h-12 rounded-xl bg-accent-soft dark:bg-accent/20 flex items-center justify-center group-hover:bg-accent transition-colors"
                    whileHover={{ rotate: [0, -10, 10, 0] }}
                    transition={{ duration: 0.5 }}
                  >
                    <span className="text-2xl">{item.emoji}</span>
                  </motion.div>
                  <h3 className="font-semibold text-text-primary dark:text-gray-100 group-hover:text-accent transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary dark:text-gray-400 leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              ))}
            </motion.div>

            {/* CTA Buttons with hover animations */}
            <motion.div 
              variants={fadeInUp}
              className="flex flex-col sm:flex-row gap-4"
            >
              <motion.a
                href="https://ai-interview-platform-2026-tau.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="primary" className="w-full sm:w-auto group relative overflow-hidden">
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                  <Sparkles className="w-4 h-4 mr-2" />
                  <span>Launch AI Platform</span>
                  <ArrowUpRight className="w-4 h-4 ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </Button>
              </motion.a>
              
              <motion.button
                onClick={() => {
                  const contactSection = document.getElementById('contact');
                  if (contactSection) {
                    const offset = 80;
                    const elementPosition = contactSection.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - offset;
                    window.scrollTo({
                      top: offsetPosition,
                      behavior: 'smooth'
                    });
                  }
                }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Button variant="secondary" className="w-full sm:w-auto">
                  Contact Me
                </Button>
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Right: Photo with parallax and reveal animation */}
          <motion.div
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ y, opacity }}
            className="relative"
          >
            <motion.div
              whileHover={{ scale: 1.02 }}
              transition={{ type: "spring", stiffness: 300, damping: 20 }}
              className="relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-brand-border dark:border-gray-700 bg-brand-surface dark:bg-gray-800 shadow-soft-xl max-w-md mx-auto group"
            >
              {/* Image with zoom on hover */}
              <motion.img
                src={narendraImage}
                alt="Narendra Naramsetty - Full Stack & AI Developer"
                className="w-full h-full object-cover object-center"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.4 }}
              />
              
              {/* Gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent pointer-events-none" />
              
              {/* Animated shine effect */}
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: '-100%', skewX: -20 }}
                animate={{ x: '200%' }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  repeatDelay: 5,
                  ease: "easeInOut"
                }}
              />
            </motion.div>
            
            {/* Floating badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1, duration: 0.5 }}
              className="absolute -bottom-4 left-1/2 -translate-x-1/2 z-10"
            >
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="glass-card dark:bg-gray-800/90 dark:border-gray-700 px-6 py-3 rounded-full shadow-soft-lg"
              >
                <div className="flex items-center gap-2">
                  <motion.span 
                    className="relative flex h-3 w-3"
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                  </motion.span>
                  <span className="text-sm font-semibold text-text-primary dark:text-gray-100">Available for work</span>
                </div>
              </motion.div>
            </motion.div>
            
            {/* Subtle background gradient blob */}
            <motion.div 
              className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl blur-3xl -z-10"
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.5, 0.8, 0.5]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};
