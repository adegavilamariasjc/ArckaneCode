import { motion } from 'framer-motion';

// Benefits data
const benefits = [
  {
    icon: "fas fa-microchip",
    title: "Tecnologia Avançada",
    description: "Utilizamos as tecnologias mais recentes e inovadoras para criar soluções à frente do mercado.",
    color: "blue"
  },
  {
    icon: "fas fa-palette",
    title: "Design Único",
    description: "Criamos interfaces visuais impressionantes e exclusivas que destacam a identidade da sua marca.",
    color: "pink"
  },
  {
    icon: "fas fa-user-friends",
    title: "Atendimento Personalizado",
    description: "Trabalhamos próximos aos clientes, entendendo necessidades específicas para entregar soluções sob medida.",
    color: "purple"
  },
  {
    icon: "fas fa-rocket",
    title: "Resultados Rápidos",
    description: "Metodologia ágil de desenvolvimento que garante entregas eficientes e dentro do prazo estabelecido.",
    color: "blue"
  }
];

// Get background color class based on the benefit color
const getBackgroundClass = (color: string) => {
  switch(color) {
    case 'blue': return 'bg-[#4cc9f0] bg-opacity-20';
    case 'pink': return 'bg-[#f72585] bg-opacity-20';
    case 'purple': return 'bg-[#7209b7] bg-opacity-20';
    default: return 'bg-[#4cc9f0] bg-opacity-20';
  }
};

// Get text color class based on the benefit color
const getTextColorClass = (color: string) => {
  switch(color) {
    case 'blue': return 'text-[#4cc9f0]';
    case 'pink': return 'text-[#f72585]';
    case 'purple': return 'text-[#7209b7]';
    default: return 'text-[#4cc9f0]';
  }
};

export default function WhyUsSection() {
  // Animation variants for staggered children
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { 
        duration: 0.5
      }
    }
  };

  return (
    <section id="why-us" className="py-20 relative cyber-grid">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-['Orbitron'] font-bold mb-4">
            <span className="text-white">Por que</span>{" "}
            <span className="text-[#4cc9f0]">escolher nós?</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-['Rajdhani'] text-lg">
            Comprometidos com excelência e inovação em cada projeto que desenvolvemos.
          </p>
        </motion.div>
        
        {/* Background image with low opacity */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <img 
            src="https://images.unsplash.com/photo-1550751827-4bd374c3f58b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&h=1080&q=80" 
            alt="Futuristic technological interface" 
            className="w-full h-full object-cover"
          />
        </div>
        
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative z-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
        >
          {benefits.map((benefit, index) => (
            <motion.div 
              key={index}
              className="bg-[#1c2541] border border-[#4cc9f0]/30 rounded-lg p-6 transition-all duration-300 card-glow"
              variants={itemVariants}
            >
              <div className={`w-16 h-16 mb-6 ${getBackgroundClass(benefit.color)} rounded-full flex items-center justify-center`}>
                <i className={`${benefit.icon} text-3xl ${getTextColorClass(benefit.color)}`}></i>
              </div>
              <h3 className="text-xl font-['Orbitron'] font-bold mb-3">{benefit.title}</h3>
              <p className="text-gray-300 font-['Rajdhani']">
                {benefit.description}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
      
      <div className="neon-line mt-20"></div>
    </section>
  );
}
