import React, { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const sections = [
  { id: 'hero', label: 'Start' },
  { id: 'experience', label: 'Career' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Arsenal' },
  { id: 'achievements', label: 'Podium' },
  { id: 'contact', label: 'Finish' }
];

const TrackMap: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + window.innerHeight / 2;
      
      for (const section of sections) {
        const element = document.getElementById(section.id);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section.id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="fixed right-6 top-1/2 -translate-y-1/2 h-[40vh] z-40 hidden lg:flex flex-col items-end gap-2">
      {/* Track Line Container */}
      <div className="relative w-[2px] h-full bg-black/10 rounded-full overflow-visible">
        {/* Progress Bar */}
        <motion.div 
          className="absolute top-0 left-0 w-full bg-racingRed origin-top"
          style={{ scaleY, height: '100%' }}
        />

        {/* The "Racer" Dot */}
        <motion.div 
          className="absolute left-1/2 -translate-x-1/2 w-3 h-3 bg-racingRed border-2 border-white rounded-full shadow-[0_0_10px_#FF0000]"
          style={{ top: useSpring(useTransform(scrollYProgress, [0, 1], ["0%", "100%"])) }}
        />

        {/* Section Markers */}
        {sections.map((section, index) => {
           // Simple calculation to distribute dots evenly for visual flair
           // In a real track map, these would be proportional to section height
           const topPos = `${(index / (sections.length - 1)) * 100}%`;
           const isActive = activeSection === section.id;

           return (
             <div 
                key={section.id}
                className="absolute left-1/2 -translate-x-1/2 w-full flex items-center justify-end"
                style={{ top: topPos }}
             >
                {/* Dot on line */}
                <div className={`w-2 h-2 rounded-full transition-colors duration-300 ${isActive ? 'bg-racingRed scale-150' : 'bg-gray-300'}`}></div>
                
                {/* Label (Tooltip style) */}
                <div className={`absolute right-6 px-2 py-1 bg-carbon text-white text-[10px] font-mono uppercase tracking-widest rounded transition-all duration-300 ${isActive ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-4 pointer-events-none'}`}>
                   {section.label}
                </div>
             </div>
           );
        })}
      </div>
    </div>
  );
};

// Helper for transform
import { useTransform } from 'framer-motion';

export default TrackMap;