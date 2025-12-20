import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring, useMotionTemplate, useMotionValue } from 'framer-motion';
import { Zap, ChevronsDown, ArrowRight, Play, Database, Code, Cpu } from 'lucide-react';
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
        className="relative min-h-screen flex flex-col pt-24 pb-0 overflow-hidden bg-carbon text-white"
        onMouseMove={handleMouseMove}
    >
      
      {/* Dynamic Background Spotlight */}
      <motion.div 
        className="absolute inset-0 z-0 opacity-40 pointer-events-none"
        style={{
            background: useMotionTemplate`radial-gradient(circle at ${mouseX.get() * 100}% ${mouseY.get() * 100}%, rgba(255, 0, 0, 0.15) 0%, transparent 60%)`
        }}
      />

      {/* Animated Grid */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
         <div className="absolute inset-0 bg-[linear-gradient(0deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent),linear-gradient(90deg,transparent_24%,rgba(255,255,255,0.05)_25%,rgba(255,255,255,0.05)_26%,transparent_27%,transparent_74%,rgba(255,255,255,0.05)_75%,rgba(255,255,255,0.05)_76%,transparent_77%,transparent)] bg-[length:50px_50px] animate-grid-flow"></div>
      </div>

      {/* Massive Background Number */}
      <motion.div 
        style={{ y: y1 }}
        className="absolute top-1/4 right-0 md:right-12 font-display font-bold italic text-[30vw] md:text-[40vw] text-white/5 select-none pointer-events-none leading-none z-0 tracking-tighter mix-blend-overlay"
      >
        04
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
                     <Database size={12} />
                     <span>PIPELINES: ACTIVE</span>
                </div>
            </div>
            
            <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-1 skew-x-[-12deg] group hover:bg-racingRed/20 transition-colors cursor-default">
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
                    <div className="px-3 py-1 border border-racingRed text-racingRed font-mono text-xs font-bold tracking-widest uppercase bg-racingRed/10">
                        Data Engineer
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
                        {/* Row 1: SHIV (Outlined) */}
                        <span className="text-transparent text-outline-white hover:text-white transition-colors duration-500 cursor-default opacity-80">
                           SHIV
                        </span>
                        
                        {/* Row 2: RASTOGI (Filled + Glitch) */}
                        <span className="relative text-white md:pl-24">
                            <span className="relative z-10">RASTOGI</span>
                            <span className="absolute top-0 left-0 md:left-24 text-racingRed opacity-50 z-0 animate-glitch mix-blend-screen" aria-hidden="true">RASTOGI</span>
                            <span className="absolute top-0 left-0 md:left-24 text-blue-500 opacity-30 z-0 animate-glitch delay-75 mix-blend-screen" aria-hidden="true">RASTOGI</span>
                        </span>
                    </motion.h1>
                </div>

                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="flex flex-col md:flex-row items-start md:items-end gap-12 pl-2 md:pl-28"
                >
                    <div className="max-w-md border-l-2 border-racingRed pl-6">
                        <p className="font-mono text-sm md:text-base text-gray-400 leading-relaxed mb-1">
                           <TextScramble text="ARCHITECTING NEXT-GEN DATA PIPELINES & SCALABLE AI INFRASTRUCTURE." speed={20} />
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                           <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                           <p className="font-mono text-xs text-gray-300 uppercase tracking-widest">
                              Open for Opportunities
                           </p>
                        </div>
                    </div>
                    
                    {/* High-Tech Start Button */}
                    <a 
                        href="#experience" 
                        onClick={handleStartEngine}
                        className="group relative inline-flex items-center gap-4 px-10 py-5 bg-white text-carbon font-display font-bold italic text-2xl uppercase tracking-wider overflow-hidden hover:bg-racingRed hover:text-white transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_30px_rgba(255,0,0,0.6)]"
                    >
                        <span className="relative z-10 flex items-center gap-3">
                           START ENGINE <Play size={20} className="fill-current" />
                        </span>
                        
                        {/* Hover Fill Effect */}
                        <div className="absolute inset-0 bg-racingRed transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-300 ease-out"></div>
                        
                        {/* Decoration Lines */}
                        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-carbon group-hover:border-white transition-colors"></div>
                        <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-carbon group-hover:border-white transition-colors"></div>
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
                <StatBox label="Deployments" value="12" sub="Production Ready" icon={Cpu} />
                <StatBox label="Commits" value="850+" sub="Contributions" icon={Code} />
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
          <ChevronsDown size={20} className="text-racingRed" />
      </motion.div>
    </section>
  );
};

const StatBox: React.FC<{ label: string; value: string; sub: string; icon: React.ElementType }> = ({ label, value, sub, icon: Icon }) => (
    <div className="bg-white/5 border-l-2 border-racingRed p-4 backdrop-blur-md group hover:bg-white/10 transition-colors">
        <div className="flex justify-between items-start mb-1">
            <h4 className="font-mono text-[10px] text-gray-400 uppercase tracking-widest">{label}</h4>
            <Icon size={14} className="text-racingRed opacity-50 group-hover:opacity-100 transition-opacity" />
        </div>
        <div className="font-display font-bold italic text-4xl text-white mb-1 group-hover:scale-105 transition-transform origin-left">{value}</div>
        <div className="font-mono text-[9px] text-gray-500 uppercase">{sub}</div>
    </div>
);

export default Hero;