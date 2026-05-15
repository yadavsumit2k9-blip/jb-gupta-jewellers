import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { GALLERY_IMAGES, CONTACT_INFO } from '../constants';
import { Maximize2, X, MessageCircle } from 'lucide-react';

export default function ShowcaseGallery() {
  const [selectedImage, setSelectedImage] = useState<typeof GALLERY_IMAGES[0] | null>(null);
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', ...new Set(GALLERY_IMAGES.map(item => item.category))];

  const filteredImages = activeCategory === 'All' 
    ? GALLERY_IMAGES 
    : GALLERY_IMAGES.filter(item => item.category === activeCategory);

  return (
    <section id="gallery" className="py-24 bg-luxury-black/50 overflow-hidden relative">
      {/* Decorative center piece */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-gold/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <motion.span
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-gold uppercase tracking-[0.4em] text-sm font-semibold mb-4 block"
            >
              Masterpieces
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="font-serif text-4xl md:text-6xl text-luxury-white"
            >
              Showcase Gallery
            </motion.h2>
          </div>
          <motion.a
            href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.05 }}
            className="flex items-center gap-3 text-gold font-semibold uppercase tracking-widest text-sm border-b border-gold/30 pb-2 hover:border-gold transition-all"
          >
            Enquire for Custom Designs
          </motion.a>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-6 py-2 rounded-full text-xs uppercase tracking-[0.2em] font-bold transition-all duration-300 ${
                activeCategory === category
                  ? 'bg-gold text-luxury-black'
                  : 'bg-white/5 text-luxury-white/60 hover:bg-white/10 border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        <motion.div 
          layout
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredImages.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                viewport={{ once: true }}
                className={`group relative overflow-hidden rounded-2xl cursor-pointer ${
                  activeCategory === 'All' && index === 0 ? 'lg:col-span-2 lg:row-span-2 aspect-square' : 'aspect-[4/5]'
                }`}
                onClick={() => setSelectedImage(item)}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-luxury-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center p-6 text-center">
                  <Maximize2 className="text-gold mb-4" size={24} />
                  <span className="text-gold text-[10px] uppercase tracking-[0.3em] font-bold mb-2">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-xl text-luxury-white">
                    {item.name}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-luxury-black/95 backdrop-blur-xl flex items-center justify-center p-6 sm:p-12"
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-8 right-8 text-luxury-white hover:text-gold transition-colors z-[110]"
            >
              <X size={32} />
            </button>

            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-6xl w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
            >
              <div className="aspect-[4/5] sm:aspect-video lg:aspect-square overflow-hidden rounded-2xl border border-gold/20">
                <img
                  src={selectedImage.image}
                  alt={selectedImage.name}
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="text-left">
                <span className="text-gold uppercase tracking-[0.4em] text-sm font-semibold mb-4 block">
                  {selectedImage.category}
                </span>
                <h2 className="font-serif text-4xl md:text-6xl text-luxury-white mb-8">
                  {selectedImage.name}
                </h2>
                <div className="w-20 h-[1px] bg-gold mb-8" />
                <p className="text-luxury-white/60 text-lg mb-10 leading-relaxed font-light">
                  A masterpiece of heritage craftsmanship, designed to be a timeless part 
                  of your family tradition. Every detail is meticulously crafted in pure gold 
                  and the finest gems.
                </p>
                <div className="flex flex-wrap gap-4">
                  <a
                    href={`https://wa.me/${CONTACT_INFO.whatsapp}?text=I am interested in ${selectedImage.name}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-10 py-4 gold-gradient text-luxury-black font-bold uppercase tracking-widest rounded-full flex items-center gap-3"
                  >
                    <MessageCircle size={18} />
                    Enquire on WhatsApp
                  </a>
                  <button
                    onClick={() => setSelectedImage(null)}
                    className="px-10 py-4 bg-white/5 border border-white/10 text-luxury-white/70 font-bold uppercase tracking-widest rounded-full hover:bg-white/10 transition-all"
                  >
                    Close Gallery
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
