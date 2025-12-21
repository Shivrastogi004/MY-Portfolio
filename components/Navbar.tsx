import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight, Globe, Clock, Terminal, Download, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import CommandPalette from './CommandPalette';
import TextScramble from './TextScramble';
import resume from '../assest/RESUME_SHIV_RASTOGI_UPDATED.pdf';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isCmdOpen, setIsCmdOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [time, setTime] = useState('');
  const [ping, setPing] = useState(24);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    
    // Clock interval
    const interval = setInterval(() => {
      const now = new Date();
      setTime(now.toUTCString().split(' ')[4] + ' UTC');
    }, 1000);

    // Ping interval simulation
    const pingInterval = setInterval(() => {
        setPing(Math.floor(Math.random() * 20) + 15);
    }, 2000);

    // Keyboard shortcut for Command Palette
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsCmdOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
      clearInterval(interval);
      clearInterval(pingInterval);
    };
  }, []);

  const handleNavClick = (href: string) => {
    setIsOpen(false);
    const element = document.querySelector(href);
    if (element) {
        setTimeout(() => {
            element.scrollIntoView({ behavior: 'smooth' });
        }, 300);
    }
  };

  const chapters = [
    { number: '01', name: 'THE PROFILE', href: '#hero' },
    { number: '02', name: 'EXPERIENCE', href: '#experience' },
    { number: '03', name: 'PROJECTS', href: '#projects' },
    { number: '04', name: 'ARSENAL', href: '#skills' },
    { number: '05', name: 'ACHIEVEMENTS', href: '#achievements' },
    { number: '06', name: 'TRANSMISSION', href: '#contact' },
  ];

  return (
    <>
      <nav className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/90 backdrop-blur-sm border-b border-black/5 py-2' : 'bg-transparent py-6'}`}>
        <div className="max-w-[1920px] mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center gap-12">
            <a href="#" className="flex flex-col leading-none group">
              <span className="font-display font-bold italic text-2xl tracking-tighter">
                <TextScramble text="SHIV RASTOGI" />
              </span>
              <span className="font-display text-xs tracking-[0.2em] text-racingRed font-bold group-hover:tracking-[0.3em] transition-all">
                 <TextScramble text="PORTFOLIO" speed={50} />
              </span>
            </a>
            
            {/* Telemetry Data (Desktop Only) */}
            <div className="hidden xl:flex items-center gap-6">
                <div className="flex items-center bg-white/80 backdrop-blur-md border border-black/5 px-5 py-2 rounded-sm shadow-sm gap-6 hover:shadow-lg transition-all duration-300 group relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-[3px] h-full bg-racingRed transform -skew-x-12 -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                    <div className="flex flex-col items-start relative z-10">
                        <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-[2px]">Sector</span>
                        <div className="flex items-center gap-2">
                            <Globe size={12} className="text-racingRed animate-[spin_10s_linear_infinite]" />
                            <span className="font-mono text-xs font-bold text-carbon">IND · 12.97°N</span>
                        </div>
                    </div>
                    <div className="w-[1px] h-6 bg-black/10 relative z-10"></div>
                    <div className="flex flex-col items-start relative z-10">
                        <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-[2px]">Sync Time</span>
                        <div className="flex items-center gap-2">
                            <Clock size={12} className="text-racingRed" />
                            <span className="font-mono text-xs font-bold text-carbon w-[86px] tabular-nums">{time}</span>
                        </div>
                    </div>
                    <div className="w-[1px] h-6 bg-black/10 relative z-10"></div>
                    <div className="flex flex-col items-start relative z-10">
                        <span className="text-[9px] font-mono text-gray-400 uppercase tracking-widest mb-[2px]">Uplink</span>
                        <div className="flex items-center gap-2">
                            <div className="flex items-end gap-[2px] h-3">
                                <motion.div animate={{ height: [4, 8, 5, 10, 4] }} transition={{ repeat: Infinity, duration: 1.5 }} className="w-[2px] bg-racingRed rounded-t-[1px]" />
                                <motion.div animate={{ height: [6, 12, 8, 4, 10] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-[2px] bg-racingRed rounded-t-[1px]" />
                                <motion.div animate={{ height: [10, 5, 12, 6, 8] }} transition={{ repeat: Infinity, duration: 1.8 }} className="w-[2px] bg-racingRed rounded-t-[1px]" />
                            </div>
                            <span className="font-mono text-xs font-bold text-carbon tabular-nums">{ping}ms</span>
                        </div>
                    </div>
                </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            
            {/* "Impressive" Resume Button */}
            <a 
              href={resume}
              target="_blank"
              download
              className="hidden lg:flex items-center gap-3 bg-carbon text-white pl-4 pr-6 py-2 font-mono text-xs font-bold tracking-widest uppercase hover:bg-racingRed transition-all duration-300 relative group overflow-hidden border border-transparent hover:border-white/20 shadow-lg"
            >
              {/* Background Effect */}
              <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 group-hover:opacity-0 transition-opacity"></div>
              <div className="absolute inset-0 bg-racingRed translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
              
              {/* Icon Box */}
              <div className="relative z-10 w-6 h-6 bg-white/10 flex items-center justify-center rounded-sm border border-white/20 group-hover:border-white group-hover:bg-white group-hover:text-racingRed transition-all">
                <Download size={14} />
              </div>

              {/* Text */}
              <div className="relative z-10 flex flex-col items-start leading-none">
                <span className="text-[8px] text-gray-400 group-hover:text-white/80 mb-[2px]">AVAILABLE ASSET</span>
                <TextScramble text="ACQUIRE_CV" speed={50} />
              </div>
            </a>

            {/* Command Palette Trigger */}
            <button 
                onClick={() => setIsCmdOpen(true)}
                className="hidden md:flex items-center justify-center w-10 h-10 rounded-full border border-black/10 hover:bg-black hover:text-white transition-colors group relative overflow-hidden"
                title="Open Terminal (Cmd+K)"
            >
                <div className="absolute inset-0 bg-racingRed translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <Terminal size={16} className="relative z-10" />
            </button>

            {/* Menu Trigger */}
            <button 
                onClick={() => setIsOpen(true)} 
                className="group flex items-center gap-3 text-sm font-bold tracking-widest hover:text-white transition-colors bg-white/50 px-4 py-2 rounded-full border border-transparent hover:border-racingRed relative overflow-hidden"
            >
                <div className="absolute inset-0 bg-racingRed translate-x-full group-hover:translate-x-0 transition-transform duration-300 ease-out"></div>
                <span className="hidden md:block relative z-10"><TextScramble text="CHAPTERS" /></span>
                <Menu className="w-6 h-6 stroke-[2] relative z-10" />
            </button>
          </div>
        </div>
      </nav>

      <CommandPalette isOpen={isCmdOpen} onClose={() => setIsCmdOpen(false)} />

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.5, ease: 'circOut' }}
            className="fixed inset-0 z-[60] bg-carbon text-white flex flex-col overflow-y-auto"
          >
            <div className="p-6 md:p-12 flex justify-between items-center border-b border-white/10 shrink-0">
               <div className="flex items-center gap-4">
                 <span className="font-mono text-xs text-racingRed tracking-[0.2em]">NAVIGATION_SYSTEM</span>
                 
                 <a href={resume} download className="md:hidden flex items-center gap-2 text-xs font-mono border border-white/20 px-3 py-2 uppercase hover:bg-white hover:text-black transition-colors bg-white/5">
                    <Download size={12} /> Acquire CV
                 </a>
               </div>
               <button onClick={() => setIsOpen(false)} className="flex items-center gap-2 hover:text-racingRed transition-colors">
                 <span className="font-bold tracking-widest text-sm">CLOSE</span>
                 <X className="w-8 h-8" />
               </button>
            </div>

            <div className="flex-1 flex flex-col justify-center px-6 md:px-24 max-w-7xl mx-auto w-full py-12">
              <div className="flex flex-col gap-2">
                {chapters.map((chapter, i) => (
                  <motion.div
                    key={chapter.number}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                      <button
                        onClick={() => handleNavClick(chapter.href)}
                        className="group w-full flex items-baseline gap-6 py-4 border-b border-white/10 hover:border-racingRed transition-colors relative overflow-hidden text-left"
                      >
                        <span className="font-mono text-sm text-white/40 group-hover:text-racingRed transition-colors z-10">{chapter.number}</span>
                        <span className="font-display font-bold italic text-4xl md:text-6xl lg:text-8xl uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-300 z-10 relative">
                          <TextScramble text={chapter.name} speed={20} />
                          <span className="absolute left-0 top-0 text-transparent text-outline-red opacity-0 group-hover:opacity-20 group-hover:ml-2 transition-all duration-300 pointer-events-none">
                            {chapter.name}
                          </span>
                        </span>
                        <ChevronRight className="ml-auto opacity-0 group-hover:opacity-100 text-racingRed transition-opacity z-10" />
                        
                        <div className="absolute inset-0 bg-white/5 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                      </button>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;