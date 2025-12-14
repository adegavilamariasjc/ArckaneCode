import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface CyberTextProps {
  text: string;
  className?: string;
  glitchIntensity?: 'low' | 'medium' | 'high';
  color?: string;
  glowColor?: string;
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string | number;
  characterAnimation?: boolean;
  revealDelay?: number;
  scanEffect?: boolean;
}

const CyberText: React.FC<CyberTextProps> = ({
  text,
  className = '',
  glitchIntensity = 'medium',
  color = '#ffffff',
  glowColor = '#00ff41',
  fontFamily = 'Orbitron',
  fontSize = '2rem',
  fontWeight = 'bold',
  characterAnimation = true,
  revealDelay = 0.05,
  scanEffect = true
}) => {
  const [displayText, setDisplayText] = useState('');
  const [glitchIndex, setGlitchIndex] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()_+{}|:<>?";
  
  // Configure glitch frequency based on intensity
  const glitchFrequency = 
    glitchIntensity === 'low' ? 0.001 :
    glitchIntensity === 'medium' ? 0.005 :
    0.01;
  
  // Reveal text character by character
  useEffect(() => {
    if (!characterAnimation) {
      setDisplayText(text);
      setIsRevealed(true);
      return;
    }
    
    let currentIndex = 0;
    const textLength = text.length;
    
    const revealInterval = setInterval(() => {
      if (currentIndex <= textLength) {
        setDisplayText(text.substring(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(revealInterval);
        setIsRevealed(true);
      }
    }, revealDelay * 1000);
    
    return () => clearInterval(revealInterval);
  }, [text, characterAnimation, revealDelay]);
  
  // Occasional glitch effect
  useEffect(() => {
    if (!isRevealed) return;
    
    const glitchInterval = setInterval(() => {
      // Random chance to trigger glitch based on intensity
      if (Math.random() < glitchFrequency) {
        // Select random character to glitch
        const randomIndex = Math.floor(Math.random() * text.length);
        setGlitchIndex(randomIndex);
        
        // Reset glitch after short duration
        setTimeout(() => {
          setGlitchIndex(null);
        }, 100 + Math.random() * 200);
      }
    }, 100);
    
    return () => clearInterval(glitchInterval);
  }, [isRevealed, text, glitchFrequency]);
  
  // Replace glitched character with random symbol
  const getGlitchedText = () => {
    if (glitchIndex === null) return displayText;
    
    const chars = displayText.split('');
    chars[glitchIndex] = characters[Math.floor(Math.random() * characters.length)];
    return chars.join('');
  };
  
  // Animation variants for scan line
  const scanLineVariants = {
    initial: { opacity: 0, y: 0 },
    animate: { 
      opacity: [0, 0.5, 0],
      y: ["0%", "100%"],
      transition: { 
        duration: 1.5,
        repeat: Infinity,
        ease: "linear",
        repeatDelay: 1
      }
    }
  };
  
  // Generate text style including glow effect
  const textStyle: React.CSSProperties = {
    fontFamily,
    fontSize,
    fontWeight,
    color,
    textShadow: `0 0 5px ${glowColor}, 0 0 10px ${glowColor}`,
    position: 'relative',
    display: 'inline-block',
    letterSpacing: '0.05em'
  };
  
  return (
    <div className={`relative inline-block ${className}`}>
      <div style={textStyle}>
        {getGlitchedText()}
        
        {/* Scan line effect */}
        {scanEffect && isRevealed && (
          <motion.div
            className="absolute left-0 right-0 h-[2px] pointer-events-none"
            style={{ background: glowColor, mixBlendMode: 'overlay' }}
            variants={scanLineVariants}
            initial="initial"
            animate="animate"
          />
        )}
      </div>
    </div>
  );
};

export default CyberText;