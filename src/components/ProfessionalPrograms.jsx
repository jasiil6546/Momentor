"use client";
import React, { useRef, useEffect, useState } from "react";
import Image from "next/image";
import gsap from "gsap";
import { programs } from "../data/content";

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
        duration: 0.6, // Quick smooth transition
        ease: "power3.inOut",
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
          className={`program-card flex flex-col shrink-0 w-[280px] sm:w-[320px] md:w-[380px] bg-zinc-900 border border-white/5 rounded-2xl p-4 transition-all duration-500 cursor-pointer relative ${
            isActive ? "opacity-100 border-white/10" : "opacity-45 hover:opacity-75"
          }`}
        >
          {/* Card Image Wrapper */}
          <div className="w-full aspect-[4/3] overflow-hidden rounded-xl relative mb-4">
            <Image
              src={getSrc(program.img)}
              alt={program.title}
              fill
              className={`object-cover transition-all duration-700 ${
                isActive ? "grayscale-0 scale-105" : "grayscale"
              }`}
            />
          </div>

          {/* Card Title (Left-aligned, inside the card wrapper exactly like reference) */}
          <h3 className="font-figtree font-medium text-[16px] md:text-[18px] text-white">
            {program.title} {program.highlight} <span className="text-white/40 text-[13px] block font-inter mt-0.5">{program.suffix}</span>
          </h3>

          {/* Bottom Drawer (Absolute below the card to prevent layout shift) */}
          <div className="absolute top-[100%] left-0 w-full pt-4 z-10 pointer-events-none">
            {isActive && (
              <div className="w-full bg-zinc-900/90 backdrop-blur-md border border-white/10 rounded-xl p-5 shadow-2xl space-y-4 animate-slide-up select-text pointer-events-auto">
                <div className="space-y-1">
                  <p className="text-[10px] text-white/30 font-bold uppercase tracking-widest font-inter">
                    Module Overview
                  </p>
                  <p className="text-xs text-white/70 font-semibold leading-relaxed font-figtree">
                    {program.description}
                  </p>
                </div>
                <button className="text-xs text-primaryOrange font-bold hover:text-white transition-colors flex items-center gap-1 font-inter">
                  Explore Course
                  <span className="text-[10px]">↳</span>
                </button>
              </div>
            )}
          </div>
        </div>
      );
    });

  return (
    <div
      className="block w-full overflow-hidden bg-darkBg border-t border-b border-white/5"
      style={{ padding: "52px 0px 24px" }}
      ref={sectionRef}
    >
      <section className="scroll-main px-0 md:px-0">
        <div className="layout-grid flex flex-col w-full mx-auto">
          <h2 className="txt-lg leading-tight font-medium tracking-tight mb-6 max-w-3xl font-inter">
            Comprehensive, evidence-based education across the full spectrum of
            health conditions.
          </h2>

          <button className="bg-zinc-900 border border-white/10 hover:border-primaryOrange/50 hover:bg-zinc-800 text-white px-5 py-2.5 rounded-lg text-xs font-semibold tracking-wide flex items-center justify-between transition-all duration-300 self-start mb-12 shadow-sm font-inter w-[160px]">
            All Courses
            <span className="text-[10px]">↳</span>
          </button>

          <div
            className="relative w-full overflow-hidden"
            style={{
              margin: "0 calc(-50vw + 50%)",
              width: "100vw",
              padding: "0 calc(50vw - 50%)",
            }}
          >
            <div
              ref={sliderRef}
              className="flex w-max gap-8 md:gap-14 pt-15 pb-60 select-none items-start"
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
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slide-up {
          animation: slideUp 0.4s cubic-bezier(0.25, 1, 0.5, 1) forwards;
        }
      `}</style>
    </div>
  );
}
