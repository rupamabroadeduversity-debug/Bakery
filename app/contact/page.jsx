"use client";

import React, { useState } from "react";
import PageTransition from "@/components/common/PageTransition";
import SEOMetadata from "@/components/common/SEOMetadata";
import SectionHeading from "@/components/common/SectionHeading";
import Button from "@/components/common/Button";
import { Mail, Phone, MapPin, Send, Sparkles, Clock } from "lucide-react";

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "general",
    message: "",
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
    }
  };

  return (
    <PageTransition>
      <SEOMetadata type="Bakery" />

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 sm:pb-20 bg-espresso text-cream overflow-hidden">
        <div className="absolute top-0 right-0 w-[450px] h-[450px] bg-caramel/5 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <span className="accent-handwritten text-butter text-2xl sm:text-3xl block mb-2">
            Visit the Bakehouse
          </span>
          <h1 className="heading-serif text-4xl sm:text-5xl font-light tracking-wide text-cream uppercase mb-4">
            Connect With L'Étoile
          </h1>
          <p className="font-sans text-xs text-cream/70 max-w-xl mx-auto font-light leading-relaxed mb-6">
            Reach our administrative office, reserve custom cake tastings, or find details to visit our brick-and-mortar Design District storefront.
          </p>
          <div className="w-12 h-[1px] bg-butter/30 mx-auto" />
        </div>
      </section>

      {/* Contact Core Info & Form Grid */}
      <section className="py-16 sm:py-24 bg-cream min-h-screen">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 sm:gap-16 items-stretch">
            
            {/* Information Matrices - Left side */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-10">
              
              {/* Location Vector Info */}
              <div className="space-y-6">
                <h3 className="heading-serif text-2xl font-light text-espresso">Bakehouse HQ</h3>
                
                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs uppercase tracking-widest text-chocolate font-bold mb-1">Our Location</h4>
                    <p className="font-sans text-xs text-chocolate/85 font-light leading-relaxed">
                      42 Golden Grain Ave, Design District, San Francisco, CA 94107
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs uppercase tracking-widest text-chocolate font-bold mb-1">Call Our Office</h4>
                    <p className="font-sans text-xs text-chocolate/85 font-light">
                      +1 (800) 555-BAKE
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-start">
                  <div className="p-3 bg-caramel/10 text-caramel rounded-2xl flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-sans text-xs uppercase tracking-widest text-chocolate font-bold mb-1">Email Inquiries</h4>
                    <p className="font-sans text-xs text-chocolate/85 font-light">
                      orders@letoile-bakery.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Styled Operating Hours Matrix */}
              <div className="p-6 sm:p-8 rounded-3xl border border-caramel/15 bg-caramel-gradient shadow-sm">
                <h4 className="heading-serif text-lg font-medium text-espresso mb-4 flex items-center gap-2">
                  <Clock className="w-4 h-4 text-caramel" />
                  <span>Baking Batches Schedules</span>
                </h4>
                <div className="space-y-3 font-sans text-xs font-light text-chocolate/85">
                  <div className="flex justify-between border-b border-caramel/5 pb-2">
                    <span className="font-medium">Monday - Friday:</span>
                    <span>06:00 AM - 06:00 PM</span>
                  </div>
                  <div className="flex justify-between border-b border-caramel/5 pb-2">
                    <span className="font-medium">Saturday:</span>
                    <span>07:00 AM - 05:00 PM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-medium">Sunday:</span>
                    <span>07:00 AM - 05:00 PM</span>
                  </div>
                  <span className="text-[10px] text-caramel tracking-widest uppercase font-bold block mt-4">
                    Stone Ovens fire at 04:00 AM daily
                  </span>
                </div>
              </div>

            </div>

            {/* Interactive Contact Form - Right side */}
            <div className="lg:col-span-7 bg-cream border border-caramel/15 p-6 sm:p-10 rounded-3xl shadow-[0_20px_50px_rgba(197,139,84,0.03)] flex flex-col justify-center">
              {submitted ? (
                // Success Overlay
                <div className="text-center py-12 flex flex-col items-center justify-center">
                  <div className="p-4 bg-caramel/15 text-caramel rounded-full w-fit mb-5 animate-pulse">
                    <Sparkles className="w-7 h-7" />
                  </div>
                  <h3 className="heading-serif text-xl sm:text-2xl font-light text-espresso mb-3">
                    Message Sent Successfully
                  </h3>
                  <p className="font-sans text-xs text-chocolate/75 font-light leading-relaxed max-w-sm mx-auto mb-8">
                    Thank you for reaching out, <span className="font-semibold text-espresso">{formData.name}</span>. Our desk team has logged your query and will reply within 24 hours.
                  </p>
                  <Button href="/menu" variant="gold">
                    Explore Artisan Menu
                  </Button>
                </div>
              ) : (
                // Form Interface
                <form onSubmit={handleSubmit} className="space-y-5">
                  <h3 className="heading-serif text-xl text-espresso font-light border-b border-caramel/5 pb-2 mb-4">
                    Send Direct Message
                  </h3>
                  
                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Your Name</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                      placeholder="Marc-Antoine Moreau"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Email Address</label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans"
                      placeholder="chef@letoile.com"
                    />
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Inquiry Subject</label>
                    <select
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans appearance-none"
                    >
                      <option value="general">General Baking Questions</option>
                      <option value="catering">Private Catering reservation</option>
                      <option value="corporate">Corporate partnership accounts</option>
                      <option value="career">Bakery Kitchen careers</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-sans text-[10px] tracking-widest text-chocolate/65 uppercase font-semibold">Detailed Message</label>
                    <textarea
                      name="message"
                      required
                      rows="4"
                      value={formData.message}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 bg-beige/25 border border-caramel/10 rounded-xl focus:border-caramel focus:outline-none text-xs font-sans resize-none"
                      placeholder="Type details about your wholesale orders, catering requests, or ingredients sourcing..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full px-8 py-3.5 bg-caramel border border-caramel text-cream hover:bg-espresso hover:border-espresso rounded-full font-sans text-[10px] tracking-widest uppercase font-semibold flex items-center justify-center gap-2 transition-all duration-300 cursor-pointer shadow-[0_5px_15px_rgba(197,139,84,0.15)]"
                  >
                    <span>Send Message</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              )}
            </div>

          </div>

          {/* Premium San Francisco Map Visual simulation */}
          <div className="mt-20 rounded-3xl border border-caramel/15 overflow-hidden h-[300px] sm:h-[400px] bg-espresso relative shadow-md">
            {/* Simulation layer */}
            <div className="absolute inset-0 bg-caramel-gradient opacity-10 blur-xs" />
            
            {/* Visual Vector Grid representing Streets in a chic luxury way */}
            <div className="absolute inset-0 flex items-center justify-center p-4">
              <div className="relative w-full h-full max-w-5xl border border-caramel/10 rounded-2xl flex flex-col justify-center items-center text-center">
                
                {/* Chic street coordinate paths */}
                <div className="absolute top-1/2 left-0 w-full h-[1px] bg-caramel/15" />
                <div className="absolute top-0 left-1/3 w-[1px] h-full bg-caramel/15" />
                <div className="absolute top-0 left-2/3 w-[1px] h-full bg-caramel/15" />
                <div className="absolute top-1/4 left-0 w-full h-[1px] bg-caramel/5" />
                
                <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 p-4 bg-espresso text-cream border border-caramel/25 rounded-2xl flex flex-col items-center shadow-lg z-10 max-w-[200px]">
                  <MapPin className="w-5 h-5 text-caramel mb-2 animate-bounce" />
                  <span className="font-sans text-[9px] tracking-widest uppercase font-bold text-butter">L'Étoile Bakehouse</span>
                  <span className="font-sans text-[7px] text-cream/60 mt-1 uppercase">42 Golden Grain Ave</span>
                </div>

                <div className="absolute top-1/4 left-2/3 p-2 bg-cream text-espresso border border-caramel/10 rounded-xl z-0 max-w-[120px] hidden sm:block">
                  <span className="font-sans text-[7px] tracking-wider uppercase font-bold text-chocolate/55">Design District</span>
                </div>

                <span className="font-sans text-[9px] tracking-[0.4em] uppercase text-espresso/45 z-0">
                  L'Étoile Interactive Area Map Simulation
                </span>
              </div>
            </div>
          </div>

        </div>
      </section>
    </PageTransition>
  );
}
