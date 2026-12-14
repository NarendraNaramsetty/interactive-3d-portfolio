import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { aboutContent, aboutCards } from '../../data/portfolio';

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
      staggerChildren: 0.2,
      delayChildren: 0.1
    }
  }
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.8, y: 30 },
  visible: { 
    opacity: 1, 
    scale: 1,
    y: 0,
    transition: {
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export const About = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-padding min-h-screen flex items-center bg-brand-bg dark:bg-gray-950 transition-colors duration-300">
      <div className="container-custom">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="mb-4">{aboutContent.eyebrow}</Badge>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary dark:text-gray-100 mb-6 leading-tight"
            variants={fadeInUp}
          >
            {aboutContent.title}
          </motion.h2>
          
          <motion.div 
            className="space-y-4 text-base sm:text-lg text-text-secondary dark:text-gray-400 leading-relaxed"
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
          >
            {aboutContent.paragraphs.map((paragraph, index) => (
              <motion.p 
                key={index}
                variants={fadeInUp}
              >
                {paragraph}
              </motion.p>
            ))}
          </motion.div>
        </motion.div>

        {/* Cards Grid with scroll animation */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {aboutCards.map((card, index) => {
            const IconComponent = card.icon;
            return (
              <motion.div
                key={card.id}
                variants={scaleIn}
                whileHover={{ 
                  y: -8,
                  scale: 1.02,
                  transition: { type: "spring", stiffness: 300, damping: 20 }
                }}
              >
                <GlassCard className="p-8 h-full cursor-pointer group dark:bg-gray-800/50 dark:border-gray-700">
                  <div className="flex flex-col h-full">
                    <motion.div 
                      className="w-14 h-14 rounded-xl bg-accent-soft dark:bg-accent/20 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all"
                      whileHover={{ 
                        rotate: [0, -10, 10, -10, 0],
                        scale: 1.1
                      }}
                      transition={{ duration: 0.5 }}
                    >
                      <IconComponent className="w-7 h-7" />
                    </motion.div>
                    <h3 className="text-xl font-bold text-text-primary dark:text-gray-100 mb-3 group-hover:text-accent transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-text-secondary dark:text-gray-400 leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                </GlassCard>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};
