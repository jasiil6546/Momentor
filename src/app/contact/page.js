"use client";
import React, { useState, useEffect, useRef } from "react";

import BtnPill from "../../components/BtnPill";
import FaqSection from "../../components/FaqSection";
import { faqs } from "../../data/content";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function ContactPage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formSubmitted, setFormSubmitted] = useState(false);
  const formCardRef = useRef(null);

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    program: "Global Career Readiness Program (GCRP)",
    country: "",
    message: "",
    consent: false,
  });

  const [errors, setErrors] = useState({});

  useEffect(() => {
    // GSAP page reveal animations
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".contact-reveal",
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          stagger: 0.15,
          scrollTrigger: {
            trigger: ".contact-reveal",
            start: "top 90%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".faq-heading-reveal",
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1.2,
          ease: "power4.out",
          scrollTrigger: {
            trigger: ".faq-heading-reveal",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );

      gsap.fromTo(
        ".faq-item-reveal",
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          ease: "power3.out",
          stagger: 0.1,
          scrollTrigger: {
            trigger: ".faq-item-reveal",
            start: "top 85%",
            toggleActions: "play none none none",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const totalSteps = 5;

  const validateStep = (step) => {
    const stepErrors = {};
    if (step === 1) {
      if (!formData.firstName.trim()) stepErrors.firstName = "First name is required";
      if (!formData.lastName.trim()) stepErrors.lastName = "Last name is required";
    }
    if (step === 2) {
      if (!formData.email.trim()) {
        stepErrors.email = "Email is required";
      } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        stepErrors.email = "Please enter a valid email address";
      }
      if (!formData.phone.trim()) {
        stepErrors.phone = "Phone number is required";
      } else if (formData.phone.trim().length < 8) {
        stepErrors.phone = "Please enter a valid phone number";
      }
    }
    if (step === 3) {
      if (!formData.country.trim()) stepErrors.country = "Country is required";
    }
    if (step === 4) {
      if (!formData.message.trim()) stepErrors.message = "Please describe your career goals";
    }
    if (step === 5) {
      if (!formData.consent) stepErrors.consent = "You must consent to proceed";
    }
    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      if (currentStep < totalSteps) {
        setCurrentStep((prev) => prev + 1);
      }
    }
  };

  const handlePrev = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
      setErrors({});
    }
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validateStep(5)) {
      setFormSubmitted(true);
    }
  };

  const scrollToForm = () => {
    formCardRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  return (
    <div className="bg-dark-bg text-white antialiased font-figtree min-h-screen flex flex-col">


      {/* ════════════════════════════════════════════════════════
          CONTACT HERO GRID
      ════════════════════════════════════════════════════════ */}
      <main className="relative pt-32 md:pt-44 pb-24 flex-grow">
        <div className="absolute top-0 right-0 w-[300px] md:w-[500px] h-[300px] md:h-[500px] bg-primary-orange/5 rounded-full blur-[150px] pointer-events-none" />
        <div className="absolute bottom-20 left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-primary-orange/3 rounded-full blur-[120px] pointer-events-none" />

        <div className="layout-grid relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            
            {/* Left Column: Headings & Info Cards */}
            <div className="lg:col-span-5 space-y-12 contact-reveal">
              <div>
                <h1 className="text-5xl md:text-7xl lg:text-9xl font-bold owners-heading text-white leading-none tracking-tighter">
                  Contact
                </h1>
                <p className="mt-6 text-white/50 text-sm md:text-base leading-[1.2] md:leading-relaxed max-w-sm">
                  We are here to guide your career path. Reach out to apply for mentorship or ask a general query.
                </p>
              </div>

              <div className="space-y-6">
                {/* Get in Touch Card */}
                <div className="p-8 bg-[#0c0c0c] border border-white/[0.05] hover:border-primary-orange/20 transition-all duration-500 rounded-lg space-y-6">
                  <h3 className="text-xs uppercase tracking-[0.3em] text-primary-orange font-bold">
                    Get in touch
                  </h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-[10px] uppercase text-white/40 tracking-wider">E-mail</p>
                      <a href="mailto:mailmomentor@gmail.com" className="text-base text-white/80 hover:text-primary-orange transition-colors">
                        mailmomentor@gmail.com
                      </a>
                    </div>
                    <div>
                      <p className="text-[10px] uppercase text-white/40 tracking-wider">Phone number</p>
                      <a href="tel:+917306415967" className="text-base text-white/80 hover:text-primary-orange transition-colors">
                        +91 7306415967
                      </a>
                    </div>
                  </div>
                </div>

                {/* Socials Card */}
                <div className="p-8 bg-[#0c0c0c] border border-white/[0.05] hover:border-primary-orange/20 transition-all duration-500 rounded-lg space-y-6">
                  <h3 className="text-xs uppercase tracking-[0.3em] text-primary-orange font-bold">
                    Socials
                  </h3>
                  <div className="flex gap-4 items-center">
                    {/* Instagram */}
                    <a href="https://www.instagram.com/momentor_global?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw==" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-orange hover:text-black transition-all duration-300">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                      </svg>
                    </a>
                    {/* LinkedIn */}
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-orange hover:text-black transition-all duration-300">
                      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                        <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                      </svg>
                    </a>
                    {/* YouTube */}
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-orange hover:text-black transition-all duration-300">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M23.498 6.163c-.272-1.016-1.07-1.815-2.085-2.087-1.839-.496-9.213-.496-9.213-.496s-7.375 0-9.213.496c-1.015.272-1.813 1.071-2.086 2.087-.496 1.839-.496 5.673-.496 5.673s0 3.834.496 5.673c.273 1.015 1.071 1.813 2.086 2.086 1.838.496 9.213.496 9.213.496s7.374 0 9.213-.496c1.015-.273 1.813-1.071 2.086-2.086.496-1.839.496-5.673.496-5.673s0-3.834-.496-5.673zm-14.17 9.426V8.41l6.39 3.59-6.39 3.59z" />
                      </svg>
                    </a>
                    {/* Facebook */}
                    <a href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary-orange hover:text-black transition-all duration-300">
                      <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                        <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
                      </svg>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Multi-Step Application Form Card */}
            <div className="lg:col-span-7 contact-reveal" ref={formCardRef}>
              <div className="p-8 md:p-12 bg-[#0c0c0c] border border-white/[0.05] hover:border-primary-orange/10 transition-all duration-500 rounded-lg relative overflow-hidden shadow-2xl">
                
                {/* Success Screen */}
                {formSubmitted ? (
                  <div className="py-16 text-center space-y-6">
                    <div className="w-16 h-16 bg-primary-orange/10 rounded-full flex items-center justify-center mx-auto border border-primary-orange/30">
                      <svg className="w-8 h-8 text-primary-orange" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2.5">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight text-white owners-heading">
                      Application Submitted!
                    </h2>
                    <p className="text-white/60 text-sm max-w-sm mx-auto leading-relaxed">
                      Thank you for applying, {formData.firstName}. Our career mentors will review your profile and get in touch within 48 hours.
                    </p>
                    <BtnPill
                      asButton
                      onClick={() => {
                        setFormSubmitted(false);
                        setCurrentStep(1);
                        setFormData({
                          firstName: "",
                          lastName: "",
                          email: "",
                          phone: "",
                          program: "Global Career Readiness Program (GCRP)",
                          country: "",
                          message: "",
                          consent: false,
                        });
                      }}
                      text="Submit Another Request"
                      variant="dark"
                    />
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-10">
                    <div className="space-y-2">
                      <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-white owners-heading">
                        Apply For Enrollment
                      </h2>
                      <p className="text-white/40 text-xs leading-normal">
                        This form is the first step in a selective admissions process for practitioners committed to career excellence.
                      </p>
                    </div>

                    {/* Step Content */}
                    <div className="min-h-[220px] transition-all duration-300">
                      {/* Step 1: Personal Info */}
                      {currentStep === 1 && (
                        <div className="space-y-6 animate-fadeIn">
                          <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-2">
                            Step 1: What is your name?
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">First Name *</label>
                              <input
                                type="text"
                                name="firstName"
                                value={formData.firstName}
                                onChange={handleInputChange}
                                placeholder="Enter first name"
                                className="w-full bg-white/[0.02] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors"
                              />
                              {errors.firstName && <p className="text-red-500 text-xs">{errors.firstName}</p>}
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">Last Name *</label>
                              <input
                                type="text"
                                name="lastName"
                                value={formData.lastName}
                                onChange={handleInputChange}
                                placeholder="Enter last name"
                                className="w-full bg-white/[0.02] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors"
                              />
                              {errors.lastName && <p className="text-red-500 text-xs">{errors.lastName}</p>}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 2: Contact Info */}
                      {currentStep === 2 && (
                        <div className="space-y-6 animate-fadeIn">
                          <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-2">
                            Step 2: How can we reach you?
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">Email Address *</label>
                              <div className="relative">
                                <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-white/20">
                                  <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 12a4 4 0 10-8 0 4 4 0 008 0zm0 0v1.5a2.5 2.5 0 005 0V12a9 9 0 10-9 9m4.5-1.206a8.959 8.959 0 01-4.5 1.207" />
                                  </svg>
                                </span>
                                <input
                                  type="email"
                                  name="email"
                                  value={formData.email}
                                  onChange={handleInputChange}
                                  placeholder="Enter email address"
                                  className="w-full bg-white/[0.02] border border-white/10 rounded pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors"
                                />
                              </div>
                              {errors.email && <p className="text-red-500 text-xs">{errors.email}</p>}
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">Phone Number *</label>
                              <input
                                type="tel"
                                name="phone"
                                value={formData.phone}
                                onChange={handleInputChange}
                                placeholder="Enter phone number"
                                className="w-full bg-white/[0.02] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors"
                              />
                              {errors.phone && <p className="text-red-500 text-xs">{errors.phone}</p>}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 3: Location & Program */}
                      {currentStep === 3 && (
                        <div className="space-y-6 animate-fadeIn">
                          <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-2">
                            Step 3: Program & Location
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">Interest Program *</label>
                              <select
                                name="program"
                                value={formData.program}
                                onChange={handleInputChange}
                                className="w-full bg-[#111] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors cursor-pointer"
                              >
                                <option value="Global Career Readiness Program (GCRP)">GCRP (Global Career Readiness)</option>
                                <option value="Global Student Readiness Program (GSRP)">GSRP (Global Student Readiness)</option>
                                <option value="Global Hospitality & Readiness Training (GHRT)">GHRT (Hospitality & Readiness)</option>
                                <option value="Civic Senses Readiness Program (CSRP)">CSRP (Civic Senses Readiness)</option>
                              </select>
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] uppercase text-white/50 tracking-wider block">Country *</label>
                              <input
                                type="text"
                                name="country"
                                value={formData.country}
                                onChange={handleInputChange}
                                placeholder="Enter your country"
                                className="w-full bg-white/[0.02] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors"
                              />
                              {errors.country && <p className="text-red-500 text-xs">{errors.country}</p>}
                            </div>
                          </div>
                        </div>
                      )}

                      {/* Step 4: Motivation */}
                      {currentStep === 4 && (
                        <div className="space-y-6 animate-fadeIn">
                          <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-2">
                            Step 4: Your Goals & Motivation
                          </h4>
                          <div className="space-y-2">
                            <label className="text-[10px] uppercase text-white/50 tracking-wider block">Tell us about your career goals *</label>
                            <textarea
                              name="message"
                              value={formData.message}
                              onChange={handleInputChange}
                              placeholder="Write a brief summary of what you want to achieve..."
                              rows="4"
                              className="w-full bg-white/[0.02] border border-white/10 rounded px-4 py-3 text-sm focus:outline-none focus:border-primary-orange text-white transition-colors resize-none"
                            />
                            {errors.message && <p className="text-red-500 text-xs">{errors.message}</p>}
                          </div>
                        </div>
                      )}

                      {/* Step 5: Consent & Submit */}
                      {currentStep === 5 && (
                        <div className="space-y-6 animate-fadeIn">
                          <h4 className="text-sm font-bold text-white/80 uppercase tracking-wider border-b border-white/5 pb-2">
                            Step 5: Review & Consent
                          </h4>
                          <div className="bg-white/5 p-4 rounded text-xs space-y-2 text-white/70">
                            <p><strong className="text-white">Name:</strong> {formData.firstName} {formData.lastName}</p>
                            <p><strong className="text-white">Email:</strong> {formData.email}</p>
                            <p><strong className="text-white">Phone:</strong> {formData.phone}</p>
                            <p><strong className="text-white">Program:</strong> {formData.program}</p>
                            <p><strong className="text-white">Country:</strong> {formData.country}</p>
                          </div>
                          <div className="flex items-start gap-3">
                            <input
                              type="checkbox"
                              name="consent"
                              id="consent"
                              checked={formData.consent}
                              onChange={handleInputChange}
                              className="mt-1 accent-primary-orange cursor-pointer"
                            />
                            <label htmlFor="consent" className="text-xs text-white/60 leading-normal cursor-pointer select-none">
                              I consent to receive SMS notifications, updates, and event information from Momentor. *
                            </label>
                          </div>
                          {errors.consent && <p className="text-red-500 text-xs">{errors.consent}</p>}
                        </div>
                      )}
                    </div>

                    {/* Pagination Indicator / Controls */}
                    <div className="pt-6 border-t border-white/5 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="text-[10px] uppercase text-white/40 tracking-wider">
                          Showing Step {currentStep} of {totalSteps}
                        </span>
                        {/* Progress Bar Track */}
                        <div className="w-24 h-1 bg-white/10 rounded overflow-hidden">
                          <div
                            className="h-full bg-primary-orange transition-all duration-300"
                            style={{ width: `${(currentStep / totalSteps) * 100}%` }}
                          />
                        </div>
                      </div>

                      {/* Controls Buttons */}
                      <div className="flex gap-4">
                        {currentStep > 1 && (
                          <button
                            type="button"
                            onClick={handlePrev}
                            className="w-10 h-10 border border-white/10 rounded flex items-center justify-center text-white/60 hover:text-white hover:bg-white/5 transition-all"
                            aria-label="Previous step"
                          >
                            <svg className="w-5 h-5 transform rotate-180" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                            </svg>
                          </button>
                        )}
                        {currentStep < totalSteps ? (
                          <button
                            type="button"
                            onClick={handleNext}
                            className="px-6 py-2 bg-white text-black font-bold uppercase text-[10px] tracking-wider rounded hover:bg-primary-orange hover:text-black transition-colors"
                          >
                            Next
                          </button>
                        ) : (
                          <button
                            type="submit"
                            className="px-6 py-2 bg-primary-orange text-black font-bold uppercase text-[10px] tracking-wider rounded hover:bg-white hover:text-black transition-colors"
                          >
                            Submit Application
                          </button>
                        )}
                      </div>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* FAQ ACCORDION SECTION */}
      <FaqSection
        faqsList={faqs}
        title={
          <>
            Answers that help you <br />
            decide with confidence
          </>
        }
        onButtonClick={scrollToForm}
        theme="dark"
        headingClassName="faq-heading-reveal"
        faqItemClassName="faq-item-reveal"
      />



      {/* Fade In Keyframe Animation */}
      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-fadeIn {
          animation: fadeIn 0.4s ease-out forwards;
        }
      `}</style>
    </div>
  );
}
