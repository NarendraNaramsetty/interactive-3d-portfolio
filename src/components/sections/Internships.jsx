import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { ArrowRight, Briefcase } from 'lucide-react';
import { internships } from '../../data/portfolio';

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

const slideInLeft = {
  hidden: { opacity: 0, x: -60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

const slideInRight = {
  hidden: { opacity: 0, x: 60 },
  visible: { 
    opacity: 1, 
    x: 0,
    transition: {
      duration: 0.6,
      ease: [0.22, 1, 0.36, 1]
    }
  }
};

export const Internships = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="internships" ref={ref} className="section-padding min-h-screen flex items-center bg-brand-bg dark:bg-gray-950 transition-colors duration-300">
      <div className="container-custom">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="mb-4">EXPERIENCE</Badge>
          <motion.h2 
            className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary dark:text-gray-100 mb-4"
            variants={fadeInUp}
          >
            My Internships
          </motion.h2>
          <motion.p 
            className="text-base sm:text-lg text-text-secondary dark:text-gray-400 leading-relaxed"
            variants={fadeInUp}
          >
            Career Journey & Growth Track: professional internship roles focused on training 
            machine learning structures and deploying secure full-stack applications.
          </motion.p>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {internships.map((internship, index) => (
            <motion.div
              key={internship.id}
              initial="hidden"
              animate={isInView ? "visible" : "hidden"}
              variants={index % 2 === 0 ? slideInLeft : slideInRight}
              transition={{ delay: index * 0.2 }}
              whileHover={{ 
                scale: 1.02,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
            >
              <GlassCard className="p-8 cursor-pointer group dark:bg-gray-800/50 dark:border-gray-700">
                {/* Header Row */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3 flex-wrap">
                    <Badge variant={internship.badge.variant}>
                      {internship.badge.text}
                    </Badge>
                    {internship.isCurrent && (
                      <motion.div
                        className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 text-emerald-600 dark:text-emerald-400 text-xs font-medium"
                        animate={{ scale: [1, 1.05, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                        </span>
                        <span>Current</span>
                      </motion.div>
                    )}
                  </div>
                  <span className="text-sm text-text-secondary dark:text-gray-400 font-mono">
                    {internship.dateRange}
                  </span>
                </div>

                {/* Company and Role */}
                <div className="mb-4">
                  <div className="flex items-baseline gap-3 mb-2 flex-wrap">
                    <motion.h3 
                      className="text-2xl font-bold text-text-primary dark:text-gray-100 group-hover:text-accent transition-colors"
                      whileHover={{ x: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                    >
                      {internship.company}
                    </motion.h3>
                    {internship.stipend && (
                      <motion.span 
                        className="px-3 py-1 rounded-full bg-accent-soft dark:bg-accent/20 text-accent text-xs font-semibold"
                        whileHover={{ scale: 1.1 }}
                      >
                        Paid ({internship.stipend})
                      </motion.span>
                    )}
                  </div>
                  <div className="flex items-center gap-2 text-accent font-medium">
                    <Briefcase className="w-4 h-4" />
                    <span>{internship.role}</span>
                  </div>
                </div>

                {/* Description */}
                <p className="text-text-secondary dark:text-gray-400 leading-relaxed mb-6">
                  {internship.description}
                </p>

                {/* Technologies */}
                <div className="border-t border-brand-border dark:border-gray-700 pt-4">
                  <div className="eyebrow mb-3">Technologies</div>
                  <div className="flex flex-wrap gap-2">
                    {internship.technologies.map((tech, techIndex) => (
                      <motion.span
                        key={tech}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
                        transition={{ delay: (index * 0.2) + (techIndex * 0.05) }}
                        whileHover={{ 
                          scale: 1.1,
                          backgroundColor: 'var(--color-accent-soft)',
                          borderColor: 'var(--color-accent)',
                          transition: { duration: 0.2 }
                        }}
                        className="px-3 py-1.5 rounded-lg bg-brand-bg dark:bg-gray-900/50 text-text-secondary dark:text-gray-400 text-sm font-medium border border-brand-border dark:border-gray-700 cursor-pointer"
                      >
                        {tech}
                      </motion.span>
                    ))}
                  </div>
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
