import React, { useRef } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import WhatWeDo from './components/WhatWeDo';
import Services from './components/Services';
import DroneFleet from './components/DroneFleet';
import Industries from './components/Industries';
import Process from './components/Process';
import Advantage from './components/Advantage';
import Benefits from './components/Benefits';
import Performance from './components/Performance';
import PricingMaintenance from './components/PricingMaintenance';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  const contactRef = useRef(null);

  const handleQuoteClick = () => {
    if (contactRef.current) {
      contactRef.current.focusForm();
    }
  };

  return (
    <div className="bg-brand-bg min-h-screen font-sans selection:bg-brand-teal/20 selection:text-brand-teal-dark overflow-x-hidden">
      {/* Navigation Header */}
      <Navbar onQuoteClick={handleQuoteClick} />

      {/* Main Sections */}
      <main>
        <Hero onQuoteClick={handleQuoteClick} />
        
        <About />
        
        <WhatWeDo />
        
        <Services />
        
        <DroneFleet />
        
        <Industries />
        
        <Process />
        
        <Advantage />
        
        <Benefits />
        
        <Performance />
        
        <PricingMaintenance onQuoteClick={handleQuoteClick} />
        
        <Contact ref={contactRef} />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
