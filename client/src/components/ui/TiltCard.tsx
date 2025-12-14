import React, { useState, useRef, ReactNode } from 'react';
import { motion } from 'framer-motion';

interface TiltCardProps {
  children: ReactNode;
  className?: string;
  tiltAmount?: number;
  glowAmount?: number;
  glowColor?: string;
  perspective?: number;
  transitionDuration?: number;
  borderGlow?: boolean;
  bgColor?: string;
  borderColor?: string;
  borderWidth?: number;
  borderRadius?: string;
  disabled?: boolean;
}

const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  tiltAmount = 15,
  glowAmount = 0.3,
  glowColor = '#00ff41',
  perspective = 1000,
  transitionDuration = 0.3,
  borderGlow = true,
  bgColor = 'rgba(0, 0, 0, 0.75)',
  borderColor = 'rgba(0, 255, 65, 0.3)',
  borderWidth = 1,
  borderRadius = '0.5rem',
  disabled = false
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  
  // Calculate tilt based on mouse position
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (disabled || !cardRef.current) return;
    
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calculate position within element (0 to 1)
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    
    // Convert to tilt values (-tiltAmount to +tiltAmount)
    const tiltX = (y - 0.5) * tiltAmount * 2;
    const tiltY = (0.5 - x) * tiltAmount * 2;
    
    setTilt({ x: tiltX, y: tiltY });
  };
  
  // Reset tilt on mouse leave
  const handleMouseLeave = () => {
    if (disabled) return;
    setTilt({ x: 0, y: 0 });
    setIsHovered(false);
  };
  
  // Set hovered state
  const handleMouseEnter = () => {
    if (disabled) return;
    setIsHovered(true);
  };
  
  return (
    <motion.div
      ref={cardRef}
      className={`relative overflow-hidden ${className}`}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={handleMouseEnter}
      style={{
        perspective: `${perspective}px`,
        transformStyle: 'preserve-3d',
        backgroundColor: bgColor,
        border: `${borderWidth}px solid ${borderColor}`,
        borderRadius,
        boxShadow: isHovered && borderGlow 
          ? `0 0 10px ${glowAmount * 3}em ${glowColor}, inset 0 0 10px ${glowAmount}em ${glowColor}`
          : 'none',
      }}
      animate={{
        rotateX: tilt.x,
        rotateY: tilt.y,
        boxShadow: isHovered && borderGlow
          ? `0 0 10px ${glowAmount * 3}em ${glowColor}, inset 0 0 10px ${glowAmount}em ${glowColor}`
          : 'none',
      }}
      transition={{
        type: 'spring',
        stiffness: 300,
        damping: 20,
        mass: 0.8
      }}
    >
      {/* Light reflection effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(
            ${45 + tilt.y}deg,
            transparent 0%,
            rgba(255, 255, 255, ${isHovered ? 0.1 : 0}) 45%,
            rgba(255, 255, 255, ${isHovered ? 0.2 : 0}) 50%,
            rgba(255, 255, 255, ${isHovered ? 0.1 : 0}) 55%,
            transparent 100%
          )`,
          zIndex: 10
        }}
        transition={{ duration: transitionDuration }}
      />
      
      {/* Corner accents */}
      <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-[#00ff41]/50"></div>
      <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-[#00ff41]/50"></div>
      <div className="absolute bottom-0 left-0 w-3 h-3 border-b-2 border-l-2 border-[#00ff41]/50"></div>
      <div className="absolute bottom-0 right-0 w-3 h-3 border-b-2 border-r-2 border-[#00ff41]/50"></div>
      
      {/* Main content with perspective transformation */}
      <div 
        className="relative"
        style={{ 
          transformStyle: 'preserve-3d',
          transform: `translateZ(${isHovered ? 20 : 0}px)`,
          transition: `transform ${transitionDuration}s ease-out`
        }}
      >
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;