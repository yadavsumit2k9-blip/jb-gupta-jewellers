import { motion } from 'motion/react';
import { TESTIMONIALS } from '../constants';
import { Quote } from 'lucide-react';

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-32 bg-luxury-black relative overflow-hidden">
      {/* Decorative center piece */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-24"
        >
          <span className="text-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block">
            Client Experiences
          </span>
          <h2 className="font-serif text-5xl md:text-7xl text-luxury-white">
            Trusted by <span className="italic font-light text-gold text-glow-gold">Generations</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {TESTIMONIALS.map((testimonial, index) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15, duration: 0.8 }}
              className="relative p-12 rounded-[3rem] bg-luxury-white/[0.02] border border-white/5 hover:border-gold/20 transition-all duration-700 flex flex-col items-center group"
            >
              <div className="mb-10 text-gold/30 group-hover:text-gold transition-colors duration-500">
                <Quote size={48} strokeWidth={1} />
              </div>
              <p className="text-luxury-white/60 text-lg md:text-xl font-light italic leading-relaxed mb-12 flex-grow">
                "{testimonial.text}"
              </p>
              <div className="w-12 h-[1px] bg-gold/20 mb-8" />
              <div>
                <h4 className="font-serif text-2xl text-luxury-white mb-2 tracking-wide group-hover:text-gold transition-colors">{testimonial.name}</h4>
                <div className="flex items-center justify-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                  <p className="text-luxury-white/30 text-[10px] uppercase tracking-[0.3em] font-bold">
                    {testimonial.role}
                  </p>
                  <div className="w-1.5 h-1.5 rounded-full bg-gold/40" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
