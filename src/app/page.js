"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import Image from "next/image";
import ProfessionalPrograms from "../components/ProfessionalPrograms";
import Hero from "../components/Hero";
import TestimonialsMarquee from "../components/TestimonialsMarquee";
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

export default function Home() {
  const horizontalRef = useRef(null);
  const sectionRef = useRef(null);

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
    <div className="bg-darkBg text-white antialiased font-figtree flex flex-col  ">
      <Hero />

      <section className="relative pb-0 md:pb-10 overflow-hidden selection:bg-white selection:text-[#BCB4AC]">
        <div className=" bg-[#2C2C2C]  px-4 md:px-20 py-24 md:py-50 w-[100%] mx-auto shadow-2xl">
          <div className="space-y-12 lg:max-w-[50%] reveal-words">
            <h2 className="text-white txt-lg owners-heading">
              {[
                ...("Momentor is India's first dedicated education journalism platform, bringing".split(" ").filter(Boolean)),
                <span key="highlight" className="text-white bg-primaryOrange italic px-3 py-1 mx-1 inline-block">truth and clarity</span>,
                ...("to the complex world of global careers. We expose industry trends and provide raw, honest insights.".split(" ").filter(Boolean))
              ].map((item, index) => (
                <React.Fragment key={index}>
                  <span
                    className="animate-word inline-block"
                    style={{ transitionDelay: `${index * 0.08}s` }}
                  >
                    {item}
                  </span>
                  {" "}
                </React.Fragment>
              ))}
            </h2>
          </div>
        </div>
      </section>

      {/* Committed Excellence Section */}
      <section className="">
        <div className="layout-grid">
          <div className="flex flex-col lg:flex-row items-start justify-between pt-15 md:pt-32 mb-5 md:mb-15 gap-10 md:gap-10">
            <div className="w-2/2 lg:w-1/2">
              <h2 className="txt-lg ">
                  Committed Excellence <br className="hidden md:block" /> Through
                <span className="bg-primaryOrange text-white italic px-2 py-1 ml-1">
                  Without Borders
                </span>
              </h2>
            </div>
            <p className="md:w-1/3 txt-body text-white">
              We are a dedicated mentorship and career consultancy committed to
              helping ambitious students access world-class education
              opportunities.
            </p>
          </div>
          <div className="relative h-[200px] md:h-[653px] overflow-hidden shadow-2xl">
        <Image
          className="object-cover"
          src={getSrc(programImg)}
          alt="Program"
          fill
          priority
        />
      </div>

        </div>
      </section>

      
      {/* PROFESSIONAL PROGRAMS SECTION */}
      <ProfessionalPrograms />


      {/* What Sets Us Apart Section */}
      <div className="block w-full overflow-hidden">
        <section ref={sectionRef} className="scroll-main pt-4 md:pt-42 md:pb-32">
          <div className="layout-grid">
            <div className="flex items-center justify-between mb-15">
              <h2 className="txt-lg font-medium text-white">
                What Sets{" "}
                <span className="bg-primaryOrange px-4 py-1 italic">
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
      <section className="">
        <div className="layout-grid">
          <div className="flex flex-col lg:flex-row items-start justify-between gap-5 md:gap-10 pt-15 md:pt-32 mb-5 md:mb-15  ">
            <h2 className="txt-lg">
              What
              <span className="bg-primaryOrange text-white italic px-1 ml-1 py-1">
                We Command
              </span>
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-white">
            <div className="border-l-2 border-zinc-800 pl-8 space-y-4">
              <h3 className="txt-body font-medium text-white opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                Future <span className="text-primaryOrange">Skills</span>{" "}
                Training
              </h3>
              <p className="txt-sm text-gray-400">
                Our Future Skills Training encompasses a global student
                readiness program, communication and etiquette, sales and
                business development, digital and AI literacy, workplace
                behaviour, as well as leadership and mindset development
              </p>
            </div>
            <div className="border-l-2 border-zinc-800 pl-8 space-y-4">
              <h4 className="txt-body font-medium text-white opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                Career <span className="text-primaryOrange">Mentorship</span>
              </h4>
              <p className="txt-sm text-gray-400">
                Direction, clarity, and personalised guidance that help youth
                make confident career decisions and long-term plans.
              </p>
            </div>
            <div className="border-l-2 border-zinc-800 pl-8 space-y-4">
              <h3 className="txt-body font-medium text-white opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                Overseas <span className="text-primaryOrange">Internships</span>
              </h3>
              <p className="txt-sm text-gray-400">
                Our flagship programs combine industry readiness with
                international internship opportunities in destinations such as
                Dubai and Vietnam, providing real global exposure.
              </p>
            </div>
            <div className="border-l-2 border-zinc-800 pl-8 space-y-4">
              <h3 className="txt-body font-medium text-white opacity-100 drop-shadow-[0_0_10px_rgba(255,255,255,0.2)]">
                Next-Gen <span className="text-primaryOrange">Journalism</span>
              </h3>
              <p className="txt-sm text-gray-400">
                We produce video stories, research-based articles, industry
                interviews, student case studies, investigations into hidden
                career challenges, and career crisis analysis.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-12 md:py-25">
        <div className="layout-grid">
          <div className=" pt-15 md:pt-32 mb-5 md:mb-15 lg:w-2/3">
            <h2 className="txt-lg  leading-tight text-white">
              Behind every program is
              <span className="bg-primaryOrange text-white italic px-3 py-1 ml-1 leading-none">
                Our team
              </span>{" "}
              <span className="hidden lg:block">people who truly care.</span>
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-8 gap-y-16 text-white text-white">
            {teamMembers.map((member, index) => (
              <div key={index} className="group space-y-5">
                <div className="aspect-[3/4] relative overflow-hidden btn-round bg-zinc-900 border border-white/5 transition-all duration-700 hover:border-primaryOrange/20">
                  <Image
                    fill
                    className="object-cover transition-transform duration-1000 group-hover:scale-110 grayscale hover:grayscale-0"
                    src={getSrc(member.img)}
                    alt={member.name}
                  />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg md:text-xl font-bold tracking-tight group-hover:text-primaryOrange transition-colors">
                    {member.name}
                  </h3>
                  <p className="text-gray-400 text-xs md:text-sm font-inter leading-relaxed opacity-70 group-hover:opacity-100 transition-opacity">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsMarquee />

      {/* FAQ Section */}
      <section className="py-12 md:py-25">
        <div className="layout-grid flex flex-col lg:flex-row gap-15">
         <div className="lg:w-[40%] ">
            <h2 className="txt-md md:txt-lg">
              Frequently Asked
              <span className="bg-primaryOrange text-white italic px-2 py-1 ml-1">
                Questions
              </span>
            </h2>
          </div>

          <div className="lg:w-[60%] MLborder-t border-white/10">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group border-b border-white/10 py-6"
                open={faq.open}
              >
                <summary className="flex items-center gap-6 cursor-pointer list-none text-xl font-medium text-white transition-colors hover:text-primaryOrange">
                  <span className="text-2xl text-white group-open:hidden transition-all">
                    +
                  </span>
                  <span className="text-2xl text-white hidden group-open:block transition-all">
                    &times;
                  </span>
                  {faq.question}
                </summary>
                <div className="pl-10 mt-4 text-gray-400 text-base md:text-lg leading-relaxed">
                  {faq.answer}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
