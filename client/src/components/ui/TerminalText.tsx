import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

interface TerminalTextProps {
  lines: string[];
  typingSpeed?: number;
  startDelay?: number;
  lineDelay?: number;
  prefix?: string;
  className?: string;
  cursorBlink?: boolean;
  onComplete?: () => void;
  textStyle?: React.CSSProperties;
  prefixColor?: string;
}

const TerminalText: React.FC<TerminalTextProps> = ({
  lines,
  typingSpeed = 30,
  startDelay = 500,
  lineDelay = 300,
  prefix = '>',
  className = '',
  cursorBlink = true,
  onComplete,
  textStyle,
  prefixColor = '#00ff41'
}) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>([]);
  const [currentLineIndex, setCurrentLineIndex] = useState<number>(-1);
  const [currentText, setCurrentText] = useState<string>('');
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [isComplete, setIsComplete] = useState<boolean>(false);
  
  // Start the typing effect with a delay
  useEffect(() => {
    const timer = setTimeout(() => {
      setCurrentLineIndex(0);
    }, startDelay);
    
    return () => clearTimeout(timer);
  }, [startDelay]);
  
  // Handle typing animation for the current line
  useEffect(() => {
    if (currentLineIndex >= 0 && currentLineIndex < lines.length) {
      setIsTyping(true);
      let charIndex = 0;
      const currentLine = lines[currentLineIndex];
      
      // Simulate typing one character at a time
      const typingInterval = setInterval(() => {
        if (charIndex <= currentLine.length) {
          setCurrentText(currentLine.substring(0, charIndex));
          charIndex++;
        } else {
          clearInterval(typingInterval);
          
          // Add the completed line to displayed lines
          setDisplayedLines(prev => [...prev, currentLine]);
          setCurrentText('');
          setIsTyping(false);
          
          // Move to next line after a delay or complete
          setTimeout(() => {
            if (currentLineIndex < lines.length - 1) {
              setCurrentLineIndex(currentLineIndex + 1);
            } else {
              setIsComplete(true);
              if (onComplete) onComplete();
            }
          }, lineDelay);
        }
      }, typingSpeed);
      
      return () => clearInterval(typingInterval);
    }
  }, [currentLineIndex, lines, typingSpeed, lineDelay, onComplete]);
  
  return (
    <div className={`font-mono text-sm ${className}`}>
      {/* Previously typed lines */}
      {displayedLines.map((line, index) => (
        <div key={index} className="mb-1 flex">
          <span className="mr-2" style={{ color: prefixColor }}>{prefix}</span>
          <span style={textStyle}>{line}</span>
        </div>
      ))}
      
      {/* Currently typing line */}
      {isTyping && (
        <div className="flex">
          <span className="mr-2" style={{ color: prefixColor }}>{prefix}</span>
          <span style={textStyle}>{currentText}</span>
          <motion.span
            animate={{ opacity: cursorBlink ? [1, 0, 1] : 1 }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-white"
          >_</motion.span>
        </div>
      )}
      
      {/* Completion cursor */}
      {isComplete && cursorBlink && (
        <div className="flex">
          <span className="mr-2" style={{ color: prefixColor }}>{prefix}</span>
          <motion.span
            animate={{ opacity: [1, 0, 1] }}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-white"
          >_</motion.span>
        </div>
      )}
    </div>
  );
};

export default TerminalText;