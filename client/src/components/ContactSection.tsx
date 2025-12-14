import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { apiRequest } from '@/lib/queryClient';
import { useToast } from '@/hooks/use-toast';

// Contact form data type
type ContactFormData = {
  name: string;
  email: string;
  subject: string;
  message: string;
};

// Contact information data
const contactInfo = [
  {
    icon: "fas fa-map-marker-alt",
    title: "Endereço",
    text: "Av. Tecnologia, 1000 - São Paulo, SP",
    color: "blue"
  },
  {
    icon: "fas fa-phone",
    title: "Telefone",
    text: "+55 (11) 9999-9999",
    color: "pink"
  },
  {
    icon: "fas fa-envelope",
    title: "Email",
    text: "contato@technova.com.br",
    color: "purple"
  },
  {
    icon: "fas fa-clock",
    title: "Horário de Atendimento",
    text: "Segunda a Sexta: 9h às 18h",
    color: "blue"
  }
];

// Social media data
const socialMedia = [
  { icon: "fab fa-facebook-f", url: "#", color: "blue" },
  { icon: "fab fa-instagram", url: "#", color: "pink" },
  { icon: "fab fa-linkedin-in", url: "#", color: "blue" },
  { icon: "fab fa-github", url: "#", color: "purple" }
];

// Get background color class based on the item color
const getBackgroundClass = (color: string) => {
  switch(color) {
    case 'blue': return 'bg-[#4cc9f0] bg-opacity-20';
    case 'pink': return 'bg-[#f72585] bg-opacity-20';
    case 'purple': return 'bg-[#7209b7] bg-opacity-20';
    default: return 'bg-[#4cc9f0] bg-opacity-20';
  }
};

