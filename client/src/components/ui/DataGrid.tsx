import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

interface DataGridProps {
  className?: string;
  columns?: number;
  rows?: number;
  cellSize?: number;
  color?: string;
  density?: number;
  speed?: number;
  activeAnimation?: boolean;
  pulseEffect?: boolean;
}

const DataGrid: React.FC<DataGridProps> = ({
  className = '',
  columns = 20,
  rows = 20,
  cellSize = 20,
  color = '#00ff41',
  density = 0.1, // Percentage of cells that should be "active"
  speed = 0.3,
  activeAnimation = true,
  pulseEffect = true
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number | null>(null);
  
  // Matrix grid rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas dimensions
    canvas.width = columns * cellSize;
    canvas.height = rows * cellSize;
    
    // Create a matrix of cell states
    const cells: number[][] = Array(rows).fill(0).map(() => 
      Array(columns).fill(0).map(() => 
        Math.random() < density ? Math.random() : 0
      )
    );
    
    // Random binary/hex data to display
    const generateRandomChar = () => {
      const chars = '01';
      return chars[Math.floor(Math.random() * chars.length)];
    };
    
    const draw = () => {
      // Clear canvas
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw each cell
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < columns; x++) {
          const cellValue = cells[y][x];
          
          if (cellValue > 0) {
            // Calculate cell opacity
            let opacity = cellValue;
            
            // Add pulse effect
            if (pulseEffect) {
              opacity *= 0.7 + 0.3 * Math.sin(Date.now() / 1000 + x * 0.1 + y * 0.1);
            }
            
            // Draw cell with varying opacity
            const xPos = x * cellSize;
            const yPos = y * cellSize;
            
            // Background glow for cell
            ctx.fillStyle = `rgba(0, 255, 65, ${opacity * 0.2})`;
            ctx.fillRect(xPos, yPos, cellSize, cellSize);
            
            // Cell content
            ctx.fillStyle = `rgba(0, 255, 65, ${opacity})`;
            ctx.font = `${cellSize * 0.7}px monospace`;
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            // Different display modes based on cell value
            const char = generateRandomChar();
            ctx.fillText(char, xPos + cellSize/2, yPos + cellSize/2);
          }
        }
      }
      
      // Update cell values for animation
      if (activeAnimation) {
        for (let y = 0; y < rows; y++) {
          for (let x = 0; x < columns; x++) {
            if (cells[y][x] > 0) {
              // Gradually fade cells
              cells[y][x] -= speed * 0.01;
              
              // Randomly reset some cells
              if (cells[y][x] <= 0 || Math.random() < 0.001) {
                cells[y][x] = Math.random() < density ? Math.random() : 0;
              }
            } else if (Math.random() < 0.001) {
              // Randomly activate new cells
              cells[y][x] = Math.random();
            }
          }
        }
      }
      
      // Continue animation loop
      animationRef.current = requestAnimationFrame(draw);
    };
    
    // Start animation
    draw();
    
    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [columns, rows, cellSize, color, density, speed, activeAnimation, pulseEffect]);
  
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        className="block w-full h-full"
      />
      
      {/* Scanline effect */}
      <motion.div 
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `linear-gradient(transparent, transparent 50%, rgba(0, 0, 0, 0.3) 50%, transparent 51%, transparent)`,
          backgroundSize: '100% 4px',
          opacity: 0.15
        }}
        animate={{ opacity: [0.1, 0.15, 0.1] }}
        transition={{ duration: 4, repeat: Infinity }}
      />
      
      {/* Overlay gradient */}
      <div 
        className="absolute inset-0 pointer-events-none" 
        style={{
          background: `radial-gradient(circle at center, transparent 30%, rgba(0, 0, 0, 0.8) 100%)`,
          opacity: 0.7
        }}
      />
    </div>
  );
};

export default DataGrid;