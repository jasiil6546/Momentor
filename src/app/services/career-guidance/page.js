"use client";
import React, { useEffect } from "react";

import JoinCTA from "../../../components/JoinCTA";
import BtnBox from "../../../components/BtnBox";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CareerGuidancePage() {
  useEffect(() => {
    let ctx = gsap.context(() => {
      // Reveal animations for text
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

      // Reveal for grids/cards
      gsap.utils.toArray(".reveal-card").forEach((card) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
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

  const corePillars = [
    {
      title: "Course Audits",
      desc: "We look behind university brochures. Discover actual placement metrics, real-world salary packages, and whether a course holds true value in the current market.",
    },
    {
      title: "Industry Realities",
      desc: "Understand what a job actually looks like day-to-day. Learn about the working hours, growth trajectories, stress levels, and future prospects of different sectors.",
    },
    {
      title: "Actionable Intelligence",
      desc: "No vague advice or generic personality tests. Get step-by-step guidance on what skills to build, who to connect with, and how to prepare for top-tier careers.",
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
              Education Journalism
            </span>
            <h1 className="text-4xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8 reveal-text">
              The Truth About <br /> Careers. <br />
              <span className="text-zinc-500">Unfiltered.</span>
            </h1>
            <p className="text-lg md:text-2xl text-zinc-400 font-light leading-relaxed max-w-2xl reveal-text">
              Students don't fail due to lack of talent—they fail due to lack of awareness. We expose industrial realities, debunk career myths, and map out paths based on real data, not outdated expectations.
            </p>
          </div>
        </div>
      </section>

      {/* Exposing the Myths Section */}
      <section className="py-24 border-t border-zinc-900 bg-zinc-950/30">
        <div className="layout-grid">
          <div className="max-w-3xl mb-16">
            <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs block mb-4">
              Traditional vs. Reality
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight reveal-text">
              Why Traditional Career Counseling Is Broken
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div className="reveal-card p-10 bg-[#111111] border border-zinc-900 rounded-2xl">
              <h3 className="text-[#F04F35] text-xl font-bold mb-6 uppercase tracking-wider">
                Old-School Counseling
              </h3>
              <ul className="space-y-6 text-zinc-400 text-sm md:text-base">
                <li className="flex items-start gap-4">
                  <span className="text-red-500 font-bold text-lg">✕</span>
                  <span>Relies on outdated, high-level psychometric tests that don't reflect current economic realities.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-500 font-bold text-lg">✕</span>
                  <span>Pushes students toward safe, generic degrees without exposing automation and market trends.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-red-500 font-bold text-lg">✕</span>
                  <span>Told by consultants who have never worked in the industries they advise on.</span>
                </li>
              </ul>
            </div>

            <div className="reveal-card p-10 bg-[#111111] border border-[#F04F35]/20 rounded-2xl shadow-[0_0_40px_rgba(240,79,53,0.02)]">
              <h3 className="text-white text-xl font-bold mb-6 uppercase tracking-wider flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F04F35]"></span>
                Momentor Education Journalism
              </h3>
              <ul className="space-y-6 text-zinc-300 text-sm md:text-base">
                <li className="flex items-start gap-4">
                  <span className="text-[#F04F35] font-bold text-lg">✓</span>
                  <span>Built on real-time workforce analysis, AI disruption forecasts, and economic data.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#F04F35] font-bold text-lg">✓</span>
                  <span>Provides transparent reporting on actual placements, internship values, and industry challenges.</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-[#F04F35] font-bold text-lg">✓</span>
                  <span>Led by active practitioners and writers who map the modern job landscape daily.</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Pillars of Guidance */}
      <section className="py-24 border-t border-zinc-900 bg-black">
        <div className="layout-grid">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {corePillars.map((pillar, idx) => (
              <div
                key={idx}
                className="reveal-card p-8 bg-[#111111] border border-zinc-900 hover:border-[#F04F35]/20 rounded-xl transition-all duration-500 group flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 bg-zinc-950 border border-zinc-800 rounded-lg flex items-center justify-center mb-6 text-lg font-bold text-[#F04F35] group-hover:bg-[#F04F35] group-hover:text-white transition-all duration-300">
                    0{idx + 1}
                  </div>
                  <h3 className="text-xl font-bold mb-4">{pillar.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base">
                    {pillar.desc}
                  </p>
                </div>
                <div className="w-full h-[1px] bg-zinc-800/50 mt-8" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-24 bg-zinc-950/40 border-t border-zinc-900">
        <div className="layout-grid">
          <div className="p-10 md:p-20 bg-[#F04F35] rounded-[2.5rem] flex flex-col items-center text-center space-y-6 md:space-y-8">
            <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight max-w-2xl leading-tight">
              Get an Unbiased Audit of Your Career Plan
            </h2>
            <p className="text-lg text-white/80 max-w-xl">
              Don't leave your career trajectory to guesswork. Get a comprehensive review and audit from our education journalism team.
            </p>
            <div className="pt-4">
              <BtnBox
                href="/contact"
                text="Apply for Career Audit"
                variant="dark"
                className="!bg-black hover:!bg-zinc-900 border-none text-white"
              />
            </div>
          </div>
        </div>
      </section>

      <JoinCTA />


    </main>
  );
}
