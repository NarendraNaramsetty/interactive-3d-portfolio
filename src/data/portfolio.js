import { 
  Code2, 
  Brain, 
  Puzzle, 
  BookOpen, 
  Briefcase 
} from 'lucide-react';

export const internships = [
  {
    id: 'zdot',
    badge: { text: 'Full Stack', variant: 'purple' },
    dateRange: 'Jan 2026 - Jul 2026',
    company: 'ZDotApps Pvt. Ltd.',
    location: 'India',
    role: 'Software Developer Intern',
    link: '#',
    description: 'Worked as a Full Stack Developer on the HR, Expense and Facility Management modules of Z.Box, an enterprise platform, using Python, Django and React.js.',
    highlights: [
      'Engaged directly with a client to gather requirements and independently delivered the Cricket Slot Booking platform end-to-end, including automated email confirmations.',
      'Wrote unit tests, debugged issues, and joined code reviews, collaborating with senior engineers using Git/GitHub.',
      'Contributed significantly across all three modules, designing REST APIs, optimizing SQL queries, and resolving application issues.'
    ],
    technologies: ['Django', 'React.js', 'Python', 'REST APIs', 'PostgreSQL', 'MySQL', 'Git'],
    isCurrent: false
  },
  {
    id: 'plasmid',
    badge: { text: 'AI / ML', variant: 'indigo' },
    dateRange: 'Sep 2024 - Nov 2024',
    company: 'Plasmid',
    role: 'AI Intern',
    link: '#',
    description: 'Built a Fake News Detection system using Artificial Intelligence, applying NLP and text classification techniques to identify misleading content.',
    highlights: [
      'Gained hands-on exposure to the applied ML workflow: data preparation, model building, evaluation, and documenting findings.',
      'Developed machine learning models achieving ~90% prediction accuracy using scikit-learn, Pandas, and NumPy.'
    ],
    technologies: ['Python', 'Scikit-Learn', 'Pandas', 'NumPy', 'NLP', 'Machine Learning'],
    isCurrent: false
  }
];

export const projects = [
  {
    id: 'zbox',
    title: 'Z.Box - Enterprise Management Platform',
    company: 'ZDotApps Pvt. Ltd.',
    category: 'Full Stack Development',
    technologies: ['Python', 'Django', 'React.js', 'REST APIs', 'PostgreSQL', 'MySQL'],
    description: 'Enterprise management platform with HR, Expense, and Facility Management modules.',
    highlights: [
      'HR Management: Developed full-stack features to manage employee information and HR processes, building React.js interfaces backed by Django REST APIs.',
      'Expense Management: Built frontend and backend functionality to record and track business expenses, with CRUD operations and reliable data handling.',
      'Facility Management: Developed end-to-end features to organize and manage facility-related operations, connecting user interfaces to relational databases.'
    ],
    link: '#',
    featured: true
  },
  {
    id: 'ai-interview',
    title: 'AI Interview Preparation Platform',
    category: 'AI & Full Stack',
    technologies: ['Python', 'Django REST Framework', 'React.js', 'PostgreSQL', 'Gemini API'],
    description: 'AI-powered platform for interview and coding practice with intelligent feedback.',
    highlights: [
      'Independently designed, built, and deployed an AI-powered platform for interview and coding practice.',
      'Applied prompt engineering with the Gemini API to generate feedback and track user progress.',
      'Full-stack development with modern tech stack and deployment.'
    ],
    link: 'https://ai-interview-platform-2026-tau.vercel.app/',
    github: 'https://github.com/NarendraNaramsetty',
    featured: true
  },
  {
    id: 'cricket-booking',
    title: 'Cricket Slot Booking Platform',
    category: 'Full Stack Development',
    technologies: ['Django', 'React.js', 'PostgreSQL'],
    description: 'Full-stack booking platform for multiple cricket grounds with automated confirmations.',
    highlights: [
      'Built a full-stack booking platform for multiple cricket grounds.',
      'Organization registration, slot availability checks, and emailed booking confirmations.',
      'Complete user flow from registration to booking confirmation.'
    ],
    link: '#',
    github: 'https://github.com/NarendraNaramsetty',
    featured: false
  },
  {
    id: 'fake-news',
    title: 'Fake News Detection System',
    category: 'Machine Learning',
    technologies: ['Python', 'Scikit-Learn', 'NLP', 'TensorFlow'],
    description: 'ML-based system to identify misleading content using NLP and text classification.',
    highlights: [
      'Applied NLP and text classification techniques to identify fake news.',
      'Achieved ~90% accuracy using machine learning algorithms.',
      'Complete ML workflow from data preparation to model evaluation.'
    ],
    link: '#',
    featured: false
  }
];

