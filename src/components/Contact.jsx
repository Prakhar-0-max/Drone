import React, { useState, forwardRef, useImperativeHandle, useRef } from 'react';
import { motion } from 'framer-motion';
import { Send, CheckCircle, Mail, Phone, MapPin, Loader2 } from 'lucide-react';

const Contact = forwardRef((props, ref) => {
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const [status, setStatus] = useState({
    submitting: false,
    success: false,
    error: null
  });

  const formRef = useRef(null);

  // Expose focus function to parent so navigation/CTA links can trigger form focus
  useImperativeHandle(ref, () => ({
    focusForm: () => {
      if (formRef.current) {
        formRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
        // Optional: focus on the first input field
        const nameInput = formRef.current.querySelector('input[name="name"]');
        if (nameInput) nameInput.focus();
      }
    }
  }));

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus({ submitting: true, success: false, error: null });

    // Simulate API Submission
    setTimeout(() => {
      setStatus({ submitting: false, success: true, error: null });
      setFormData({
        name: '',
        company: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      });
    }, 1500);
  };

  return (
    <section id="contact" className="py-20 bg-brand-bg border-b border-brand-border">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
        
        {/* Final CTA Header Block */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[10px] tracking-[0.25em] font-extrabold uppercase text-brand-teal block mb-3">
            GET STARTED
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-brand-charcoal uppercase tracking-tight mb-4">
            Ready for <span className="font-semibold text-brand-teal">Smarter Cleaning?</span>
          </h2>
          <p className="text-sm md:text-base text-brand-charcoal/70 leading-relaxed max-w-xl mx-auto">
            Transform your exterior maintenance with intelligent drone-powered cleaning solutions.
          </p>
          <div className="flex justify-center gap-4 mt-8">
            <button
              onClick={() => {
                const nameInput = formRef.current?.querySelector('input[name="name"]');
                if (nameInput) nameInput.focus();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 bg-brand-teal hover:bg-brand-teal-dark text-white text-xs font-bold uppercase tracking-wider rounded-none transition-colors shadow-sm"
            >
              Request a Quote
            </button>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 px-5 py-3 bg-transparent hover:bg-brand-gray-light text-brand-charcoal text-xs font-bold uppercase tracking-wider rounded-none border border-brand-charcoal/30 hover:border-brand-charcoal transition-all duration-200"
            >
              Contact Us
            </a>
          </div>
        </div>

        {/* Contact Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start max-w-5xl mx-auto border-t border-brand-border/60 pt-16">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div>
              <h3 className="font-serif text-xl font-bold uppercase tracking-tight text-brand-charcoal mb-4">
                Corporate Headquarters
              </h3>
              <p className="text-xs md:text-sm text-brand-charcoal/65 leading-relaxed mb-6">
                Connect with our commercial service division to schedule site assessments, custom project estimates, or annual contract inquiries.
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-teal/5 flex items-center justify-center border border-brand-teal/15 text-brand-teal mt-0.5">
                  <Mail size={14} />
                </div>
                <div>
                  <span className="text-[10px] tracking-wider font-extrabold uppercase text-brand-charcoal/40 block">
                    EMAIL INQUIRIES
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-brand-charcoal">
                    info@droneshineindia.com
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-teal/5 flex items-center justify-center border border-brand-teal/15 text-brand-teal mt-0.5">
                  <Phone size={14} />
                </div>
                <div>
                  <span className="text-[10px] tracking-wider font-extrabold uppercase text-brand-charcoal/40 block">
                    TELEPHONE
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-brand-charcoal">
                    +91 (11) 4909-0820
                  </span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-8 h-8 bg-brand-teal/5 flex items-center justify-center border border-brand-teal/15 text-brand-teal mt-0.5">
                  <MapPin size={14} />
                </div>
                <div>
                  <span className="text-[10px] tracking-wider font-extrabold uppercase text-brand-charcoal/40 block">
                    OFFICE ADDRESS
                  </span>
                  <span className="text-xs md:text-sm font-semibold text-brand-charcoal leading-relaxed">
                    Corporate Tower A, Connaught Place,<br />
                    New Delhi, 110001, India
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div ref={formRef} className="lg:col-span-7 bg-brand-card border border-brand-border p-8 shadow-sm">
            <h3 className="font-serif text-lg font-bold uppercase tracking-tight text-brand-charcoal mb-6 border-b border-brand-border/60 pb-3">
              Request a Custom Quote
            </h3>
            
            {status.success ? (
              <motion.div 
                className="flex flex-col items-center justify-center text-center py-10 gap-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
              >
                <CheckCircle size={48} className="text-brand-teal" />
                <div>
                  <h4 className="font-serif text-lg font-bold text-brand-charcoal mb-2">
                    Inquiry Submitted Successfully
                  </h4>
                  <p className="text-xs text-brand-charcoal/60 max-w-sm">
                    Thank you for contacting Drone Shine India. A commercial service advisor will review your site specifications and contact you shortly.
                  </p>
                </div>
                <button
                  onClick={() => setStatus({ submitting: false, success: false, error: null })}
                  className="mt-4 px-4 py-2 bg-brand-gray-light hover:bg-brand-border text-brand-charcoal text-[10px] font-bold uppercase tracking-widest transition-colors"
                >
                  Submit Another Request
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                      Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Your Full Name"
                      className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors"
                    />
                  </div>

                  {/* Company field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                      Company
                    </label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Organization Name"
                      className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                      Email *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="email@company.com"
                      className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors"
                    />
                  </div>

                  {/* Phone field */}
                  <div className="flex flex-col gap-1.5">
                    <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="+91 XXXXX XXXXX"
                      className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors"
                    />
                  </div>
                </div>

                {/* Service Required Dropdown */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                    Service Required *
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    required
                    className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors"
                  >
                    <option value="">Select Service Area</option>
                    <option value="facade">Building Facade Cleaning</option>
                    <option value="solar">Solar Panel Cleaning</option>
                    <option value="window">Window & Glass Cleaning</option>
                    <option value="industrial">Industrial Structure Cleaning</option>
                    <option value="amc">Annual Maintenance Contract (AMC)</option>
                  </select>
                </div>

                {/* Message field */}
                <div className="flex flex-col gap-1.5">
                  <label className="text-[10px] font-extrabold uppercase tracking-wider text-brand-charcoal/70">
                    Message / Site Details *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={4}
                    placeholder="Provide building height, panel capacity, or specific project requirements."
                    className="border border-brand-border px-3 py-2 text-xs md:text-sm rounded-none focus:outline-none focus:border-brand-teal focus:ring-1 focus:ring-brand-teal bg-brand-bg transition-colors resize-none"
                  ></textarea>
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={status.submitting}
                  className="inline-flex items-center justify-center gap-2 py-3 bg-brand-teal hover:bg-brand-teal-dark disabled:bg-brand-teal/60 text-white text-xs font-bold uppercase tracking-widest rounded-none shadow-sm transition-colors mt-2 cursor-pointer"
                >
                  {status.submitting ? (
                    <>
                      <Loader2 size={14} className="animate-spin" />
                      Processing Request...
                    </>
                  ) : (
                    <>
                      Request a Quote
                      <Send size={12} />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
});

export default Contact;
