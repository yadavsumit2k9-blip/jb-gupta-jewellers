import { motion } from 'motion/react';
import { MessageCircle } from 'lucide-react';
import { COLLECTIONS, CONTACT_INFO } from '../constants';

export default function Collections() {
  return (
    <section id="collections" className="py-24 bg-luxury-black relative overflow-hidden">
      {/* Decorative text */}
      <div className="absolute top-20 left-10 opacity-[0.03] select-none pointer-events-none">
        <span className="font-serif text-[200px] text-gold uppercase rotate-90 inline-block">ROYAL</span>
      </div>
      
      {/* Additional Motifs */}
      <div className="absolute bottom-40 right-[-5%] w-[500px] h-[500px] bg-gold/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[30%] left-[5%] w-64 h-64 border border-gold/10 rounded-full opacity-20 pointer-events-none" />
      <div className="absolute top-0 right-10 opacity-[0.02] select-none pointer-events-none">
        <span className="font-serif text-[150px] text-gold uppercase">HERITAGE</span>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-gold uppercase tracking-[0.6em] text-xs font-bold mb-6 block"
          >
            Curated Artisanal Pieces
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-5xl md:text-7xl text-luxury-white mb-6"
          >
            Our Signature <span className="italic font-light">Collections</span>
          </motion.h2>
          <div className="w-32 h-[1px] bg-gold mx-auto" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-16">
          {COLLECTIONS.map((collection, index) => (
            <motion.div
              key={collection.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              className="group relative h-[600px] overflow-hidden rounded-t-[4rem] rounded-b-2xl cursor-pointer shadow-2xl border border-white/5 hover:border-gold/30 transition-all duration-500"
            >
              <img
                src={collection.image}
                alt={collection.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                loading="lazy"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/10 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />
              
              <div className="absolute bottom-0 left-0 w-full p-10 transform translate-y-6 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-3 block opacity-0 group-hover:opacity-100 transition-opacity delay-100">
                  Legacy Series
                </span>
                <h3 className="font-serif text-3xl text-luxury-white mb-4 group-hover:text-gold transition-colors">
                  {collection.title}
                </h3>
                <p className="text-luxury-white/50 text-sm mb-8 line-clamp-2 max-w-xs opacity-0 group-hover:opacity-100 transition-opacity delay-200">
                  {collection.description}
                </p>
                <div className="flex items-center justify-between gap-4 mt-8 opacity-0 group-hover:opacity-100 transition-opacity delay-300">
                  <div className="flex items-center gap-4 text-gold font-bold text-xs uppercase tracking-[0.3em] group-hover:gap-6 transition-all">
                    Discover
                    <div className="flex-grow h-[1px] bg-gold/30 group-hover:bg-gold transition-all" />
                  </div>
                  <a 
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=I'd like to enquire about the ${collection.title} collection.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-gold/10 backdrop-blur-md rounded-full text-gold hover:bg-gold hover:text-luxury-black transition-all"
                  >
                    <MessageCircle size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
