import React, { useState } from 'react';
import { SOCIAL_LINKS } from '../constants';
import { ArrowUp, Send, Radio } from 'lucide-react';
import { motion } from 'framer-motion';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent'>('idle');

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate network request
    setTimeout(() => {
        setStatus('sent');
        setTimeout(() => setStatus('idle'), 3000);
        setFormState({ name: '', email: '', message: '' });
    }, 2000);
  };

  return (
    <footer id="contact" className="bg-carbon text-white pt-24 pb-12 px-6 md:px-12 border-t-8 border-racingRed relative">
       {/* Background Grid */}
       <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      <div className="max-w-[1920px] mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 mb-24">
          
          {/* Left: Heading & Info */}
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-6 text-racingRed font-mono text-sm tracking-widest animate-pulse">
                <Radio size={16} />
                <span>OPEN FREQUENCY</span>
            </div>
            <h2 className="font-display font-bold italic text-6xl md:text-8xl mb-8 tracking-tighter leading-none">
              INITIATE <br/> <span className="text-outline-white">UPLINK</span>.
            </h2>
            
            <div className="space-y-6 mt-12">
              <div className="border-l-2 border-white/20 pl-6">
                 <p className="text-xs font-mono text-gray-500 uppercase mb-1">Direct Line</p>
                 <a href={`mailto:${SOCIAL_LINKS.email}`} className="text-xl md:text-2xl hover:text-racingRed transition-colors font-display font-bold tracking-wide">
                   {SOCIAL_LINKS.email}
                 </a>
              </div>
              <div className="border-l-2 border-white/20 pl-6">
                 <p className="text-xs font-mono text-gray-500 uppercase mb-1">Base of Operations</p>
                 <p className="text-xl md:text-2xl font-display font-bold tracking-wide">
                   {SOCIAL_LINKS.location}
                 </p>
              </div>
            </div>

            <div className="flex gap-8 mt-12">
               <a href={SOCIAL_LINKS.linkedin} className="px-6 py-3 border border-white/20 hover:bg-white hover:text-carbon transition-all font-mono text-xs uppercase tracking-widest font-bold">LinkedIn</a>
               <a href={SOCIAL_LINKS.github} className="px-6 py-3 border border-white/20 hover:bg-white hover:text-carbon transition-all font-mono text-xs uppercase tracking-widest font-bold">GitHub</a>
             </div>
          </div>
          
          {/* Right: Terminal Form */}
          <div className="flex-1 lg:max-w-xl">
             <form onSubmit={handleSubmit} className="bg-black/40 backdrop-blur-md border border-white/10 p-8 relative group">
                {/* Tech Corners */}
                <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-racingRed"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-racingRed"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-racingRed"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-racingRed"></div>

                <div className="mb-6 font-mono text-xs text-gray-500 border-b border-white/10 pb-4">
                   // TRANSMISSION_LOG_ENTRY
                </div>

                <div className="space-y-6">
                   <div className="group/input">
                      <label className="block font-mono text-xs text-racingRed mb-2 uppercase group-focus-within/input:text-white transition-colors">
                         {">"} Enter Callsign (Name)
                      </label>
                      <input 
                        type="text" 
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({...formState, name: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-white focus:outline-none focus:border-racingRed transition-colors placeholder-white/10"
                        placeholder="Type name..."
                      />
                   </div>

                   <div className="group/input">
                      <label className="block font-mono text-xs text-racingRed mb-2 uppercase group-focus-within/input:text-white transition-colors">
                         {">"} Return Frequency (Email)
                      </label>
                      <input 
                        type="email" 
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({...formState, email: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-white focus:outline-none focus:border-racingRed transition-colors placeholder-white/10"
                        placeholder="Type email..."
                      />
                   </div>

                   <div className="group/input">
                      <label className="block font-mono text-xs text-racingRed mb-2 uppercase group-focus-within/input:text-white transition-colors">
                         {">"} Data Packet (Message)
                      </label>
                      <textarea 
                        rows={4}
                        required
                        value={formState.message}
                        onChange={(e) => setFormState({...formState, message: e.target.value})}
                        className="w-full bg-transparent border-b border-white/20 py-2 font-mono text-white focus:outline-none focus:border-racingRed transition-colors placeholder-white/10 resize-none"
                        placeholder="Type message..."
                      />
                   </div>

                   <button 
                     type="submit" 
                     disabled={status !== 'idle'}
                     className="w-full bg-white text-black font-display font-bold italic uppercase text-xl py-4 hover:bg-racingRed hover:text-white transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                   >
                     {status === 'idle' && (
                        <>SEND TRANSMISSION <Send size={18} /></>
                     )}
                     {status === 'sending' && (
                        <>ENCRYPTING DATA...</>
                     )}
                     {status === 'sent' && (
                        <>PACKET DELIVERED</>
                     )}
                   </button>
                </div>
             </form>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 flex flex-col md:flex-row justify-between items-center text-xs font-mono text-gray-500 uppercase tracking-widest gap-4">
           <p>© {new Date().getFullYear()} Shiv Rastogi. All Rights Reserved.</p>
           
           <button 
               onClick={scrollToTop}
               className="flex items-center gap-2 text-white hover:text-racingRed transition-colors"
           >
               <ArrowUp size={14} /> SYSTEM_REBOOT
           </button>
        </div>
      </div>
    </footer>
  );
};

export default Contact;