export const aboutCards = [
  {
    id: 'software-dev',
    icon: Code2,
    iconColor: 'orange',
    title: 'Software Development',
    description: 'Building modern full-stack applications using React, JavaScript, Python, Django, REST APIs, PostgreSQL, and cloud deployment with a strong focus on scalability and clean architecture.'
  },
  {
    id: 'ai',
    icon: Brain,
    iconColor: 'orange',
    title: 'Artificial Intelligence',
    description: 'Hands-on experience building AI-powered applications using Machine Learning, NLP, LangChain, Gemini API, Prompt Engineering, RAG, and intelligent automation workflows.'
  },
  {
    id: 'problem-solving',
    icon: Puzzle,
    iconColor: 'orange',
    title: 'Problem Solving',
    description: 'Strong foundation in Data Structures & Algorithms, debugging complex issues, optimizing SQL queries, and designing efficient software solutions with clean, maintainable code.'
  },
  {
    id: 'continuous-learning',
    icon: BookOpen,
    iconColor: 'orange',
    title: 'Continuous Learning',
    description: 'Completed multiple certifications including Google Cloud Gen AI Academy, Machine Learning with Python, and various AI/ML courses. Always exploring new technologies and frameworks.'
  }
];

export const aboutContent = {
  eyebrow: 'ABOUT ME',
  title: 'Full Stack & AI Developer with hands-on experience in enterprise applications and intelligent systems',
  paragraphs: [
    "I'm a Software Developer with a B.Tech in Electronics and Communication Engineering from Mohan Babu University (CGPA: 7.8/10). My passion for software development led me to transition from electronics to building modern web applications and AI systems.",
    "I have professional experience as a Full Stack Developer at ZDotApps, where I worked on enterprise HR, Expense, and Facility Management modules. I've delivered complete projects from requirements gathering to deployment, including automated workflows and email integrations.",
    "I specialize in building intelligent, scalable software solutions using Django, React.js, Python, and modern AI technologies. I'm passionate about clean code, test-driven development, and collaborative engineering practices."
  ]
};

export const education = {
  university: 'Mohan Babu University',
  degree: 'B.Tech in Electronics and Communication Engineering',
  duration: '2022 - 2026',
  cgpa: '7.8/10',
  location: 'Tirupati, Andhra Pradesh',
  intermediate: {
    college: 'Punya Giri Junior College',
    stream: 'Intermediate (MPC)',
    percentage: '92.5%',
    location: 'S. Kota, Andhra Pradesh'
  }
};

export const certifications = [
  'Google Cloud Gen AI Academy APAC Edition - Cohort 3',
  'Machine Learning with Python: Foundations (LinkedIn)',
  'Understanding Generative AI in Cloud Computing (LinkedIn)',
  'Cyber Job Simulation, Deloitte Australia (Forage)',
  'SQL Hands-On Practice (LinkedIn)',
  'AI Internship (Plasmid)',
  'AI for Everyone (HP Life)'
];

export const achievements = [
  '1st Prize - Hackathon conducted by Sri City International University'
];

export const contactInfo = {
  email: 'narinaramsetty@gmail.com',
  location: 'Visakhapatnam, Andhra Pradesh',
  linkedin: 'https://www.linkedin.com/in/narendra-naramsetty-169476338',
  github: 'https://github.com/NarendraNaramsetty',
  portfolio: 'https://narendra26-portfolio.netlify.app'
};
