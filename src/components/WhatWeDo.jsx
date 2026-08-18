import React from 'react';
import { motion } from 'framer-motion';

export default function WhatWeDo() {
  return (
    <section className="py-20 bg-brand-gray-light border-b border-brand-border">
      <div className="max-w-4xl mx-auto px-6 md:px-8 text-center flex flex-col items-center">
        
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span className="h-px w-8 bg-brand-teal"></span>
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal">
            WHAT WE DO
          </span>
          <span className="h-px w-8 bg-brand-teal"></span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal leading-[1.2] mb-6 uppercase tracking-tight"
        >
          Engineered for Precision. <br />
          <span className="font-semibold text-brand-teal">Built for Performance.</span>
        </motion.h2>

        {/* Supporting text */}
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-base md:text-lg text-brand-charcoal/70 leading-relaxed font-serif italic max-w-2xl"
        >
          “We provide customized drone cleaning solutions across diverse industries.”
        </motion.p>
        
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          whileInView={{ opacity: 1, scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="h-[2px] w-24 bg-brand-teal/30 mt-8"
        ></motion.div>

      </div>
    </section>
  );
}
