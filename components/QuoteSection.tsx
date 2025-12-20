import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const QuoteSection: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Track scroll progress of this specific section relative to viewport
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Animation 1: Red Block slides in from RIGHT to LEFT as you scroll down
  // Matches the video 0:01 transition style
  const blockX = useTransform(scrollYProgress, [0.1, 0.4], ["100%", "0%"]);
  
  // Animation 2: Text Parallax
  const textY = useTransform(scrollYProgress, [0.2, 0.6], [100, -50]);
  const opacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);

  return (
    <section ref={containerRef} className="relative h-[80vh] flex items-center justify-center overflow-hidden bg-white border-y border-black">
      
      {/* Background Text (Static) */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 select-none pointer-events-none">
        <span className="font-display font-bold italic text-[20vw] uppercase leading-none text-carbon">
          FERRARI
        </span>
      </div>

      {/* The Red Transition Block - Skewed */}
      <motion.div 
        style={{ x: blockX }}
        className="absolute top-0 right-0 bottom-0 w-[120%] bg-racingRed z-10 origin-bottom transform -skew-x-12 translate-x-12"
      />

      {/* The Main Text Content */}
      <motion.div 
        style={{ y: textY, opacity }}
        className="relative z-20 text-center px-6"
      >
        <h2 className="font-display font-bold italic text-6xl md:text-8xl lg:text-9xl uppercase text-white leading-[0.9] tracking-tighter drop-shadow-xl">
          IT'S THE MIND <br />
          <span className="text-outline-white text-transparent">THAT MAKES THE</span> <br />
          DIFFERENCE
        </h2>
      </motion.div>

      {/* Speed Lines Decoration */}
      <div className="absolute bottom-0 left-0 w-full h-24 z-20 flex gap-4 transform -skew-x-12 overflow-hidden">
        {[1, 2, 3].map((i) => (
            <motion.div 
                key={i}
                className="h-full bg-white/10 w-24"
                animate={{ x: [-100, 1000] }}
                transition={{ duration: 2, repeat: Infinity, delay: i * 0.5, ease: "linear" }}
            />
        ))}
      </div>
    </section>
  );
};

export default QuoteSection;