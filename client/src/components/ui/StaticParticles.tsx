import React from 'react';

interface StaticParticlesProps {
  className?: string;
  count?: number;
  color?: string;
  maxSize?: number;
  glowEffect?: boolean;
}

// Um componente de partículas que é pré-renderizado e não usa animação
// Isso é muito mais leve que partículas animadas
const StaticParticles: React.FC<StaticParticlesProps> = ({
  className = '',
  count = 50,
  color = '#00ff41',
  maxSize = 3,
  glowEffect = true
}) => {
  // Gera partículas estáticas posicionadas aleatoriamente
  const particles = React.useMemo(() => {
    return Array.from({ length: count }).map((_, index) => {
      const size = Math.max(0.5, Math.random() * maxSize);
      const left = `${Math.random() * 100}%`;
      const top = `${Math.random() * 100}%`;
      const opacity = Math.random() * 0.5 + 0.1;

      return {
        id: index,
        size,
        left,
        top,
        opacity
      };
    });
  }, [count, maxSize]);

  return (
    <div className={`absolute inset-0 overflow-hidden pointer-events-none ${className}`}>
      {particles.map(particle => (
        <div
          key={particle.id}
          style={{
            position: 'absolute',
            width: `${particle.size}px`,
            height: `${particle.size}px`,
            backgroundColor: color,
            borderRadius: '50%',
            left: particle.left,
            top: particle.top,
            opacity: particle.opacity,
            boxShadow: glowEffect ? `0 0 ${particle.size * 2}px ${color}` : 'none',
          }}
        />
      ))}
    </div>
  );
};

export default StaticParticles;