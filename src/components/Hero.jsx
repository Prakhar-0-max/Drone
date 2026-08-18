import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import heroImg from '../assets/page_1_img_1.jpeg';

export default function Hero({ onQuoteClick }) {
  const handleScrollToServices = (e) => {
    e.preventDefault();
    const target = document.querySelector('#services');
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section 
      id="home" 
      className="relative min-h-[90vh] pt-28 pb-16 flex items-center bg-brand-bg overflow-hidden border-b border-brand-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Left Content Column */}
        <motion.div 
          className="lg:col-span-7 flex flex-col justify-center"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Eyebrow Label */}
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="h-px w-8 bg-brand-teal"></span>
            <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal">
              AUTONOMOUS DRONE CLEANING SOLUTIONS
            </span>
          </div>

          {/* Heading */}
          <h1 className="font-serif text-5xl md:text-6xl xl:text-7xl font-light text-brand-charcoal leading-[1.1] mb-6">
            Smarter Cleaning.<br />
            <span className="font-semibold text-brand-teal">Safer Heights.</span>
          </h1>

          {/* Supporting Text */}
          <p className="text-base md:text-lg text-brand-charcoal/70 leading-relaxed mb-8 max-w-xl">
            <strong className="text-brand-charcoal font-semibold">DRONE SHINE INDIA</strong> delivers professional aerial cleaning solutions for commercial buildings, glass façades, solar power plants, high-rise infrastructure, and hard-to-reach structures.
          </p>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-4 items-center">
            <button
              onClick={onQuoteClick}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold uppercase tracking-wider rounded-none border border-brand-teal transition-all duration-200 shadow-md hover:-translate-y-0.5"
            >
              Get a Quote
              <ArrowRight size={14} />
            </button>
            <a
              href="#services"
              onClick={handleScrollToServices}
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-transparent hover:bg-brand-gray-light text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-none border border-brand-charcoal/35 hover:border-brand-charcoal transition-all duration-200"
            >
              Explore Our Services
            </a>
          </div>
        </motion.div>

        {/* Right Image Column */}
        <motion.div 
          className="lg:col-span-5 relative w-full flex justify-center"
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          {/* Framed Image layout (Premium Editorial Look) */}
          <div className="relative border border-brand-border p-4 bg-brand-card shadow-sm w-full max-w-[450px]">
            <div className="aspect-[3/4] overflow-hidden bg-brand-gray-light border border-brand-border/60 relative group">
              <img 
                src={heroImg} 
                alt="Drone cleaning a modern glass building façade" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-brand-charcoal/10 mix-blend-multiply"></div>
            </div>
            
            {/* Visual badge */}
            <div className="absolute -bottom-6 -left-6 bg-brand-charcoal text-white p-6 shadow-lg hidden sm:flex flex-col gap-1 border border-brand-charcoal/80">
              <span className="text-[10px] tracking-widest text-brand-teal font-extrabold uppercase">
                ESTABLISHED IN 2026
              </span>
              <span className="font-serif text-lg font-bold text-brand-bg leading-tight">
                Pioneering Indian Drone Tech
              </span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
