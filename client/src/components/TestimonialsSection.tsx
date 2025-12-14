import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

// Testimonial data
const testimonials = [
  {
    quote: "A TechNova transformou completamente nossa presença digital com um site impressionante e um sistema de e-commerce que superou todas as nossas expectativas. Os resultados foram imediatos!",
    name: "Ana Silva",
    title: "CEO da TechStyle",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    quote: "O chatbot com IA que a TechNova implementou para nossa empresa reduziu nossos custos de atendimento em 40% e melhorou significativamente a satisfação dos clientes. Estamos extremamente satisfeitos!",
    name: "Carlos Mendes",
    title: "Diretor de Inovação da GlobalTech",
    image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  },
  {
    quote: "Os totens de autoatendimento desenvolvidos pela TechNova revolucionaram nosso restaurante. O fluxo de pedidos melhorou e agora conseguimos atender mais clientes com maior eficiência.",
    name: "Mariana Ribeiro",
    title: "Proprietária do Bistro Gourmet",
    image: "https://images.unsplash.com/photo-1589156280159-27698a70f29e?ixlib=rb-4.0.3&auto=format&fit=crop&w=150&h=150&q=80"
  }
];

export default function TestimonialsSection() {
  const [position, setPosition] = useState(0);
  const [itemsPerView, setItemsPerView] = useState(3);
  const [maxPosition, setMaxPosition] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);

  // Update slider configuration based on screen size
  useEffect(() => {
    const updateSliderView = () => {
      let itemsCount = 1;
      if (window.innerWidth >= 1024) {
        itemsCount = 3;
      } else if (window.innerWidth >= 768) {
        itemsCount = 2;
      }
      
      setItemsPerView(itemsCount);
      setMaxPosition(Math.max(0, testimonials.length - itemsCount));
      
      // Adjust position if needed after resize
      if (position > testimonials.length - itemsCount) {
        setPosition(Math.max(0, testimonials.length - itemsCount));
      }
    };

    updateSliderView();
    window.addEventListener('resize', updateSliderView);
    return () => window.removeEventListener('resize', updateSliderView);
  }, [position]);

  const handlePrev = () => {
    setPosition(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setPosition(prev => Math.min(maxPosition, prev + 1));
  };

  return (
    <section id="testimonials" className="py-20 relative">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-['Orbitron'] font-bold mb-4">
            <span className="text-white">Depoimentos de</span>{" "}
            <span className="text-[#f72585]">Clientes</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-['Rajdhani'] text-lg">
            Veja o que nossos clientes estão dizendo sobre nossas soluções tecnológicas.
          </p>
        </motion.div>
        
        {/* Testimonial slider */}
        <div className="testimonial-slider relative">
          <div className="overflow-hidden">
            <motion.div 
              ref={trackRef}
              className="testimonial-track flex px-2"
              animate={{ 
                x: `calc(-${position * (100 / itemsPerView)}%)` 
              }}
              transition={{ 
                type: "spring", 
                stiffness: 300, 
                damping: 30 
              }}
            >
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className={`testimonial-item px-2 ${
                    itemsPerView === 3 
                      ? 'min-w-[33.333%]' 
                      : itemsPerView === 2 
                        ? 'min-w-[50%]' 
                        : 'min-w-[100%]'
                  }`}
                >
                  <motion.div 
                    className="bg-[#1c2541] border border-[#4cc9f0]/30 rounded-lg p-6 h-full transition-all duration-300 card-glow"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                  >
                    <div className="flex items-center mb-4">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <i key={i} className="fas fa-star text-[#f72585]"></i>
                        ))}
                      </div>
                    </div>
                    <p className="text-gray-300 mb-6 font-['Rajdhani']">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center">
                      <div className="w-12 h-12 rounded-full overflow-hidden mr-4">
                        <img 
                          src={testimonial.image} 
                          alt={testimonial.name} 
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div>
                        <h4 className="font-bold text-white font-['Rajdhani']">{testimonial.name}</h4>
                        <p className="text-sm text-gray-400 font-['Rajdhani']">{testimonial.title}</p>
                      </div>
                    </div>
                  </motion.div>
                </div>
              ))}
            </motion.div>
          </div>
          
          {/* Slider controls */}
          <div className="flex justify-center mt-10 gap-4">
            <button 
              onClick={handlePrev}
              disabled={position === 0}
              className="w-12 h-12 rounded-full bg-[#1c2541] border border-[#4cc9f0] hover:border-[#f72585] transition-colors duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Previous testimonial"
            >
              <i className="fas fa-chevron-left text-white"></i>
            </button>
            <button 
              onClick={handleNext}
              disabled={position >= maxPosition}
              className="w-12 h-12 rounded-full bg-[#1c2541] border border-[#4cc9f0] hover:border-[#f72585] transition-colors duration-300 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label="Next testimonial"
            >
              <i className="fas fa-chevron-right text-white"></i>
            </button>
          </div>
        </div>
      </div>
      
      <div className="neon-line mt-20"></div>
    </section>
  );
}
