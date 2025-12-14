import React, { useEffect, useState, useRef } from 'react';
import { motion } from 'framer-motion';

interface Hexagon {
  x: number;
  y: number;
  size: number;
  color: string;
  opacity: number;
  delay: number;
  active: boolean;
}

interface HexagonGridProps {
  className?: string;
  density?: number;
  primaryColor?: string;
  secondaryColor?: string;
  enableInteractivity?: boolean;
  animationDuration?: number;
}

const HexagonGrid: React.FC<HexagonGridProps> = ({
  className = '',
  density = 10, // Reduced for better performance
  primaryColor = '#00ff41',
  secondaryColor = '#4cc9f0',
  enableInteractivity = window.innerWidth > 768, // Disable on mobile for performance
  animationDuration = 6 // Slower animation for better performance
}) => {
  const [hexagons, setHexagons] = useState<Hexagon[]>([]);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [mousePosition, setMousePosition] = useState<{ x: number, y: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Calculate grid dimensions and create hexagons - optimized for performance
  useEffect(() => {
    if (!containerRef.current) return;
    
    const updateSize = () => {
      if (!containerRef.current) return;
      
      const { width, height } = containerRef.current.getBoundingClientRect();
      setDimensions({ width, height });
      
      // Calculate hexagon properties
      const hexSize = width / (density * 1.5); // Size of each hexagon
      const hexHeight = hexSize * 1.732; // Hexagon height
      const horizSpacing = hexSize * 1.5;
      const vertSpacing = hexHeight;
      
      // Determine grid size based on device - fewer hexagons on mobile
      const isMobile = window.innerWidth < 768;
      const stepSize = isMobile ? 2 : 1; // Skip cells on mobile
      
      // Performance optimization - limit total number of hexagons
      const maxHexagons = isMobile ? 40 : 100;
      
      // Calculate optimized grid dimensions
      const cols = Math.min(Math.ceil(width / horizSpacing) + 1, Math.ceil(Math.sqrt(maxHexagons)));
      const rows = Math.min(Math.ceil(height / vertSpacing) + 1, Math.ceil(Math.sqrt(maxHexagons)));
      
      // Create grid of hexagons - optimized
      const newHexagons: Hexagon[] = [];
      
      // Performance optimization - ensure we don't create too many hexagons
      for (let row = 0; row < rows; row += stepSize) {
        for (let col = 0; col < cols; col += stepSize) {
          // Break if we've reached the maximum number of hexagons
          if (newHexagons.length >= maxHexagons) break;
          
          const isEvenRow = row % 2 === 0;
          const x = col * horizSpacing + (isEvenRow ? 0 : horizSpacing / 2);
          const y = row * vertSpacing;
          
          // Simplified randomization to improve performance
          const size = hexSize;
          const isSecondary = Math.random() > 0.7;
          const color = isSecondary ? secondaryColor : primaryColor;
          const opacity = 0.1 + Math.random() * 0.2;
          const delay = Math.random() * 3;
          
          newHexagons.push({
            x,
            y,
            size,
            color,
            opacity,
            delay,
            active: false
          });
        }
      }
      
      setHexagons(newHexagons);
    };
    
    updateSize();
    
    // Throttled resize listener for better performance
    let resizeTimeout: number;
    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = window.setTimeout(updateSize, 250);
    };
    
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(resizeTimeout);
    };
  }, [density, primaryColor, secondaryColor]);
  
  // Handle mouse movement to create interactive effect - optimized for performance
  useEffect(() => {
    if (!enableInteractivity) {
      setMousePosition(null);
      return;
    }
    
    // Throttle mouse movement calculation for better performance
    let isThrottled = false;
    let lastMouseX = 0;
    let lastMouseY = 0;
    
    const handleMouseMove = (e: MouseEvent) => {
      // Store mouse position even when throttled
      lastMouseX = e.clientX;
      lastMouseY = e.clientY;
      
      if (isThrottled) return;
      
      // Throttle updates to avoid performance issues
      isThrottled = true;
      
      // Throttle based on device capabilities
      const throttleTime = window.innerWidth < 768 ? 100 : 50; // More throttling on mobile
      
      setTimeout(() => {
        if (!containerRef.current) {
          isThrottled = false;
          return;
        }
        
        const rect = containerRef.current.getBoundingClientRect();
        const x = lastMouseX - rect.left;
        const y = lastMouseY - rect.top;
        
        setMousePosition({ x, y });
        
        // Performance optimization - limit the number of hexagons that can be active at once
        const maxActiveHexagons = window.innerWidth < 768 ? 5 : 15;
        let activeCount = 0;
        
        // Update active state of hexagons - optimized
        setHexagons(prevHexagons => {
          return prevHexagons.map(hex => {
            // Quick distance check (skip sqrt for performance)
            const distanceSquared = 
              Math.pow(hex.x - x, 2) + 
              Math.pow(hex.y - y, 2);
            
            // Activation radius squared to avoid expensive sqrt
            const activationRadiusSquared = 150 * 150;
            let newActive = distanceSquared < activationRadiusSquared;
            
            // Limit number of active hexagons
            if (newActive && activeCount >= maxActiveHexagons) {
              newActive = false;
            }
            
            if (newActive) activeCount++;
            
            // Only update if state changed
            if (hex.active !== newActive) {
              return { ...hex, active: newActive };
            }
            return hex;
          });
        });
        
        isThrottled = false;
      }, throttleTime);
    };
    
    // Throttled mouse leave handler
    const handleMouseLeave = () => {
      setMousePosition(null);
      
      // Reset active state when mouse leaves
      setHexagons(prevHexagons => {
        // Only update if there are any active hexagons
        if (prevHexagons.some(hex => hex.active)) {
          return prevHexagons.map(hex => {
            if (hex.active) {
              return { ...hex, active: false };
            }
            return hex;
          });
        }
        return prevHexagons;
      });
    };
    
    document.addEventListener('mousemove', handleMouseMove);
    containerRef.current?.addEventListener('mouseleave', handleMouseLeave);
    
    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      containerRef.current?.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [enableInteractivity]);
  
  return (
    <div 
      ref={containerRef}
      className={`w-full h-full absolute inset-0 overflow-hidden ${className}`}
    >
      {hexagons.map((hex, index) => (
        <motion.div
          key={index}
          className="absolute"
          style={{
            left: hex.x - hex.size / 2,
            top: hex.y - hex.size / 2,
            width: hex.size,
            height: hex.size,
          }}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ 
            opacity: hex.active ? hex.opacity * 3 : hex.opacity,
            scale: hex.active ? 1.2 : 1,
            boxShadow: hex.active 
              ? `0 0 10px ${hex.color}, 0 0 20px ${hex.color}`
              : 'none'
          }}
          transition={{ 
            opacity: { duration: 0.3 },
            scale: { duration: 0.3 },
            boxShadow: { duration: 0.3 }
          }}
        >
          {/* Hexagon shape using clip-path */}
          <div
            className="w-full h-full"
            style={{
              clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
              backgroundColor: hex.color,
              opacity: hex.opacity,
              transition: 'opacity 0.3s, transform 0.3s'
            }}
          >
            {/* Animated pulse effect inside the hexagon */}
            <motion.div
              className="absolute inset-0"
              style={{
                clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                backgroundColor: hex.color,
                opacity: 0
              }}
              animate={{ 
                opacity: [0, 0.5, 0],
                scale: [1, 1.2, 1]
              }}
              transition={{ 
                repeat: Infinity,
                duration: animationDuration,
                delay: hex.delay,
                ease: "easeInOut"
              }}
            />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default HexagonGrid;