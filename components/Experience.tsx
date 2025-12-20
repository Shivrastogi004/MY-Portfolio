import React from 'react';
import SectionWrapper from './SectionWrapper';
import { EXPERIENCE, EDUCATION } from '../constants';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Briefcase, Terminal, Clock } from 'lucide-react';

const Experience: React.FC = () => {
  return (
    <SectionWrapper id="experience" title="02 // RACE STRATEGY" className="bg-offWhite relative">
      
      {/* Vertical Track Lines */}
      <div className="absolute left-12 top-0 bottom-0 w-[1px] bg-carbon/10 hidden md:block"></div>
      <div className="absolute left-16 top-0 bottom-0 w-[1px] bg-carbon/10 hidden md:block"></div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 pt-12 relative z-10">
        
        {/* Left Column: Education Stats */}
        <div className="lg:col-span-1">
          <div className="sticky top-32">
             <div className="bg-carbon text-white p-1 mb-2 font-mono text-xs font-bold uppercase tracking-widest text-center">
                Driver Statistics
             </div>
             <div className="bg-white border-2 border-carbon p-6 shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
                <div className="flex justify-between items-start mb-4">
                    <span className="font-display font-bold italic text-2xl">EDUCATION</span>
                    <div className="w-4 h-4 bg-racingRed rounded-full animate-pulse"></div>
                </div>
                
                <div className="mb-6 border-b border-black/10 pb-6">
                    <div className="text-6xl font-display font-bold italic text-racingRed leading-none">
                        {EDUCATION.gpa}
                    </div>
                    <span className="font-mono text-xs text-gray-500 uppercase">Current CGPA Index</span>
                </div>

                <div>
                    <h4 className="font-bold text-lg leading-tight mb-1">{EDUCATION.institution}</h4>
                    <p className="font-mono text-xs text-gray-500 mb-4">{EDUCATION.degree} in {EDUCATION.major}</p>
                    <div className="flex items-center gap-2 text-xs font-bold bg-offWhite p-2 rounded">
                        <Clock size={14} /> {EDUCATION.date}
                    </div>
                </div>
             </div>
          </div>
        </div>

        {/* Right Column: Experience Log */}
        <div className="lg:col-span-2 space-y-8 pl-0 md:pl-8">
            {EXPERIENCE.map((exp, index) => (
              <motion.div 
                key={index}
                initial={{ x: 50, opacity: 0 }}
                whileInView={{ x: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative bg-white border border-black/5 hover:border-racingRed transition-colors duration-300"
              >
                {/* Sector Marker */}
                <div className="absolute -left-12 top-0 bottom-0 w-1 bg-black/10 hidden md:block group-hover:bg-racingRed transition-colors"></div>
                <div className="absolute -left-[52px] top-6 w-3 h-3 bg-white border-2 border-black rounded-full hidden md:block group-hover:scale-125 transition-transform z-10"></div>

                {/* Header Bar */}
                <div className="bg-carbon text-white px-6 py-3 flex flex-wrap justify-between items-center gap-4">
                    <h3 className="font-display font-bold italic text-2xl uppercase tracking-wide">{exp.company}</h3>
                    <span className="font-mono text-xs text-racingRed border border-racingRed px-2 py-1 uppercase">{exp.date}</span>
                </div>

                <div className="p-6 md:p-8">
                    <div className="flex items-center gap-2 mb-6">
                        <Briefcase size={16} className="text-racingRed" />
                        <span className="font-bold text-lg uppercase">{exp.role}</span>
                        <span className="text-gray-300 mx-2">/</span>
                        <MapPin size={16} className="text-gray-400" />
                        <span className="text-gray-500 text-sm">{exp.location}</span>
                    </div>

                    <ul className="space-y-4">
                        {exp.points.map((point, i) => (
                            <li key={i} className="flex gap-4 items-start">
                                <span className="font-mono text-racingRed font-bold">0{i+1}</span>
                                <p className="text-sm text-gray-700 leading-relaxed font-medium">
                                    {point}
                                </p>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Decorative Chamfer */}
                <div className="absolute bottom-0 right-0 w-8 h-8 bg-offWhite" style={{ clipPath: 'polygon(100% 0, 0 100%, 100% 100%)' }}></div>
              </motion.div>
            ))}
        </div>
      </div>
    </SectionWrapper>
  );
};

export default Experience;