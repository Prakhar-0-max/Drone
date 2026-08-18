import React from 'react';
import { motion } from 'framer-motion';
import { Check, X, ShieldAlert, Zap } from 'lucide-react';
import advantageImg from '../assets/page_7_img_1.jpeg';

export default function Advantage() {
  const comparisonData = [
    {
      metric: 'Time per Floor',
      traditional: '30–90 min',
      drone: '20–25 min',
      isDroneBetter: true
    },
    {
      metric: 'Time for 100 Solar Panels',
      traditional: '90–150 min',
      drone: '20–25 min',
      isDroneBetter: true
    },
    {
      metric: 'Labor Required',
      traditional: '5–10 workers',
      drone: '1–2 operators',
      isDroneBetter: true
    },
    {
      metric: 'Estimated Cost',
      traditional: '₹15–16 per sq. ft.',
      drone: '₹8–10 per sq. ft.',
      isDroneBetter: true
    },
    {
      metric: 'Infrastructure Requirement',
      traditional: 'Scaffolding Required',
      drone: 'No Scaffolding Needed',
      isDroneBetter: true
    }
  ];

  return (
    <section id="advantage" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            PERFORMANCE COMPARISON
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Smarter Than <span className="font-semibold text-brand-teal">Traditional Cleaning</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Comparison Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Comparison Table Column */}
          <motion.div 
            className="lg:col-span-7 flex flex-col gap-6"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-sm md:text-base text-brand-charcoal/70 leading-relaxed mb-4">
              “Drone-powered cleaning delivers a safer, faster, and more cost-effective alternative to conventional maintenance methods—eliminating scaffolding, reducing labor, and improving overall efficiency.”
            </p>

            {/* Premium Table Card */}
            <div className="border border-brand-border bg-brand-card shadow-sm overflow-hidden">
              <div className="grid grid-cols-3 bg-brand-gray-light border-b border-brand-border p-4 text-[10px] font-extrabold uppercase tracking-widest text-brand-charcoal">
                <div>METRIC</div>
                <div>TRADITIONAL</div>
                <div className="text-brand-teal">DRONE CLEANING</div>
              </div>

              <div className="divide-y divide-brand-border/60">
                {comparisonData.map((row) => (
                  <div key={row.metric} className="grid grid-cols-3 p-4 items-center text-xs md:text-sm">
                    <div className="font-bold text-brand-charcoal/80 uppercase tracking-wide text-[10px] md:text-xs">
                      {row.metric}
                    </div>
                    <div className="text-brand-charcoal/60 flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-red-400"></span>
                      {row.traditional}
                    </div>
                    <div className="font-semibold text-brand-teal flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-brand-teal"></span>
                      {row.drone}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Photo Frame Column */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border border-brand-border p-3 bg-brand-card shadow-sm w-full max-w-[420px]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-brand-gray-light border border-brand-border/40 relative">
                <img 
                  src={advantageImg} 
                  alt="Industrial drone cleaning deployment comparative shot" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-charcoal/5"></div>
              </div>
              <div className="p-4 text-center border-t border-brand-border/40 mt-3">
                <span className="text-[10px] tracking-widest text-brand-charcoal/50 uppercase font-bold">
                  Operational Safety Standards
                </span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
