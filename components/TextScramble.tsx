import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface TextScrambleProps {
  text: string;
  className?: string;
  characters?: string;
  speed?: number;
}

const TextScramble: React.FC<TextScrambleProps> = ({ 
  text, 
  className = '', 
  characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()',
  speed = 30 
}) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef<number | null>(null);
  const isScrambling = useRef(false);

  const startScramble = () => {
    if (isScrambling.current) return;
    isScrambling.current = true;
    
    let iteration = 0;
    clearInterval(intervalRef.current as number);
    
    intervalRef.current = window.setInterval(() => {
      setDisplayText(prev => 
        text
          .split("")
          .map((letter, index) => {
            if (index < iteration) {
              return text[index];
            }
            return characters[Math.floor(Math.random() * characters.length)];
          })
          .join("")
      );
      
      if (iteration >= text.length) {
        clearInterval(intervalRef.current as number);
        isScrambling.current = false;
        setDisplayText(text); // Ensure clean end
      }
      
      iteration += 1 / 3;
    }, speed);
  };

  return (
    <motion.span 
      className={`inline-block truncate ${className}`}
      onHoverStart={startScramble}
    >
      {displayText}
    </motion.span>
  );
};

export default TextScramble;