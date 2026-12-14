import React from 'react';
import { motion } from 'framer-motion';
import narendraImage from '../../assets/narendra.jpg';

export const ProfileCard = () => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="relative w-full max-w-md mx-auto"
    >
      {/* Subtle gradient blob behind */}
      <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent rounded-3xl blur-3xl -z-10" />
      
      {/* Photo frame */}
      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden border-2 border-brand-border bg-brand-surface shadow-soft-xl">
        <img
          src={narendraImage}
          alt="Narendra Naramsetty - Full Stack & AI Developer"
          className="w-full h-full object-cover object-center"
        />
        
        {/* Subtle overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
      </div>
    </motion.div>
  );
};

export default ProfileCard;
