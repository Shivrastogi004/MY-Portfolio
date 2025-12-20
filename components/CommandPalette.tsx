import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, X, ChevronRight } from 'lucide-react';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
}

const CommandPalette: React.FC<CommandPaletteProps> = ({ isOpen, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>(['> SYSTEM_READY', '> Type "help" for commands']);
  const inputRef = useRef<HTMLInputElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen && inputRef.current) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [history]);

  const handleCommand = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const cmd = input.trim().toLowerCase();
    const newHistory = [...history, `> ${input}`];

    switch (cmd) {
      case 'help':
        newHistory.push('AVAILABLE COMMANDS:', '  - help: Show this list', '  - goto [section]: Navigate (hero, exp, projects, skills)', '  - contact: Open communication', '  - clear: Clear terminal', '  - whoami: Identity check');
        break;
      case 'clear':
        setHistory([]);
        setInput('');
        return;
      case 'whoami':
        newHistory.push('USER: GUEST_ACCESS', 'ROLE: OBSERVER', 'IP: [REDACTED]');
        break;
      case 'goto hero':
      case 'home':
        document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push('NAVIGATING TO SECTOR 01...');
        onClose();
        break;
      case 'goto exp':
      case 'experience':
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push('NAVIGATING TO SECTOR 02...');
        onClose();
        break;
      case 'goto projects':
      case 'projects':
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push('NAVIGATING TO SECTOR 03...');
        onClose();
        break;
      case 'goto skills':
      case 'skills':
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push('NAVIGATING TO SECTOR 04...');
        onClose();
        break;
      case 'contact':
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
        newHistory.push('OPENING COMMS CHANNEL...');
        onClose();
        break;
      default:
        newHistory.push(`ERROR: Command "${cmd}" not recognized.`, 'Try "help"');
    }

    setHistory(newHistory);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="w-full max-w-2xl bg-carbon border border-white/20 shadow-2xl overflow-hidden rounded-lg flex flex-col max-h-[60vh]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Terminal Header */}
            <div className="bg-white/5 px-4 py-2 border-b border-white/10 flex justify-between items-center">
              <div className="flex items-center gap-2">
                 <Terminal size={14} className="text-racingRed" />
                 <span className="font-mono text-xs text-gray-400">DEVELOPER_CONSOLE v1.0</span>
              </div>
              <button onClick={onClose} className="text-gray-400 hover:text-white">
                 <X size={16} />
              </button>
            </div>

            {/* Terminal Output */}
            <div className="flex-1 p-4 font-mono text-sm overflow-y-auto space-y-1 text-gray-300">
               {history.map((line, i) => (
                 <div key={i} className={`${line.startsWith('ERROR') ? 'text-red-500' : line.startsWith('>') ? 'text-white' : 'text-green-500'}`}>
                   {line}
                 </div>
               ))}
               <div ref={bottomRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={handleCommand} className="p-4 bg-black/50 border-t border-white/10 flex items-center gap-2">
               <ChevronRight size={16} className="text-racingRed animate-pulse" />
               <input 
                 ref={inputRef}
                 type="text" 
                 value={input}
                 onChange={(e) => setInput(e.target.value)}
                 className="flex-1 bg-transparent border-none outline-none font-mono text-sm text-white placeholder-gray-600"
                 placeholder="Enter command..."
                 autoComplete="off"
               />
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default CommandPalette;