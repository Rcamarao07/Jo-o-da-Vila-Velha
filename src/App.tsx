import { Clock, MapPin, Phone, Menu as MenuIcon, X, Globe } from "lucide-react";
import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { LanguageProvider, useLanguage } from "./LanguageContext";
import { translations } from "./i18n";

const MLink = motion.create(Link);

function Instagram(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

function Facebook(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}

// Translations imported from i18n


function ScrollToHash() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      setTimeout(() => {
        const element = document.getElementById(hash.replace('#', ''));
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 50);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [pathname, hash]);

  return null;
}

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { language, setLanguage } = useLanguage();
  const t = translations[language].nav;

  const toggleLanguage = () => {
    setLanguage(language === 'pt' ? 'en' : 'pt');
  };

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-[#FDFBF7]/95 border-b border-[#2D2926]/10 pt-4 pb-4 px-6 md:px-10 flex justify-between items-center transition-all duration-300 backdrop-blur-sm">
        <div className="flex flex-col">
          <MLink to="/" onClick={() => { setIsMenuOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.9, y: 2 }} className="text-xl md:text-3xl font-serif font-light tracking-tighter text-[#2D2926] leading-none hover:text-[#8B2620] transition-colors block">
            João da Vila Velha
          </MLink>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-8 text-[11px] uppercase tracking-[0.2em] font-sans font-medium text-[#2D2926] items-center">
          <MLink to="/menu" whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors">{t.menu}</MLink>
          <MLink to="/#avaliacoes" whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors">{t.reviews}</MLink>
          <MLink to="/#sobre" whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors">{t.about}</MLink>
          <MLink to="#contactos" whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors">{t.contacts}</MLink>
        </div>
        
        <div className="hidden md:flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="flex items-center gap-1 text-[11px] uppercase tracking-[0.2em] font-sans font-medium hover:text-[#8B2620] transition-colors"
          >
            <Globe className="w-4 h-4" />
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
          <MLink to="#contactos" whileTap={{ scale: 0.95 }} className="px-6 py-2 border border-[#2D2926] text-[11px] uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#2D2926] hover:text-white transition-colors duration-300">
            {t.reserve}
          </MLink>
        </div>

        {/* Mobile Controls */}
        <div className="md:hidden flex items-center gap-4">
          <button 
            onClick={toggleLanguage}
            className="text-[#2D2926] flex items-center gap-1 text-[11px] font-medium"
          >
            <Globe className="w-4 h-4" />
            {language === 'pt' ? 'EN' : 'PT'}
          </button>
          
          {/* Mobile Hamburger Toggle */}
          <motion.button 
            whileTap={{ scale: 0.8 }}
            className="text-[#2D2926] p-2 -mr-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
          </motion.button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FDFBF7] pt-28 px-6 flex flex-col justify-between pb-12 md:hidden overflow-y-auto">
          <div className="flex flex-col gap-8 text-center text-xl font-serif font-light text-[#2D2926] mt-4">
            <MLink to="/menu" onClick={() => setIsMenuOpen(false)} whileTap={{ scale: 0.95 }} className="hover:text-[#8B2620] transition-colors block">{t.menu}</MLink>
            <div className="h-px w-12 bg-[#2D2926]/10 mx-auto"></div>
            <MLink to="/#avaliacoes" onClick={() => setIsMenuOpen(false)} whileTap={{ scale: 0.95 }} className="hover:text-[#8B2620] transition-colors block">{t.reviews}</MLink>
            <div className="h-px w-12 bg-[#2D2926]/10 mx-auto"></div>
            <MLink to="/#sobre" onClick={() => setIsMenuOpen(false)} whileTap={{ scale: 0.95 }} className="hover:text-[#8B2620] transition-colors block">{t.about}</MLink>
            <div className="h-px w-12 bg-[#2D2926]/10 mx-auto"></div>
            <MLink to="#contactos" onClick={() => setIsMenuOpen(false)} whileTap={{ scale: 0.95 }} className="hover:text-[#8B2620] transition-colors block">{t.contacts}</MLink>
          </div>
          
          <div className="flex flex-col items-center gap-8 mt-12">
            <MLink to="#contactos" onClick={() => setIsMenuOpen(false)} whileTap={{ scale: 0.95 }} className="w-full text-center px-6 py-4 border border-[#2D2926] text-[11px] uppercase tracking-[0.2em] font-sans font-medium bg-[#2D2926] text-white transition-colors duration-300 block">
              {t.reserve}
            </MLink>
            <div className="flex flex-col items-center text-[#2D2926]/50 text-[10px] uppercase tracking-widest gap-3">
              <div className="flex gap-4">
                <motion.a href="https://www.instagram.com/joaodavilavelha/" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors p-2 text-[#2D2926] block">
                  <Instagram className="w-6 h-6 md:w-8 md:h-8" />
                </motion.a>
                <motion.a href="https://www.facebook.com/joaodavilavelha" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors p-2 text-[#2D2926] block">
                  <Facebook className="w-6 h-6 md:w-8 md:h-8" />
                </motion.a>
              </div>
              <span>{t.follow}</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

function Footer() {
  const { language } = useLanguage();
  const t = translations[language].footer;

  return (
    <footer id="contactos" className="border-t border-[#2D2926]/10 pt-16 mt-8">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col gap-16 mb-24">
        
        {/* Contact Info Grid */}
        <div className="flex flex-col md:flex-row justify-between gap-12 md:gap-8">
          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mb-6 text-[#2D2926]">{t.visit}</span>
            <div className="flex flex-col items-center md:items-start gap-4 text-[#2D2926]">
              <MapPin className="w-5 h-5 opacity-50" />
              <div className="font-serif font-light leading-relaxed text-lg">
                Rua Serpa Pinto, 42<br />
                2640-534 Mafra<br />
                Portugal
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mb-6 text-[#2D2926]">{t.contacts}</span>
            <div className="flex flex-col items-center md:items-start gap-4 text-[#2D2926]">
              <Phone className="w-5 h-5 opacity-50 flex-shrink-0" />
              <div className="font-serif font-light leading-relaxed text-lg">
                <span>+351 261 811 823</span><br/>
                <span className="text-sm opacity-50 font-sans tracking-wide">{t.callinfo}</span><br />
                <span className="text-base font-medium mt-2 block tracking-wide italic text-[#8B2620]">{t.takeaway}</span>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center md:items-start text-center md:text-left flex-1">
            <span className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mb-6 text-[#2D2926]">{t.hours}</span>
            <div className="flex flex-col items-center md:items-start gap-4 text-[#2D2926]">
              <Clock className="w-5 h-5 opacity-50" />
              <div className="font-serif font-light leading-relaxed space-y-2 text-lg">
                <div>
                  <span className="block font-medium">{t.days}</span>
                  12:00 – 15:00<br/>
                  19:00 – 21:30
                </div>
                <div className="opacity-50 text-sm mt-3 pt-3 border-t border-[#2D2926]/10 inline-block font-sans">
                  {t.closed}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="w-full max-w-4xl mx-auto h-[280px] shadow-sm bg-transparent border border-[#2D2926]/10 p-2">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3103.9554622080775!2d-9.339045224322442!3d38.93669507956488!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0xd1ed7dad11ee37f%3A0xa9507e95181b7f6c!2sJo%C3%A3o%20da%20Vila%20Velha!5e0!3m2!1spt-PT!2spt!4v1715096500000!5m2!1spt-PT!2spt" 
            width="100%" 
            height="100%" 
            style={{ border: 0, filter: 'sepia(0.4) saturate(0.8) grayscale(0.5) opacity(0.9) contrast(1.1) hue-rotate(-10deg)' }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="w-full h-full object-cover"
          ></iframe>
        </div>
      </div>
      
      <div className="border-t border-[#2D2926]/10 px-6 md:px-10 py-6 md:h-16 flex flex-col md:flex-row items-center justify-between text-[9px] uppercase tracking-[0.2em] font-sans opacity-50 bg-[#FDFBF7] gap-4 md:gap-0">
        <span>Mafra • Portugal</span>
        <div className="flex flex-col md:flex-row items-center justify-center gap-4 text-center">
          <div className="flex gap-4 -mb-2 md:mb-0">
            <motion.a href="https://www.instagram.com/joaodavilavelha/" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors flex items-center justify-center">
              <Instagram className="w-5 h-5 md:w-6 md:h-6" />
            </motion.a>
            <motion.a href="https://www.facebook.com/joaodavilavelha" target="_blank" rel="noopener noreferrer" whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }} className="hover:text-[#8B2620] transition-colors flex items-center justify-center">
              <Facebook className="w-5 h-5 md:w-6 md:h-6" />
            </motion.a>
          </div>
          <span>© {new Date().getFullYear()} João da Vila Velha</span>
        </div>
      </div>
    </footer>
  );
}

function Home() {
  const { language } = useLanguage();
  const t = translations[language].hero;
  const tAbout = translations[language].about;

  return (
    <>
      <section className="pt-40 pb-20 px-6 md:px-10 max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center min-h-[90vh]">
        <div className="flex-1 space-y-8 w-full max-w-2xl text-center lg:text-left">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-serif font-light text-[#2D2926] leading-[1.1] tracking-tight"
          >
            João da<br />
            <span className="font-normal italic text-[#8B2620]">Vila Velha</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl font-light font-serif leading-relaxed text-[#2D2926]/70 max-w-lg mx-auto lg:mx-0"
          >
            {t.subtitle}
          </motion.p>
          <motion.div 
            initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.4 }}
            className="pt-8 flex gap-6 mt-8 justify-center lg:justify-start"
          >
            <MLink whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} to="/menu" className="px-8 py-4 bg-[#2D2926] text-white text-[11px] uppercase tracking-[0.2em] font-sans font-medium hover:bg-[#8B2620] transition-colors duration-300">
              {t.btn}
            </MLink>
          </motion.div>
        </div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1, delay: 0.2 }}
          className="flex-1 w-full aspect-[4/5] max-h-[70vh] bg-[#2D2926]/5 rounded-sm relative overflow-hidden group"
        >
          <img 
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&q=80" 
            alt="Interior acolhedor do restaurante João da Vila Velha" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-black/10 mix-blend-multiply"></div>
        </motion.div>
      </section>

      <section id="sobre" className="py-24 px-6 md:px-10 bg-[#2D2926] text-white">
        <div className="max-w-5xl mx-auto text-center space-y-12">
          <motion.span 
            initial={{ opacity: 0 }} whileInView={{ opacity: 0.4 }} viewport={{ once: true }}
            className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 block"
          >
            {tAbout.label}
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.2 }}
            className="text-4xl md:text-6xl font-serif font-light leading-snug"
          >
            {tAbout.title}
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.4 }}
            className="font-light font-serif text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed"
          >
            {tAbout.text}
          </motion.p>
        </div>
      </section>
      
      {/* Reviews Section */}
      <Reviews />
    </>
  );
}

