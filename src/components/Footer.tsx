import { motion } from 'motion/react';
import { NAV_LINKS, CONTACT_INFO } from '../constants';
import { Instagram, Facebook, Twitter, Mail, MessageCircle } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-luxury-black pt-24 pb-12 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="lg:col-span-1">
            <a href="#" className="flex flex-col mb-8">
              <span className="font-serif text-3xl font-bold tracking-widest text-gold text-glow-gold">
                JB GUPTA
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-luxury-white opacity-80">
                Jewellers
              </span>
            </a>
            <p className="text-luxury-white/50 text-sm leading-relaxed mb-8">
              Defining Indian elegance through timeless craftsmanship and pure gold tradition since 1950. Your legacy, our masterpiece.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://facebook.com/jbguptajewellers"
                target="_blank"
                rel="noopener noreferrer" 
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-luxury-white/60 hover:bg-gold hover:text-luxury-black transition-all"
              >
                <Facebook size={18} />
              </a>
              <a 
                href={`https://www.instagram.com/${CONTACT_INFO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-luxury-white/60 hover:bg-gold hover:text-luxury-black transition-all"
              >
                <Instagram size={18} />
              </a>
              <a 
                href="https://wa.me/919871467890"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-luxury-white/60 hover:bg-gold hover:text-luxury-black transition-all"
              >
                <MessageCircle size={18} />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Quick Links</h4>
            <ul className="space-y-4">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="text-luxury-white/40 hover:text-gold transition-colors text-sm uppercase tracking-widest block">
                    {link.name}
                  </a>
                </li>
              ))}
              <li>
                <a 
                  href={`https://wa.me/${CONTACT_INFO.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-luxury-white/40 hover:text-gold transition-colors text-sm uppercase tracking-widest block"
                >
                  WhatsApp Consultation
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Collections</h4>
            <ul className="space-y-4 text-sm uppercase tracking-widest text-luxury-white/40">
              <li className="hover:text-gold transition-colors cursor-pointer">Bridal Wear</li>
              <li className="hover:text-gold transition-colors cursor-pointer">Daily Diamonds</li>
              <li className="hover:text-gold transition-colors cursor-pointer">Antique Gold</li>
              <li className="hover:text-gold transition-colors cursor-pointer">Solitaires</li>
              <li className="hover:text-gold transition-colors cursor-pointer">New Arrivals</li>
            </ul>
          </div>

          <div>
            <h4 className="text-luxury-white font-serif text-xl mb-8">Newsletter</h4>
            <p className="text-luxury-white/50 text-sm mb-6">
              Subscribe to receive updates on our latest collections and exclusive offers.
            </p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                className="bg-white/5 border border-white/10 rounded-lg px-4 py-2 flex-grow text-sm focus:outline-none focus:border-gold transition-all"
              />
              <a href={`mailto:${CONTACT_INFO.email}`} className="bg-gold text-luxury-black px-4 py-2 rounded-lg font-bold hover:bg-gold-light transition-all flex items-center justify-center">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-luxury-white/30 text-xs tracking-widest uppercase">
            &copy; {currentYear} JB GUPTA JEWELLERS. ALL RIGHTS RESERVED.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-luxury-white/30">
            <a href="#" className="hover:text-gold transition-all">Privacy Policy</a>
            <a href="#" className="hover:text-gold transition-all">Terms of Service</a>
            <a href="#" className="hover:text-gold transition-all">Shipping Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
