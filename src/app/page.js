"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import ProfessionalPrograms from "../components/ProfessionalPrograms";
import Hero from "../components/Hero";
import TestimonialsMarquee from "../components/TestimonialsMarquee";
import AddTestimonialCTA from "../components/AddTestimonialCTA";
import Footer from "../components/Footer";

import { FeatureCard, ProgramCard } from "../components/Cards";
import { features, programs, faqs, teamMembers } from "../data/content";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

import programImg from "../assets/Rectangle-8@2x.png";

const WP_BASE_URL = "http://localhost/wordpress/wp-json/wp/v2";

export default function Home() {
  const horizontalRef = useRef(null);
  const sectionRef = useRef(null);
  const [testimonialCategory, setTestimonialCategory] = useState("");

  useEffect(() => {
    async function fetchPageData() {
      try {
        const res = await fetch(`${WP_BASE_URL}/pages?slug=home`);
        const data = await res.json();
        if (data && data.length > 0) {
          setTestimonialCategory(data[0].testimonial_category || "");
        }
      } catch (err) {
        console.error("Failed to fetch home page data", err);
      }
    }
    fetchPageData();
  }, []);


  useEffect(() => {
    let ctx = gsap.context(() => {
      // GSAP Reveal Animations
      const revealElements = document.querySelectorAll(".reveal-text");
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // Word-by-word reveal trigger
      const revealWordsElements = document.querySelectorAll(".reveal-words");
      revealWordsElements.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => el.classList.add("is-visible"),
          once: true,
        });
      });

      // Pinned Horizontal Scroll Logic
      const container = horizontalRef.current;
      const section = sectionRef.current;
      
      if (container && section) {
        gsap.to(container, {
          x: () => -(container.scrollWidth - container.clientWidth),
          ease: "none",
          scrollTrigger: {
            trigger: section,
            pin: true,
            scrub: 1, // Smoother scrub
            start: "top 12%", // Adjust for fixed header
            end: () => `+=${container.scrollWidth - container.clientWidth}`, 
            invalidateOnRefresh: true,
          }
        });
      }
    });

    return () => ctx.revert(); // Cleanup for React 18 Strict Mode
  }, []);

  return (
    <div className="bg-darkBg text-white antialiased font-figtree flex flex-col relative">
      {/* Fixed Hero Wrapper (Stays fixed in background) */}
      <div className="fixed top-0 left-0 z-0 h-[100vh] w-full overflow-hidden hero-wrapper">
        <Hero />
      </div>

      {/* Main Content Overlay (Slides UP over the fixed hero immediately on scroll) */}
      <div className="relative z-10 bg-darkBg w-full mt-[100vh] content-overlay">
        <ProfessionalPrograms />
      {/* Manifesto Section */}
      {/* <section className="relative overflow-hidden selection:bg-white selection:text-[#BCB4AC]">
        <div className="bg-gradient-to-b from-zinc-950/80 to-black/85 backdrop-blur-[12px] border-t border-b border-white/5 w-full py-24 md:py-32 shadow-2xl">
          <div className="layout-grid">
            <div className="space-y-12 lg:max-w-4xl reveal-words">
              <h2 className="text-white text-[1.25rem] sm:text-[1.5rem] md:text-[1.75rem] font-light leading-[1.65] tracking-tight font-inter max-w-4xl owners-heading">
              {[
                ...("Momentor is a blended platform bringing together Career Mentorship, Future Skills Training, and Education Journalism under one roof. Born from a singular mission — to bring clarity to students by telling the truth about careers and equipping them with the right skills for tomorrow — Momentor has grown into something far greater than a guidance platform.".split(" ").filter(Boolean)),
                <span key="highlight-1" className="text-white bg-primaryOrange rounded-sm italic px-3 py-0.5 mx-1 inline-block font-medium">India's first Education Journalism platform</span>,
                ...("Today, Momentor stands as a bold voice exposing the myths, mistakes, and realities that shape student decisions. Beyond journalism, it functions as a future-skills training academy, a global internship gateway, and a thriving youth mentorship ecosystem — all designed to meet students where they are and take them where they deserve to be.".split(" ").filter(Boolean))
              ].map((item, index) => (
                <React.Fragment key={index}>
                  <span
                    className="animate-word inline-block"
                    style={{ transitionDelay: `${index * 0.03}s` }}
                  >
                    {item}
                  </span>
                  {" "}
                </React.Fragment>
              ))}
            </h2>
          </div>
          </div>
        </div>
      </section> */}

      {/* Committed Excellence Section */}
      <section className="py-24 md:py-32">
        <div className="layout-grid">
          <p className="text-primaryOrange text-[11px] uppercase tracking-widest font-semibold mb-3">Manifesto & Mission</p>
          <div className="flex flex-col lg:flex-row items-start justify-between mb-12 gap-10">
            <div className="w-full lg:w-1/2">
              <h2 className="txt-lg leading-tight">
                Committed Excellence <br className="hidden md:block" /> Through
                <span className="bg-primaryOrange text-white italic px-2 py-0.5 ml-2 rounded-sm font-semibold">
                  Without Borders
                </span>
              </h2>
            </div>
            <p className="md:w-1/3 txt-body text-white/70">
              We are a dedicated mentorship and career consultancy committed to
              helping ambitious students access world-class education
              opportunities.
            </p>
          </div>
          <div className="relative h-[250px] md:h-[600px] overflow-hidden rounded-2xl border border-white/10 shadow-2xl group cursor-pointer">
            <Image
              className="object-cover transition-transform duration-[800ms] group-hover:scale-105"
              src={getSrc(programImg)}
              alt="Program"
              fill
              priority
            />
          </div>
        </div>
      </section>

      
      {/* PROFESSIONAL PROGRAMS SECTION */}
  
      


      {/* What Sets Us Apart Section */}
      <div className="block w-full overflow-hidden">
        <section ref={sectionRef} className="scroll-main py-24 md:py-32">
          <div className="layout-grid">
            <p className="text-primaryOrange text-[11px] uppercase tracking-widest font-semibold mb-3">Distinctions</p>
            <div className="flex items-center justify-between mb-16">
              <h2 className="txt-lg font-medium text-white">
                What Sets{" "}
                <span className="bg-primaryOrange px-3 py-0.5 rounded-sm italic text-white font-semibold">
                  Us Apart
                </span>
              </h2>
            </div>

            <div className="relative">
              <div
                ref={horizontalRef}
                className="horizontal-container flex gap-8 md:gap-20 flex-nowrap"
              >
                {features && features.map((feature, idx) => (
                    <FeatureCard key={idx} {...feature} />
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* What We Command Section */}
      <section className="py-24 md:py-32">
        <div className="layout-grid">
          <p className="text-primaryOrange text-[11px] uppercase tracking-widest font-semibold mb-3">Capabilities</p>
          <div className="flex flex-col lg:flex-row items-start justify-between gap-5 md:gap-10 mb-16">
            <h2 className="txt-lg text-white">
              What{" "}
              <span className="bg-primaryOrange text-white italic px-3 py-0.5 rounded-sm font-semibold">
                We Command
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-white">
            
            <div className="border-l border-zinc-800/80 hover:border-primaryOrange/40 transition-colors duration-500 pl-8 space-y-4">
              <h3 className="text-lg md:text-xl font-medium tracking-tight text-white font-inter">
                Future <span className="text-primaryOrange font-semibold">Skills</span> Training
              </h3>
              <p className="text-white/60 font-inter text-xs md:text-sm leading-relaxed max-w-[90%]">
                Our Future Skills Training encompasses a global student
                readiness program, communication and etiquette, sales and
                business development, digital and AI literacy, workplace
                behaviour, as well as leadership and mindset development.
              </p>
            </div>

            <div className="border-l border-zinc-800/80 hover:border-primaryOrange/40 transition-colors duration-500 pl-8 space-y-4">
              <h3 className="text-lg md:text-xl font-medium tracking-tight text-white font-inter">
                Career <span className="text-primaryOrange font-semibold">Mentorship</span>
              </h3>
              <p className="text-white/60 font-inter text-xs md:text-sm leading-relaxed max-w-[90%]">
                Direction, clarity, and personalised guidance that help youth
                make confident career decisions and long-term plans.
              </p>
            </div>

            <div className="border-l border-zinc-800/80 hover:border-primaryOrange/40 transition-colors duration-500 pl-8 space-y-4">
              <h3 className="text-lg md:text-xl font-medium tracking-tight text-white font-inter">
                Overseas <span className="text-primaryOrange font-semibold">Internships</span>
              </h3>
              <p className="text-white/60 font-inter text-xs md:text-sm leading-relaxed max-w-[90%]">
                Our flagship programs combine industry readiness with
                international internship opportunities in destinations such as
                Dubai and Vietnam, providing real global exposure.
              </p>
            </div>

            <div className="border-l border-zinc-800/80 hover:border-primaryOrange/40 transition-colors duration-500 pl-8 space-y-4">
              <h3 className="text-lg md:text-xl font-medium tracking-tight text-white font-inter">
                Next-Gen <span className="text-primaryOrange font-semibold">Journalism</span>
              </h3>
              <p className="text-white/60 font-inter text-xs md:text-sm leading-relaxed max-w-[90%]">
                We produce video stories, research-based articles, industry
                interviews, student case studies, investigations into hidden
                career challenges, and career crisis analysis.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 md:py-32">
        <div className="layout-grid">
          <p className="text-primaryOrange text-[11px] uppercase tracking-widest font-semibold mb-3">Leadership</p>
          <div className="mb-16 lg:w-2/3">
            <h2 className="txt-lg leading-tight text-white">
              Behind every program is
              <span className="bg-primaryOrange text-white italic px-3 py-0.5 ml-1 leading-none rounded-sm font-semibold">
                Our team
              </span>{" "}
              <span className="hidden lg:block mt-1 font-light text-white/50 text-2xl md:text-3xl leading-relaxed">people who truly care.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16 text-white">
            {teamMembers.map((member, index) => (
              <div key={index} className="group space-y-4">
                <div className="aspect-[3/4] relative overflow-hidden rounded-2xl bg-zinc-950 border border-white/10 transition-all duration-700 hover:border-primaryOrange/30 shadow-lg">
                  <Image
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-105 grayscale group-hover:grayscale-0"
                    src={getSrc(member.img)}
                    alt={member.name}
                  />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base md:text-lg font-medium tracking-tight group-hover:text-primaryOrange transition-colors duration-300">
                    {member.name}
                  </h3>
                  <p className="text-white/40 text-xs md:text-sm font-inter leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AddTestimonialCTA />
      <TestimonialsMarquee category={testimonialCategory} />

      {/* FAQ Section */}
      <section className="py-24 md:py-32">
        <div className="layout-grid flex flex-col lg:flex-row gap-16">
          <div className="lg:w-[40%]">
            <p className="text-primaryOrange text-[11px] uppercase tracking-widest font-semibold mb-3">Support</p>
            <h2 className="txt-md md:txt-lg">
              Frequently Asked
              <span className="bg-primaryOrange text-white italic px-3 py-0.5 ml-1 rounded-sm font-semibold">
                Questions
              </span>
            </h2>
          </div>

          <div className="lg:w-[60%] border-t border-white/10">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border-b border-white/10 py-6 transition-all duration-300"
                open={faq.open}
              >
                <summary className="flex items-center gap-6 cursor-pointer list-none text-lg sm:text-xl font-medium text-white transition-colors duration-300 hover:text-primaryOrange select-none">
                  <span className="text-xl text-white group-open:hidden transition-transform duration-300">
                    +
                  </span>
                  <span className="text-xl text-white hidden group-open:block transition-transform duration-300">
                    &times;
                  </span>
                  {faq.question}
                </summary>
                <div className="pl-10 mt-4 text-white/60 text-sm sm:text-base leading-relaxed max-w-[90%] transition-all duration-300">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
      </div>
    </div>
  );
}
