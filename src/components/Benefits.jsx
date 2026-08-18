import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, DollarSign, ShieldCheck, Clock } from 'lucide-react';
import benefitsImg from '../assets/page_2_img_1.jpeg';

export default function Benefits() {
  const benefits = [
    {
      title: 'UP TO 3× FASTER',
      text: 'Complete projects in significantly less time with efficient aerial operations.',
      icon: Clock
    },
    {
      title: 'LOWER OPERATING COSTS',
      text: 'Complete projects in significantly less time with efficient aerial operations.',
      icon: DollarSign
    },
    {
      title: 'ENHANCED SAFETY',
      text: 'Complete projects in significantly less time with efficient aerial operations.',
      icon: ShieldCheck
    },
    {
      title: 'MINIMAL SITE DISRUPTION',
      text: 'Complete projects in significantly less time with efficient aerial operations.',
      icon: Sparkles
    }
  ];

  return (
    <section id="benefits" className="py-20 bg-brand-gray-light border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            OPERATIONAL EFFICIENCY
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Key <span className="font-semibold text-brand-teal">Benefits</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Benefits Cards Grid */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map((benefit, idx) => {
              const Icon = benefit.icon;
              return (
                <motion.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                  className="bg-brand-card border border-brand-border p-6 shadow-xs flex flex-col gap-4"
                >
                  {/* Icon Bullet */}
                  <div className="w-9 h-9 bg-brand-teal/5 flex items-center justify-center text-brand-teal border border-brand-teal/15">
                    <Icon size={16} />
                  </div>
                  
                  {/* Content */}
                  <div>
                    <h3 className="text-xs font-extrabold tracking-wider text-brand-charcoal uppercase mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-xs md:text-sm text-brand-charcoal/65 leading-relaxed">
                      {benefit.text}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>

          {/* Right Column: Framed Image */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border border-brand-border p-3 bg-brand-card shadow-sm w-full max-w-[420px]"
            >
              <div className="aspect-[4/3] overflow-hidden bg-brand-gray-light border border-brand-border/40 relative">
                <img 
                  src={benefitsImg} 
                  alt="Aerial drone servicing vertical infrastructure" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-charcoal/5"></div>
              </div>
              <div className="p-4 text-center border-t border-brand-border/40 mt-3">
                <span className="text-[10px] tracking-widest text-brand-charcoal/50 uppercase font-bold">
                  High-Access Precision Cleaning
                </span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
