import { useState } from 'react';
import { motion } from 'framer-motion';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribing, setIsSubscribing] = useState(false);
  const [isSubscribed, setIsSubscribed] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 80,
        behavior: 'smooth'
      });
    }
  };

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    setIsSubscribing(true);
    
    try {
      // This would usually call an API endpoint to handle the subscription
      // Simulating API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Success
      setIsSubscribed(true);
      setEmail('');
      
      // Reset after 3 seconds
      setTimeout(() => {
        setIsSubscribed(false);
      }, 3000);
    } catch (error) {
      console.error('Error subscribing to newsletter:', error);
    } finally {
      setIsSubscribing(false);
    }
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-10 bg-[#1c2541] border-t border-[#4cc9f0]/30">
      <div className="container mx-auto px-4">
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-10"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div>
            <h3 className="text-xl font-['Orbitron'] font-bold mb-4">
              <span className="text-white">Tech</span>
              <span className="text-[#f72585]">Nova</span>
            </h3>
            <p className="text-gray-300 font-['Rajdhani']">
              Transformando ideias em realidade digital com soluções tecnológicas avançadas para impulsionar o seu negócio.
            </p>
          </div>
          
          <div>
            <h3 className="text-xl font-['Orbitron'] font-bold mb-4">Links Rápidos</h3>
            <ul className="space-y-2 font-['Rajdhani']">
              <li>
                <button 
                  onClick={() => scrollToSection('services')} 
                  className="text-gray-300 hover:text-[#f72585] transition-colors duration-300"
                >
                  Serviços
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('why-us')} 
                  className="text-gray-300 hover:text-[#f72585] transition-colors duration-300"
                >
                  Por que nós?
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('testimonials')} 
                  className="text-gray-300 hover:text-[#f72585] transition-colors duration-300"
                >
                  Depoimentos
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')} 
                  className="text-gray-300 hover:text-[#f72585] transition-colors duration-300"
                >
                  Contato
                </button>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="text-xl font-['Orbitron'] font-bold mb-4">Newsletter</h3>
            <p className="text-gray-300 mb-4 font-['Rajdhani']">
              Inscreva-se para receber novidades sobre tecnologia e nossos serviços.
            </p>
            {isSubscribed ? (
              <div className="bg-[#4cc9f0] bg-opacity-20 text-[#4cc9f0] p-2 rounded-md text-center font-['Rajdhani']">
                <i className="fas fa-check mr-2"></i> Inscrição realizada com sucesso!
              </div>
            ) : (
              <form className="flex" onSubmit={handleNewsletterSubmit}>
                <input 
                  type="email" 
                  placeholder="Seu email" 
                  className="px-4 py-2 bg-[#0b132b] border border-[#4cc9f0]/30 rounded-l-md focus:outline-none focus:border-[#f72585] transition-colors duration-300 text-white flex-grow"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-[#f72585] hover:bg-[#f72585]/90 rounded-r-md transition-colors duration-300 text-white"
                  disabled={isSubscribing}
                >
                  {isSubscribing ? (
                    <i className="fas fa-circle-notch fa-spin"></i>
                  ) : (
                    <i className="fas fa-paper-plane"></i>
                  )}
                </button>
              </form>
            )}
          </div>
        </motion.div>
        
        <div className="neon-line mt-10 mb-10"></div>
        
        <div className="text-center">
          <p className="text-gray-400 font-['Rajdhani']">
            &copy; {currentYear} TechNova. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
