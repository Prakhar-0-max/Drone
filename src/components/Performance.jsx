import React from 'react';
import { motion } from 'framer-motion';

export default function Performance() {
  const metrics = [
    { value: '50+', label: 'Projects Completed' },
    { value: '100+', label: 'Active Clients' },
    { value: '100+', subLabel: 'MW', label: 'Solar Capacity Serviced' },
    { value: '90%', label: 'Client Retention Rate' }
  ];

  return (
    <section className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            MARKET TRAJECTORY
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Our <span className="font-semibold text-brand-teal">Performance</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Large Clean Stats Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="flex flex-col items-center lg:items-start text-center lg:text-left border-l border-brand-border pl-6 relative"
            >
              {/* Stat Value */}
              <div className="flex items-baseline gap-1">
                <span className="font-serif text-5xl md:text-6xl font-extrabold text-brand-teal tracking-tight leading-none">
                  {metric.value.replace('+', '')}
                </span>
                {metric.value.includes('+') && (
                  <span className="font-serif text-3xl md:text-4xl font-light text-brand-teal-light leading-none">+</span>
                )}
                {metric.subLabel && (
                  <span className="text-xs font-bold uppercase tracking-widest text-brand-charcoal/50 ml-1">
                    {metric.subLabel}
                  </span>
                )}
              </div>
              
              {/* Stat Label */}
              <span className="text-[11px] md:text-xs font-bold uppercase tracking-widest text-brand-charcoal/75 mt-3 max-w-[180px] leading-relaxed">
                {metric.label}
              </span>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
