"use client";
import React, { useState } from 'react';
import Link from 'next/link';
import { testimonialsFaqs } from '../data/testimonials';

const TestimonialsFAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? -1 : index);
  };

  return (
    <section className="py-24 bg-[#050505] text-white relative z-10 border-t border-white/5">
      <div className="layout-grid">
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24">
          
          {/* Left Column - Sticky header */}
          <div className="lg:w-1/3">
            <div className="sticky top-32">
              <h2 className="text-4xl md:text-5xl font-medium tracking-tight leading-[1.1] font-figtree mb-8">
                Answers that help you<br />decide with confidence
              </h2>
              
              <div className="hidden lg:block mt-12 bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl">
                <p className="text-lg text-white/70 mb-6">Need help?<br />Get in touch with us</p>
                <Link href="/contact" className="inline-flex items-center justify-between w-full sm:w-auto px-8 py-4 bg-primary-orange text-black font-semibold rounded-full hover:bg-white transition-colors duration-300">
                  <span className="mr-4">Contact Us</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>

          {/* Right Column - Accordion */}
          <div className="lg:w-2/3">
            <div className="flex flex-col">
              {testimonialsFaqs.map((faq, index) => {
                const isOpen = openIndex === index;
                return (
                  <div 
                    key={index} 
                    className={`border-b border-white/10 overflow-hidden transition-all duration-300 ${index === 0 ? 'border-t' : ''}`}
                  >
                    <button 
                      onClick={() => toggleFAQ(index)}
                      className="w-full flex items-center justify-between py-8 text-left focus:outline-none group"
                    >
                      <h3 className="text-xl md:text-2xl font-medium pr-8 group-hover:text-primary-orange transition-colors">
                        {faq.question}
                      </h3>
                      <div className={`w-8 h-8 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${isOpen ? 'rotate-45 border-primary-orange bg-primary-orange text-black' : 'border-white/20 group-hover:border-white/50 text-white'}`}>
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 5V19M5 12H19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </div>
                    </button>
                    
                    <div 
                      className={`grid transition-all duration-500 ease-in-out ${isOpen ? 'grid-rows-[1fr] opacity-100 pb-8' : 'grid-rows-[0fr] opacity-0'}`}
                    >
                      <div className="overflow-hidden">
                        <p className="text-lg text-white/70 leading-relaxed pr-12">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
            
            {/* Mobile Contact Box */}
            <div className="lg:hidden mt-12 bg-[#0a0a0a] border border-white/5 p-8 rounded-2xl">
              <p className="text-lg text-white/70 mb-6">Need help?<br />Get in touch with us</p>
              <Link href="/contact" className="inline-flex items-center justify-between w-full px-8 py-4 bg-primary-orange text-black font-semibold rounded-full hover:bg-white transition-colors duration-300">
                <span className="mr-4">Contact Us</span>
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default TestimonialsFAQ;
