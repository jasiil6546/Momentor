"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { pressMentions } from "../data/press";
import gsap from "gsap";

const PressSlider = () => {
  const sliderRef = useRef(null);

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    // Clone the items for infinite loop
    const totalWidth = slider.scrollWidth;
    const items = gsap.utils.toArray(".press-slide");
    
    // Simple infinite marquee
    const marquee = gsap.to(items, {
      xPercent: -100 * (items.length / 2),
      ease: "none",
      duration: 30, // Adjust speed
      repeat: -1,
    });

    // Pause on hover
    slider.addEventListener("mouseenter", () => marquee.pause());
    slider.addEventListener("mouseleave", () => marquee.play());

    return () => {
      marquee.kill();
    };
  }, []);

  return (
    <section className="bg-black py-32 overflow-hidden border-y border-white/5">
      <div className="px-6 md:px-24 mb-16">
        <h2 className="txt-lg text-white">
          Industry <span className="bg-primary-orange px-3 italic">Recognition</span>
        </h2>
      </div>

      <div 
        ref={sliderRef}
        className="flex gap-12 whitespace-nowrap px-6 md:px-24 cursor-grab active:cursor-grabbing"
        style={{ width: "max-content" }}
      >
        {[...pressMentions, ...pressMentions].map((mention, idx) => (
          <div 
            key={idx} 
            className="press-slide flex flex-col gap-10 bg-zinc-900/40 border border-white/5 p-12 rounded-lg w-[400px] md:w-[600px] shrink-0 hover:bg-zinc-800/60 transition-colors duration-500"
          >
            {mention.logo ? (
              <div className="h-12 w-auto relative">
                <img 
                  src={mention.logo} 
                  alt="Logo" 
                  className="h-full object-contain opacity-70 brightness-200"
                />
              </div>
            ) : (
              <div className="flex flex-col gap-1">
                <p className="text-white font-bold text-xl">{mention.name}</p>
                <p className="text-primary-orange text-sm uppercase tracking-widest">{mention.title}</p>
              </div>
            )}
            
            <p className="text-white text-lg md:text-2xl font-medium leading-relaxed font-figtree whitespace-normal">
              {mention.text}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default PressSlider;
