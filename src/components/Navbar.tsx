import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Menu, X, Instagram } from 'lucide-react';
import { NAV_LINKS, CONTACT_INFO } from '../constants';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled ? 'bg-luxury-black/90 backdrop-blur-md py-4 border-b border-gold/10' : 'bg-transparent py-8'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Mobile Menu Icon */}
        <button
          className="lg:hidden text-luxury-white hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(true)}
          id="mobile-menu-open"
        >
          <Menu size={24} />
        </button>

        {/* Logo */}
        <a href="#" className="flex flex-col items-center group">
          <span className="font-serif text-2xl md:text-3xl font-bold tracking-widest text-gold text-glow-gold group-hover:scale-105 transition-transform">
            JB GUPTA
          </span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-luxury-white opacity-80">
            Jewellers
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-xs uppercase tracking-widest font-semibold text-luxury-white/70 hover:text-gold transition-colors relative group"
            >
              {link.name}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-gold transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
        </div>

        {/* Social Icons / Contact */}
        <div className="flex items-center gap-5">
          <a
            href={`https://instagram.com/${CONTACT_INFO.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-luxury-white/70 hover:text-gold transition-colors hidden sm:block"
          >
            <Instagram size={20} />
          </a>
          <a
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:block px-6 py-2 border border-gold/30 text-gold text-[10px] uppercase tracking-widest font-bold rounded-full hover:bg-gold hover:text-luxury-black transition-all"
          >
            Enquire Now
          </a>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '-100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '-100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-luxury-black z-[60] p-10 flex flex-col items-center justify-center lg:hidden"
          >
            <button
              className="absolute top-10 right-10 text-luxury-white hover:text-gold"
              onClick={() => setIsMobileMenuOpen(false)}
              id="mobile-menu-close"
            >
              <X size={32} />
            </button>
            <a href="#" className="mb-16 flex flex-col items-center">
              <span className="font-serif text-3xl font-bold tracking-widest text-gold text-glow-gold">
                JB GUPTA
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-luxury-white">
                Jewellers
              </span>
            </a>
            <div className="flex flex-col items-center gap-6">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className="text-xl uppercase tracking-[0.2em] font-serif text-luxury-white hover:text-gold"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-4 w-full mt-8">
                <a
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-10 py-4 gold-gradient text-luxury-black text-xs uppercase tracking-widest font-bold rounded-full text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Connect on WhatsApp
                </a>
                <a
                  href={`tel:${CONTACT_INFO.phone}`}
                  className="px-10 py-4 bg-white/5 border border-gold/40 text-gold text-xs uppercase tracking-widest font-bold rounded-full text-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  Call Us Directly
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
