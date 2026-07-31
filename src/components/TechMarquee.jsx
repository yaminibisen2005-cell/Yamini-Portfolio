import React from 'react';

const techs = [
  'JAVA',
  'SPRING BOOT',
  'REACT',
  'TAILWIND CSS',
  'MYSQL',
  'REST API',
  'GIT',
  'GITHUB',
  'POSTMAN',
  'DOCKER',
  'FRAMER MOTION'
];

const TechMarquee = () => {
  return (
    <div className="w-full border-y border-divider bg-background-dark/25 backdrop-blur-md py-5 overflow-hidden marquee-container relative z-10 select-none">
      <div className="flex w-max animate-marquee">
        <div className="flex gap-20 px-10 items-center text-xs font-space tracking-[0.25em] font-extrabold text-text-muted/40 uppercase whitespace-nowrap">
          {techs.map((tech, i) => (
            <span key={i} className="flex items-center gap-4 hover:text-accent-primary transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/30" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
        <div className="flex gap-20 px-10 items-center text-xs font-space tracking-[0.25em] font-extrabold text-text-muted/40 uppercase whitespace-nowrap" aria-hidden="true">
          {techs.map((tech, i) => (
            <span key={`dup-${i}`} className="flex items-center gap-4 hover:text-accent-primary transition-colors duration-300">
              <span className="w-1.5 h-1.5 rounded-full bg-accent-primary/30" />
              <span>{tech}</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TechMarquee;
