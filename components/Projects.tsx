import React from 'react';
import SectionWrapper from './SectionWrapper';
import { PROJECTS } from '../constants';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ArrowUpRight, Code2 } from 'lucide-react';

const Projects: React.FC = () => {
  return (
    <SectionWrapper id="projects" title="03 // THE PROJECTS" className="bg-white perspective-1000">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
           style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {PROJECTS.map((project, index) => (
          <TiltCard key={index} index={index}>
            <ProjectCardContent project={project} index={index} />
          </TiltCard>
        ))}

        {/* 'View All' Schematic Card */}
        <TiltCard index={3}>
            <a href="https://github.com/Shivrastogi004" target="_blank" className="relative h-full w-full bg-carbon flex flex-col items-center justify-center border border-black overflow-hidden cursor-pointer group">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20"></div>
                <div className="absolute inset-0 border-[20px] border-white/5 scale-90 group-hover:scale-100 transition-transform duration-500"></div>
                
                <div className="relative z-10 text-center">
                    <Code2 size={48} className="text-racingRed mb-4 mx-auto group-hover:rotate-12 transition-transform duration-500 drop-shadow-[0_0_10px_rgba(255,0,0,0.5)]" />
                    <h3 className="font-display font-bold italic text-5xl text-white uppercase leading-none mb-2">
                    MORE <br /> <span className="text-outline-white group-hover:text-white transition-colors">CODE</span>
                    </h3>
                    <span className="font-mono text-xs text-gray-400 tracking-[0.3em] uppercase group-hover:text-racingRed transition-colors">
                    Explore Github
                    </span>
                </div>
            </a>
        </TiltCard>
      </div>
    </SectionWrapper>
  );
};

const TiltCard: React.FC<{ children: React.ReactNode; index: number }> = ({ children, index }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    const rotateX = useTransform(mouseY, [-0.5, 0.5], ["12deg", "-12deg"]);
    const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-12deg", "12deg"]);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        
        const width = rect.width;
        const height = rect.height;
        
        const mouseXVal = e.clientX - rect.left;
        const mouseYVal = e.clientY - rect.top;
        
        const xPct = mouseXVal / width - 0.5;
        const yPct = mouseYVal / height - 0.5;
        
        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            style={{
                rotateX,
                rotateY,
                transformStyle: "preserve-3d",
            }}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.5 }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative h-[500px] w-full perspective-1000 group"
        >
            <div style={{ transform: "translateZ(20px)" }} className="absolute inset-0 shadow-2xl transition-all duration-300 group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.4)]">
                 {children}
            </div>
        </motion.div>
    );
};

const ProjectCardContent: React.FC<{ project: any; index: number }> = ({ project, index }) => {
    return (
        <div className="group relative h-full bg-offWhite border border-black/10 overflow-hidden flex flex-col justify-between transition-all duration-300">
            {/* Hover State Background (Dark Mode) */}
            <div className="absolute inset-0 bg-carbon translate-y-[101%] group-hover:translate-y-0 transition-transform duration-500 ease-in-out z-0"></div>
            
            {/* Holographic Glare */}
            <div className="absolute inset-0 bg-holographic opacity-0 group-hover:opacity-40 transition-opacity duration-300 z-10 pointer-events-none mix-blend-overlay"></div>

            {/* Snake Border Animation */}
            <div className="absolute inset-0 pointer-events-none z-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
               <div className="absolute top-0 left-0 w-full h-[2px] bg-gradient-to-r from-transparent via-racingRed to-transparent -translate-x-full animate-snake"></div>
               <div className="absolute bottom-0 right-0 w-full h-[2px] bg-gradient-to-r from-transparent via-racingRed to-transparent translate-x-full animate-snake" style={{ animationDelay: '1s' }}></div>
            </div>

            {/* Technical Corners */}
            <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-black group-hover:border-white transition-colors z-30"></div>
            <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-black group-hover:border-white transition-colors z-30"></div>
            <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-black group-hover:border-white transition-colors z-30"></div>
            <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-black group-hover:border-white transition-colors z-30"></div>

            {/* Top Section: Header */}
            <div className="p-8 relative z-30" style={{ transform: "translateZ(30px)" }}>
               <div className="flex justify-between items-start mb-4">
                  <span className="font-mono text-[10px] tracking-widest uppercase text-gray-400 group-hover:text-racingRed transition-colors">
                     FIG. 0{index + 1}
                  </span>
                  <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                     <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse shadow-[0_0_5px_#22c55e]"></span>
                     <span className="font-mono text-[10px] text-green-500 uppercase">ONLINE</span>
                  </div>
               </div>
               
               <h3 className="font-display font-bold italic text-3xl uppercase leading-none mb-4 text-carbon group-hover:text-white transition-colors duration-300 drop-shadow-lg">
                 {project.title}
               </h3>
               
               <div className="w-12 h-1 bg-racingRed mb-6 transform origin-left group-hover:scale-x-150 transition-transform shadow-[0_0_10px_#FF0000]"></div>
            </div>

            {/* Middle Section: Tech Stack */}
            <div className="px-8 relative z-30" style={{ transform: "translateZ(20px)" }}>
               <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech: string, i: number) => (
                    <span key={i} className="px-2 py-1 border border-black/20 group-hover:border-white/20 text-[10px] font-mono uppercase font-bold text-gray-600 group-hover:text-gray-300 transition-colors bg-white/50 group-hover:bg-black/50 backdrop-blur-sm">
                      {tech}
                    </span>
                  ))}
               </div>
            </div>

            {/* Bottom Section: Description & Action */}
            <div className="p-8 mt-auto relative z-30 bg-white/50 group-hover:bg-transparent transition-colors border-t border-black/5 group-hover:border-white/10" style={{ transform: "translateZ(40px)" }}>
               <p className="font-sans text-xs font-medium text-gray-600 group-hover:text-gray-400 mb-6 line-clamp-3 leading-relaxed transition-colors">
                 {project.description}
               </p>
               
               <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] text-gray-400 group-hover:text-white/50 uppercase tracking-widest">
                     {project.date}
                  </span>
                  {project.link ? (
                    <a 
                      href={project.link} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="w-10 h-10 bg-black group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-colors shadow-lg group-hover:shadow-[0_0_15px_rgba(255,255,255,0.4)]"
                    >
                       <ArrowUpRight size={18} />
                    </a>
                  ) : (
                    <button className="w-10 h-10 bg-black group-hover:bg-white text-white group-hover:text-black flex items-center justify-center transition-colors cursor-not-allowed opacity-50">
                       <ArrowUpRight size={18} />
                    </button>
                  )}
               </div>
            </div>
        </div>
    );
}

export default Projects;