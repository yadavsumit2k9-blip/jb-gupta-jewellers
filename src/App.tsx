/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Collections from './components/Collections';
import ShowcaseGallery from './components/ShowcaseGallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import InstagramGallery from './components/InstagramGallery';
import Contact from './components/Contact';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  return (
    <main className="min-h-screen bg-luxury-black font-sans scroll-smooth">
      <Navbar />
      <Hero />
      <Collections />
      <About />
      <ShowcaseGallery />
      <Testimonials />
      <InstagramGallery />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </main>
  );
}
