import { useState, useEffect } from 'react';
import { Link } from 'wouter';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/utils';
import CyberText from './ui/CyberText';
import GlowingButton from './ui/GlowingButton';

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Close mobile menu when window is resized to desktop size
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768 && isMobileMenuOpen) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [isMobileMenuOpen]);

  // Track scroll position for header styling and active section
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
      
      // Update active section based on scroll position
      const scrollPosition = window.scrollY + 100; // Offset for header
      
      // Get all sections and determine which one is currently in view
      const sections = ['home', 'services', 'why-us', 'testimonials', 'contact'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          
          if (
            scrollPosition >= offsetTop && 
            scrollPosition < offsetTop + offsetHeight
          ) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const scrollToSection = (sectionId: string) => {
    setIsMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
      setActiveSection(sectionId);
    }
  };

  // Navigation items for both desktop and mobile
  const navItems = [
    { id: 'services', label: 'Serviços' },
    { id: 'why-us', label: 'Por que nós?' },
    { id: 'testimonials', label: 'Depoimentos' },
  ];

  return (
    <header className={cn(
      "fixed w-full top-0 z-50 transition-all duration-300",
      isScrolled 
        ? "bg-black bg-opacity-80 backdrop-blur-md border-b border-[#00ff41]/30" 
        : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center">
            <div 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-2xl md:text-3xl font-['Orbitron'] font-bold cursor-pointer flex items-center"
            >
              <div className="w-8 h-8 mr-2 relative">
                <div className="absolute inset-0 bg-[#00ff41]/20 rounded-md blur-sm"></div>
                <div className="w-full h-full border-2 border-[#00ff41] flex items-center justify-center rounded-md">
                  <span className="text-[#00ff41] text-xs">AC</span>
                </div>
              </div>
              <CyberText 
                text="ARCKANE CODE" 
                fontSize="1.5rem"
                glitchIntensity="low"
                color="#ffffff"
                glowColor="#00ff41"
                characterAnimation={false}
                className="hidden md:block"
              />
              <CyberText 
                text="AC" 
                fontSize="1.5rem"
                glitchIntensity="low"
                color="#ffffff"
                glowColor="#00ff41"
                characterAnimation={false}
                className="md:hidden"
              />
            </div>
          </div>

          {/* Digital clock */}
          <div className="hidden md:flex absolute left-1/2 transform -translate-x-1/2 text-xs font-mono text-[#00ff41]">
            <Clock />
          </div>
          
          {/* Mobile menu button */}
          <div className="md:hidden">
            <button 
              onClick={toggleMobileMenu}
              className="relative text-white hover:text-[#00ff41] transition-colors duration-300 p-1"
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
            >
              {/* Animated menu icon */}
              <div className="w-6 h-5 relative flex flex-col justify-between">
                <span className={`w-full h-0.5 bg-current absolute transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 top-2' : 'top-0'}`}></span>
                <span className={`w-full h-0.5 bg-current absolute top-2 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`w-full h-0.5 bg-current absolute transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 top-2' : 'top-4'}`}></span>
              </div>
            </button>
          </div>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-4">
            {navItems.map((item) => (
              <button 
                key={item.id}
                onClick={() => scrollToSection(item.id)} 
                className={`relative px-3 py-1 text-white font-['Rajdhani'] font-medium transition-all duration-300 hover:text-[#00ff41] group`}
              >
                {activeSection === item.id && (
                  <motion.div 
                    layoutId="activeSection"
                    className="absolute inset-0 bg-[#00ff41]/10 rounded-md z-0"
                    initial={false}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#00ff41] transition-all duration-300 group-hover:w-full"></span>
              </button>
            ))}
            <GlowingButton 
              onClick={() => scrollToSection('contact')}
              variant="green"
              size="sm"
              glow="soft"
              className="ml-2"
            >
              <span className="flex items-center">
                <span className="mr-1">Contato</span>
                <i className="fas fa-headset text-xs"></i>
              </span>
            </GlowingButton>
          </nav>
        </div>
      </div>
      
      {/* Mobile Navigation */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-black bg-opacity-95 border-t border-[#00ff41]/30 overflow-hidden backdrop-blur-lg"
          >
            <div className="container mx-auto px-4 py-6 flex flex-col space-y-6">
              {navItems.map((item) => (
                <button 
                  key={item.id}
                  onClick={() => scrollToSection(item.id)} 
                  className={`group flex items-center space-x-3 py-2 transition-colors duration-300 ${
                    activeSection === item.id 
                      ? 'text-[#00ff41]' 
                      : 'text-white hover:text-[#00ff41]'
                  }`}
                >
                  <div className={`w-1.5 h-1.5 rounded-full ${
                    activeSection === item.id 
                      ? 'bg-[#00ff41]' 
                      : 'bg-gray-500 group-hover:bg-[#00ff41]'
                  } transition-colors duration-300`}></div>
                  <span className="font-['Rajdhani'] font-medium">{item.label}</span>
                </button>
              ))}
              <GlowingButton 
                onClick={() => scrollToSection('contact')}
                variant="green"
                size="sm"
                glow="soft"
                className="mt-4 w-full"
              >
                <span className="flex items-center justify-center">
                  <span>Iniciar Contato</span>
                  <i className="fas fa-headset ml-2"></i>
                </span>
              </GlowingButton>
              
              {/* Mobile Clock */}
              <div className="text-center text-xs font-mono text-[#00ff41] mt-4">
                <Clock />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

// Digital clock component
function Clock() {
  const [time, setTime] = useState(new Date());
  
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date());
    }, 1000);
    
    return () => clearInterval(timer);
  }, []);
  
  const hours = time.getHours().toString().padStart(2, '0');
  const minutes = time.getMinutes().toString().padStart(2, '0');
  const seconds = time.getSeconds().toString().padStart(2, '0');
  const isEvenSecond = time.getSeconds() % 2 === 0;
  
  return (
    <div className="flex items-center border border-[#00ff41]/30 rounded px-2 py-1 bg-black/20">
      <div className="flex items-center">
        <span>{hours}</span>
        <span className={`mx-0.5 ${isEvenSecond ? 'opacity-100' : 'opacity-30'}`}>:</span>
        <span>{minutes}</span>
        <span className={`mx-0.5 ${isEvenSecond ? 'opacity-100' : 'opacity-30'}`}>:</span>
        <span>{seconds}</span>
      </div>
      <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] ml-2 animate-pulse"></div>
    </div>
  );
}
