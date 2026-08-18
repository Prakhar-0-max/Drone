import React from 'react';
import { motion } from 'framer-motion';
import { Compass, Battery, Camera, Wind, Zap, Layers } from 'lucide-react';
import da16Img from '../assets/page_3_img_1.jpeg';
import da17Img from '../assets/page_3_img_2.jpeg';

export default function DroneFleet() {
  const fleet = [
    {
      id: 'DA16R',
      name: 'DA16R',
      tagline: 'Intelligent Continuous Cleaning Drone',
      description: 'Continuous water supply for large-scale cleaning operations.',
      image: da16Img,
      features: [
        { icon: Battery, text: 'Up to 7–8 Hours of Operation' },
        { icon: Zap, text: 'Continuous Water Supply Connection' },
        { icon: Camera, text: 'Thermal & RGB Camera' },
        { icon: Wind, text: 'Air Pressure Cleaning System' },
        { icon: Layers, text: 'Precision Spray Technology' }
      ]
    },
    {
      id: 'DA17RT',
      name: 'DA17RT',
      tagline: 'Portable Cleaning Drone',
      description: 'Features a built-in 25L tank for flexible, efficient cleaning in medium-sized projects.',
      image: da17Img,
      features: [
        { icon: Compass, text: '25L Integrated Water Tank' },
        { icon: Battery, text: '45–55 Minutes Flight Time' },
        { icon: Camera, text: 'Thermal & RGB Camera' },
        { icon: Wind, text: 'Air Pressure Cleaning' },
        { icon: Layers, text: 'Precision Spray System' }
      ]
    }
  ];

  return (
    <section id="fleet" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            AERIAL FLEET & HARDWARE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Drone <span className="font-semibold text-brand-teal">Fleet</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Product Cards Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 xl:gap-16">
          {fleet.map((drone, idx) => (
            <motion.div
              key={drone.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.7, delay: idx * 0.15 }}
              className="bg-brand-card border border-brand-border hover:border-brand-teal/40 transition-colors duration-300 flex flex-col justify-between"
            >
              
              {/* Product Header */}
              <div className="p-8 border-b border-brand-border/60">
                <div className="flex items-center justify-between gap-4 mb-4">
                  <span className="font-mono text-xs uppercase tracking-widest text-brand-teal font-extrabold">
                    SYSTEM PROFILE: {drone.id}
                  </span>
                  <span className="inline-block px-3 py-1 bg-brand-gray-light border border-brand-border text-[10px] tracking-wider uppercase font-bold text-brand-charcoal/70">
                    Industrial Class
                  </span>
                </div>
                <h3 className="font-serif text-3xl font-extrabold text-brand-charcoal mb-2">
                  {drone.name}
                </h3>
                <p className="text-brand-teal font-semibold text-sm uppercase tracking-wider mb-2">
                  {drone.tagline}
                </p>
                <p className="text-xs md:text-sm text-brand-charcoal/60">
                  {drone.description}
                </p>
              </div>

              {/* Product Image Frame */}
              <div className="p-8 bg-brand-gray-light border-b border-brand-border/60 flex items-center justify-center aspect-[16/10] overflow-hidden relative">
                <img
                  src={drone.image}
                  alt={`${drone.name} equipment`}
                  className="max-h-full max-w-full object-contain transition-transform duration-500 hover:scale-102"
                />
              </div>

              {/* Technical Specifications / Features List */}
              <div className="p-8 bg-brand-card flex-1">
                <span className="text-[10px] tracking-[0.15em] font-extrabold uppercase text-brand-charcoal/50 block mb-4">
                  INTEGRATED TECHNOLOGIES
                </span>
                
                <ul className="flex flex-col gap-3">
                  {drone.features.map((feature, fIdx) => {
                    const Icon = feature.icon;
                    return (
                      <li key={fIdx} className="flex items-center gap-3 py-1 text-xs md:text-sm text-brand-charcoal/80">
                        <div className="w-6 h-6 rounded-none bg-brand-teal/5 flex items-center justify-center text-brand-teal border border-brand-teal/15 shrink-0">
                          <Icon size={12} />
                        </div>
                        <span className="font-medium">{feature.text}</span>
                      </li>
                    );
                  })}
                </ul>
              </div>

            </motion.div>
          ))}
        </div>

        {/* Industrial Standards Notice Footer */}
        <div className="mt-12 p-6 bg-brand-gray-light border border-brand-border flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-brand-charcoal/65 text-center md:text-left leading-relaxed">
            <strong className="text-brand-charcoal">Note:</strong> All flight platforms operate under professional pilot controls and comply with civilian drone aviation directives. Automated flight safety routines are standard.
          </p>
          <a
            href="#contact"
            className="text-xs font-bold uppercase tracking-wider text-brand-teal hover:text-brand-teal-dark border-b border-brand-teal transition-colors shrink-0"
          >
            Request Fleet Specs Sheet &rarr;
          </a>
        </div>

      </div>
    </section>
  );
}
