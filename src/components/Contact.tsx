import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Instagram, Send, MessageCircle, ExternalLink } from 'lucide-react';
import { CONTACT_INFO } from '../constants';

export default function Contact() {
  return (
    <section id="contact" className="py-24 bg-luxury-black/80 relative overflow-hidden">
      {/* Decorative text focus */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-gold uppercase tracking-[0.5em] text-xs font-bold mb-6 block text-left">
            Experience the Legacy
          </span>
          <h2 className="font-serif text-4xl md:text-7xl text-luxury-white mb-12 text-left leading-tight">
            Consult With <br />
            <span className="italic font-light text-gold">Our Experts</span>
          </h2>
          
          <div className="space-y-8">
            <div className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all">
                <MapPin size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-luxury-white font-serif text-xl mb-2">Flagship Boutique</h4>
                <p className="text-luxury-white/50 leading-relaxed mb-4">{CONTACT_INFO.address}</p>
                <a 
                  href={`https://www.google.com/maps/search/?api=1&query=JB+Gupta+Sons+Jewellers+Chandni+Chowk`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-gold text-xs uppercase tracking-widest font-bold hover:gap-3 transition-all"
                >
                  View on Maps <ExternalLink size={14} />
                </a>
              </div>
            </div>
            
            <a href={`tel:${CONTACT_INFO.phone}`} className="flex gap-6 group">
              <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/10 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-luxury-black transition-all">
                <Phone size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-luxury-white font-serif text-xl mb-2">Direct Line</h4>
                <p className="text-luxury-white/50 mb-1">{CONTACT_INFO.phone}</p>
                <p className="text-luxury-white/30 text-xs lowercase italic">Available 11 AM - 8 PM IST</p>
              </div>
            </a>
            
            <a 
              href={`https://wa.me/${CONTACT_INFO.whatsapp}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex gap-6 group cursor-pointer"
            >
              <div className="flex-shrink-0 w-14 h-14 rounded-full border border-gold/10 bg-[#25D366]/5 flex items-center justify-center text-[#25D366] group-hover:bg-[#25D366] group-hover:text-white transition-all">
                <MessageCircle size={24} />
              </div>
              <div className="text-left">
                <h4 className="text-luxury-white font-serif text-xl mb-2">WhatsApp Consultation</h4>
                <p className="text-luxury-white/50 mb-1">Instant support for bridal enquiries.</p>
                <p className="text-gold text-xs uppercase tracking-[0.2em] font-bold">Start Chat Now</p>
              </div>
            </a>
          </div>

          <div className="mt-16 flex items-center gap-6">
            <span className="text-luxury-white/30 text-[10px] uppercase tracking-widest font-bold">Socially Yours</span>
            <div className="flex gap-4">
              <a
                href={`https://instagram.com/${CONTACT_INFO.instagram}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-luxury-white/60 hover:text-gold hover:border-gold hover:shadow-lg hover:shadow-gold/20 transition-all"
              >
                <Instagram size={20} />
              </a>
              <a
                href={`mailto:${CONTACT_INFO.email}`}
                className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-luxury-white/60 hover:text-gold hover:border-gold hover:shadow-lg hover:shadow-gold/20 transition-all"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact Form & Maps UI */}
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="relative"
        >
          {/* Form */}
          <div className="bg-white/[0.03] backdrop-blur-xl p-8 md:p-12 rounded-3xl border border-white/10 shadow-2xl mb-8">
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="text-left">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold mb-3 block">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="w-full bg-luxury-black/50 border border-white/10 rounded-xl px-6 py-4 text-luxury-white placeholder:text-white/10 focus:outline-none focus:border-gold transition-all"
                  />
                </div>
                <div className="text-left">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gold mb-3 block">Phone Number</label>
                  <input
                    type="tel"
                    placeholder="Mobile number"
                    className="w-full bg-luxury-black/50 border border-white/10 rounded-xl px-6 py-4 text-luxury-white placeholder:text-white/10 focus:outline-none focus:border-gold transition-all"
                  />
                </div>
              </div>
              <div className="text-left">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gold mb-3 block">Interest</label>
                <select className="w-full bg-luxury-black/50 border border-white/10 rounded-xl px-6 py-4 text-luxury-white focus:outline-none focus:border-gold transition-all appearance-none cursor-pointer">
                  <option className="bg-luxury-black">Bridal Consultation</option>
                  <option className="bg-luxury-black">Heritage Gold</option>
                  <option className="bg-luxury-black">Diamond Solitaires</option>
                  <option className="bg-luxury-black">General Enquiry</option>
                </select>
              </div>
              <div className="text-left">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gold mb-3 block">Message</label>
                <textarea
                  rows={4}
                  placeholder="Share your requirements..."
                  className="w-full bg-luxury-black/50 border border-white/10 rounded-xl px-6 py-4 text-luxury-white placeholder:text-white/10 focus:outline-none focus:border-gold transition-all"
                ></textarea>
              </div>
              <button
                type="button"
                onClick={() => window.open(`https://wa.me/${CONTACT_INFO.whatsapp}?text=I'd like to enquire about a consultation.`, '_blank')}
                className="w-full gold-gradient text-luxury-black font-bold uppercase tracking-[0.2em] py-5 rounded-xl flex items-center justify-center gap-3 transition-all hover:brightness-110 shadow-xl shadow-gold/20"
              >
                Initialize Consultation
                <Send size={18} className="translate-y-[-1px]" />
              </button>
            </form>
          </div>

          {/* Interactive Map UI Placeholder */}
          <div className="h-48 md:h-40 rounded-3xl overflow-hidden border border-white/10 relative group">
            <img 
              src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=1200&auto=format&fit=crop" 
              className="w-full h-full object-cover opacity-50 group-hover:opacity-100 transition-all duration-700" 
              alt="Boutique Location"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-luxury-black/70 flex items-center justify-center group-hover:bg-luxury-black/40 transition-all">
              <a 
                href={`https://www.google.com/maps/search/?api=1&query=JB+Gupta+Sons+Jewellers+Chandni+Chowk`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="px-6 py-3 bg-luxury-black/80 backdrop-blur-md border border-gold/40 text-gold text-xs font-bold uppercase tracking-widest rounded-full shadow-2xl hover:bg-gold hover:text-luxury-black transition-all"
              >
                Get Directions
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
