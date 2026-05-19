"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "./Header";

import logo from "../assets/Rectangle-3@2x.png";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const Hero = () => {
  const [counts, setCounts] = useState({ stat1: 0, stat2: 0, stat3: 0 });
  const [animateLines, setAnimateLines] = useState(false);

  useEffect(() => {
    // Trigger progress line width animation
    setAnimateLines(true);

    // Trigger counting animation
    const duration = 2000; // 2 seconds
    const startTimestamp = performance.now();

    const step = (timestamp) => {
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      const easeProgress = 1 - Math.pow(1 - progress, 3); // Cubic ease-out

      setCounts({
        stat1: Math.floor(easeProgress * 28000),
        stat2: Math.floor(easeProgress * 35000),
        stat3: Math.floor(easeProgress * 120),
      });

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCounts({
          stat1: 28000,
          stat2: 35000,
          stat3: 120,
        });
      }
    };

    requestAnimationFrame(step);
  }, []);

  return (
    <div className="relative min-h-screen flex flex-col justify-between overflow-hidden bg-black">
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.85] contrast-[1.05]"
      >
        <source src="/videos/hero-bg.mp4" type="video/mp4" />
      </video>

      {/* Cinematic Overlay */}
      <div className="absolute inset-0 z-1 bg-gradient-to-b from-black/20 via-black/40 to-[#050505]"></div>

      {/* Top Header */}
      <header className="relative z-[9999]">
        <Header />
      </header>

      {/* Hero Content Section - Re-structured to match IOH dual-row layout */}
      <section className="relative z-20 w-full flex-grow flex flex-col justify-end pt-[152px] pb-[38px]">
        <div className="layout-grid w-full">
          {/* Top/Middle Row: Right-aligned Statistics List */}
          <div className="w-full flex justify-end">
            <div className="w-full lg:w-[38%] flex flex-col gap-6">
              {/* Stat 1 */}
              <div className="first">
                <div className="w-full h-[1px] bg-white/20 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-white/40 transition-all duration-[1500ms] ease-in-out"
                    style={{
                      width: animateLines ? "100%" : "0%",
                      transitionDelay: "0ms",
                    }}
                  ></div>
                </div>
                <div className="text-white/40 text-[11px] uppercase tracking-wider mt-3 font-medium font-inter">
                  Youth Reached
                </div>
                <div className="flex justify-between items-end mt-1.5">
                  <span className="text-white text-[2.5rem] md:text-[3rem] lg:text-[3.8rem] leading-none font-light font-figtree">
                    {counts.stat1.toLocaleString()}+
                  </span>
                  <span className="text-white/30 text-[12px] font-medium leading-none pb-1 self-end font-inter tracking-wide">
                    across Kerala and beyond
                  </span>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="second">
                <div className="w-full h-[1px] bg-white/20 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-white/40 transition-all duration-[1500ms] ease-in-out"
                    style={{
                      width: animateLines ? "100%" : "0%",
                      transitionDelay: "400ms",
                    }}
                  ></div>
                </div>
                <div className="text-white/40 text-[11px] uppercase tracking-wider mt-3 font-medium font-inter">
                  Hours of Learning Content
                </div>
                <div className="flex justify-between items-end mt-1.5">
                  <span className="text-white text-[2.5rem] md:text-[3rem] lg:text-[3.8rem] leading-none font-light font-figtree">
                    {counts.stat2.toLocaleString()}+
                  </span>
                  <span className="text-white/30 text-[12px] font-medium leading-none pb-1 self-end font-inter tracking-wide">
                    skills, mindset & communication
                  </span>
                </div>
              </div>

              {/* Stat 3 */}
              <div className="third">
                <div className="w-full h-[1px] bg-white/20 relative">
                  <div
                    className="absolute inset-y-0 left-0 bg-white/40 transition-all duration-[1500ms] ease-in-out"
                    style={{
                      width: animateLines ? "100%" : "0%",
                      transitionDelay: "800ms",
                    }}
                  ></div>
                </div>
                <div className="text-white/40 text-[11px] uppercase tracking-wider mt-3 font-medium font-inter">
                  Training & Mentorship Programs
                </div>
                <div className="flex justify-between items-end mt-1.5">
                  <span className="text-white text-[2.5rem] md:text-[3rem] lg:text-[3.8rem] leading-none font-light font-figtree">
                    {counts.stat3.toLocaleString()}+
                  </span>
                  <span className="text-white/30 text-[12px] font-medium leading-none pb-1 self-end font-inter tracking-wide">
                    designed for real employability
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Heading/Subtitle on Left, Learn More card on Right */}
          <div className="flex flex-col lg:flex-row items-end justify-between gap-12 w-full mt-16 lg:mt-24">
            {/* Left Side: Heading & Subtitle */}
            <div className="w-full lg:w-[54%] text-left">
              <h1 className="text-[2.8rem] sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] font-medium leading-[1.05] text-white tracking-tight font-figtree normal-case max-w-[28ch]">
                India’s first <br />
                education journalism <br />
                career truth platform
              </h1>
              <p className="text-white/60 text-[15px] sm:text-[16px] md:text-[18px] font-normal leading-relaxed mt-6 max-w-[45ch]">
                The first and only blended platform combining next-gen
                journalism, career mentorship, and future-skills training under
                one roof.
              </p>
            </div>

            {/* Right Side: Learn More Card (Exact Glass Rectangle Card) */}
            <div className="right_hero w-full lg:w-[38%] flex justify-end pb-4 lg:mb-2">
              <a
                href="#more"
                className="flex flex-col justify-between w-[180px] h-[90px] bg-black/45 backdrop-blur-[12px] p-4 border border-white/10 rounded-[6px] hover:bg-black/60 hover:border-white/20 transition-all duration-300 group select-none"
              >
                <span className="text-white/50 text-[11px] uppercase tracking-wider font-medium font-inter group-hover:text-white/80 transition-colors duration-300">
                  Learn More
                </span>
                <span className="text-white/40 text-[20px] self-end font-light leading-none transform translate-y-1 group-hover:text-white/70 transition-colors duration-300 font-inter">
                  ↳
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
