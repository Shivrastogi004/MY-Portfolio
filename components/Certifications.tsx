import React from 'react';
import SectionWrapper from './SectionWrapper';
import { CERTIFICATIONS } from '../constants';
import { motion } from 'framer-motion';
import { ShieldCheck, Award } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <SectionWrapper id="certifications" title="05 // CREDENTIALS" className="bg-offWhite">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {CERTIFICATIONS.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="relative bg-white border border-black/10 p-6 flex items-start gap-6 group hover:shadow-xl transition-all duration-300"
          >
            {/* Tech Decoration */}
            <div className="absolute top-0 right-0 w-16 h-16 overflow-hidden">
                <div className="absolute top-0 right-0 w-[200%] h-1 bg-racingRed rotate-45 transform origin-top-right translate-x-12 group-hover:translate-x-0 transition-transform duration-500"></div>
            </div>

            {/* Icon Box */}
            <div className="w-16 h-16 bg-carbon text-white flex items-center justify-center shrink-0 border-2 border-transparent group-hover:border-racingRed transition-colors">
               {cert.icon === 'aws' ? (
                 <span className="font-display font-bold italic text-xl">AWS</span>
               ) : (
                 <Award size={32} />
               )}
            </div>

            <div className="flex-1">
               <div className="flex items-center gap-2 mb-1">
                  <ShieldCheck size={14} className="text-racingRed" />
                  <span className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">Verified</span>
               </div>
               
               <h3 className="font-display font-bold italic text-2xl uppercase leading-none mb-2 text-carbon">
                 {cert.name}
               </h3>
               
               <p className="font-mono text-xs text-gray-500 mb-4">{cert.issuer}</p>
               
               <div className="inline-block bg-black/5 px-3 py-1 font-mono text-[10px] text-gray-600 border border-black/10">
                 {cert.id}
               </div>
            </div>

            {/* Barcode-ish decoration */}
            <div className="absolute bottom-6 right-6 flex gap-1 opacity-20">
               <div className="w-1 h-6 bg-black"></div>
               <div className="w-[2px] h-6 bg-black"></div>
               <div className="w-[1px] h-6 bg-black"></div>
               <div className="w-2 h-6 bg-black"></div>
            </div>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  );
};

export default Certifications;