import React from 'react';
import { motion } from 'framer-motion';
import processImg from '../assets/page_6_img_1.jpeg';

export default function Process() {
  const steps = [
    {
      num: '01',
      title: 'Site Assessment',
      text: 'We inspect the site, evaluate access conditions, and identify the most effective cleaning approach.'
    },
    {
      num: '02',
      title: 'Project Planning',
      text: 'A customized flight plan is developed based on the structure, surface type, and cleaning requirements.'
    },
    {
      num: '03',
      title: 'Drone Cleaning',
      text: 'Our drones perform precision aerial cleaning using advanced spray technology for fast, uniform coverage.'
    },
    {
      num: '04',
      title: 'Quality Inspection',
      text: 'The cleaned surface is carefully inspected to ensure optimal results and quality standards.'
    },
    {
      num: '05',
      title: 'Project Completion',
      text: 'The project is verified, documented, and handed over with maintenance recommendations for long-term performance.'
    }
  ];

  return (
    <section id="process" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-20">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            WORKFLOW
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            How It <span className="font-semibold text-brand-teal">Works</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Timeline Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Timeline List */}
          <div className="lg:col-span-7 flex flex-col">
            <h3 className="font-serif text-2xl font-light text-brand-charcoal uppercase tracking-tight mb-8">
              A Simple & <span className="font-semibold text-brand-teal">Efficient Cleaning Process</span>
            </h3>
            
            <div className="relative flex flex-col gap-10 pl-6 border-l border-brand-border">
              {steps.map((step, idx) => (
                <motion.div
                  key={step.num}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="relative group"
                >
                  {/* Timeline bullet indicator */}
                  <div className="absolute -left-[31px] top-1.5 w-2.5 h-2.5 bg-brand-bg border-2 border-brand-teal group-hover:bg-brand-teal transition-colors"></div>
                  
                  <div className="flex gap-4 items-start">
                    <span className="font-mono text-xs font-bold text-brand-teal tracking-wider shrink-0 mt-0.5">
                      {step.num}.
                    </span>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-wider text-brand-charcoal mb-1">
                        {step.title}
                      </h4>
                      <p className="text-xs md:text-sm text-brand-charcoal/60 leading-relaxed">
                        {step.text}
                      </p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Right Column: Sidebar Image card */}
          <div className="lg:col-span-5 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border border-brand-border p-3 bg-brand-card shadow-sm w-full max-w-[420px]"
            >
              <div className="aspect-[1/1] overflow-hidden bg-brand-gray-light border border-brand-border/40 relative">
                <img 
                  src={processImg} 
                  alt="Drone cleaning process visual guide" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-brand-teal/5"></div>
              </div>
              <div className="p-4 text-center border-t border-brand-border/40 mt-3">
                <span className="text-[10px] tracking-widest text-brand-charcoal/50 uppercase font-bold">
                  Field Operations Workflow
                </span>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