function Reviews() {
  const { language } = useLanguage();
  const t = translations[language].reviews;
  const reviewsList = translations[language].reviewsList;

  return (
    <section id="avaliacoes" className="pt-24 pb-8 px-6 md:px-10 max-w-5xl mx-auto w-full bg-[#FDFBF7] relative">
      <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
        <span className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mb-4 text-[#2D2926]">{t.label}</span>
        <h2 className="text-4xl md:text-5xl font-serif font-light text-[#2D2926] mb-4">{t.title}</h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
        {reviewsList.map((review, idx) => (
          <div key={idx} className="p-8 border border-[#2D2926]/10 hover:border-[#2D2926]/30 transition-colors bg-white/50 backdrop-blur-sm">
            <div className="flex gap-1 mb-6 text-[#8B2620]">
              {[...Array(review.rating)].map((_, i) => (
                <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                </svg>
              ))}
            </div>
            <h3 className="text-xl font-serif mb-4 text-[#2D2926]">{review.title}</h3>
            <p className="font-serif font-light leading-relaxed text-[#2D2926]/70 mb-6">"{review.text}"</p>
            <p className="font-sans text-[10px] uppercase tracking-widest text-[#2D2926] font-medium">— {review.author}</p>
          </div>
        ))}
      </div>
      
      <div className="mt-16 text-center">
        <a href="https://www.tripadvisor.pt/Restaurant_Review-g189159-d7738403-Reviews-Joao_da_Vila_Velha-Mafra_Lisbon_District_Central_Portugal.html" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white border border-[#2D2926]/20 text-[11px] uppercase tracking-[0.2em] font-sans font-medium text-[#2D2926] hover:bg-[#8B2620] hover:text-white hover:border-[#8B2620] transition-all duration-300 shadow-sm">
          {t.btn}
        </a>
      </div>
    </section>
  );
}

function Menu() {
  const { language } = useLanguage();
  const t = translations[language].menuPage;
  const menuCategories = translations[language].menuCategories;

  return (
    <div className="pt-32 pb-24 px-6 md:px-10 max-w-4xl mx-auto min-h-screen">
      <div className="text-center mb-16 md:mb-24 flex flex-col items-center">
        <span className="font-sans text-[10px] uppercase tracking-[0.4em] opacity-40 mb-4 text-[#2D2926]">{t.label}</span>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-light text-[#2D2926] mb-8">{t.title}</h1>
        <div className="h-px w-24 bg-[#8B2620]/30 mx-auto"></div>
      </div>

      <div className="space-y-20 md:space-y-24">
        {menuCategories.map((category, index) => (
          <section key={index}>
            <h2 className="text-2xl font-serif font-light text-center mb-10 text-[#8B2620] italic">
              {category.title}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {category.items.map((item, itemIndex) => (
                <div key={itemIndex} className="flex justify-between items-baseline border-b border-[#2D2926]/10 pb-4 group">
                  <span className="font-serif text-[#2D2926] pr-4 group-hover:text-[#8B2620] transition-colors">{item.name}</span>
                  <span className="font-sans text-sm font-medium text-[#2D2926]/70 whitespace-nowrap">{item.price}</span>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <Router>
        <ScrollToHash />
        <div className="min-h-screen flex flex-col bg-[#FDFBF7] selection:bg-[#8B2620] selection:text-white font-sans">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/menu" element={<Menu />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </Router>
    </LanguageProvider>
  );
}
