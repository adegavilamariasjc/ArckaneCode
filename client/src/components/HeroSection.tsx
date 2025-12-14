import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState, useRef, lazy, Suspense } from 'react';
import MatrixRain from './MatrixRain';
import GlowingButton from './ui/GlowingButton';
import CyberText from './ui/CyberText';
// Utilizando lazy loading para componentes pesados
const HexagonGrid = lazy(() => import('./ui/HexagonGrid'));
import CircuitLoader from './ui/CircuitLoader';
import TerminalText from './ui/TerminalText';
import TiltCard from './ui/TiltCard';
import DataGrid from './ui/DataGrid';
import { useDevicePerformance } from '@/hooks/useDevicePerformance';
import LightBeam from './ui/LightBeam';
import StaticParticles from './ui/StaticParticles';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showIntro, setShowIntro] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  
  // Usar nosso hook de desempenho para otimizar a experiência
  const performance = useDevicePerformance();
  
  useEffect(() => {
    // Simulate initial loading sequence
    const timer = setTimeout(() => {
      setIsLoaded(true);
      setShowIntro(false);
    }, 3000);
    
    // Start main animation after intro
    const visibilityTimer = setTimeout(() => {
      setIsVisible(true);
    }, 3500);
    
    return () => {
      clearTimeout(timer);
      clearTimeout(visibilityTimer);
    };
  }, []);

  useEffect(() => {
    // Start video playback after it loads
    if (videoRef.current) {
      videoRef.current.play().catch(e => console.log("Video autoplay prevented:", e));
    }
  }, [showIntro]);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  // Animation variants for text elements
  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: 0.3 + (i * 0.1),
        duration: 0.8,
        ease: [0.43, 0.13, 0.23, 0.96]
      }
    })
  };
  
  // Intro animation variants
  const introVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { duration: 0.5 }
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.5 }
    }
  };

  // Cinematic intro screen
  const renderIntro = () => (
    <AnimatePresence>
      {showIntro && (
        <motion.div 
          className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center overflow-hidden"
          variants={introVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          <CircuitLoader size={200} className="mb-8" />
          <CyberText 
            text="ARCKANE CODE" 
            fontSize="2.5rem"
            glitchIntensity="high"
            color="#ffffff"
            glowColor="#00ff41"
            className="mb-4"
          />
          <div className="w-64 h-1 bg-black relative mb-4 overflow-hidden rounded-full">
            <motion.div 
              className="absolute h-full bg-gradient-to-r from-[#00ff41] to-[#4cc9f0]"
              initial={{ width: "0%" }}
              animate={{ width: "100%" }}
              transition={{ duration: 2.5, ease: "easeInOut" }}
            />
          </div>
          <div className="text-[#00ff41] text-sm font-['Rajdhani'] tracking-wider">
            INICIALIZANDO SISTEMAS
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  return (
    <>
      {renderIntro()}
      
      <section className="pt-32 pb-20 md:pt-40 md:pb-32 relative cyber-grid overflow-hidden min-h-screen">
        {/* Matrix Rain Animation Background - Otimizado por desempenho */}
        {performance.animationLevel !== 'low' ? (
          <MatrixRain 
            speed={performance.isMobile ? 0.5 : 0.8}
            density={performance.isMobile ? 10 : 15}
            opacity={performance.isMobile ? 0.03 : 0.05}
          />
        ) : (
          <div className="absolute inset-0 cyber-grid opacity-20 z-0"></div>
        )}
        
        {/* Efeitos visuais futuristas otimizados para desempenho */}
        <div className="absolute inset-0 pointer-events-none z-[1]">
          {performance.animationLevel === 'high' ? (
            <Suspense fallback={<div className="cyber-grid h-full w-full opacity-30"></div>}>
              <HexagonGrid density={10} primaryColor="#00ff41" secondaryColor="#4cc9f0" />
            </Suspense>
          ) : (
            <>
              {/* Alternativa leve para dispositivos com menos desempenho */}
              <div className="cyber-grid h-full w-full opacity-30"></div>
              <StaticParticles count={performance.isMobile ? 30 : 50} color="#00ff41" glowEffect={true} />
            </>
          )}
        </div>
        
        {/* Efeitos decorativos leves feitos apenas com CSS */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          {/* Light beams que usam apenas CSS para efeitos */}
          <LightBeam 
            color="#4cc9f0" 
            className="absolute top-20 left-20" 
            angle={45} 
            size={performance.isMobile ? "sm" : "md"}
            intensity={performance.isMobile ? "low" : "medium"}
            static={performance.isMobile}
          />
          <LightBeam 
            color="#00ff41" 
            className="absolute bottom-20 right-20" 
            angle={-30} 
            size={performance.isMobile ? "sm" : "md"}
            intensity={performance.isMobile ? "low" : "medium"}
            static={performance.isMobile}
          />
        </div>
        
        {/* Grid lines overlay (subtle) */}
        <div className="absolute inset-0 pointer-events-none z-[1] opacity-[0.03]" 
             style={{
                backgroundImage: `
                  linear-gradient(to right, rgba(76, 201, 240, 1) 1px, transparent 1px),
                  linear-gradient(to bottom, rgba(76, 201, 240, 1) 1px, transparent 1px)
                `,
                backgroundSize: '40px 40px'
             }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Logo */}
          <motion.div
            className="absolute top-0 left-1/2 transform -translate-x-1/2 mb-8 flex flex-col items-center"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.8 }}
          >
            <div className="relative">
              <div className="absolute -inset-3 bg-gradient-to-r from-[#00ff41]/20 to-[#4cc9f0]/20 rounded-full blur-md"></div>
              <CircuitLoader size={80} className="mb-1" />
            </div>
            <CyberText 
              text="ARCKANE CODE" 
              fontSize="1.2rem"
              glitchIntensity="low"
              color="#ffffff"
              glowColor="#00ff41"
              characterAnimation={false}
            />
          </motion.div>
        
          <div className="flex flex-col md:flex-row items-center pt-24">
            <div className="w-full md:w-1/2 mb-10 md:mb-0 pr-0 md:pr-8">
              <motion.div
                custom={0}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={textVariants}
              >
                <h1 className="text-4xl md:text-6xl font-['Orbitron'] font-bold mb-6 leading-tight relative">
                  <CyberText 
                    text="CONECTANDO" 
                    fontSize="inherit"
                    className="inline-block relative"
                    glitchIntensity="medium"
                    fontFamily="inherit"
                    scanEffect={false}
                  />
                  {" "}
                  <span className="gradient-text">INOVAÇÃO</span>
                  {" "} e {" "}
                  <CyberText 
                    text="FUTURO" 
                    fontSize="inherit"
                    className="inline-block"
                    glitchIntensity="low"
                    fontFamily="inherit"
                    scanEffect={false}
                  />
                </h1>
              </motion.div>
              
              <motion.p 
                className="text-lg md:text-xl text-gray-300 mb-8 font-['Rajdhani']"
                custom={1}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={textVariants}
              >
                Transformamos visões em realidade digital. Nossa expertise em tecnologias avançadas
                cria soluções personalizadas que impulsionam seu negócio para o amanhã, hoje.
              </motion.p>
              
              <motion.div 
                className="flex flex-wrap gap-4"
                custom={2}
                initial="hidden"
                animate={isVisible ? "visible" : "hidden"}
                variants={textVariants}
              >
                <GlowingButton 
                  onClick={() => scrollToSection('services')}
                  variant="green"
                  glow="medium"
                >
                  <span className="flex items-center">
                    <span className="mr-2">Explorar Serviços</span>
                    <i className="fas fa-arrow-right"></i>
                  </span>
                </GlowingButton>
                
                <GlowingButton 
                  onClick={() => scrollToSection('contact')}
                  variant="blue"
                  glow="soft"
                >
                  <span className="flex items-center">
                    <span className="mr-2">Iniciar Projeto</span>
                    <i className="fas fa-rocket"></i>
                  </span>
                </GlowingButton>
              </motion.div>
            </div>
            
            <motion.div 
              className="w-full md:w-1/2 relative"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
            >
              {/* Video container with multiple effects - otimizado baseado no dispositivo */}
              <TiltCard 
                tiltAmount={performance.isMobile ? 5 : 10} 
                glowAmount={performance.isMobile ? 0.3 : 0.5} 
                glowColor="#00ff41" 
                borderGlow={!performance.isLowPerformance}
                disabled={performance.isLowPerformance}
                className="mb-6"
              >
                {/* Scan line effect */}
                <motion.div 
                  className="absolute inset-0 overflow-hidden rounded-lg z-10 pointer-events-none"
                  style={{ opacity: 0.3 }}
                >
                  <motion.div 
                    className="absolute h-[2px] w-full bg-[#00ff41] left-0 mix-blend-overlay"
                    animate={{ top: ["0%", "100%"] }}
                    transition={{ 
                      repeat: Infinity,
                      duration: 1.5,
                      ease: "linear"
                    }}
                  />
                </motion.div>
                
                {/* Main video/image */}
                <div className="rounded-lg shadow-lg overflow-hidden h-[350px] w-full relative z-0">
                  <video 
                    ref={videoRef}
                    className="w-full h-full object-cover"
                    muted
                    loop
                    playsInline
                  >
                    <source src="https://cdn.coverr.co/videos/coverr-futuristic-city-generative-ai-4909/1080p.mp4" type="video/mp4" />
                    <img 
                      src="https://pixabay.com/get/gadbbee41c4d0e772c1b7b26f15a8550322fe111cb2328942e98f30363a34696fc94dd30485c2c50ac6e792f0c04dcb06_1280.jpg" 
                      alt="Futuristic cyberpunk cityscape with neon lights" 
                      className="w-full h-full object-cover"
                    />
                  </video>
                </div>
                
                {/* Data overlay */}
                <div className="absolute bottom-0 left-0 right-0 bg-black bg-opacity-70 p-3 border-t border-[#00ff41]/30">
                  <div className="flex justify-between items-center">
                    <div className="flex items-center">
                      <div className="w-2 h-2 rounded-full bg-[#00ff41] animate-pulse mr-2"></div>
                      <span className="text-xs text-[#00ff41] font-['Rajdhani']">LIVE DATA</span>
                    </div>
                    <div className="text-xs text-[#4cc9f0] font-mono">
                      {new Date().toISOString().split('T')[0]} / ID:9843AF
                    </div>
                  </div>
                </div>
              </TiltCard>
              
              {/* Data grid display - Otimizado para desempenho em mobile */}
              <div className="grid grid-cols-2 gap-3">
                <div className="h-[100px] border border-[#00ff41]/30 rounded bg-black/30 p-3 backdrop-blur-sm overflow-hidden">
                  <div className="text-xs text-[#00ff41] font-['Rajdhani'] mb-1 flex items-center">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#00ff41] mr-1.5 animate-pulse"></div>
                    TERMINAL_SYS.42
                  </div>
                  <div className="h-[70px] overflow-hidden">
                    {typeof window !== 'undefined' && window.innerWidth > 768 ? (
                      <TerminalText 
                        lines={[
                          "Iniciando diagnóstico de sistema",
                          "Verificando integridade de dados",
                          "Conexão estabelecida com sucesso"
                        ]}
                        typingSpeed={15}
                        startDelay={500}
                        lineDelay={200}
                        prefixColor="#00ff41"
                      />
                    ) : (
                      <div className="text-[#00ff41] text-xs font-mono mt-2">
                        <div>$ Diagnóstico completo</div>
                        <div className="mt-1">$ Sistemas operacionais</div>
                        <div className="mt-1">$ Conexão segura</div>
                      </div>
                    )}
                  </div>
                </div>
                
                <div className="h-[100px] border border-[#4cc9f0]/30 rounded overflow-hidden relative">
                  {typeof window !== 'undefined' && window.innerWidth > 768 ? (
                    <>
                      <div className="absolute inset-0">
                        <DataGrid 
                          columns={10}
                          rows={4}
                          cellSize={20}
                          density={0.2}
                          speed={0.3}
                        />
                      </div>
                      <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-black/60 pointer-events-none"></div>
                    </>
                  ) : (
                    <div className="absolute inset-0 bg-black/50 cyber-grid opacity-30"></div>
                  )}
                  <div className="absolute top-2 left-2 text-xs text-[#4cc9f0] font-['Rajdhani'] z-10">DATA_MATRIX</div>
                </div>
              </div>
              
              {/* Bottom floating badge */}
              <motion.div 
                className="absolute -bottom-4 -right-4 bg-black bg-opacity-80 border border-[#00ff41]/50 rounded-md p-2 z-20 shadow-lg"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.5, duration: 0.5 }}
              >
                <div className="flex items-center gap-2">
                  <div className="flex space-x-1">
                    {[1, 2, 3, 4, 5].map((n) => (
                      <div 
                        key={n} 
                        className="w-1 h-4 bg-[#00ff41]"
                        style={{ 
                          animationName: 'pulse',
                          animationDuration: '1.5s',
                          animationDelay: `${n * 0.1}s`,
                          animationIterationCount: 'infinite' 
                        }}
                      ></div>
                    ))}
                  </div>
                  <span className="text-xs font-mono text-white">SECURE CONNECTION</span>
                </div>
              </motion.div>
            </motion.div>
          </div>
          
          {/* Floating info badges */}
          <motion.div 
            className="absolute left-4 top-1/3 bg-black bg-opacity-60 border border-[#4cc9f0]/40 rounded-md p-2 max-w-[150px] hidden md:block"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ delay: 2, duration: 0.6 }}
          >
            <div className="text-xs font-['Rajdhani'] text-white">
              <div className="text-[#4cc9f0] font-semibold mb-1">TECNOLOGIA</div>
              <div className="flex flex-wrap gap-1 mt-1">
                {["React", "Node.js", "AI", "Cloud"].map((tech, i) => (
                  <span key={i} className="bg-[#1c2541] px-1 rounded text-[10px]">{tech}</span>
                ))}
              </div>
            </div>
          </motion.div>
          
          <motion.div 
            className="absolute right-4 bottom-1/3 bg-black bg-opacity-60 border border-[#00ff41]/40 rounded-md p-2 max-w-[150px] hidden md:block"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 0.8, x: 0 }}
            transition={{ delay: 2.3, duration: 0.6 }}
          >
            <div className="text-xs font-['Rajdhani'] text-white">
              <div className="text-[#00ff41] font-semibold mb-1">INOVAÇÃO</div>
              <div className="text-[10px]">
                Soluções de ponta para um mundo em constante evolução.
              </div>
            </div>
          </motion.div>
        </div>
        
        <motion.div 
          className="neon-line mt-20"
          initial={{ opacity: 0, width: "0%" }}
          animate={{ opacity: 1, width: "100%" }}
          transition={{ delay: 1.2, duration: 1.5 }}
        />
        
        {/* Cyberpunk-style statistics bar */}
        <motion.div 
          className="absolute bottom-0 left-0 right-0 h-8 bg-black bg-opacity-50 border-t border-[#00ff41]/30 flex justify-between items-center px-4 text-xs font-mono hidden lg:flex"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.5 }}
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center">
              <div className="w-2 h-2 rounded-full bg-[#00ff41] mr-1"></div>
              <span className="text-[#00ff41]">ONLINE</span>
            </div>
            <div className="text-[#4cc9f0]">NET:ACTIVE</div>
            <div className="text-white">VER:2.3.451</div>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="text-[#f8f9fa]">SYS:OPTIMAL</div>
            <div className="text-[#00ff41]">PING:23MS</div>
            <div className="text-[#4cc9f0]">{new Date().toLocaleTimeString()}</div>
          </div>
        </motion.div>
      </section>
      
      {/* Custom animation styling is provided in index.css */}
    </>
  );
}
