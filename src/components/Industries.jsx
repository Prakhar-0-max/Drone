import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Sun, Landmark, Factory, ShieldAlert, Briefcase } from 'lucide-react';

export default function Industries() {
  const industries = [
    { name: 'Commercial Buildings', icon: Building2, desc: 'Corporate headquarters, hotels, retail malls, and office towers.' },
    { name: 'Residential Communities', icon: Home, desc: 'High-rise apartment complexes, townships, and gated communities.' },
    { name: 'Solar Power Plants', icon: Sun, desc: 'Utility-scale solar farms, industrial rooftop installations, and parks.' },
    { name: 'Government Infrastructure', icon: Landmark, desc: 'Public transit hubs, airports, institutional buildings, and monuments.' },
    { name: 'Manufacturing Facilities', icon: Factory, desc: 'Large production plants, warehouses, and storage silos.' },
    { name: 'Industrial Campuses', icon: ShieldAlert, desc: 'Refineries, steel plants, chemical processing facilities, and yards.' },
    { name: 'Facility Management Companies', icon: Briefcase, desc: 'Strategic operations partners managing premium asset portfolios.' }
  ];

  return (
    <section id="industries" className="py-20 bg-brand-gray-light border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            MARKET SECTORS
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Industries <span className="font-semibold text-brand-teal">We Serve</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Clean Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <motion.div
                key={industry.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="bg-brand-card border border-brand-border p-6 shadow-xs hover:border-brand-teal/40 transition-colors flex flex-col gap-4 group"
              >
                {/* Minimal Icon Indicator */}
                <div className="w-10 h-10 bg-brand-teal/5 border border-brand-teal/15 flex items-center justify-center text-brand-teal group-hover:bg-brand-teal group-hover:text-white transition-colors duration-300">
                  <Icon size={18} />
                </div>
                
                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-sm font-bold uppercase tracking-wider text-brand-charcoal mb-2 leading-tight">
                    {industry.name}
                  </h3>
                  <p className="text-xs text-brand-charcoal/60 leading-relaxed">
                    {industry.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
