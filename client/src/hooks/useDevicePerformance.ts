import { useState, useEffect } from 'react';

// Hook para detectar capacidades do dispositivo e otimizar renderização de componentes
export function useDevicePerformance() {
  const [performance, setPerformance] = useState({
    isLowPerformance: false,
    isMobile: false,
    isTablet: false,
    isDesktop: true,
    canUseHeavyAnimations: true,
    animationLevel: 'high' as 'low' | 'medium' | 'high'
  });

  useEffect(() => {
    const checkPerformance = () => {
      // Detectar tipo de dispositivo pelo tamanho da tela
      const width = window.innerWidth;
      const isMobile = width < 768;
      const isTablet = width >= 768 && width < 1024;
      const isDesktop = width >= 1024;

      // Estimativa de desempenho baseada em heurísticas
      // Dispositivos móveis são considerados de menor desempenho por padrão
      let isLowPerformance = isMobile;
      
      // Verificar se o navegador suporta a API de detecção de hardware concurrency
      if (typeof navigator !== 'undefined' && 'hardwareConcurrency' in navigator) {
        // CPUs com menos cores provavelmente terão menor desempenho
        if (navigator.hardwareConcurrency <= 4) {
          isLowPerformance = true;
        }
      }
      
      // Verificar se o dispositivo é um iPhone ou iPad (geralmente têm problemas com animações Canvas)
      const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
      if (isIOS) {
        isLowPerformance = true;
      }
      
      // Definir nível de animações com base nos fatores acima
      let animationLevel: 'low' | 'medium' | 'high' = 'high';
      
      if (isLowPerformance && isMobile) {
        animationLevel = 'low';
      } else if (isMobile || isTablet || isLowPerformance) {
        animationLevel = 'medium';
      }
      
      // Determinar se podemos usar animações pesadas
      const canUseHeavyAnimations = animationLevel !== 'low';

      setPerformance({
        isLowPerformance,
        isMobile,
        isTablet,
        isDesktop,
        canUseHeavyAnimations,
        animationLevel
      });
    };

    // Verificar performance no carregamento inicial
    checkPerformance();
    
    // Atualizar em mudanças de tamanho de tela
    window.addEventListener('resize', checkPerformance);
    
    return () => {
      window.removeEventListener('resize', checkPerformance);
    };
  }, []);

  return performance;
}