// Get text color class based on the item color
const getTextColorClass = (color: string) => {
  switch(color) {
    case 'blue': return 'text-[#4cc9f0]';
    case 'pink': return 'text-[#f72585]';
    case 'purple': return 'text-[#7209b7]';
    default: return 'text-[#4cc9f0]';
  }
};

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();
  
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();
  
  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    try {
      await apiRequest('POST', '/api/contact', data);
      setIsSuccess(true);
      reset();
      toast({
        title: "Mensagem enviada!",
        description: "Agradecemos seu contato. Nossa equipe responderá em breve.",
        variant: "default",
      });
    } catch (error) {
      console.error('Error submitting form:', error);
      toast({
        title: "Erro!",
        description: "Houve um problema ao enviar sua mensagem. Por favor, tente novamente.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-20 relative cyber-grid">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <h2 className="text-3xl md:text-4xl font-['Orbitron'] font-bold mb-4">
            <span className="text-white">Entre em</span>{" "}
            <span className="text-[#4cc9f0]">Contato</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto font-['Rajdhani'] text-lg">
            Estamos prontos para transformar suas ideias em realidade digital.
          </p>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div 
            className="order-2 md:order-1"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            {isSuccess ? (
              <div className="bg-[#4cc9f0] bg-opacity-20 border border-[#4cc9f0] rounded-md p-6 text-center">
                <div className="w-16 h-16 rounded-full bg-[#4cc9f0] bg-opacity-20 flex items-center justify-center mx-auto mb-4">
                  <i className="fas fa-check text-2xl text-[#4cc9f0]"></i>
                </div>
                <h3 className="text-xl font-['Orbitron'] font-bold mb-2">Mensagem Enviada!</h3>
                <p className="text-gray-300 font-['Rajdhani'] mb-4">
                  Agradecemos seu contato. Nossa equipe responderá em breve.
                </p>
                <button 
                  type="button" 
                  className="px-6 py-2 rounded-md bg-[#4cc9f0] hover:bg-[#4cc9f0]/80 transition-colors duration-300 font-medium text-white font-['Rajdhani']"
                  onClick={() => setIsSuccess(false)}
                >
                  Enviar Nova Mensagem
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-white font-['Rajdhani'] mb-2">Nome Completo</label>
                  <input 
                    type="text" 
                    id="name" 
                    className="w-full px-4 py-3 bg-[#1c2541] border border-[#4cc9f0]/30 rounded-md focus:outline-none focus:border-[#f72585] transition-colors duration-300 text-white" 
                    placeholder="Seu nome"
                    {...register("name", { required: "Nome é obrigatório" })}
                  />
                  {errors.name && (
                    <p className="text-[#f72585] text-sm mt-1">{errors.name.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-white font-['Rajdhani'] mb-2">Email</label>
                  <input 
                    type="email" 
                    id="email" 
                    className="w-full px-4 py-3 bg-[#1c2541] border border-[#4cc9f0]/30 rounded-md focus:outline-none focus:border-[#f72585] transition-colors duration-300 text-white" 
                    placeholder="seu.email@exemplo.com"
                    {...register("email", { 
                      required: "Email é obrigatório",
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: "Email inválido"
                      }
                    })}
                  />
                  {errors.email && (
                    <p className="text-[#f72585] text-sm mt-1">{errors.email.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="subject" className="block text-white font-['Rajdhani'] mb-2">Assunto</label>
                  <select 
                    id="subject" 
                    className="w-full px-4 py-3 bg-[#1c2541] border border-[#4cc9f0]/30 rounded-md focus:outline-none focus:border-[#f72585] transition-colors duration-300 text-white" 
                    {...register("subject", { required: "Selecione um assunto" })}
                    defaultValue=""
                  >
                    <option value="" disabled>Selecione um assunto</option>
                    <option value="website">Criação de Site</option>
                    <option value="app">Desenvolvimento de Aplicativo</option>
                    <option value="automation">Automação com N8N</option>
                    <option value="chatbot">Chatbot com IA</option>
                    <option value="ai">Soluções com IA</option>
                    <option value="kiosk">Totens de Autoatendimento</option>
                    <option value="other">Outro</option>
                  </select>
                  {errors.subject && (
                    <p className="text-[#f72585] text-sm mt-1">{errors.subject.message}</p>
                  )}
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-white font-['Rajdhani'] mb-2">Mensagem</label>
                  <textarea 
                    id="message" 
                    rows={5} 
                    className="w-full px-4 py-3 bg-[#1c2541] border border-[#4cc9f0]/30 rounded-md focus:outline-none focus:border-[#f72585] transition-colors duration-300 text-white" 
                    placeholder="Descreva seu projeto ou necessidade..."
                    {...register("message", { required: "Mensagem é obrigatória" })}
                  ></textarea>
                  {errors.message && (
                    <p className="text-[#f72585] text-sm mt-1">{errors.message.message}</p>
                  )}
                </div>
                
                <div>
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full px-6 py-3 rounded-md bg-gradient-to-r from-[#f72585] to-[#7209b7] hover:shadow-neon-pink transition-all duration-300 font-medium text-white font-['Rajdhani'] disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <>
                        <i className="fas fa-circle-notch fa-spin mr-2"></i> Enviando...
                      </>
                    ) : "Enviar Mensagem"}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
          
          <motion.div 
            className="order-1 md:order-2"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-[#1c2541] border border-[#4cc9f0]/30 rounded-lg p-8 h-full transition-all duration-300 card-glow">
              <h3 className="text-2xl font-['Orbitron'] font-bold mb-6">Informações de Contato</h3>
              
              <div className="space-y-6">
                {contactInfo.map((item, index) => (
                  <div key={index} className="flex items-start">
                    <div className={`w-12 h-12 rounded-full ${getBackgroundClass(item.color)} flex items-center justify-center mr-4`}>
                      <i className={`${item.icon} text-lg ${getTextColorClass(item.color)}`}></i>
                    </div>
                    <div>
                      <h4 className="font-bold text-white font-['Rajdhani']">{item.title}</h4>
                      <p className="text-gray-300 font-['Rajdhani']">{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-10">
                <h4 className="font-bold text-white font-['Rajdhani'] mb-4">Redes Sociais</h4>
                <div className="flex space-x-4">
                  {socialMedia.map((social, index) => (
                    <a 
                      key={index}
                      href={social.url} 
                      className={`w-10 h-10 rounded-full ${getBackgroundClass(social.color)} flex items-center justify-center hover:${social.color === 'blue' ? 'bg-[#4cc9f0]' : social.color === 'pink' ? 'bg-[#f72585]' : 'bg-[#7209b7]'} hover:bg-opacity-30 transition-colors duration-300`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit our ${social.icon.replace('fab fa-', '')}`}
                    >
                      <i className={`${social.icon} ${getTextColorClass(social.color)}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
