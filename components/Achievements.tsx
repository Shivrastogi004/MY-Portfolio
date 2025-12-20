import React from 'react';
import { ACHIEVEMENTS } from '../constants';
import { Trophy, Flag, ChevronsRight } from 'lucide-react';
import { motion } from 'framer-motion';

const Achievements: React.FC = () => {
  return (
    <div className="bg-white border-l-0 lg:border-l border-black p-8 md:p-12 relative overflow-hidden h-full">
      {/* Background Graphic: Subtle Track Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
           style={{
             backgroundImage: 'linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000), linear-gradient(45deg, #000 25%, transparent 25%, transparent 75%, #000 75%, #000)',
             backgroundPosition: '0 0, 10px 10px',
             backgroundSize: '20px 20px'
           }}
      />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        className="relative z-10 flex items-center justify-between mb-12"
      >
        <div className="flex flex-col">
            <span className="font-mono text-xs text-gray-500 tracking-[0.3em] uppercase mb-1">Race Classification</span>
            <h2 className="font-display font-bold italic text-4xl md:text-5xl uppercase tracking-tighter">
            PODIUM <span className="text-racingRed">RESULTS</span>
            </h2>
        </div>
        <Flag className="text-racingRed animate-pulse hidden md:block" size={32} />
      </motion.div>

      {/* List */}
      <div className="space-y-4 relative z-10">
        {ACHIEVEMENTS.map((ach, index) => (
          <motion.div
            key={index}
            initial={{ x: 100, opacity: 0, skewX: -10 }}
            whileInView={{ x: 0, opacity: 1, skewX: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
              type: "spring",
              stiffness: 120,
              damping: 14,
              delay: index * 0.15 // "One by one" stagger
            }}
            className="group relative cursor-pointer"
          >
            {/* Hover Background Swipe (Ferrari Red/Carbon Style) */}
            <div className="absolute inset-0 bg-carbon transform scale-x-0 origin-right group-hover:scale-x-100 transition-transform duration-300 ease-out skew-x-12 border-r-4 border-racingRed"></div>

            <div className="relative flex items-center gap-6 p-5 border-b border-black/5 group-hover:border-transparent transition-colors">
              {/* Position / Rank */}
              <div className="relative">
                  <div className="font-display font-bold italic text-4xl text-gray-200 group-hover:text-racingRed transition-colors duration-300 w-12 text-center">
                    {index + 1}
                  </div>
                  {/* Decorative line under number */}
                  <div className="w-full h-1 bg-racingRed transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left mt-1"></div>
              </div>

              {/* Text Content */}
              <div className="flex-1">
                 <h3 className="font-display font-bold italic text-xl uppercase leading-none mb-2 group-hover:text-white transition-colors duration-300">
                   {ach.title}
                 </h3>
                 <div className="flex items-center gap-2">
                    <div className="w-1 h-1 bg-racingRed rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></div>
                    <p className="font-mono text-xs text-gray-500 group-hover:text-gray-400 transition-colors uppercase tracking-wider line-clamp-1">
                    {ach.description}
                    </p>
                 </div>
              </div>

              {/* End Icon */}
              <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 -translate-x-4 group-hover:translate-x-0 text-racingRed">
                 <ChevronsRight size={24} />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Achievements;