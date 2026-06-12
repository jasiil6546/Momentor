"use client";
import React, { useEffect, useRef } from "react";
import Link from "next/link";

export default function JoinCTA() {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 0.5; // Slow down the video
    }
  }, []);

  return (
    <section className="relative w-full h-[135vh] overflow-hidden bg-dark-bg text-white border-t border-white/5">
      {/* Background Video */}
      <div className="absolute inset-0 z-0">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover scale-105"
          src="/videos/abstract_digital_art.mp4"
        />
        {/* Overlay with blur and dark tint for readability */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-[1px]" />
      </div>

      {/* Content */}
      <div className="relative z-[15] flex flex-col w-full h-full pt-[3em] px-[20px] pb-[40px]">
        {/* Eyebrow - Top */}
        <div className="text-center w-full max-w-full md:max-w-[450px] mx-auto mt-0 shrink-0">
          <p className="text-white text-[0.7rem] md:text-[18px] leading-[1.1] font-medium font-inter tracking-tight">
            Clarity, confidence, and real results start with one<br />
            conversation. Let’s map your next chapter together.
          </p>
        </div>

        {/* Headline & Button - Y-Axis Centered */}
        <div className="flex-1 flex flex-col justify-center items-center w-full">
          <div className="text-center w-full flex flex-col items-center">
            <h2 className="text-white text-[36px] min-[375px]:text-[42px] md:text-[80px] leading-[1.05] tracking-[-0.04em] font-medium font-figtree mb-6">
              <span className="whitespace-nowrap">Guidance meets</span><br />
              <span className="whitespace-nowrap">the future</span>
            </h2>

            {/* Button - Custom Wide Design */}
            <div className="w-full max-w-[320px] md:max-w-[380px] flex justify-center">
              <Link
                href="/contact"
                className="group block w-full h-[80px] rounded-[4px] bg-[#f4f4f4] hover:bg-white transition-colors duration-300 p-4 text-[#1a1a1a]"
              >
                <div className="h-full flex flex-col justify-between">
                  <span className="text-left text-[14px] font-medium font-inter tracking-tight">
                    Book your career pathway call
                  </span>
                  <div className="self-end transition-transform duration-300 group-hover:translate-x-1 group-hover:translate-y-1 text-black">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      <polyline points="15 10 20 15 15 20"></polyline>
                      <path d="M4 4v7a4 4 0 0 0 4 4h12"></path>
                    </svg>
                  </div>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
