import React from 'react';
import { motion } from 'framer-motion';

type GlowingButtonProps = {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'primary' | 'secondary' | 'blue' | 'green';
  size?: 'sm' | 'md' | 'lg';
  glow?: 'soft' | 'medium' | 'strong';
  disabled?: boolean;
};

export default function GlowingButton({
  children,
  onClick,
  className = '',
  variant = 'primary',
  size = 'md',
  glow = 'medium',
  disabled = false
}: GlowingButtonProps) {
  // Determine colors based on variant
  const getVariantStyles = () => {
    switch (variant) {
      case 'primary':
        return {
          bg: 'bg-gray-800',
          border: 'border-[#00ff41]',
          text: 'text-[#00ff41]',
          glow: '#00ff41',
          hover: 'hover:bg-[#00ff41]/10'
        };
      case 'secondary':
        return {
          bg: 'bg-gray-800',
          border: 'border-gray-600',
          text: 'text-gray-300',
          glow: 'rgba(200, 200, 200, 0.8)',
          hover: 'hover:bg-gray-700'
        };
      case 'blue':
        return {
          bg: 'bg-gray-800',
          border: 'border-[#4cc9f0]',
          text: 'text-[#4cc9f0]',
          glow: '#4cc9f0',
          hover: 'hover:bg-[#4cc9f0]/10'
        };
      case 'green':
        return {
          bg: 'bg-gray-800',
          border: 'border-[#00ff41]',
          text: 'text-[#00ff41]',
          glow: '#00ff41',
          hover: 'hover:bg-[#00ff41]/10'
        };
      default:
        return {
          bg: 'bg-gray-800',
          border: 'border-[#00ff41]',
          text: 'text-[#00ff41]',
          glow: '#00ff41',
          hover: 'hover:bg-[#00ff41]/10'
        };
    }
  };

  // Determine size classes
  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-1 text-sm';
      case 'md':
        return 'px-5 py-2 text-base';
      case 'lg':
        return 'px-7 py-3 text-lg';
      default:
        return 'px-5 py-2 text-base';
    }
  };

  // Determine glow intensity
  const getGlowIntensity = () => {
    switch (glow) {
      case 'soft':
        return 0.3;
      case 'medium':
        return 0.5;
      case 'strong':
        return 0.8;
      default:
        return 0.5;
    }
  };

  const glowIntensity = getGlowIntensity();
  const variantStyles = getVariantStyles();
  const sizeClasses = getSizeClasses();

  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      className={`relative rounded-md font-['Rajdhani'] font-semibold border ${variantStyles.bg} ${variantStyles.border} ${variantStyles.text} ${variantStyles.hover} ${sizeClasses} transition-all duration-300 ${className}`}
      whileTap={{ scale: 0.97 }}
      style={{ 
        boxShadow: disabled 
          ? 'none' 
          : `0 0 10px ${glowIntensity * 3}em ${variantStyles.glow}, inset 0 0 10px ${glowIntensity / 2}em ${variantStyles.glow}` 
      }}
      whileHover={{ 
        boxShadow: disabled 
          ? 'none' 
          : `0 0 15px ${glowIntensity * 4}em ${variantStyles.glow}, inset 0 0 5px ${glowIntensity}em ${variantStyles.glow}` 
      }}
    >
      {/* Inner glowing effect */}
      <motion.div
        className="absolute inset-0 rounded-md opacity-0 pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.15 }}
        style={{ background: variantStyles.glow }}
        transition={{ duration: 0.3 }}
      />
      
      {/* Animated corner accents */}
      <div className="absolute top-0 left-0 w-2 h-2 border-t border-l rounded-tl opacity-80" style={{ borderColor: variantStyles.glow }}></div>
      <div className="absolute top-0 right-0 w-2 h-2 border-t border-r rounded-tr opacity-80" style={{ borderColor: variantStyles.glow }}></div>
      <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l rounded-bl opacity-80" style={{ borderColor: variantStyles.glow }}></div>
      <div className="absolute bottom-0 right-0 w-2 h-2 border-b border-r rounded-br opacity-80" style={{ borderColor: variantStyles.glow }}></div>
      
      {/* Scan line animation */}
      <motion.div 
        className="absolute inset-0 overflow-hidden rounded-md pointer-events-none"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 0.3 }}
      >
        <motion.div 
          className="absolute h-[1px] w-full left-0"
          style={{ background: variantStyles.glow }}
          animate={{ 
            top: ["0%", "100%", "0%"] 
          }}
          transition={{ 
            duration: 2, 
            ease: "linear",
            repeat: Infinity,
            repeatDelay: 0.5
          }}
        />
      </motion.div>
      
      {/* Button content with slight 3D effect */}
      <div className="relative z-10">
        <motion.div
          initial={{ y: 0 }}
          whileHover={{ y: -1 }}
          transition={{ type: "spring", stiffness: 400, damping: 10 }}
        >
          {children}
        </motion.div>
      </div>
    </motion.button>
  );
}