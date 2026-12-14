import React, { useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';
import { Mail, MapPin, Copy, Check } from 'lucide-react';

export const Contact = () => {
  const [copied, setCopied] = useState(false);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('narinaramsetty@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" ref={ref} className="section-padding min-h-screen flex items-center bg-brand-bg dark:bg-gray-950 transition-colors duration-300">
      <div className="container-custom">
        
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="mb-4">GET IN TOUCH</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary dark:text-gray-100 mb-4">
            Let's Work Together
          </h2>
          <p className="text-base sm:text-lg text-text-secondary dark:text-gray-400 leading-relaxed">
            I'm currently available for freelance work and full-time opportunities. 
            Feel free to reach out if you'd like to collaborate!
          </p>
        </motion.div>

        {/* Contact Cards */}
        <div className="max-w-2xl mx-auto space-y-6 mb-12">
          {/* Email */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <GlassCard className="p-6 dark:bg-gray-800/50 dark:border-gray-700">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-accent-soft dark:bg-accent/20 flex items-center justify-center text-accent">
                    <Mail className="w-6 h-6" />
                  </div>
                  <div>
                    <div className="eyebrow mb-1">Email</div>
                    <a 
                      href="mailto:narinaramsetty@gmail.com" 
                      className="text-lg font-semibold text-text-primary dark:text-gray-100 hover:text-accent transition-colors"
                    >
                      narinaramsetty@gmail.com
                    </a>
                  </div>
                </div>
                
                <button
                  onClick={handleCopyEmail}
                  className="p-2.5 rounded-lg bg-accent-soft dark:bg-accent/20 text-accent hover:bg-accent hover:text-white transition-all"
                  aria-label="Copy email"
                >
                  {copied ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    <Copy className="w-5 h-5" />
                  )}
                </button>
              </div>
            </GlassCard>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <GlassCard className="p-6 dark:bg-gray-800/50 dark:border-gray-700">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-accent-soft dark:bg-accent/20 flex items-center justify-center text-accent">
                  <MapPin className="w-6 h-6" />
                </div>
                <div>
                  <div className="eyebrow mb-1">Location</div>
                  <div className="text-lg font-semibold text-text-primary dark:text-gray-100">
                    India
                  </div>
                </div>
              </div>
            </GlassCard>
          </motion.div>
        </div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <div className="eyebrow mb-4">FIND ME ON</div>
          <div className="flex justify-center gap-6">
            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/narendra-naramsetty-169476338"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-xl glass-card dark:bg-gray-800/50 dark:border-gray-700 hover:bg-accent-soft dark:hover:bg-accent/20 hover:border-accent transition-all group"
              aria-label="LinkedIn"
            >
              <span className="text-sm font-semibold text-text-primary dark:text-gray-100 group-hover:text-accent transition-colors">
                LinkedIn
              </span>
              <span className="text-3xl group-hover:scale-110 transition-transform">💼</span>
            </a>
            
            {/* GitHub */}
            <a
              href="https://github.com/NarendraNaramsetty"
              target="_blank"
              rel="noopener noreferrer"
              className="flex flex-col items-center gap-3 p-6 rounded-xl glass-card dark:bg-gray-800/50 dark:border-gray-700 hover:bg-accent-soft dark:hover:bg-accent/20 hover:border-accent transition-all group"
              aria-label="GitHub"
            >
              <span className="text-sm font-semibold text-text-primary dark:text-gray-100 group-hover:text-accent transition-colors">
                GitHub
              </span>
              <span className="text-3xl group-hover:scale-110 transition-transform">💻</span>
            </a>
          </div>
        </motion.div>

        {/* Footer Note */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="text-center mt-12 pt-8 border-t border-brand-border dark:border-gray-800"
        >
          <p className="text-sm text-text-secondary dark:text-gray-400">
            © {new Date().getFullYear()} Narendra Naramsetty. Built with React + Vite.
          </p>
        </motion.div>
      </div>
    </section>
  );
};
