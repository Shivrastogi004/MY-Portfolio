import React from 'react';
import SectionWrapper from './SectionWrapper';
import { SKILLS } from '../constants';
import { motion } from 'framer-motion';
import { Activity } from 'lucide-react';

const Skills: React.FC = () => {
  return (
    <SectionWrapper id="skills" title="04 // TELEMETRY" className="bg-carbon text-white overflow-hidden relative">
      
      {/* Background Tech Lines */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="absolute top-0 left-1/4 w-[1px] h-full bg-white/20"></div>
          <div className="absolute top-0 right-1/4 w-[1px] h-full bg-white/20"></div>
          <div className="absolute top-1/2 left-0 w-full h-[1px] bg-white/20"></div>
      </div>

      {/* Scanning Beam Animation */}
      <motion.div 
        className="absolute top-0 left-0 w-full h-[2px] bg-racingRed/50 z-20 shadow-[0_0_20px_rgba(255,0,0,0.5)]"
        animate={{ top: ["0%", "100%", "0%"] }}
        transition={{ duration: 8, ease: "linear", repeat: Infinity }}
      >
          <div className="absolute top-0 right-0 bg-racingRed text-black text-[9px] font-mono px-1 font-bold">SCANNING...</div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
        
        {/* Left: Engine Gauges */}
        <div className="grid grid-cols-2 gap-6">
            {SKILLS.slice(0, 2).map((category, idx) => (
                <DashboardCard key={idx} category={category} idx={idx} />
            ))}
        </div>

        {/* Right: Technical Lists */}
        <div className="grid grid-cols-2 gap-6">
             {SKILLS.slice(2, 4).map((category, idx) => (
                <DashboardList key={idx} category={category} idx={idx + 2} />
            ))}
        </div>
      </div>

    </SectionWrapper>
  );
};

const DashboardCard: React.FC<{ category: any, idx: number }> = ({ category, idx }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-white/5 border border-white/10 p-6 relative group hover:bg-white/10 transition-colors rounded-xl overflow-hidden backdrop-blur-sm box-glow hover:border-racingRed/50"
        >
            <div className="flex justify-between items-center mb-6">
                <h3 className="font-display font-bold italic text-xl uppercase text-racingRed text-glow">{category.category}</h3>
                <Activity size={18} className="text-gray-500 group-hover:text-racingRed transition-colors animate-pulse" />
            </div>

            <div className="space-y-6">
                {category.skills.map((skill: string, i: number) => (
                    <div key={i}>
                        <div className="flex justify-between text-xs font-mono text-gray-400 mb-1">
                            <span>{skill}</span>
                            <span className="text-white group-hover:text-racingRed transition-colors">OPTIMAL</span>
                        </div>
                        <div className="h-2 bg-black/50 rounded-full overflow-hidden flex gap-[2px]">
                            {[...Array(10)].map((_, barIdx) => (
                                <motion.div 
                                    key={barIdx}
                                    initial={{ opacity: 0.2, height: '100%' }}
                                    animate={{ 
                                        opacity: barIdx < 8 ? [0.6, 1, 0.6] : 0.2,
                                        height: barIdx < 8 ? ['70%', '100%', '70%'] : '100%'
                                    }}
                                    transition={{ 
                                        delay: i * 0.1 + barIdx * 0.05,
                                        duration: 1.5,
                                        repeat: Infinity,
                                        ease: "easeInOut"
                                    }}
                                    className={`flex-1 rounded-sm ${barIdx > 7 ? 'bg-racingRed' : 'bg-green-500'} group-hover:shadow-[0_0_5px_currentColor] transition-shadow`}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </motion.div>
    );
};

const DashboardList: React.FC<{ category: any, idx: number }> = ({ category, idx }) => {
    return (
        <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.1 }}
            className="bg-carbon border border-white/10 p-6 relative backdrop-blur-md group hover:border-white/30 transition-colors"
        >
             {/* Decor Corners */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-racingRed"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-racingRed"></div>

            <h3 className="font-display font-bold italic text-xl uppercase text-white mb-6 border-b border-white/10 pb-2 group-hover:text-racingRed transition-colors">
                {category.category}
            </h3>

            <ul className="space-y-3">
                {category.skills.map((skill: string, i: number) => (
                    <li key={i} className="flex items-center gap-3 font-mono text-sm text-gray-400 group-hover:text-white transition-colors cursor-default">
                        <div className="w-1 h-1 bg-racingRed rounded-full group-hover:scale-150 transition-transform shadow-[0_0_5px_#FF0000]"></div>
                        {skill}
                    </li>
                ))}
            </ul>
        </motion.div>
    );
};

export default Skills;