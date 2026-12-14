import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Badge } from '../ui/Badge';
import { GlassCard } from '../ui/GlassCard';

const skillCategories = [
  {
    id: 'programming',
    name: 'Programming Languages',
    icon: '💻',
    color: 'orange',
    skills: ['Python', 'Go', 'Java', 'JavaScript', 'SQL', 'C']
  },
  {
    id: 'web-tech',
    name: 'Web Technologies',
    icon: '🌐',
    color: 'blue',
    skills: ['Django', 'Django REST Framework', 'React.js', 'REST APIs', 'HTML', 'CSS']
  },
  {
    id: 'genai',
    name: 'Generative AI',
    icon: '🤖',
    color: 'purple',
    skills: ['LangChain', 'Google Gemini API', 'Prompt Engineering', 'RAG', 'LLM', 'Claude Code']
  },
  {
    id: 'ml',
    name: 'Machine Learning',
    icon: '🧠',
    color: 'indigo',
    skills: ['scikit-learn', 'TensorFlow', 'PyTorch', 'NLP', 'K-Means Clustering', 'Pandas', 'NumPy']
  },
  {
    id: 'database',
    name: 'Databases',
    icon: '🗄️',
    color: 'green',
    skills: ['PostgreSQL', 'MySQL', 'Relational Database Design']
  },
  {
    id: 'tools',
    name: 'Tools & DevOps',
    icon: '🛠️',
    color: 'gray',
    skills: ['Git', 'GitHub', 'Docker', 'Postman']
  },
  {
    id: 'practices',
    name: 'Best Practices',
    icon: '✅',
    color: 'teal',
    skills: ['SDLC', 'Code Reviews', 'Unit Testing', 'Debugging', 'OOP', 'Data Structures & Algorithms']
  }
];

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
      staggerChildren: 0.1,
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

export const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" ref={ref} className="section-padding min-h-screen flex items-center bg-brand-bg dark:bg-gray-950 transition-colors duration-300">
      <div className="container-custom">
        
        {/* Header */}
        <motion.div
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          variants={fadeInUp}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <Badge className="mb-4">TECHNICAL SKILLS</Badge>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-text-primary dark:text-gray-100 mb-4">
            Core Technical Stack
          </h2>
          <p className="text-base sm:text-lg text-text-secondary dark:text-gray-400 leading-relaxed">
            Technologies and tools I use to build intelligent, scalable software solutions
          </p>
        </motion.div>

        {/* Skills Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto"
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
        >
          {skillCategories.map((category, index) => (
            <motion.div
              key={category.id}
              variants={scaleIn}
              whileHover={{ 
                y: -8,
                scale: 1.02,
                transition: { type: "spring", stiffness: 300, damping: 20 }
              }}
            >
              <GlassCard className="p-6 h-full cursor-pointer group dark:bg-gray-800/50 dark:border-gray-700">
                <div className="flex items-center gap-3 mb-4">
                  <motion.div 
                    className="w-12 h-12 rounded-xl bg-accent-soft dark:bg-accent/20 flex items-center justify-center text-2xl"
                    whileHover={{ rotate: [0, -10, 10, 0], scale: 1.1 }}
                    transition={{ duration: 0.5 }}
                  >
                    {category.icon}
                  </motion.div>
                  <h3 className="text-lg font-bold text-text-primary dark:text-gray-100 group-hover:text-accent transition-colors">
                    {category.name}
                  </h3>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 rounded-lg bg-brand-bg dark:bg-gray-900/50 text-text-primary dark:text-gray-200 text-sm font-medium border border-brand-border dark:border-gray-700 hover:border-accent hover:bg-accent-soft dark:hover:bg-accent/20 transition-all"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
