"use client";
import React, { useEffect } from "react";

import JoinCTA from "../../../components/JoinCTA";
import BtnBox from "../../../components/BtnBox";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function MentorshipPage() {
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal animations for text elements
      gsap.utils.toArray(".reveal-text").forEach((el) => {
        gsap.fromTo(
          el,
          { y: 40, opacity: 0 },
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
          }
        );
      });

      // Scale-in for feature cards
      gsap.utils.toArray(".feature-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0, scale: 0.98 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  const steps = [
    {
      num: "01",
      title: "Deep Career Assessment",
      desc: "Analyze your unique strengths, potential roadblocks, values, and long-term career aspirations using our expert-designed frameworks.",
    },
    {
      num: "02",
      title: "Custom Roadmapping",
      desc: "Draft a personalized development roadmap listing target industries, required skill upgrades, and recommended global exposures.",
    },
    {
      num: "03",
      title: "Elite Mentor Matching",
      desc: "Get paired with experienced practitioners from technology, business, and creative fields for 1-on-1 strategic guidance sessions.",
    },
  ];

  const benefits = [
    {
      title: "Confidence & Clarity",
      desc: "Overcome career confusion and build absolute conviction in your decisions through direct feedback from seasoned leaders.",
    },
    {
      title: "Curated Connections",
      desc: "Gain access to professional networks, exclusive job/internship listings, and global career opportunities.",
    },
    {
      title: "Mindset Transformation",
      desc: "Develop professional discipline, strategic goal setting, and a robust leadership mindset designed for the AI-driven economy.",
    },
    {
      title: "Interview & Brand Mastery",
      desc: "Learn how to position your resume, craft a premium LinkedIn presence, and ace modern behavioral interviews.",
    },
  ];

  return (
    <main className="bg-black text-white font-figtree selection:bg-[#F04F35] selection:text-white min-h-screen flex flex-col relative overflow-hidden">


      {/* Hero Section */}
      <section className="relative pt-36 pb-24 md:pt-44 md:pb-36 bg-[#050505]">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(240,79,53,0.04),transparent_50%)] pointer-events-none" />
        <div className="layout-grid relative z-10">
          <div className="max-w-4xl">
            <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs md:text-sm mb-6 block reveal-text">
              1-on-1 Mentorship
            </span>
            <h1 className="text-4xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8 reveal-text">
              Direct Guidance. <br /> Real Growth. <br />
              <span className="text-zinc-500">No Lectures.</span>
            </h1>
            <p className="text-lg md:text-2xl text-zinc-400 font-light leading-relaxed max-w-2xl reveal-text">
              We connect ambitious young minds with experienced industry professionals. Navigate complex career transitions, upgrade your skills, and build real-world confidence.
            </p>
          </div>
        </div>
      </section>

      {/* The Mentorship Process */}
      <section className="py-24 border-t border-zinc-900 bg-zinc-950/30">
        <div className="layout-grid">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-start">
            <div className="w-full lg:w-1/2 lg:sticky lg:top-28">
              <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs block mb-4">
                The Ecosystem
              </span>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6 reveal-text">
                How We Help You Align With The Future
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8 reveal-text">
                Generic advice doesn't build careers. Our structured mentorship program is designed around clear goals, personal mapping, and objective feedback.
              </p>
              <div className="reveal-text">
                <BtnBox
                  href="/contact"
                  text="Book a Strategy Session"
                  variant="glass"
                  className="!border-zinc-800 hover:!border-[#F04F35]/30"
                />
              </div>
            </div>

            <div className="w-full lg:w-1/2 flex flex-col gap-12">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="feature-card p-8 bg-[#111111] border border-zinc-900 hover:border-[#F04F35]/20 rounded-2xl transition-all duration-500 group"
                >
                  <div className="flex justify-between items-center border-b border-zinc-800/60 pb-4 mb-6">
                    <span className="text-sm font-bold uppercase tracking-[0.1em] text-zinc-500 group-hover:text-[#F04F35] transition-colors duration-300">
                      Step {step.num}
                    </span>
                    <span className="w-2 h-2 rounded-full bg-zinc-800 group-hover:bg-[#F04F35] group-hover:shadow-[0_0_10px_#F04F35] transition-all duration-300"></span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 group-hover:text-white transition-colors duration-300">
                    {step.title}
                  </h3>
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program Benefits */}
      <section className="py-24 border-t border-zinc-900 bg-black">
        <div className="layout-grid">
          <div className="max-w-2xl mb-16">
            <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs block mb-4">
              Value Outcomes
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight reveal-text">
              Designed For Real Career Outcomes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {benefits.map((benefit, idx) => (
              <div
                key={idx}
                className="feature-card p-10 bg-[#111111] border border-zinc-900 hover:border-[#F04F35]/20 rounded-2xl transition-all duration-500 flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-2xl font-bold mb-4">{benefit.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base mb-6">
                    {benefit.desc}
                  </p>
                </div>
                <div className="w-full h-[1px] bg-zinc-800/50 mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA section */}
      <JoinCTA />


    </main>
  );
}