"use client";
import React, { useEffect } from "react";

import JoinCTA from "../../../components/JoinCTA";
import BtnBox from "../../../components/BtnBox";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function CivicSensePage() {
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

  const pillars = [
    {
      title: "Social Discipline",
      desc: "Instill respect for public spaces, environmental consciousness, civil behavior, and orderly social co-existence as core habits of daily life.",
    },
    {
      title: "Ethical Civic Values",
      desc: "Foster integrity, ethical decision-making, respect for diversity, and awareness of civic rights and constitutional duties.",
    },
    {
      title: "Community Action",
      desc: "Connect classroom awareness with field projects. Join community action networks that address real challenges in local waste, energy, or education.",
    },
    {
      title: "Public Responsibility",
      desc: "Equip young leaders with the tools, skills, and support systems required to propose, execute, and scale community initiatives.",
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
              CSRP & GSRP Programs
            </span>
            <h1 className="text-4xl md:text-7xl font-bold leading-[1.05] tracking-tight mb-8 reveal-text">
              Lead With Value. <br /> Act With Discipline. <br />
              <span className="text-zinc-500">Create Impact.</span>
            </h1>
            <p className="text-lg md:text-2xl text-zinc-400 font-light leading-relaxed max-w-2xl reveal-text">
              True leadership starts with values. The Civic Senses Readiness Program (CSRP) prepares young minds to lead with social discipline, civic values, and robust public responsibility to solve community challenges.
            </p>
          </div>
        </div>
      </section>

      {/* The Core Pillars */}
      <section className="py-24 border-t border-zinc-900 bg-zinc-950/30">
        <div className="layout-grid">
          <div className="max-w-2xl mb-16">
            <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs block mb-4">
              Pillars of Action
            </span>
            <h2 className="text-3xl md:text-5xl font-bold leading-tight reveal-text">
              The Foundations of Civic Leadership
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pillars.map((pillar, idx) => (
              <div
                key={idx}
                className="reveal-card p-10 bg-[#111111] border border-zinc-900 hover:border-[#F04F35]/20 rounded-2xl transition-all duration-500 flex flex-col justify-between group"
              >
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-[#F04F35] font-mono text-xl font-bold">0{idx + 1}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-zinc-800 group-hover:bg-[#F04F35] transition-all duration-300"></span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4">{pillar.title}</h3>
                  <p className="text-zinc-400 leading-relaxed text-sm md:text-base mb-6">
                    {pillar.desc}
                  </p>
                </div>
                <div className="w-full h-[1px] bg-zinc-800/50 mt-4" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CSRP + GSRP Section */}
      <section className="py-24 border-t border-zinc-900 bg-black">
        <div className="layout-grid">
          <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">
            <div className="w-full lg:w-1/2">
              <div className="aspect-[4/3] bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden relative">
                <img
                  src="https://images.unsplash.com/photo-1541872703-74c5e44368f9?w=800&auto=format&fit=crop&q=80"
                  alt="Abstract modern architecture or community space symbolizing social connection"
                  className="w-full h-full object-cover grayscale opacity-70 hover:grayscale-0 transition-all duration-[1s]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent flex flex-col justify-end p-8">
                  <h4 className="text-xl font-bold mb-2">Global Readiness Training</h4>
                  <p className="text-zinc-400 text-sm">Prepare for the international stage with civic discipline and global cultural intelligence.</p>
                </div>
              </div>
            </div>

            <div className="w-full lg:w-1/2">
              <span className="text-[#F04F35] font-bold tracking-[0.2em] uppercase text-xs block mb-4">
                Dual Readiness
              </span>
              <h2 className="text-3xl md:text-5xl font-bold leading-tight mb-6 reveal-text">
                Civic Values Meet Global Standards
              </h2>
              <p className="text-zinc-400 text-lg leading-relaxed mb-8 reveal-text">
                By integrating our Global Student Readiness Program (GSRP) with civic discipline, we ensure you can represent your community and thrive in any global business or social environment.
              </p>
              <div className="reveal-text">
                <BtnBox
                  href="/contact"
                  text="Join Civic Network"
                  variant="glass"
                  className="!border-zinc-800 hover:!border-[#F04F35]/30"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA & Footer */}
      <JoinCTA />


    </main>
  );
}
