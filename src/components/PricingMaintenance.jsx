import React from 'react';
import { motion } from 'framer-motion';
import { ShieldCheck, FileText, Calendar, ArrowRight, HelpCircle } from 'lucide-react';
import pricingImg from '../assets/page_7_img_2.jpeg';

export default function PricingMaintenance({ onQuoteClick }) {
  const services = [
    {
      title: 'Building Cleaning',
      desc: 'Cost-effective drone cleaning for commercial buildings, glass façades, and elevated structures.'
    },
    {
      title: 'Solar Panel Cleaning',
      desc: 'Pricing is tailored based on panel count, system size, project capacity, and site requirements.'
    }
  ];

  const amcPlans = [
    {
      title: 'Basic Plan',
      tagline: 'Ideal for periodic cleaning with flexible scheduling and transparent pricing.',
      features: [
        'Periodic standard cleaning',
        'Flexible scheduling window',
        'Standard response support',
        'Transparent per-visit invoice'
      ]
    },
    {
      title: 'Premium AMC',
      tagline: 'Includes priority scheduling, routine inspections, preventive maintenance, and detailed service reports.',
      features: [
        'Priority scheduling access',
        'Routine periodic inspections',
        'Preventive maintenance routines',
        'Detailed service & flight reports',
        'Priority customer support'
      ],
      popular: true
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-brand-gray-light border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            SERVICE SCHEMES & PROGRAMS
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Pricing & <span className="font-semibold text-brand-teal">Maintenance</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Top Section: Cleaning Services Grid & Image */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start mb-20">
          
          {/* Services Column */}
          <div className="lg:col-span-7 flex flex-col gap-6">
            <h3 className="font-serif text-2xl font-light text-brand-charcoal uppercase tracking-tight mb-2">
              Tailored <span className="font-semibold text-brand-teal">Cleaning Solutions</span>
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((service, idx) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-brand-card border border-brand-border p-6 shadow-xs flex flex-col justify-between"
                >
                  <div>
                    <h4 className="text-xs font-extrabold tracking-widest text-brand-teal uppercase mb-3">
                      {service.title}
                    </h4>
                    <p className="text-xs md:text-sm text-brand-charcoal/65 leading-relaxed mb-6">
                      {service.desc}
                    </p>
                  </div>
                  <button
                    onClick={onQuoteClick}
                    className="inline-flex items-center justify-center gap-2 w-full py-2.5 bg-transparent hover:bg-brand-teal hover:text-white text-brand-teal text-[10px] font-extrabold uppercase tracking-wider border border-brand-teal/30 hover:border-brand-teal transition-all duration-200"
                  >
                    Request a Quote
                    <ArrowRight size={12} />
                  </button>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Pricing Image */}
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
                  src={pricingImg} 
                  alt="Corporate high-rise exterior glass maintenance" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-charcoal/5"></div>
              </div>
            </motion.div>
          </div>

        </div>

        {/* Bottom Section: Annual Maintenance Contracts */}
        <div className="border-t border-brand-border/80 pt-16">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="text-[9px] tracking-widest font-extrabold text-brand-teal uppercase block mb-2">
              LONG-TERM CARE
            </span>
            <h3 className="font-serif text-2xl md:text-3xl font-light text-brand-charcoal uppercase tracking-tight">
              Annual Maintenance <span className="font-semibold text-brand-teal">Contracts (AMC)</span>
            </h3>
            <p className="text-xs md:text-sm text-brand-charcoal/65 leading-relaxed mt-3">
              “Keep your assets clean and performing at their best with scheduled maintenance programs designed for long-term reliability and efficiency.”
            </p>
          </div>

          {/* AMC Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {amcPlans.map((plan, idx) => (
              <motion.div
                key={plan.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className={`bg-brand-card border p-8 flex flex-col justify-between relative shadow-sm ${
                  plan.popular ? 'border-brand-teal' : 'border-brand-border'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-6 bg-brand-teal text-white text-[9px] font-extrabold uppercase tracking-widest px-3 py-1 border border-brand-teal-dark">
                    RECOMMENDED PROGRAM
                  </div>
                )}
                
                <div>
                  <h4 className="font-serif text-xl font-bold text-brand-charcoal mb-3 uppercase tracking-tight">
                    {plan.title}
                  </h4>
                  <p className="text-xs text-brand-charcoal/60 leading-relaxed mb-6 italic">
                    {plan.tagline}
                  </p>
                  
                  {/* Features Bullet List */}
                  <ul className="flex flex-col gap-3.5 mb-8">
                    {plan.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-2.5 text-xs text-brand-charcoal/80">
                        <ShieldCheck size={14} className="text-brand-teal shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={onQuoteClick}
                  className={`w-full py-3 text-xs font-bold uppercase tracking-widest transition-all duration-200 rounded-none shadow-sm ${
                    plan.popular
                      ? 'bg-brand-teal hover:bg-brand-teal-dark text-white border border-brand-teal'
                      : 'bg-transparent hover:bg-brand-gray-light text-brand-charcoal border border-brand-charcoal/40 hover:border-brand-charcoal'
                  }`}
                >
                  Request a Quote
                </button>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
