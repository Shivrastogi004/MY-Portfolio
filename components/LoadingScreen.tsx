import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const LoadingScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    // RPM counter effect
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        // Accelerate towards the end
        const increment = prev > 80 ? 1 : 4; 
        return Math.min(prev + increment, 100);
      });
    }, 40);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (count === 100) {
      setTimeout(() => {
        onComplete();
      }, 500);
    }
  }, [count, onComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-carbon flex flex-col items-center justify-center text-white"
      initial={{ y: 0 }}
      exit={{ y: '-100%', transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } }}
    >
      <div className="relative">
         {/* Counter */}
         <div className="font-display font-bold italic text-9xl md:text-[12rem] leading-none tracking-tighter">
            {count}%
         </div>
         
         {/* Loading Text */}
         <div className="absolute -bottom-8 left-0 right-0 flex justify-between font-mono text-xs uppercase tracking-widest text-racingRed">
            <span>System Check</span>
            <span className="animate-pulse">Initializing</span>
         </div>
      </div>

      {/* Progress Bar Line */}
      <div className="absolute bottom-0 left-0 h-2 bg-racingRed transition-all duration-300 ease-out" style={{ width: `${count}%` }}></div>
    </motion.div>
  );
};

export default LoadingScreen;