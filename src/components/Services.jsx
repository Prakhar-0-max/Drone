import React from 'react';
import { motion } from 'framer-motion';
import service1Img from '../assets/page_4_img_1.jpeg';
import service2Img from '../assets/page_4_img_2.jpeg';
import service3Img from '../assets/page_5_img_1.jpeg';
import service4Img from '../assets/page_5_img_2.jpeg';

export default function Services() {
  const services = [
    {
      id: '01',
      title: 'Building Facade Cleaning',
      description: 'Professional aerial cleaning for high-rise buildings and exterior façades, delivering a spotless finish with maximum safety and efficiency.',
      image: service1Img,
      alt: 'Drone cleaning a building façade'
    },
    {
      id: '02',
      title: 'Solar Panel Cleaning',
      description: 'Boost energy performance by removing dust, dirt, and debris through precision drone cleaning.',
      image: service2Img,
      alt: 'Drone cleaning large solar panel arrays'
    },
    {
      id: '03',
      title: 'Window & Glass Cleaning',
      description: 'Achieve crystal-clear glass surfaces without scaffolding or manual access equipment.',
      image: service3Img,
      alt: 'Drone washing glass windows of a high-rise structure'
    },
    {
      id: '04',
      title: 'Industrial Structure Cleaning',
      description: 'Reliable cleaning solutions for factories, bridges, wind turbines, stadiums, warehouses, and other elevated infrastructure.',
      image: service4Img,
      alt: 'Drone cleaning industrial structure equipment'
    }
  ];

  return (
    <section id="services" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Section Header */}
        <div className="mb-20">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            CAPABILITIES & EXPERTISE
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-light text-brand-charcoal uppercase tracking-tight">
            Our <span className="font-semibold text-brand-teal">Services</span>
          </h2>
          <div className="h-1 w-12 bg-brand-teal mt-4"></div>
        </div>

        {/* Alternating Service Blocks */}
        <div className="flex flex-col gap-24 lg:gap-32">
          {services.map((service, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={service.id} 
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
              >
                
                {/* Content Block */}
                <motion.div 
                  className={`lg:col-span-5 flex flex-col gap-4 ${
                    isEven ? 'lg:order-1' : 'lg:order-2'
                  }`}
                  initial={{ opacity: 0, x: isEven ? -35 : 35 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.7, ease: "easeOut" }}
                >
                  <div className="font-serif text-6xl xl:text-7xl font-extralight text-brand-teal/20 tracking-tighter">
                    {service.id}
                  </div>
                  <h3 className="font-serif text-2xl md:text-3xl font-semibold text-brand-charcoal uppercase tracking-tight -mt-4">
                    {service.title}
                  </h3>
                  <div className="h-[2px] w-8 bg-brand-teal my-2"></div>
                  <p className="text-brand-charcoal/70 leading-relaxed text-sm md:text-base">
                    {service.description}
                  </p>
                  
                  <div className="mt-4">
                    <a 
                      href="#contact"
                      className="text-xs font-bold uppercase tracking-wider text-brand-teal hover:text-brand-teal-dark border-b border-brand-teal/40 hover:border-brand-teal pb-1 transition-colors"
                    >
                      Inquire About {service.title} &rarr;
                    </a>
                  </div>
                </motion.div>

                {/* Image Block */}
                <motion.div 
                  className={`lg:col-span-7 ${
                    isEven ? 'lg:order-2' : 'lg:order-1'
                  }`}
                  initial={{ opacity: 0, scale: 0.98 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.8 }}
                >
                  <div className="border border-brand-border p-3 bg-brand-card shadow-sm">
                    <div className="aspect-[16/10] overflow-hidden bg-brand-gray-light border border-brand-border/40 relative group">
                      <img 
                        src={service.image} 
                        alt={service.alt} 
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-103"
                      />
                      <div className="absolute inset-0 bg-brand-charcoal/5 mix-blend-multiply"></div>
                    </div>
                  </div>
                </motion.div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
