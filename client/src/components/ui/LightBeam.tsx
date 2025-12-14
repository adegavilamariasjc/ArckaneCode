import React from 'react';

interface LightBeamProps {
  className?: string;
  color?: string;
  intensity?: 'low' | 'medium' | 'high';
  angle?: number;
  size?: 'sm' | 'md' | 'lg';
  pulseEffect?: boolean;
  static?: boolean;
}

const LightBeam: React.FC<LightBeamProps> = ({
  className = '',
  color = '#00ff41',  // Matrix green default
  intensity = 'medium',
  angle = 45,
  size = 'md',
  pulseEffect = true,
  static: isStatic = false
}) => {
  // Determine opacity based on intensity
  const opacityMap = {
    low: 0.08,
    medium: 0.12,
    high: 0.18
  };
  
  // Determine size in pixels
  const sizeMap = {
    sm: { width: '150px', height: '300px' },
    md: { width: '250px', height: '600px' },
    lg: { width: '400px', height: '800px' }
  };
  
  // CSS only animation and effects
  const beamStyle: React.CSSProperties = {
    position: 'absolute',
    background: `linear-gradient(${angle}deg, ${color}00 0%, ${color} 50%, ${color}00 100%)`,
    opacity: opacityMap[intensity],
    width: sizeMap[size].width,
    height: sizeMap[size].height,
    filter: 'blur(40px)',
    borderRadius: '100%',
    transform: `rotate(${angle}deg)`,
    transformOrigin: 'center',
    animation: pulseEffect ? `lightBeamPulse 8s infinite ease-in-out` : 'none',
    animationDelay: `${Math.random() * 2}s`,
    mixBlendMode: 'screen',
    pointerEvents: 'none',
    willChange: isStatic ? 'auto' : 'opacity, transform',
  };

  return (
    <div 
      className={className} 
      style={beamStyle}
      aria-hidden="true" // Decorative element, not relevant for screen readers
    />
  );
};

export default LightBeam;