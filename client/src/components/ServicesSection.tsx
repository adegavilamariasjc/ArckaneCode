import { motion, useAnimation } from 'framer-motion';
import { useEffect, useState } from 'react';
import FloatingParticles from './ui/FloatingParticles';
import CircuitLoader from './ui/CircuitLoader';
import CyberText from './ui/CyberText';

// Service data
const services = [
  {
    icon: "fas fa-laptop-code",
    title: "Criação de Sites",
    description: "Websites modernos, responsivos e otimizados para SEO que proporcionam experiências digitais impressionantes.",
    imageUrl: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Interface de website moderno e futurista",
    color: "blue"
  },
  {
    icon: "fas fa-mobile-alt",
    title: "Aplicativos Web/Móveis",
    description: "Desenvolvimento de aplicações multiplataforma com interfaces intuitivas e recursos avançados.",
    imageUrl: "https://images.unsplash.com/photo-1516110833967-0b5716ca1387?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Interface de aplicativo com elementos futuristas",
    color: "green"
  },
  {
    icon: "fas fa-cogs",
    title: "Automações com N8N",
    description: "Automatize processos repetitivos e fluxos de trabalho com integrações personalizadas e eficientes.",
    imageUrl: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Diagrama de automação digital com conexões",
    color: "blue"
  },
  {
    icon: "fas fa-robot",
    title: "Chatbots com IA",
    description: "Assistentes virtuais inteligentes que melhoram o atendimento ao cliente e automatizam tarefas de comunicação.",
    imageUrl: "https://images.unsplash.com/photo-1531746790731-6c087fecd65a?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Interface de chatbot com IA em operação",
    color: "green"
  },
  {
    icon: "fas fa-brain",
    title: "Soluções com IA",
    description: "Implementação de machine learning e inteligência artificial para análise de dados e tomada de decisões.",
    imageUrl: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Visualização de IA e interface de análise de dados",
    color: "blue"
  },
  {
    icon: "fas fa-tablet-alt",
    title: "Totens de Autoatendimento",
    description: "Sistemas interativos para estabelecimentos que otimizam atendimento e melhoram a experiência do cliente.",
    imageUrl: "https://images.unsplash.com/photo-1603575448360-153f093fd0b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=350&q=80",
    imageAlt: "Totem de autoatendimento com interface touchscreen",
    color: "green"
  }
];

// Get background and text colors based on the service color - now using green as a primary color to match Matrix theme
const getBackgroundClass = (color: string) => {
  switch(color) {
    case 'blue': return 'bg-[#4cc9f0] bg-opacity-20';
    case 'green': return 'bg-[#00ff41] bg-opacity-20';
    default: return 'bg-[#4cc9f0] bg-opacity-20';
  }
};

const getTextColorClass = (color: string) => {
  switch(color) {
    case 'blue': return 'text-[#4cc9f0]';
    case 'green': return 'text-[#00ff41]';
    default: return 'text-[#4cc9f0]';
  }
};

const getGlowColor = (color: string) => {
  switch(color) {
    case 'blue': return '0 0 10px rgba(76, 201, 240, 0.7), 0 0 20px rgba(76, 201, 240, 0.4)';
    case 'green': return '0 0 10px rgba(0, 255, 65, 0.7), 0 0 20px rgba(0, 255, 65, 0.4)';
    default: return '0 0 10px rgba(76, 201, 240, 0.7), 0 0 20px rgba(76, 201, 240, 0.4)';
  }
};

const getBorderGradient = (color: string) => {
  switch(color) {
    case 'blue': return 'from-[#4cc9f0] to-transparent';
    case 'green': return 'from-[#00ff41] to-transparent';
    default: return 'from-[#4cc9f0] to-transparent';
  }
};

