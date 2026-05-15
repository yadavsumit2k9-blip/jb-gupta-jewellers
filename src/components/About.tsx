import { motion } from 'motion/react';

export default function About() {
  return (
    <section id="about" className="py-24 bg-luxury-black overflow-hidden relative">
      {/* Decorative text background */}
      <div className="absolute top-0 right-0 pointer-events-none select-none opacity-[0.02] transform translate-x-1/4 -translate-y-1/4">
        <span className="font-serif text-[400px] leading-none text-gold">TRUST</span>
      </div>

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10 rounded-2xl overflow-hidden border border-gold/10 shadow-2xl">
              <img
                 src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?q=80&w=1200&auto=format&fit=crop"
                 alt="Heritage Jewellery Store"
                 className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
                 loading="lazy"
                 referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black/60 to-transparent" />
            </div>
            
            {/* Float Badge */}
            <div className="absolute -bottom-10 -left-10 z-20 bg-luxury-white/5 backdrop-blur-xl border border-gold/20 p-10 rounded-3xl shadow-2xl">
              <span className="text-gold font-serif text-5xl font-bold block mb-2">1950</span>
              <p className="text-luxury-white/40 text-[10px] uppercase tracking-[0.4em] font-bold">ESTABLISHED</p>
            </div>

            {/* Decorations */}
            <div className="absolute -top-10 -left-10 w-40 h-40 border-t border-l border-gold/20 rounded-tl-[60px]" />
            <div className="absolute top-1/2 -left-20 w-32 h-32 gold-gradient rounded-full blur-[100px] opacity-20" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block">
              The JB Gupta Legacy
            </span>
            <div className="flex flex-col mb-10">
              <h2 className="font-serif text-4xl md:text-7xl text-luxury-white leading-[1.1] flex-grow">
                Decades of <br />
                <span className="italic font-light text-gold text-glow-gold">Authentic Luxury</span>
              </h2>
            </div>
            <div className="space-y-6 text-luxury-white/60 text-lg mb-12 font-light leading-relaxed">
              <p>
                From the bustling lanes of Chandni Chowk to being the most trusted name in premium Indian jewellery, 
                JB Gupta Jewellers has defined royal elegance for over 75 years.
              </p>
              <p>
                Founded on the pillars of purity and exquisite craftsmanship, we take pride in being a part of 
                thousands of family heirlooms. Our designs are not just ornaments; they are reflections of 
                our rich cultural heritage, meticulously brought to life by master artisans.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-x-12 gap-y-10 mb-12 border-t border-gold/10 pt-10">
              <div>
                <h4 className="text-gold font-serif text-4xl font-bold mb-2">75+</h4>
                <p className="text-luxury-white/30 text-[10px] uppercase tracking-widest font-bold">Years of Heritage</p>
              </div>
              <div>
                <h4 className="text-gold font-serif text-4xl font-bold mb-2">100%</h4>
                <p className="text-luxury-white/30 text-[10px] uppercase tracking-widest font-bold">Purity Assurance</p>
              </div>
            </div>

            <motion.a
              href="#contact"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="inline-block px-12 py-5 border border-gold/40 text-gold font-bold uppercase tracking-widest rounded-full hover:bg-gold hover:text-luxury-black transition-all shadow-xl"
            >
              Visit Our Boutique
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
