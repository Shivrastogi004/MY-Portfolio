import React from "react";
import {
  useScroll,
  useTransform,
  useSpring,
  motion,
  useVelocity
} from "framer-motion";

interface Props {
  children: React.ReactNode;
  className?: string;
}

const ScrollLayout: React.FC<Props> = ({ children, className }) => {
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  
  // Increased smoothing to absorb the shock of anchor jumps
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 100,
    stiffness: 400,
    mass: 1
  });

  // Reduced the skew range significantly to prevent layout breaking
  // Range is now -1 to 1 degree (subtle speed effect)
  const skewY = useTransform(smoothVelocity, [-3000, 3000], [-1.5, 1.5]);

  return (
    <motion.div 
      style={{ skewY, transformOrigin: "center top" }} 
      className={`w-full ${className || ''}`}
    >
      {children}
    </motion.div>
  );
};

export default ScrollLayout;