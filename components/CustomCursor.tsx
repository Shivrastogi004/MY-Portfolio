import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';

const CustomCursor: React.FC = () => {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [clicked, setClicked] = useState(false);

  // Smooth springs for the cursor movement
  const springConfig = { damping: 25, stiffness: 400, mass: 0.5 };
  const cursorX = useSpring(0, springConfig);
  const cursorY = useSpring(0, springConfig);

  useEffect(() => {
    const updateMousePosition = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('a') || 
        target.closest('button') ||
        target.classList.contains('cursor-pointer') ||
        target.closest('.group')
      ) {
        setIsHovering(true);
      } else {
        setIsHovering(false);
      }
    };

    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', updateMousePosition);
    window.addEventListener('mouseover', handleMouseOver);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      window.removeEventListener('mouseover', handleMouseOver);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="hidden md:block pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* Horizontal Crosshair Line */}
      <motion.div 
        className="absolute bg-racingRed/30 h-[1px] w-full top-0"
        style={{ top: cursorY }}
      />
      {/* Vertical Crosshair Line */}
      <motion.div 
        className="absolute bg-racingRed/30 w-[1px] h-full left-0"
        style={{ left: cursorX }}
      />

      {/* Main Cursor Element */}
      <motion.div
        className="absolute top-0 left-0"
        style={{ x: cursorX, y: cursorY }}
      >
        {/* The Reticle */}
        <motion.div
            className={`relative -translate-x-1/2 -translate-y-1/2 flex items-center justify-center transition-all duration-200 ${isHovering ? 'w-12 h-12' : 'w-6 h-6'}`}
        >
            {/* Center Dot */}
            <div className={`w-1 h-1 bg-racingRed rounded-full absolute z-20 ${clicked ? 'scale-150' : 'scale-100'}`}></div>
            
            {/* Rotating Brackets */}
            <motion.div 
                className="absolute inset-0 border border-racingRed/80"
                animate={{ rotate: isHovering ? 45 : 0, scale: clicked ? 0.8 : 1 }}
                transition={{ duration: 0.2 }}
            />
            
            {/* Corner Indicators */}
            {isHovering && (
                <div className="absolute inset-0 -m-1">
                    <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-racingRed"></div>
                    <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-racingRed"></div>
                    <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-racingRed"></div>
                    <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-racingRed"></div>
                </div>
            )}
        </motion.div>

        {/* Telemetry Data Label */}
        <motion.div 
            className="absolute top-4 left-4 bg-carbon/90 text-white p-1 rounded-sm border border-white/20"
            animate={{ opacity: isHovering ? 1 : 0 }}
        >
            <div className="flex flex-col font-mono text-[8px] leading-tight">
                <span className="text-racingRed">TGT_LOCKED</span>
                <span>X: {Math.round(mousePosition.x)}</span>
                <span>Y: {Math.round(mousePosition.y)}</span>
            </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default CustomCursor;