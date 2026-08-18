import React from 'react';
import logoImg from '../assets/page_1_img_2.png';

export default function Footer() {
  const footerLinks = [
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Drone Fleet', href: '#fleet' },
    { name: 'Industries', href: '#industries' },
    { name: 'Process', href: '#process' },
    { name: 'Advantage', href: '#advantage' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = target.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <footer className="bg-brand-charcoal text-white/90 py-16 border-t border-brand-charcoal/30">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Top Info Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-white/10 items-start">
          
          {/* Logo & Tagline Column */}
          <div className="md:col-span-6 flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img 
                src={logoImg} 
                alt="Drone Shine India Emblem" 
                className="w-10 h-10 object-contain rounded-md filter invert brightness-200"
              />
              <div className="flex flex-col">
                <span className="font-serif text-xl font-bold tracking-tight text-white uppercase">
                  DRONE SHINE INDIA
                </span>
                <span className="text-[9px] uppercase tracking-widest text-brand-teal-light font-extrabold -mt-1">
                  Autonomous Cleaning Solutions
                </span>
              </div>
            </div>
            
            <p className="text-xs text-white/50 leading-relaxed max-w-sm mt-2">
              Established in 2026, Drone Shine India is pioneering modern commercial building maintenance through custom drone aviation. Engineered for precision, safety, and efficiency.
            </p>
          </div>

          {/* Quick Links Column */}
          <div className="md:col-span-6 flex flex-col gap-4 md:items-end">
            <span className="text-[10px] tracking-widest font-extrabold uppercase text-brand-teal-light">
              NAVIGATION
            </span>
            
            <div className="flex flex-wrap gap-x-6 gap-y-3 md:justify-end text-xs font-semibold">
              {footerLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="hover:text-brand-teal-light transition-colors uppercase tracking-wider text-white/70"
                >
                  {link.name}
                </a>
              ))}
            </div>
          </div>

        </div>

        {/* Bottom Compliance & Rights Row */}
        <div className="pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] uppercase tracking-widest text-white/40 font-bold">
          <span>
            &copy; {new Date().getFullYear()} DRONE SHINE INDIA. All Rights Reserved.
          </span>
          <div className="flex gap-6">
            <a href="#contact" className="hover:text-white/60 transition-colors">Privacy Policy</a>
            <a href="#contact" className="hover:text-white/60 transition-colors">Terms of Operations</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
