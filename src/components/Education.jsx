import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    {
      degree: 'Bachelor of Computer Science Engineering',
      institution: 'Tulsiramji Gaikwad Patil College, Nagpur',
      duration: '2023 – Present',
      cgpa: '9.68',
      status: 'Currently Pursuing',
      icon: '🎓',
    },
    {
      degree: 'Higher Secondary Certificate (HSC)',
      institution: 'Maharashtra State Board',
      duration: '2023',
      percentage: '69.30%',
      status: 'Completed',
      icon: '📚',
    },
    {
      degree: 'Secondary School Certificate (SSC)',
      institution: 'Maharashtra State Board',
      duration: '2021',
      percentage: '94.60%',
      status: 'Completed',
      icon: '📖',
    },
  ];

  return (
    <section id="education" className="section">
      <h2 className="section-title">🎓 Education</h2>
      <p className="text-text-secondary font-space text-center mb-12 max-w-2xl mx-auto">
        My academic journey and educational background.
      </p>
      
      <div className="max-w-3xl mx-auto">
        {/* Timeline Line */}
        <div className="relative">
          <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-accent-primary via-accent-secondary to-accent-primary opacity-50"></div>
          
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              className="relative pl-16 mb-8"
            >
              {/* Timeline Node */}
              <motion.div
                className="absolute left-4 top-6 w-5 h-5 bg-accent-primary rounded-full neon-border z-10"
                animate={{
                  boxShadow: [
                    '0 0 5px #00F5C3, 0 0 10px #00F5C3',
                    '0 0 15px #00F5C3, 0 0 25px #00F5C3',
                    '0 0 5px #00F5C3, 0 0 10px #00F5C3',
                  ],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
              />
              
              <motion.div
                className="glass-card p-6 hover:scale-105 transition-transform duration-300"
                whileHover={{
                  boxShadow: '0 0 30px rgba(0, 245, 195, 0.3)',
                  borderColor: 'rgba(0, 245, 195, 0.5)',
                }}
              >
                {/* Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="text-3xl">{edu.icon}</div>
                  <div className="flex-1">
                    <h3 className="font-orbitron font-bold text-xl text-white mb-2">
                      {edu.degree}
                    </h3>
                    <p className="text-accent-primary font-space text-sm mb-2">
                      {edu.institution}
                    </p>
                    <div className="flex items-center gap-4 text-text-secondary font-space text-sm">
                      <span className="flex items-center gap-2">
                        <span>📅</span>
                        <span>{edu.duration}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Stats */}
                <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-accent-primary/20">
                  {edu.cgpa && (
                    <div className="flex items-center gap-2">
                      <span className="text-accent-primary">📊</span>
                      <span className="text-white font-space font-semibold">CGPA: {edu.cgpa}</span>
                    </div>
                  )}
                  {edu.percentage && (
                    <div className="flex items-center gap-2">
                      <span className="text-accent-primary">📊</span>
                      <span className="text-white font-space font-semibold">Percentage: {edu.percentage}</span>
                    </div>
                  )}
                  <div className="flexml-auto">
                    <span className={`px-3 py-1 rounded-full text-xs font-space ${
                      edu.status === 'Currently Pursuing'
                        ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                        : 'bg-accent-primary/20 text-accent-primary border border-accent-primary/30'
                    }`}>
                      {edu.status === 'Currently Pursuing' && <span className="inline-block w-2 h-2 bg-green-500 rounded-full mr-2 animate-pulse"></span>}
                      {edu.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
