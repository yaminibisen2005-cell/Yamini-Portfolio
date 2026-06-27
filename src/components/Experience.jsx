import { motion } from 'framer-motion';
import { FaBriefcase, FaMapMarkerAlt } from 'react-icons/fa';

const Experience = () => {
  const experience = {
    title: 'Frontend Developer Intern',
    company: 'Athenura Technologies',
    duration: 'June 2026 – Present',
    type: 'Internship',
    location: 'Remote',
    description: 'Currently working as a Frontend Developer Intern at Athenura Technologies, developing modern, responsive and user-friendly web applications using React.js, Tailwind CSS and JavaScript. Collaborating with the development team to build reusable UI components, integrate REST APIs, and improve overall user experience.',
    responsibilities: [
      'Develop responsive user interfaces using React.js and Tailwind CSS.',
      'Build reusable and scalable React components.',
      'Integrate frontend applications with REST APIs.',
      'Collaborate with backend developers and UI/UX designers.',
      'Optimize website performance and responsiveness.',
      'Participate in code reviews and Agile development.',
      'Use Git and GitHub for version control.',
    ],
    technologies: ['React.js', 'JavaScript', 'Tailwind CSS', 'HTML5', 'CSS3', 'REST API', 'Git', 'GitHub'],
  };

  return (
    <section id="experience" className="section">
      <h2 className="section-title">Experience</h2>
      
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="glass-card p-8 relative overflow-hidden"
          whileHover={{
            y: -8,
            borderColor: 'rgba(0, 245, 195, 0.5)',
            boxShadow: '0 0 30px rgba(0, 245, 195, 0.2)',
          }}
        >
          {/* Header */}
          <div className="flex items-start gap-6 mb-6">
            <div className="w-16 h-16 bg-gradient-to-br from-accent-primary to-accent-secondary rounded-2xl flex items-center justify-center flex-shrink-0">
              <FaBriefcase className="text-background-dark text-2xl" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2 flex-wrap">
                <h3 className="font-orbitron font-bold text-2xl text-white">
                  {experience.title}
                </h3>
                <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-space border border-green-500/30 animate-pulse">
                  Present
                </span>
              </div>
              <div className="text-accent-primary font-space text-lg font-semibold mb-1">
                {experience.company}
              </div>
              <div className="flex items-center gap-4 text-text-secondary font-space text-sm">
                <span className="flex items-center gap-2">
                  <FaMapMarkerAlt className="text-accent-primary" />
                  {experience.location}
                </span>
                <span>•</span>
                <span>{experience.duration}</span>
                <span>•</span>
                <span>{experience.type}</span>
              </div>
            </div>
          </div>

          {/* Description */}
          <p className="text-text-secondary font-space mb-6 leading-relaxed">
            {experience.description}
          </p>

          {/* Responsibilities */}
          <div className="mb-6">
            <h4 className="font-orbitron font-bold text-lg text-white mb-4">
              Responsibilities
            </h4>
            <ul className="space-y-3">
              {experience.responsibilities.map((responsibility, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="text-text-secondary font-space text-sm flex items-start"
                >
                  <span className="w-2 h-2 bg-accent-primary rounded-full mr-3 mt-2 flex-shrink-0"></span>
                  {responsibility}
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Technologies */}
          <div>
            <h4 className="font-orbitron font-bold text-lg text-white mb-4">
              Technologies Used
            </h4>
            <div className="flex flex-wrap gap-2">
              {experience.technologies.map((tech, index) => (
                <motion.span
                  key={index}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.3, delay: index * 0.05 }}
                  className="px-4 py-2 bg-accent-primary/10 text-accent-primary rounded-lg text-xs font-space border border-accent-primary/20 hover:border-accent-primary/50 transition-colors duration-300"
                >
                  {tech}
                </motion.span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
