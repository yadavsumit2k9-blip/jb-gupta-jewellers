import { motion } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with Overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop"
          alt="Luxury Bridal Jewellery"
          className="w-full h-full object-cover scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-black/40 via-transparent to-luxury-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
        >
          <span className="text-gold uppercase tracking-[0.6em] text-xs md:text-sm font-semibold mb-6 block drop-shadow-md">
            Heritage • Craftsmanship • Trust
          </span>
          <h1 className="font-serif text-5xl md:text-8xl text-luxury-white leading-[1.1] mb-8">
            Timeless Jewellery <br />
            <span className="italic font-light text-gold">Crafted With Elegance</span>
          </h1>
          <p className="text-luxury-white/80 max-w-2xl mx-auto text-base md:text-lg mb-12 leading-relaxed font-light">
            Defining luxury since 1950. Discover a world where royal Indian heritage 
            meets contemporary sophistication in every masterpiece.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <motion.a
              href="#collections"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 gold-gradient text-luxury-black font-bold uppercase tracking-widest rounded-full flex items-center gap-3 group transition-all shadow-[0_10px_30px_rgba(212,175,55,0.3)]"
            >
              Explore Collection
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </motion.a>
            <motion.a
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.05, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="px-10 py-4 bg-white/5 backdrop-blur-sm border border-gold/40 text-gold font-bold uppercase tracking-widest rounded-full flex items-center gap-3 hover:bg-gold hover:text-luxury-black transition-all shadow-xl"
            >
              <MessageCircle size={18} />
              WhatsApp Us
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Animated Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-gold/60"
      >
        <span className="text-[10px] uppercase tracking-[0.4em] font-bold">Scroll Down</span>
        <div className="w-[1px] h-12 bg-gold/20 relative overflow-hidden">
          <motion.div
            animate={{ y: ['-100%', '100%'] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
            className="absolute top-0 left-0 w-full h-full bg-gold"
          />
        </div>
      </motion.div>
    </section>
  );
}