export default function ServicesSection() {
  const [hoveredCard, setHoveredCard] = useState<number | null>(null);
  const controls = useAnimation();

  useEffect(() => {
    controls.start("visible");
  }, [controls]);

  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.7,
        type: "spring",
        stiffness: 50
      }
    }
  };

  const headingVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.8,
        ease: [0.43, 0.13, 0.23, 0.96]
      }
    }
  };

  return (
    <section id="services" className="py-20 relative">
      {/* Floating particles background */}
      <div className="absolute inset-0 overflow-hidden">
        <FloatingParticles count={40} colors={['#00ff41', '#4cc9f0', '#00ffff']} />
      </div>
      
      {/* Additional background pattern */}
      <div className="absolute inset-0 opacity-[0.035] pointer-events-none"
           style={{
              backgroundImage: `
                linear-gradient(to right, rgba(0, 255, 65, 0.3) 1px, transparent 1px),
                linear-gradient(to bottom, rgba(0, 255, 65, 0.3) 1px, transparent 1px)
              `,
              backgroundSize: '30px 30px'
           }}></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial="hidden"
          animate="visible"
          variants={headingVariants}
        >
          <motion.div
            className="inline-block relative"
            whileInView={{
              x: [0, -5, 5, -5, 5, 0],
              transition: { duration: 0.5, delay: 1 }
            }}
            viewport={{ once: true }}
          >
            <motion.div
              className="absolute -inset-3 bg-gradient-to-r from-[#00ff41]/20 to-[#4cc9f0]/20 rounded-lg blur-xl opacity-70"
              animate={{
                opacity: [0.5, 0.7, 0.5],
                scale: [0.98, 1.02, 0.98],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <h2 className="text-3xl md:text-5xl font-['Orbitron'] font-bold mb-4 relative">
              <span className="text-white">Nossos</span>{" "}
              <span className="text-[#00ff41] inline-block" style={{ textShadow: '0 0 5px #00ff41, 0 0 10px #00ff41' }}>
                SERVIÇOS
              </span>
              <motion.div
                className="absolute -bottom-2 left-0 right-0 h-[2px] bg-gradient-to-r from-[#00ff41] to-transparent"
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ delay: 0.5, duration: 1 }}
              />
            </h2>
          </motion.div>
          <motion.p 
            className="text-gray-300 max-w-2xl mx-auto font-['Rajdhani'] text-lg mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8, duration: 0.8 }}
          >
            Oferecemos soluções tecnológicas avançadas para transformar sua visão em realidade digital.
          </motion.p>
        </motion.div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          animate={controls}
        >
          {services.map((service, index) => (
            <motion.div 
              key={index}
              className="service-card group relative bg-black/50 backdrop-blur-sm border border-[#4cc9f0]/30 rounded-lg p-6 transition-all duration-500 overflow-hidden"
              variants={itemVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              onHoverStart={() => setHoveredCard(index)}
              onHoverEnd={() => setHoveredCard(null)}
            >
              {/* Card corner accents */}
              <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-[#00ff41]"></div>
              <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-[#00ff41]"></div>
              <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-[#00ff41]"></div>
              <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-[#00ff41]"></div>
              
              {/* Glowing border effect on hover */}
              <motion.div 
                className={`absolute inset-0 opacity-0 bg-gradient-to-br ${getBorderGradient(service.color)} rounded-lg`}
                initial={{ opacity: 0 }}
                animate={{ 
                  opacity: hoveredCard === index ? 0.2 : 0,
                  scale: hoveredCard === index ? 1.02 : 1
                }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Service icon with animation */}
              <motion.div 
                className={`service-icon w-16 h-16 mb-6 ${getBackgroundClass(service.color)} rounded-full flex items-center justify-center transition-all duration-500 transform group-hover:scale-110`}
                whileHover={{ rotate: [0, -10, 10, -10, 0] }}
                transition={{ duration: 0.5 }}
              >
                <i className={`${service.icon} text-2xl ${getTextColorClass(service.color)}`}></i>
              </motion.div>
              
              {/* Title with animated underline on hover */}
              <div className="relative inline-block">
                <h3 className="text-xl font-['Orbitron'] font-bold mb-3">{service.title}</h3>
                <motion.div 
                  className={`absolute bottom-0 left-0 h-[2px] bg-gradient-to-r ${getBorderGradient(service.color)}`}
                  initial={{ width: 0 }}
                  animate={{ width: hoveredCard === index ? "100%" : 0 }}
                  transition={{ duration: 0.3 }}
                />
              </div>
              
              <p className="text-gray-300 mb-4 font-['Rajdhani']">
                {service.description}
              </p>
              
              {/* Tech badge that appears on hover */}
              <motion.div 
                className="absolute top-2 right-2 bg-black/60 px-2 py-1 rounded-sm border border-[#4cc9f0]/30 text-xs"
                initial={{ opacity: 0, scale: 0.8, y: -10 }}
                animate={{ 
                  opacity: hoveredCard === index ? 1 : 0, 
                  scale: hoveredCard === index ? 1 : 0.8,
                  y: hoveredCard === index ? 0 : -10
                }}
                transition={{ duration: 0.2 }}
                style={{ 
                  boxShadow: hoveredCard === index ? getGlowColor(service.color) : 'none',
                  textShadow: hoveredCard === index ? getGlowColor(service.color) : 'none'
                }}
              >
                <span className={`${getTextColorClass(service.color)} font-['Rajdhani'] font-bold`}>
                  TECH PRIME
                </span>
              </motion.div>
              
              {/* Image container with scan effect */}
              <div className="relative overflow-hidden rounded-md mt-4 border border-[#4cc9f0]/30">
                {/* Scan line effect */}
                <motion.div 
                  className="absolute inset-0 overflow-hidden z-10 pointer-events-none"
                  style={{ opacity: 0.3 }}
                  animate={{ 
                    opacity: hoveredCard === index ? 0.3 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.div 
                    className={`absolute h-[1px] w-full ${getTextColorClass(service.color)} left-0`}
                    animate={{ 
                      top: hoveredCard === index ? ["0%", "100%"] : "0%"
                    }}
                    transition={{ 
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "linear",
                      repeatDelay: 0
                    }}
                  />
                </motion.div>
                
                <img 
                  src={service.imageUrl} 
                  alt={service.imageAlt} 
                  className="w-full h-40 object-cover transition-all duration-700 group-hover:scale-110"
                />
                
                {/* Overlay with tech specs */}
                <motion.div 
                  className="absolute inset-0 bg-black/80 flex flex-col justify-end p-3 z-20"
                  initial={{ opacity: 0 }}
                  animate={{ 
                    opacity: hoveredCard === index ? 1 : 0
                  }}
                  transition={{ duration: 0.3 }}
                >
                  {/* Technical specs appear one by one */}
                  {['PERFORMANCE: 99%', 'LATENCY: 12ms', 'UPTIME: 99.9%'].map((spec, i) => (
                    <motion.div 
                      key={i}
                      className="flex items-center text-xs mb-1"
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ 
                        opacity: hoveredCard === index ? 1 : 0,
                        x: hoveredCard === index ? 0 : -10
                      }}
                      transition={{ duration: 0.2, delay: 0.1 + (i * 0.1) }}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${getTextColorClass(service.color)} mr-2`}></span>
                      <span className="font-mono text-white">{spec}</span>
                    </motion.div>
                  ))}
                </motion.div>
                
                {/* Holographic overlay effect */}
                <motion.div 
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-0 mix-blend-overlay"
                  animate={{
                    opacity: [0, 0.05, 0],
                    left: ['-100%', '100%', '100%']
                  }}
                  transition={{
                    duration: 1.5,
                    repeat: Infinity,
                    repeatDelay: 3
                  }}
                />
              </div>
              
              {/* Animated data-looking buttons */}
              <div className="mt-4 flex gap-2">
                <motion.button
                  className={`text-xs px-2 py-1 border ${hoveredCard === index ? 'border-[#00ff41]' : 'border-gray-700'} rounded transition-colors duration-300`}
                  whileHover={{ scale: 1.05 }}
                  style={{ 
                    boxShadow: hoveredCard === index ? getGlowColor(service.color) : 'none',
                  }}
                >
                  <span className={hoveredCard === index ? getTextColorClass(service.color) : 'text-gray-400'}>DETALHES</span>
                </motion.button>
                <motion.button
                  className={`text-xs px-2 py-1 border ${hoveredCard === index ? 'border-[#4cc9f0]' : 'border-gray-700'} rounded transition-colors duration-300`}
                  whileHover={{ scale: 1.05 }}
                  style={{ 
                    boxShadow: hoveredCard === index ? getGlowColor('blue') : 'none',
                  }}
                >
                  <span className={hoveredCard === index ? 'text-[#4cc9f0]' : 'text-gray-400'}>AGENDAR</span>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      {/* Circuit loader decoration */}
      <div className="mt-20 flex flex-col items-center">
        <motion.div 
          className="neon-line mb-10"
          initial={{ opacity: 0, width: "0%" }}
          whileInView={{ opacity: 1, width: "100%" }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />
        
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="relative"
        >
          <CircuitLoader 
            size={150} 
            lineColor="#00ff41" 
            nodeColor="#4cc9f0"
            pulseColor="#00ff41"
            className="opacity-40 md:opacity-60"
          />
          <motion.div
            className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-xs md:text-sm font-mono text-[#00ff41] bg-black/80 px-3 py-1.5 rounded-sm border border-[#00ff41]/30"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: 1.5 }}
          >
            STATUS: ONLINE
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
