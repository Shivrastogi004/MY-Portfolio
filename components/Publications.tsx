import React from 'react';
import { PUBLICATIONS } from '../constants';
import { ArrowUpRight, FileText, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Publications: React.FC = () => {
  return (
    <div className="bg-carbon text-white p-8 md:p-12 relative overflow-hidden h-full flex flex-col border-b border-white/10 lg:border-b-0">
      {/* Background Graphic */}
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
      <div className="absolute top-0 right-0 p-4 opacity-10">
        <span className="font-display font-bold text-9xl italic text-white">PUB</span>
      </div>
      
      <div className="relative z-10 mb-12">
         <div className="flex items-center gap-2 mb-2">
            <Lock size={14} className="text-racingRed animate-pulse" />
            <span className="font-mono text-xs text-racingRed tracking-widest uppercase">Classified Data</span>
         </div>
         <h2 className="font-display font-bold italic text-4xl text-white">RESEARCH <span className="text-outline-white">LAB</span></h2>
      </div>
      
      <div className="space-y-6 relative z-10 flex-1">
        {PUBLICATIONS.map((pub, index) => (
          <motion.a 
            key={index} 
            href={pub.link}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="block group relative bg-white/5 border border-white/10 p-6 hover:bg-white/10 transition-all duration-300 overflow-hidden"
          >
            {/* Holographic Shine Effect */}
            <div className="absolute top-0 left-0 w-[200%] h-full bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shine pointer-events-none"></div>

            <div className="flex justify-between items-start gap-4">
               <div>
                  <div className="flex items-center gap-2 mb-3">
                     <FileText size={14} className="text-racingRed" />
                     <p className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{pub.date}</p>
                  </div>
                  
                  <h3 className="font-display font-bold text-xl uppercase mb-2 group-hover:text-racingRed transition-colors leading-tight">
                    {pub.title}
                  </h3>
                  
                  <p className="text-gray-400 text-xs font-mono border-l-2 border-white/20 pl-3 mt-3">
                    {pub.conference}
                  </p>
               </div>
               
               <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-racingRed group-hover:border-racingRed transition-colors shrink-0">
                  <ArrowUpRight size={14} className="group-hover:rotate-45 transition-transform duration-300" />
               </div>
            </div>
            
            {/* Corner Brackets */}
            <div className="absolute top-0 left-0 w-2 h-2 border-t border-l border-white/30"></div>
            <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r border-white/30"></div>
          </motion.a>
        ))}
      </div>
    </div>
  );
};

export default Publications;