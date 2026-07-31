import { useState } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt, FaCheck } from 'react-icons/fa';
import krishiMitraImage from '../project/krishimitra.jpg.png';
import portfolioImage from '../project/PersonalPorfolio.jpg.png';
import retailBillingImage from '../project/RetailBillingSoftware.jpg.png';
import athenuraImage from '../achievements/Athnura .jpg.png';

const sectionVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.7,
      ease: [0.25, 1, 0.5, 1],
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.25, 1, 0.5, 1]
    }
  }
};

const TiltCard = ({ children, className }) => {
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const box = card.getBoundingClientRect();
    const x = e.clientX - box.left - box.width / 2;
    const y = e.clientY - box.top - box.height / 2;
    
    // Subtle tilt angle
    const rX = -(y / (box.height / 2)) * 5;
    const rY = (x / (box.width / 2)) * 5;
    
    setRotateX(rX);
    setRotateY(rY);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ rotateX, rotateY }}
      style={{
        transformStyle: 'preserve-3d',
        perspective: 1000,
      }}
      transition={{ type: 'spring', stiffness: 220, damping: 22 }}
      className={className}
    >
      <div style={{ transform: 'translateZ(10px)', transformStyle: 'preserve-3d' }}>
        {children}
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const projects = [
    {
      title: 'Retail Billing Software',
      description: 'A full-stack retail billing and inventory management system with billing, inventory tracking, customer management, analytics dashboard, and reporting.',
      tech: ['React', 'Spring Boot', 'MySQL'],
      features: [
        'Billing System',
        'Inventory Management',
        'Customer Management',
        'Dashboard Analytics',
        'Sales Reports',
        'Invoice Generation'
      ],
      github: 'https://github.com/yaminibisen/retail-billing-software',
      demo: 'https://reta-kappa.vercel.app/',
      image: retailBillingImage,
      badgeText: 'Featured'
    },
    {
      title: 'Fashion Oasis',
      role: 'Frontend Developer',
      description: 'Contributed to the frontend development of a premium handcrafted jewellery e-commerce website during my internship at Athenura. Built responsive UI components, modern layouts, and interactive user experiences using React, Vite, and Tailwind CSS.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Luxury Jewellery UI',
        'Responsive Design',
        'Product Categories',
        'Interactive Components',
        'Premium Animations',
        'Mobile Friendly'
      ],
      github: 'https://github.com/yaminibisen/fashion-oasis',
      demo: 'https://fashion-oasis-zeta.vercel.app/',
      image: athenuraImage,
      badgeText: 'Athenura Internship'
    },
    {
      title: 'AI Sign Language Translator',
      role: 'Frontend Developer',
      description: 'Worked on the frontend of an AI-powered Sign Language Translator during my internship at Athenura. Built responsive interfaces and integrated them with the backend for real-time gesture recognition.',
      tech: ['React', 'FastAPI', 'Python', 'AI/ML'],
      features: [
        'Real-time Detection',
        'AI Prediction',
        'Hand Gesture Recognition',
        'Live Camera Support',
        'Accessible Interface',
        'Responsive UI'
      ],
      github: 'https://github.com/yaminibisen/sign-language-translator',
      demo: 'https://ai-sign-language-translator-pro-2hxa.onrender.com/',
      image: athenuraImage,
      badgeText: 'Athenura Internship'
    },
    {
      title: 'KrishiMitra – AI Farmer Assistant',
      description: 'An AI-powered smart farming platform that provides crop recommendations, weather forecasting, disease detection, and market price insights.',
      tech: ['React', 'Spring Boot', 'MySQL', 'REST API'],
      features: [
        'Crop Recommendations',
        'Weather Forecasting',
        'Disease Detection',
        'Market Price Updates',
        'AI Assistance',
        'Farmer Dashboard'
      ],
      github: 'https://github.com/yaminibisen/krishimitra',
      demo: 'https://krishi-mitra-tan.vercel.app/',
      image: krishiMitraImage,
      badgeText: 'Featured'
    },
    {
      title: 'Personal Portfolio',
      description: 'A modern cyberpunk-inspired developer portfolio built with React, Vite, Tailwind CSS, and Framer Motion.',
      tech: ['React', 'Vite', 'Tailwind CSS', 'Framer Motion'],
      features: [
        'Cyberpunk Theme',
        'Responsive Design',
        'Smooth Animations',
        'Glassmorphism UI',
        'Interactive Components',
        'Performance Optimized'
      ],
      github: 'https://github.com/yaminibisen/portfolio',
      demo: 'https://yamini-portfolio-y9cd.vercel.app/',
      image: portfolioImage,
      badgeText: 'Featured'
    },
  ];

  return (
    <motion.section 
      id="projects" 
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-120px" }}
      variants={sectionVariants}
      className="section relative overflow-hidden bg-background-dark py-28"
    >
      <div className="relative z-10 space-y-16">
        
        {/* Section Header */}
        <motion.div className="section-subtitle-container" variants={itemVariants}>
          <span className="section-tagline">PORTFOLIO</span>
          <p className="section-tagline-desc">Curated end-to-end full stack architecture.</p>
          <h2 className="section-title flex items-center gap-2 justify-center">
            <span>💻</span> Featured Projects
          </h2>
          <div className="w-12 h-0.5 bg-gradient-to-r from-accent-primary to-accent-secondary mx-auto rounded-full mt-4" />
        </motion.div>

        {/* Center-aligned CSS Grid of Equal Height Cards (3x2 Desktop, 2x3 Tablet, 1x5 Mobile) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-4 justify-items-center items-stretch">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="w-full max-w-[390px] flex"
            >
              <TiltCard className="glass-card overflow-hidden group h-full w-full flex flex-col border border-divider rounded-3xl transition-all duration-300">
                
                {/* Project Image Panel */}
                <div className="relative h-52 overflow-hidden bg-black/20">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                  />
                  
                  {/* Subtle overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-background-card via-transparent to-transparent opacity-85" />
                  
                  {/* Featured / Internship Badge */}
                  <div className="absolute top-4 left-4 px-3 py-1 bg-accent-primary/10 border border-accent-primary/30 backdrop-blur-md rounded-full">
                    <span className="text-[9px] font-space text-accent-primary uppercase tracking-wider font-semibold">
                      {project.badgeText}
                    </span>
                  </div>

                  {/* Live Status badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-background-card/90 border border-divider backdrop-blur-md rounded-full">
                    <span className="flex items-center gap-1.5 text-[9px] font-space text-accent-primary uppercase tracking-wider font-semibold">
                      <span className="w-1.5 h-1.5 bg-accent-primary rounded-full animate-pulse" />
                      Live Website
                    </span>
                  </div>
                </div>

                {/* Card Content */}
                <div className="p-8 flex flex-col justify-between flex-grow space-y-6">
                  <div className="space-y-4">
                    {/* Card Title */}
                    <div>
                      <h3 className="font-orbitron font-semibold text-[22px] text-text-primary group-hover:text-accent-primary transition-colors leading-snug">
                        {project.title}
                      </h3>
                      {project.role && (
                        <span className="text-[10px] font-space text-accent-secondary font-bold tracking-wider uppercase inline-block mt-1">
                          {project.role}
                        </span>
                      )}
                    </div>
                    
                    <p className="text-text-secondary font-space text-sm leading-relaxed font-light">
                      {project.description}
                    </p>

                    {/* Tech Badges */}
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {project.tech.map((badge, bIdx) => (
                        <motion.span
                          key={bIdx}
                          whileHover={{ scale: 1.05 }}
                          className="px-2.5 py-0.5 bg-accent-primary/5 text-accent-primary border border-divider rounded text-[10px] font-space font-medium cursor-default inline-block"
                        >
                          {badge}
                        </motion.span>
                      ))}
                    </div>
                  </div>

                  {/* Bullet points feature list */}
                  <div className="pt-2">
                    <h4 className="font-space font-semibold text-text-primary text-xs mb-2 uppercase tracking-wide">Key Features:</h4>
                    <ul className="grid grid-cols-2 gap-x-3 gap-y-2">
                      {project.features.map((feature, fIdx) => (
                        <li
                          key={fIdx}
                          className="text-text-secondary font-space text-xs flex items-center font-light leading-tight"
                        >
                          <FaCheck className="text-accent-primary mr-2 flex-shrink-0" size={8} />
                          <span className="truncate" title={feature}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4 border-t border-divider">
                    <motion.a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-secondary flex items-center justify-center space-x-2 text-xs py-2 px-3 flex-1 h-10 font-semibold cursor-pointer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaGithub size={12} />
                      <span>Codebase</span>
                    </motion.a>
                    <motion.a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary flex items-center justify-center space-x-2 text-xs py-2 px-3 flex-1 h-10 font-semibold cursor-pointer"
                      whileHover={{ scale: 1.03, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <FaExternalLinkAlt size={10} />
                      <span>Live Site</span>
                    </motion.a>
                  </div>

                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>

      </div>
    </motion.section>
  );
};

export default Projects;
