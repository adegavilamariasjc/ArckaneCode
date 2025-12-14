import { Helmet } from 'react-helmet';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import ServicesSection from '@/components/ServicesSection';
import WhyUsSection from '@/components/WhyUsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Helmet>
        <title>TechNova - Futuristic Digital Solutions</title>
        <meta name="description" content="TechNova provides advanced tech solutions including web development, mobile apps, AI chatbots, automations, and self-service kiosks. Transform your business with our innovative services." />
        <meta property="og:title" content="TechNova - Futuristic Digital Solutions" />
        <meta property="og:description" content="Cutting-edge technology solutions to transform your business with innovative digital services" />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://technova.com" />
        <meta property="og:image" content="https://images.unsplash.com/photo-1550751827-4bd374c3f58b" />
        <link 
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Orbitron:wght@400;500;600;700;800&family=Rajdhani:wght@400;500;600;700&display=swap" 
          rel="stylesheet"
        />
        <link 
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" 
          rel="stylesheet"
        />
      </Helmet>
      <div className="font-inter">
        <Header />
        <main>
          <HeroSection />
          <ServicesSection />
          <WhyUsSection />
          <TestimonialsSection />
          <ContactSection />
        </main>
        <Footer />
      </div>
    </>
  );
}
