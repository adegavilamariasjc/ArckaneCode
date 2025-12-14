import React, { useEffect, useRef, useState } from 'react';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';

interface MatrixRainProps {
  className?: string;
  density?: number;
  speed?: number;
  fontSize?: number;
  charSet?: string;
  color?: string;
  opacity?: number;
}

const MatrixRain: React.FC<MatrixRainProps> = ({
  className = '',
  density = 15,
  speed = 0.8,
  fontSize = 14,
  charSet = '01',
  color = '#00ff41', // Matrix green
  opacity = 0.05
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  const [columns, setColumns] = useState<number[]>([]);
  const animationRef = useRef<number>();
  const frameCountRef = useRef(0);
  
  // Usar nosso hook de desempenho para otimizar ainda mais
  const performance = useDevicePerformance();
  
  // Update dimensions when window resizes
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const updateDimensions = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      
      const { clientWidth, clientHeight } = document.documentElement;
      canvas.width = clientWidth;
      canvas.height = clientHeight;
      
      setDimensions({ width: clientWidth, height: clientHeight });
      
      // Calculate number of columns - menor número para dispositivos móveis
      const finalDensity = performance.isMobile ? Math.floor(density / 2) : density;
      const columnWidth = fontSize * 1.5;
      // Garantir que o número de colunas é um valor positivo e não muito grande
      const calculatedColumns = Math.ceil(clientWidth / columnWidth) * (finalDensity / 15);
      const numColumns = Math.max(1, Math.min(1000, Math.floor(calculatedColumns)));
      
      // Initialize drop positions
      const initialColumns = Array(numColumns).fill(0).map(() => 
        -Math.floor(Math.random() * clientHeight)
      );
      
      setColumns(initialColumns);
    };
    
    // Initial setup
    updateDimensions();
    
    // Add resize listener
    window.addEventListener('resize', updateDimensions);
    
    return () => window.removeEventListener('resize', updateDimensions);
  }, [fontSize, density, performance.isMobile]);
  
  // Animation loop - performance optimized
  useEffect(() => {
    if (!canvasRef.current || columns.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    let localColumns = [...columns];
    const columnWidth = fontSize * 1.5;
    
    // Matrix rain animation
    const drawMatrix = () => {
      frameCountRef.current += 1;
      
      // Skip frames on mobile devices for performance
      const frameSkip = performance.isMobile ? 3 : 1;
      if (frameCountRef.current % frameSkip !== 0) {
        animationRef.current = requestAnimationFrame(drawMatrix);
        return;
      }
      
      // Semi-transparent black to create fade effect (adjust for performance)
      const fadeOpacity = performance.isMobile ? 0.2 : 0.05;
      ctx.fillStyle = `rgba(0, 0, 0, ${fadeOpacity})`;
      ctx.fillRect(0, 0, dimensions.width, dimensions.height);
      
      // Set text properties
      ctx.font = `${fontSize}px monospace`;
      ctx.textAlign = 'center';
      
      // Espaçamento entre colunas para dispositivos móveis
      const step = performance.isMobile ? 2 : 1;
      
      for (let i = 0; i < localColumns.length; i += step) {
        // Random character from character set
        const char = charSet.charAt(Math.floor(Math.random() * charSet.length));
        
        // Calculate x position
        const x = i * columnWidth + columnWidth / 2;
        
        // Draw character
        const colPosition = localColumns[i];
        if (colPosition > 0 && colPosition < dimensions.height) {
          // Main character
          ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
          ctx.fillText(char, x, colPosition);
          
          // Bright head character (only on desktop)
          if (!performance.isMobile && colPosition > fontSize) {
            ctx.fillStyle = color;
            ctx.fillText(charSet.charAt(Math.floor(Math.random() * charSet.length)), 
                       x, colPosition - fontSize);
          }
        }
        
        // Update position
        const finalSpeed = performance.isMobile ? speed * 0.6 : speed;
        localColumns[i] += fontSize * finalSpeed;
        
        // Reset column
        if (localColumns[i] > dimensions.height && Math.random() > 0.95) {
          localColumns[i] = 0;
        }
      }
      
      // Continue animation
      animationRef.current = requestAnimationFrame(drawMatrix);
    };
    
    // Start animation
    animationRef.current = requestAnimationFrame(drawMatrix);
    
    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [columns, dimensions, fontSize, speed, charSet, color, opacity, performance.isMobile]);
  
  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 z-0 ${className}`}
      style={{ pointerEvents: 'none' }}
    />
  );
};

export default MatrixRain;