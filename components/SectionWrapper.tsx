import React from 'react';
import { motion } from 'framer-motion';

interface SectionWrapperProps {
  children: React.ReactNode;
  id: string;
  title?: string;
  className?: string;
  noPadding?: boolean;
}

const SectionWrapper: React.FC<SectionWrapperProps> = ({ children, id, title, className = "", noPadding = false }) => {
  return (
    <section id={id} className={`${noPadding ? '' : 'py-24 px-6 md:px-12'} max-w-[1920px] mx-auto ${className} relative overflow-hidden`}>
      {title && (
        <motion.div 
          className="mb-12 flex items-end justify-between border-b-4 border-black/10 pb-4 relative z-10"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
        >
          <div className="flex flex-col">
             <h2 className="font-display font-bold italic text-5xl md:text-6xl text-carbon uppercase tracking-tighter relative">
                {title.split('//')[1]}
                <span className="absolute -inset-1 opacity-20 blur-xl bg-racingRed/20 mix-blend-multiply pointer-events-none"></span>
             </h2>
          </div>
          <span className="font-mono font-bold text-racingRed hidden md:block text-glow">
            {title.split('//')[0]}
          </span>
        </motion.div>
      )}
      
      <div className="relative">
        {/* The Content */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-50px" }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          {children}
        </motion.div>
      </div>
    </section>
  );
};

export default SectionWrapper;