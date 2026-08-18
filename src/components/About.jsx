import React from 'react';
import { motion } from 'framer-motion';
import { Eye, Shield, Target } from 'lucide-react';
import aboutImg from '../assets/page_2_img_1.jpeg';

export default function About() {
  const stats = [
    { value: '30+', label: 'Professional Drone Fleet' },
    { value: '150+', label: 'Satisfied Clients' },
    { value: '12', label: 'Projects Delivered' },
  ];

  return (
    <section id="about" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            OUR APPROACH
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            About Us / <span className="font-semibold text-brand-teal">WHO WE ARE</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Text Column */}
          <div className="lg:col-span-7 flex flex-col gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6 }}
              className="prose prose-stone max-w-none"
            >
              <p className="font-serif text-xl md:text-2xl font-light text-brand-charcoal/90 leading-relaxed mb-6 italic border-l-4 border-brand-teal pl-6">
                “Established in 2026, Drone Shine India is transforming exterior maintenance through intelligent drone-powered cleaning solutions.”
              </p>
              <p className="text-brand-charcoal/70 leading-relaxed text-sm md:text-base">
                We specialize in servicing high-rise buildings, glass façades, solar power plants, industrial facilities, and other hard-to-reach structures with unmatched safety, precision, and efficiency.
              </p>
            </motion.div>

            {/* Vision & Mission Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="bg-brand-card border border-brand-border p-6 shadow-sm flex flex-col gap-4"
              >
                <div className="w-10 h-10 bg-brand-teal/5 flex items-center justify-center border border-brand-teal/20 text-brand-teal">
                  <Eye size={20} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-charcoal">
                  Our Vision
                </h3>
                <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                  To become India's most trusted provider of drone-powered cleaning solutions by setting new standards in safety, innovation, and sustainable infrastructure maintenance.
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-brand-card border border-brand-border p-6 shadow-sm flex flex-col gap-4"
              >
                <div className="w-10 h-10 bg-brand-teal/5 flex items-center justify-center border border-brand-teal/20 text-brand-teal">
                  <Target size={20} />
                </div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-brand-charcoal">
                  Our Purpose
                </h3>
                <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                  Redefining exterior maintenance through intelligent drone technology, Drone Shine India delivers professional aerial cleaning solutions for commercial buildings, glass façades, solar power plants, and high-rise infrastructure.
                </p>
              </motion.div>
            </div>

            {/* Extra Paragraph Block */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="bg-brand-gray-light border border-brand-border/60 p-6"
            >
              <p className="text-xs md:text-sm text-brand-charcoal/70 leading-relaxed">
                Our advanced drone systems eliminate scaffolding, reduce downtime, improve safety, and deliver faster, cost-effective cleaning.
              </p>
            </motion.div>
          </div>

          {/* Right Image & Stats Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            {/* Framed Image */}
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="border border-brand-border p-3 bg-brand-card shadow-sm"
            >
              <div className="aspect-[4/3] overflow-hidden bg-brand-gray-light border border-brand-border/40 relative">
                <img 
                  src={aboutImg} 
                  alt="Industrial building façade inspection and cleaning drone" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>

            {/* Stats Block */}
            <div className="grid grid-cols-3 gap-4">
              {stats.map((stat, idx) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="bg-brand-card border border-brand-border p-4 text-center flex flex-col justify-center items-center shadow-xs"
                >
                  <span className="font-serif text-2xl md:text-3xl font-extrabold text-brand-teal">
                    {stat.value}
                  </span>
                  <span className="text-[9px] uppercase tracking-wider text-brand-charcoal/65 font-bold mt-1 text-center leading-tight">
                    {stat.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
