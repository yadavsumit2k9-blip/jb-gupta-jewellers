import { motion } from 'motion/react';
import { INSTAGRAM_PHOTOS, CONTACT_INFO } from '../constants';
import { Instagram } from 'lucide-react';

export default function InstagramGallery() {
  return (
    <section className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Background motif */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] pointer-events-none select-none">
        <span className="font-serif text-[15vw] text-gold uppercase whitespace-nowrap">FOLLOW THE JOURNEY</span>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <Instagram className="text-gold mx-auto mb-4" size={32} />
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-4xl text-luxury-white"
          >
            Follow Our Journey
          </motion.h2>
          <a
            href={`https://instagram.com/${CONTACT_INFO.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-gold/60 text-sm tracking-widest hover:text-gold transition-colors block mt-2"
          >
            @{CONTACT_INFO.instagram}
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {INSTAGRAM_PHOTOS.map((photo, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="relative aspect-square overflow-hidden group cursor-pointer rounded-lg border border-white/5"
            >
              <img
                src={photo}
                alt={`Instagram update ${index + 1}`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-125"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gold/30 opacity-0 group-hover:opacity-100 transition-all duration-500 backdrop-blur-[2px] flex items-center justify-center">
                <Instagram className="text-luxury-white drop-shadow-2xl" size={32} strokeWidth={1.5} />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <motion.a
            href={`https://instagram.com/${CONTACT_INFO.instagram}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-4 text-gold font-bold uppercase tracking-[0.3em] text-xs group"
          >
            Visit Our Instagram
            <div className="w-12 h-[1px] bg-gold group-hover:w-20 transition-all" />
          </motion.a>
        </div>
      </div>
    </section>
  );
}
