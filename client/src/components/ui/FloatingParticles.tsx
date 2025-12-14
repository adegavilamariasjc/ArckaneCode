import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  alpha: number;
  alphaSpeed: number;
}

interface FloatingParticlesProps {
  count?: number;
  maxSize?: number;
  minSize?: number;
  speed?: number;
  className?: string;
  colors?: string[];
}

const FloatingParticles: React.FC<FloatingParticlesProps> = ({
  count = 50,
  maxSize = 6,
  minSize = 1,
  speed = 0.5,
  className = '',
  colors = ['#00ff41', '#4cc9f0', '#ffffff']
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [particles, setParticles] = useState<Particle[]>([]);
  const animationRef = useRef<number>();
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });
  
  // Initialize particles
  useEffect(() => {
    if (!canvasRef.current) return;
    
    const updateSize = () => {
      if (!canvasRef.current) return;
      
      const canvas = canvasRef.current;
      const { width, height } = canvas.getBoundingClientRect();
      
      // Set canvas dimensions
      canvas.width = width;
      canvas.height = height;
      setDimensions({ width, height });
      
      // Create particles
      const newParticles: Particle[] = [];
      
      for (let i = 0; i < count; i++) {
        newParticles.push(createParticle(width, height));
      }
      
      setParticles(newParticles);
    };
    
    // Create a single particle with random properties
    const createParticle = (width: number, height: number): Particle => {
      const size = minSize + Math.random() * (maxSize - minSize);
      const color = colors[Math.floor(Math.random() * colors.length)];
      
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size,
        speedX: (Math.random() - 0.5) * speed,
        speedY: (Math.random() - 0.5) * speed,
        color,
        alpha: 0.1 + Math.random() * 0.5,
        alphaSpeed: 0.0005 + Math.random() * 0.001
      };
    };
    
    updateSize();
    
    window.addEventListener('resize', updateSize);
    return () => window.removeEventListener('resize', updateSize);
  }, [count, maxSize, minSize, speed, colors]);
  
  // Animation loop
  useEffect(() => {
    if (!canvasRef.current || particles.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const animate = () => {
      // Clear canvas
      ctx.clearRect(0, 0, dimensions.width, dimensions.height);
      
      // Update and draw particles
      const updatedParticles = particles.map(particle => {
        // Move particle
        let x = particle.x + particle.speedX;
        let y = particle.y + particle.speedY;
        
        // Bounce off edges
        if (x < 0 || x > dimensions.width) {
          particle.speedX *= -1;
          x = x < 0 ? 0 : dimensions.width;
        }
        
        if (y < 0 || y > dimensions.height) {
          particle.speedY *= -1;
          y = y < 0 ? 0 : dimensions.height;
        }
        
        // Pulsate alpha
        let alpha = particle.alpha + Math.sin(Date.now() * particle.alphaSpeed) * 0.1;
        alpha = Math.max(0.1, Math.min(0.7, alpha));
        
        // Draw particle
        ctx.beginPath();
        ctx.arc(x, y, particle.size, 0, Math.PI * 2);
        ctx.fillStyle = particle.color.replace(')', `, ${alpha})`).replace('rgb', 'rgba');
        ctx.fill();
        
        // Add glow effect
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, particle.size * 2);
        gradient.addColorStop(0, particle.color.replace(')', `, ${alpha * 0.5})`).replace('rgb', 'rgba'));
        gradient.addColorStop(1, particle.color.replace(')', ', 0)').replace('rgb', 'rgba'));
        
        ctx.beginPath();
        ctx.arc(x, y, particle.size * 2, 0, Math.PI * 2);
        ctx.fillStyle = gradient;
        ctx.fill();
        
        // Return updated particle
        return {
          ...particle,
          x,
          y,
          alpha
        };
      });
      
      setParticles(updatedParticles);
      
      // Continue animation
      animationRef.current = requestAnimationFrame(animate);
    };
    
    // Start animation
    animationRef.current = requestAnimationFrame(animate);
    
    // Cleanup
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [particles, dimensions]);
  
  // Add connection lines between nearby particles
  useEffect(() => {
    if (!canvasRef.current || particles.length === 0) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Draw connection lines
    const drawConnections = () => {
      const connectionRadius = 100; // Maximum distance for connection
      
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          
          if (distance < connectionRadius) {
            // Calculate line opacity based on distance
            const opacity = (1 - distance / connectionRadius) * 0.15;
            
            // Draw line
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 255, 65, ${opacity})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }
      
      // Schedule next frame
      requestAnimationFrame(drawConnections);
    };
    
    // Start drawing connections
    const connectionAnimationRef = requestAnimationFrame(drawConnections);
    
    // Cleanup
    return () => {
      cancelAnimationFrame(connectionAnimationRef);
    };
  }, [particles]);
  
  return (
    <canvas
      ref={canvasRef}
      className={`absolute inset-0 w-full h-full block ${className}`}
      style={{ pointerEvents: 'none' }}
    />
  );
};

export default FloatingParticles;