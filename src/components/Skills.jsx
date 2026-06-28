import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaJava, 
  FaGithub, 
  FaGitAlt,
  FaDatabase,
  FaServer,
  FaCode,
  FaProjectDiagram
} from 'react-icons/fa';
import { SiTailwindcss, SiSpringboot, SiPostman, SiVercel, SiRailway } from 'react-icons/si';

const Skills = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const sectionRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  const skillCategories = [
    {
      title: 'Frontend Development',
      skills: [
        { name: 'HTML5', icon: FaHtml5, color: '#E34F26', description: 'Structure the Web' },
        { name: 'CSS3', icon: FaCss3Alt, color: '#1572B6', description: 'Modern Styling' },
        { name: 'JavaScript', icon: FaJs, color: '#F7DF1E', description: 'Interactive UI' },
        { name: 'Tailwind CSS', icon: SiTailwindcss, color: '#06B6D4', description: 'Utility-first CSS' },
        { name: 'React', icon: FaReact, color: '#61DAFB', description: 'Frontend Library' },
      ],
    },
    {
      title: 'Backend Development',
      skills: [
        { name: 'Java', icon: FaJava, color: '#007396', description: 'Core Programming' },
        { name: 'OOP', icon: FaCode, color: '#00F5C3', description: 'Object-Oriented Programming' },
        { name: 'Spring Boot', icon: SiSpringboot, color: '#6DB33F', description: 'Backend Framework' },
        { name: 'REST API', icon: FaServer, color: '#00F5C3', description: 'API Development' },
        { name: 'MySQL', icon: FaDatabase, color: '#4479A1', description: 'Relational Database' },
      ],
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Git', icon: FaGitAlt, color: '#F05032', description: 'Version Control' },
        { name: 'GitHub', icon: FaGithub, color: '#FFFFFF', description: 'Code Collaboration' },
        { name: 'Postman', icon: SiPostman, color: '#FF6C37', description: 'API Testing' },
        { name: 'Vercel', icon: SiVercel, color: '#000000', description: 'Frontend Deployment' },
        { name: 'Railway', icon: SiRailway, color: '#9B3C3C', description: 'Backend Deployment' },
      ],
    },
  ];

  return (
    <section 
      id="skills" 
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="section relative overflow-hidden"
    >
      {/* Mouse Spotlight */}
      <div 
        className="mouse-spotlight"
        style={{
          left: mousePosition.x,
          top: mousePosition.y,
        }}
      />

      {/* Tiny Grid Background */}
      <div className="absolute inset-0 opacity-5">
        <div 
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 245, 195, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 245, 195, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '20px 20px',
          }}
        />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-accent-primary/30 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + Math.random() * 2}s ease-in-out infinite`,
              animationDelay: `${Math.random() * 2}s`,
            }}
          />
        ))}
      </div>

      <div className="relative z-10">
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 
            className="font-orbitron font-bold text-accent-primary mb-5 neon-glow"
            style={{ 
              fontSize: 'clamp(28px, 4vw, 48px)',
              letterSpacing: '1px',
              marginBottom: '20px'
            }}
          >
            Tech Stack
          </h2>
          <p 
            className="font-space leading-relaxed mx-auto"
            style={{ 
              maxWidth: '700px',
              fontSize: '18px',
              color: '#A8A8A8',
              lineHeight: '1.8'
            }}
          >
            Technologies I use to build scalable, modern and responsive web applications.
          </p>
        </div>

        {skillCategories.map((category, categoryIndex) => (
          <div key={categoryIndex} className="mb-12">
            {/* Category Title - Centered with dot above and lines on both sides */}
            <div className="flex flex-col items-center mb-8">
              <div className="w-2 h-2 bg-accent-primary rounded-full mb-3 neon-border" />
              <div className="flex items-center w-full max-w-4xl">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent to-accent-primary/50" />
                <h3 className="font-orbitron font-bold text-2xl md:text-3xl lg:text-[32px] text-accent-primary mx-6 text-center">
                  {category.title}
                </h3>
                <div className="flex-1 h-px bg-gradient-to-l from-transparent to-accent-primary/50" />
              </div>
            </div>

            {/* Skills Grid - Centered */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 justify-items-center">
              {category.skills.map((skill, skillIndex) => {
                const Icon = skill.icon;
                return (
                  <motion.div
                    key={skillIndex}
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ 
                      duration: 0.5, 
                      delay: (categoryIndex * 0.2) + (skillIndex * 0.08) 
                    }}
                    whileHover={{ 
                      y: -8,
                      scale: 1.05,
                      borderColor: 'rgba(0, 245, 195, 0.6)',
                      boxShadow: '0 0 40px rgba(0, 245, 195, 0.3)',
                      backgroundColor: 'rgba(15, 15, 15, 0.9)',
                    }}
                    className="relative cursor-pointer"
                    aria-label={`${skill.name} - ${skill.description}`}
                    role="button"
                    tabIndex={0}
                    style={{
                      width: '180px',
                      height: '120px',
                      backgroundColor: 'rgba(15, 15, 15, 0.75)',
                      borderRadius: '18px',
                      border: '1px solid rgba(0, 255, 200, 0.18)',
                      backdropFilter: 'blur(12px)',
                      WebkitBackdropFilter: 'blur(12px)',
                    }}
                  >
                    <div className="flex flex-col items-center justify-center h-full p-4">
                      <motion.div
                        whileHover={{ rotate: 10 }}
                        transition={{ duration: 0.35 }}
                        className="relative"
                      >
                        <div className="absolute inset-0 bg-[rgba(0,245,195,0.15)] blur-xl rounded-full opacity-0 hover:opacity-100 transition-opacity duration-350" />
                        <Icon 
                          size={40} 
                          style={{ color: skill.color }}
                          className="relative z-10"
                        />
                      </motion.div>
                      <div className="mt-2 text-center">
                        <span className="block font-space text-white text-sm font-semibold">
                          {skill.name}
                        </span>
                        <span className="block font-space text-text-secondary text-xs mt-1">
                          {skill.description}
                        </span>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Skills;
