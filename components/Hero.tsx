import React from 'react';
import { motion, useScroll, useTransform, useMotionValue, useMotionTemplate } from 'framer-motion';
import { Zap, ChevronsDown, Play, Database, Code, Cpu, Activity } from 'lucide-react';
import TextScramble from './TextScramble';

const Hero: React.FC = () => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  
  // Mouse Interaction for Spotlight
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = ({ clientX, clientY }: React.MouseEvent) => {
    const { innerWidth, innerHeight } = window;
    mouseX.set(clientX / innerWidth);
    mouseY.set(clientY / innerHeight);
  };

  const handleStartEngine = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.getElementById('experience');
    if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section 
        id="hero" 
        className="relative min-h-screen flex flex-col pt-24 pb-0 overflow-hidden bg-carbon text-white perspective-grid-container"
        onMouseMove={handleMouseMove}
    >
      
      {/* 3D Moving Perspective Grid Floor */}
      <div className="perspective-grid opacity-20 pointer-events-none"></div>

      {/* Dynamic Background Spotlight */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
            background: useMotionTemplate`radial-gradient(circle at ${mouseX.get() * 100}% ${mouseY.get() * 100}%, rgba(255, 0, 0, 0.15) 0%, transparent 60%)`
        }}
      />

      {/* Floating Data Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        {[...Array(20)].map((_, i) => (
           <motion.div
             key={i}
             className="absolute w-1 h-1 bg-racingRed/40 rounded-full"
             initial={{ 
               x: Math.random() * 100 + "%", 
               y: Math.random() * 100 + "%", 
               opacity: Math.random() 
             }}
             animate={{ 
               y: [null, Math.random() * -100 + "%"],
               opacity: [0, 1, 0]
             }}
             transition={{ 
               duration: Math.random() * 10 + 10, 
               repeat: Infinity, 
               ease: "linear" 
             }}
           />
        ))}
      </div>

      {/* Massive Background Initials - Parallax */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 right-0 md:right-12 font-display font-bold italic text-[30vw] md:text-[40vw] text-white/5 select-none pointer-events-none leading-none z-0 tracking-tighter mix-blend-overlay"
      >
        SR
      </motion.div>

      <div className="container mx-auto px-6 md:px-12 relative z-10 flex-1 flex flex-col justify-center">
        
        {/* Top Status Bar (HUD Style) */}
        <div className="flex justify-between items-center border-b border-white/10 pb-4 mb-8 md:mb-12 backdrop-blur-sm">
            <div className="flex items-center gap-6">
                <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-racingRed rounded-full animate-pulse shadow-[0_0_8px_#FF0000]"></div>
                    <span className="font-mono text-xs font-bold tracking-widest text-gray-400">SYS_ONLINE</span>
                </div>
                <div className="hidden md:flex items-center gap-2 text-gray-500 font-mono text-xs">
                     <Activity size={12} className="text-racingRed" />
                     <span>V: 2.5.0</span>
                </div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1 skew-x-[-12deg] group hover:bg-racingRed/20 transition-colors cursor-default backdrop-blur-md">
                <Zap size={14} className="skew-x-[12deg] text-racingRed group-hover:text-white transition-colors" />
                <span className="font-mono text-xs font-bold tracking-widest skew-x-[12deg] text-gray-300 group-hover:text-white transition-colors">DRS ENABLED</span>
            </div>
        </div>

        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 lg:gap-24">
            
            <div className="relative w-full">
                
                {/* Identity Classification */}
                <motion.div 
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                  className="mb-6 flex items-center gap-3"
                >
                    <div className="px-3 py-1 border border-racingRed text-racingRed font-mono text-xs font-bold tracking-widest uppercase bg-racingRed/10 shadow-[0_0_10px_rgba(255,0,0,0.2)]">
                        Full-Stack AI Engineer
                    </div>
                    <div className="h-[1px] w-12 md:w-24 bg-gradient-to-r from-racingRed to-transparent"></div>
                    <span className="font-mono text-[10px] text-gray-500 uppercase tracking-widest hidden md:block">ID: SR-004</span>
                </motion.div>

                {/* Main Title Area */}
                <div className="relative z-10 mb-8">
                    <motion.h1 
                        className="font-display font-bold italic text-7xl md:text-9xl lg:text-[11rem] xl:text-[13rem] tracking-tighter leading-[0.8] uppercase flex flex-col"
                        initial={{ x: -100, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        transition={{ duration: 1, ease: "circOut" }}
                    >
                        {/* Row 1: SHIV (Solid with Glow) */}
                        <span className="text-white hover:text-racingRed transition-colors duration-500 cursor-default opacity-100 hover:text-glow">
                           SHIV
                        </span>
                        
                        {/* Row 2: RASTOGI (Filled + Glitch) */}
                        <span className="relative text-white md:pl-24 group">
                            <span className="relative z-10 mix-blend-difference">RASTOGI</span>
                            <span className="absolute top-0 left-0 md:left-24 text-racingRed opacity-50 z-0 animate-glitch mix-blend-screen" aria-hidden="true">RASTOGI</span>
                            <span className="absolute top-0 left-0 md:left-24 text-cyan-500 opacity-30 z-0 animate-glitch delay-75 mix-blend-screen" aria-hidden="true">RASTOGI</span>
                        </span>
                    </motion.h1>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col md:flex-row items-start md:items-end gap-12 pl-2 md:pl-28"
                >
                    <div className="max-w-md border-l-2 border-racingRed pl-6 bg-gradient-to-r from-racingRed/5 to-transparent">
                        <p className="font-mono text-sm md:text-base text-gray-300 leading-relaxed mb-1 py-2">
                           <TextScramble text="ARCHITECTING NEXT-GEN DATA PIPELINES & SCALABLE AI INFRASTRUCTURE." speed={20} />
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse shadow-[0_0_8px_#22c55e]"></div>
                           <p className="font-mono text-xs text-gray-300 uppercase tracking-widest">
                              System Operational
                           </p>
                        </div>
                    </div>
                    
                    {/* High-Tech Start Button */}
                    <a 
                        href="#experience" 
                        onClick={handleStartEngine}
                        className="group relative inline-flex items-center gap-4 px-10 py-5 bg-transparent text-white font-display font-bold italic text-2xl uppercase tracking-wider overflow-hidden transition-all duration-300 hover:text-carbon border border-white/20 hover:border-transparent"
                    >
                         {/* Background Slide */}
                        <div className="absolute inset-0 bg-white transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out z-0"></div>
                        
                        <span className="relative z-10 flex items-center gap-3">
                           START ENGINE <Play size={20} className="fill-current" />
                        </span>
                        
                        {/* Decoration Lines */}
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-racingRed z-10"></div>
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-racingRed z-10"></div>
                    </a>
                </motion.div>
            </div>

            {/* Right Side Stats Panel (Floating) */}
            <motion.div 
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="hidden xl:flex flex-col gap-6 w-72 mb-12"
            >
                <StatBox label="Internships" value="4" sub="Then Full Time" icon={Cpu} />
                <StatBox label="Papers" value="2" sub="IEEE / Springer" icon={Code} />
                <StatBox label="Stack" value="FULL" sub="React / Python / AWS" icon={Database} />
            </motion.div>
        </div>

      </div>

      {/* Bottom Scroll Indicator */}
      <motion.div 
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      >
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-racingRed">Scroll to Explore</span>
          <ChevronsDown size={20} className="text-racingRed drop-shadow-[0_0_5px_rgba(255,0,0,0.8)]" />
      </motion.div>
    </section>
  );
};

const StatBox: React.FC<{ label: string; value: string; sub: string; icon: React.ElementType }> = ({ label, value, sub, icon: Icon }) => (
    <div className="bg-white/5 border-l-2 border-racingRed p-4 backdrop-blur-md group hover:bg-racingRed/10 transition-colors relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-shine"></div>
        <div className="flex justify-between items-start mb-1 relative z-10">
            <h4 className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{label}</h4>
            <Icon size={14} className="text-racingRed opacity-50 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="font-display font-bold italic text-4xl text-white mb-1 group-hover:scale-105 transition-transform origin-left relative z-10">{value}</div>
        <div className="font-mono text-[9px] text-gray-500 uppercase relative z-10">{sub}</div>
    </div>
);

export default Hero;