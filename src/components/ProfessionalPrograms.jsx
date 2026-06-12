"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { programs } from "../data/content";
import BtnText from "./BtnText";
import BtnPill from "./BtnPill";
import BtnBox from "./BtnBox";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

export default function ProfessionalPrograms() {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const timerRef = useRef(null);

  const N = programs.length;
  // 3 sets for infinite loop (Previous, Current, Next)
  const allPrograms = [...programs, ...programs, ...programs];

  const [activeIndex, setActiveIndex] = useState(N); // Start at the first item of the middle set
  const activeIndexRef = useRef(activeIndex);

  // Sync ref for resize handler
  useEffect(() => {
    activeIndexRef.current = activeIndex;
  }, [activeIndex]);

  const isTransitioning = useRef(false);
  const skipAnimation = useRef(false);

  const centerCard = (index, instant = false) => {
    if (!sliderRef.current) return;
    const cards = sliderRef.current.querySelectorAll(".program-card");
    if (!cards[index]) return;

    const card = cards[index];
    const parent = sliderRef.current.parentElement;
    const containerWidth = parent.offsetWidth;
    const cardCenter = card.offsetLeft + card.offsetWidth / 2;
    const targetX = containerWidth / 2 - cardCenter;

    if (instant) {
      gsap.killTweensOf(sliderRef.current);
      gsap.set(sliderRef.current, { x: targetX });
      isTransitioning.current = false;
    } else {
      isTransitioning.current = true;
      gsap.to(sliderRef.current, {
        x: targetX,
        duration: 0.9, // Smoother, slightly slower transition
        ease: "power4.inOut",
        overwrite: true,
        onComplete: () => {
          isTransitioning.current = false;
          // Infinite loop boundary checks
          if (index >= N * 2) {
            skipAnimation.current = true;
            setActiveIndex(index - N);
            centerCard(index - N, true);
          } else if (index < N) {
            skipAnimation.current = true;
            setActiveIndex(index + N);
            centerCard(index + N, true);
          }
        },
      });
    }
  };

  useEffect(() => {
    // Initial centering after a slight delay to ensure layout is ready
    setTimeout(() => centerCard(activeIndexRef.current, true), 100);

    const handleResize = () => centerCard(activeIndexRef.current, true);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    if (skipAnimation.current) {
      skipAnimation.current = false;
      return;
    }
    centerCard(activeIndex, false);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  useEffect(() => {
    const startAutoplay = () => {
      timerRef.current = setInterval(() => {
        setActiveIndex((prev) => prev + 1);
      }, 5000); // 5 second pause
    };

    startAutoplay();

    return () => clearInterval(timerRef.current);
  }, []);

  const renderItems = () =>
    allPrograms.map((program, idx) => {
      const originalIdx = idx % N;
      const isActive = activeIndex % N === originalIdx;

      return (
        <div
          key={idx}
          data-index={idx}
          onClick={() => {
            if (!isTransitioning.current && activeIndex !== idx) {
              clearInterval(timerRef.current);
              setActiveIndex(idx);
              timerRef.current = setInterval(() => {
                setActiveIndex((prev) => prev + 1);
              }, 5000);
            }
          }}
          className={`program-card flex flex-col shrink-0 w-[calc(100vw-32px)] sm:w-[320px] md:w-[380px] transition-all duration-700 ease-in-out cursor-pointer relative md:bg-zinc-900 md:border md:border-white/5 md:rounded-2xl md:p-4 bg-transparent border-none p-0 ${
            isActive ? "opacity-100 md:border-white/10" : "opacity-45 hover:opacity-75"
          }`}
        >
          {/* Main Card (Image + Title) */}
          <div className="w-full bg-zinc-900 rounded-2xl p-4 border border-white/5 shadow-sm md:bg-transparent md:border-none md:p-0 md:shadow-none md:rounded-none">
            {/* Card Image Wrapper */}
            <div className="w-full aspect-[4/3] overflow-hidden rounded-xl relative mb-4">
              <Image
                src={getSrc(program.img)}
                alt={program.title}
                fill
                className={`object-cover transition-all duration-1000 ease-in-out ${
                  isActive ? "grayscale-0 scale-105" : "grayscale"
                }`}
              />
            </div>

            {/* Card Title */}
            <h3 className="font-figtree font-medium text-[18px] md:text-[20px] text-white">
              {program.title} {program.highlight} <span className="text-white/40 text-[18px] block font-inter mt-0.5">{program.suffix}</span>
            </h3>
          </div>

          {/* Bottom Drawer (Relative on mobile, Absolute on desktop) */}
          <div className="w-full pt-4 z-10 pointer-events-none md:absolute md:top-[100%] md:left-0">
            {isActive && (
              <div className="w-full bg-zinc-900 border border-white/5 md:bg-zinc-900/90 md:backdrop-blur-md md:border-white/10 rounded-2xl md:rounded-xl p-5 shadow-2xl space-y-4 animate-slide-up select-text pointer-events-auto">
                <div className="space-y-1">
                  <p className="text-[14px] md:text-[18px] text-white/40 md:text-white/30 font-semibold md:font-bold uppercase tracking-wide md:tracking-widest font-inter">
                    Module Overview
                  </p>
                  <p className="text-[16px] md:text-[18px] text-white leading-snug md:leading-[1.1] font-figtree">
                    {program.description}
                  </p>
                </div>
                <BtnText 
                  asButton 
                  text="Explore Course" 
                  variant="primary" 
                />
              </div>
            )}
          </div>
        </div>
      );
    });

  return (
    <div
      className="block w-full overflow-hidden bg-[#111111] border-t border-b border-white/5"
      style={{ padding: "52px 0px 4px" }}
      ref={sectionRef}
    >
      <section className="scroll-main px-0 md:px-0">
        <div className="layout-grid flex flex-col w-full mx-auto">
          <h2 className="txt-lg leading-tight font-medium tracking-tight mb-6 max-w-full md:max-w-5xl font-inter">
            Preparing students for international education and global careers through professional readiness.
          </h2>

          <div className="self-start mb-12">
            <Link
              href="/services/academy"
              className="group flex flex-col justify-between bg-[#222] hover:bg-[#333] transition-colors rounded-lg w-[280px] sm:w-[420px] lg:w-[460px] h-[84px] p-5 border border-white/5"
            >
              <span className="text-white text-[16px] md:text-[17px] font-figtree font-medium tracking-wide text-left">
                All Courses
              </span>
              <div className="flex justify-end w-full">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  className="text-white/80 transition-transform duration-300 group-hover:translate-x-1"
                >
                  <path
                    d="M5 3v6h7"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M9 6l3 3-3 3"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
            </Link>
          </div>


          <div className="relative w-full overflow-hidden">
            <div
              ref={sliderRef}
              className="flex w-max gap-4 md:gap-14 pt-4 pb-12 md:pt-15 md:pb-80 select-none items-start"
            >
              {renderItems()}
            </div>
          </div>
        </div>
      </section>

      {/* Slide up transition for detail drawers */}
      <style jsx global>{`
        @keyframes slideUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}
