"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "./Header";
import BtnBox from "./BtnBox";



const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const AnimatedDots = ({ isActive }) => {
  const [activeDots, setActiveDots] = useState(0);

  useEffect(() => {
    if (!isActive) {
      setActiveDots(0);
      return;
    }
    let dir = 1;
    let current = 0;
    const interval = setInterval(() => {
      current += dir;
      if (current >= 2) {
        dir = -1;
        current = 2;
      } else if (current <= 0) {
        dir = 1;
        current = 0;
      }
      setActiveDots(current);
    }, 400);

    return () => clearInterval(interval);
  }, [isActive]);

  return (
    <span className="flex gap-[5px] items-center">
      <span className={`w-[5px] h-[5px] rounded-full transition-colors duration-300 ${activeDots >= 0 ? 'bg-white' : 'bg-white/30'}`}></span>
      <span className={`w-[5px] h-[5px] rounded-full transition-colors duration-300 ${activeDots >= 1 ? 'bg-white' : 'bg-white/30'}`}></span>
      <span className={`w-[5px] h-[5px] rounded-full transition-colors duration-300 ${activeDots >= 2 ? 'bg-white' : 'bg-white/30'}`}></span>
    </span>
  );
};

const Hero = ({ onLearnMore }) => {
  const stat1Ref = useRef(null);
  const stat2Ref = useRef(null);
  const stat3Ref = useRef(null);
  const [lines, setLines] = useState({ stat1: false, stat2: false, stat3: false });
  const [desktopVisible, setDesktopVisible] = useState({ stat1: false, stat2: false, stat3: false });
  const [activeMobileIdx, setActiveMobileIdx] = useState(0);

  useEffect(() => {
    let loopInterval;
    const duration = 1500;
    const targets = { stat1: 966, stat2: 46, stat3: 22 };
    const refs = { stat1: stat1Ref, stat2: stat2Ref, stat3: stat3Ref };

    const runStat = (statKey, index) => {
      // Show stat component (Stacks naturally via hero_list)
      setDesktopVisible(prev => ({ ...prev, [statKey]: true }));
      
      // Trigger line animation (width 0 -> 100%)
      // setTimeout ensures DOM has painted the visible element before triggering transition
      setTimeout(() => setLines(prev => ({ ...prev, [statKey]: true })), 50);
      
      // Trigger count animation via direct DOM manipulation to prevent React re-render lag
      const target = targets[statKey];
      const ref = refs[statKey];
      let start = performance.now();
      const step = (timestamp) => {
        const progress = Math.min((timestamp - start) / duration, 1);
        const ease = 1 - Math.pow(1 - progress, 3);
        const currentVal = Math.floor(ease * target);
        
        if (ref.current) {
          ref.current.innerText = currentVal.toLocaleString();
        }
        
        if (progress < 1) requestAnimationFrame(step);
        else if (ref.current) {
          ref.current.innerText = target.toLocaleString();
        }
      };
      requestAnimationFrame(step);
    };

    // Sequential startup: each starts exactly when the previous one finishes
    runStat('stat1', 0); // Start Stat 1 immediately

    const t1 = setTimeout(() => {
      runStat('stat2', 1); // Start Stat 2 after Stat 1 finishes (1.5s)
    }, 1500);

    const t2 = setTimeout(() => {
      runStat('stat3', 2); // Start Stat 3 after Stat 2 finishes (3.0s)
    }, 3000);

    const mobileInterval = setInterval(() => {
      setActiveMobileIdx(prev => (prev + 1) % 3);
    }, 3000);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearInterval(mobileInterval);
    };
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

      <section className="relative z-20 w-full flex-grow flex flex-col justify-between pt-[110px] md:pt-[152px] pb-[10px] md:pb-[38px] px-0 lg:px-0">
        <div className="layout-grid w-full h-full flex flex-col justify-between flex-grow">

          <div className="w-full flex justify-end px-0">
            <div className="hero_list">
              {/* Stat 1 */}
              <div 
                className={`first w-full transition-opacity duration-800 ${activeMobileIdx === 0 ? 'opacity-100' : 'opacity-0'} ${desktopVisible.stat1 ? 'lg:opacity-100' : 'lg:opacity-0'}`}
              >
                <div className="bar_hero">
                  <div
                    className="bar_active"
                    style={{
                      width: lines.stat1 ? "100%" : "0%",
                    }}
                  ></div>
                </div>
                <div className="text-white/60 text-[13px] md:text-[14px] mt-3 font-normal font-inter tracking-wide">
                  Course Units
                </div>
                <div className="flex justify-between items-center md:items-end mt-1 md:mt-1.5">
                  <span className="text-white text-[1.5rem] md:text-[3rem] lg:text-[3.8rem] leading-none font-medium md:font-light font-figtree">
                    <span ref={stat1Ref}>0</span><span className="text-white/80 text-[2rem] ml-1">+</span>
                  </span>
                  <div className="flex items-center">
                    <AnimatedDots isActive={true} />
                  </div>
                </div>
              </div>

              {/* Stat 2 */}
              <div 
                className={`second w-full transition-opacity duration-800 ${activeMobileIdx === 1 ? 'opacity-100' : 'opacity-0'} ${desktopVisible.stat2 ? 'lg:opacity-100' : 'lg:opacity-0'}`}
              >
                <div className="bar_hero">
                  <div
                    className="bar_active"
                    style={{
                      width: lines.stat2 ? "100%" : "0%",
                    }}
                  ></div>
                </div>
                <div className="text-white/60 text-[13px] md:text-[14px] mt-3 font-normal font-inter tracking-wide">
                  Countries Educated
                </div>
                <div className="flex justify-between items-center md:items-end mt-1 md:mt-1.5">
                  <span className="text-white text-[1.5rem] md:text-[3rem] lg:text-[3.2rem] leading-none font-medium md:font-light font-figtree">
                    <span ref={stat2Ref}>0</span><span className="text-white/80 text-[2rem] ml-1">+</span>
                  </span>
                  <div className="flex items-center">
                    <AnimatedDots isActive={true} />
                  </div>
                </div>
              </div>

              {/* Stat 3 */}
              <div 
                className={`third w-full transition-opacity duration-800 ${activeMobileIdx === 2 ? 'opacity-100' : 'opacity-0'} ${desktopVisible.stat3 ? 'lg:opacity-100' : 'lg:opacity-0'}`}
              >
                <div className="bar_hero">
                  <div
                    className="bar_active"
                    style={{
                      width: lines.stat3 ? "100%" : "0%",
                    }}
                  ></div>
                </div>
                <div className="text-white/60 text-[13px] md:text-[14px] mt-3 font-normal font-inter tracking-wide">
                  Journalism Mentorship
                </div>
                <div className="flex justify-between items-center md:items-end mt-1 md:mt-1.5">
                  <span className="text-white text-[1.5rem] md:text-[3rem] lg:text-[3.8rem] leading-none font-medium md:font-light font-figtree">
                    <span ref={stat3Ref}>0</span><span className="text-white/80 text-[2rem] ml-1">+</span>
                  </span>
                  <div className="flex items-center">
                    <AnimatedDots isActive={true} />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Row: Heading/Subtitle on Left, Learn More card on Right */}
          <div className="flex flex-col lg:flex-row items-start md:items-end justify-between gap-8 lg:gap-12 w-full mt-16 lg:mt-24 px-0 pb-1">
            {/* Left Side: Heading & Subtitle */}
            <div className="w-full lg:w-[54%] text-left">
              <h1 className="text-[1.85rem] min-[390px]:text-[2rem] sm:text-[3.5rem] md:text-[4rem] lg:text-[4.5rem] font-medium leading-[1.1] md:leading-[1.1] text-white tracking-tight font-figtree normal-case max-w-[64ch] whitespace-nowrap sm:whitespace-normal">
                India’s first<br />
                education journalism<br />
                career truth platform
              </h1>
              <p className="text-white/70 md:text-white/60 text-[14px] sm:text-[16px] md:text-[20px] font-normal leading-[1.1] md:leading-relaxed mt-2 max-w-[68ch]">
                The first and only blended platform combining next-gen
                journalism, career mentorship, and future-skills training under
                one roof.
              </p>
            </div>

            {/* Right Side: Learn More Card (Exact Glass Rectangle Card) */}
            <div className="right_hero w-full lg:w-[38%] flex justify-end pb-2 lg:mb-2 mt-4 md:mt-0">
              <Link 
                href="#next-section"
                onClick={(e) => {
                  e.preventDefault();
                  if (onLearnMore) onLearnMore();
                  else document.getElementById('next-section')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="w-full md:w-[240px] lg:w-[260px] h-[95px] md:h-[110px] bg-[#222222]/80 backdrop-blur-md border border-white/10 rounded-lg md:rounded-xl p-4 md:p-5 flex flex-col justify-between group hover:bg-[#2a2a2a]/90 transition-colors"
              >
                <span className="text-white/80 md:text-white/90 text-[13px] md:text-[14px] font-medium tracking-wide">Learn More</span>
                <div className="self-end text-white/90 md:text-white">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="w-[18px] h-[18px] md:w-[20px] md:h-[20px] transform group-hover:translate-x-1 group-hover:translate-y-1 transition-transform">
                    <path d="M10 9v5a2 2 0 0 0 2 2h7" />
                    <path d="M16 12l4 4-4 4" />
                  </svg>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
