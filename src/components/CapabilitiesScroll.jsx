"use client";
import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import bg1 from "../assets/life_ref_bg_1.png";

gsap.registerPlugin(ScrollTrigger);

/*
 * IOH-style slide data.
 * type "prose"  → centered multi-line text
 * type "spread" → words stretched across full width
 */
const slides = [
  {
    type: "prose",
    lines: [
      "Millions of students study hard every day",
      "yet still feel lost about their future.",
      "Because nobody taught them direction.",
    ],
  },
  {
    type: "spread",
    words: [
      "Awareness",
      "Future Skills",
      "Mentorship",
      "Global Exposure",
    ],
  },
  {
    type: "prose",
    lines: [
      "What if one platform could give you clarity,",
      "industry-ready skills,",
      "and opportunities beyond borders?",
    ],
  },
  {
    type: "spread",
    words: [
      "Journalism",
      "Internships",
      "Career Intelligence",
      "Transformation",
    ],
  },
  {
    type: "prose",
    lines: [
      "This is more than education.",
      "This is Momentor.",
      "Where Guidance Meets the Future.",
    ],
  },
];

const TOTAL     = slides.length;
const SCROLL_VH = TOTAL - 1; // 400vh total (ends on the last slide)

export default function CapabilitiesScroll() {
  const outerRef         = useRef(null);
  const stickyRef        = useRef(null);
  const progressCircleRef = useRef(null);
  const numberWrapperRef  = useRef(null);
  const bgImageRef        = useRef(null);
  const scrollIndicatorRef = useRef(null);

  useEffect(() => {
    const outer = outerRef.current;
    if (!outer) return;

    const CIRCUMFERENCE = 163.36;
    const SEG        = 1 / (TOTAL - 1);   // 0.25 per transition
    const EXIT_FRAC  = 0.62;
    const ENTER_FRAC = 0.74;

    const ctx = gsap.context(() => {
      const slideEls = gsap.utils.toArray(".cap-slide", outer);
      const bars     = gsap.utils.toArray(".cap-bar",   outer);

      /*
       * GSAP initial states.
       * NOTE: CSS also hides non-first slides (see JSX), but we still set here
       * so GSAP tracks these values for scrub reversal.
       */
      slideEls.forEach((slide, i) => {
        const lines = slide.querySelectorAll(".cap-line");
        if (i === 0) {
          gsap.set(slide, { autoAlpha: 1 });
          gsap.set(lines, { opacity: 1, y: 0, filter: "blur(0px)", rotateX: 0, z: 0 });
        } else {
          gsap.set(slide, { autoAlpha: 0 });
          gsap.set(lines, { opacity: 0, y: 70, z: -200, rotateX: 10, filter: "blur(18px)" });
        }
      });

      /* ── Master timeline ── */
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: outer,
          pin: stickyRef.current,
          start: "top top",
          end: () => `+=${window.innerHeight * SCROLL_VH}`,
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Progress ring sweeps full circle
      tl.to(progressCircleRef.current, { strokeDashoffset: 0, ease: "none", duration: 1 }, 0);

      // Background progressive zoom 1× → 1.6× — accelerates for dramatic effect on slides 3 & 4
      tl.fromTo(bgImageRef.current,
        { scale: 1 },
        { scale: 1.6, ease: "power2.in", duration: 1 },
        0
      );

      // Scroll mouse indicator fades out quickly on scroll down
      tl.to(scrollIndicatorRef.current, { opacity: 0, autoAlpha: 0, y: -15, duration: 0.08, ease: "power2.out" }, 0);

      /* ── Per-slide transitions ── */
      for (let i = 0; i < TOTAL - 1; i++) {
        const segStart   = i * SEG;
        const exitAt     = segStart + SEG * EXIT_FRAC;
        const enterAt    = segStart + SEG * ENTER_FRAC;
        const nextSegEnd = (i + 1) * SEG;

        const cur       = slideEls[i];
        const next      = slideEls[i + 1];
        const curLines  = cur.querySelectorAll(".cap-line");
        const nextLines = next.querySelectorAll(".cap-line");
        const exitDur   = SEG * 0.18;
        const enterDur  = SEG * 0.22;

        // ── Exit current slide ──
        tl.to(curLines, {
          opacity: 0, y: -55, z: -200, rotateX: -10,
          filter: "blur(18px)",
          stagger: 0.008, duration: exitDur, ease: "power2.in",
        }, exitAt)
          .to(cur, { autoAlpha: 0, duration: exitDur * 0.5 }, exitAt + exitDur * 0.5);

        // ── Enter next slide ──
        // IMPORTANT: use tl.set (not fromTo) to pin the from-state inside the timeline.
        // fromTo is unreliable in scrubbed timelines because it can reset state when
        // scrubbing backward past the from keyframe.
        tl
          // Force lines back to hidden state just before they animate in
          .set(nextLines, { opacity: 0, y: 70, z: -200, rotateX: 10, filter: "blur(18px)" }, enterAt - 0.0001)
          .set(next, { autoAlpha: 1 }, enterAt)
          .to(nextLines, {
            opacity: 1, y: 0, z: 0, rotateX: 0, filter: "blur(0px)",
            stagger: 0.015, duration: enterDur, ease: "power3.out",
          }, enterAt);

        // Number counter tick
        tl.to(numberWrapperRef.current, {
          y: -(i + 1) * 24,
          duration: SEG * 0.12, ease: "power2.inOut",
        }, exitAt + exitDur * 0.3);

        // Progress bar fills its segment
        tl.to(bars[i], { scaleX: 1, ease: "none", duration: nextSegEnd - segStart }, segStart);

        if (i === TOTAL - 2) {
          // If we are entering the last slide, also animate the last bar to scaleX(1)
          tl.to(bars[TOTAL - 1], { scaleX: 1, ease: "power3.out", duration: enterDur }, enterAt);
        }
      }
    }, outer);

    const raf = requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => { cancelAnimationFrame(raf); ctx.revert(); };
  }, []);

  return (
    <div
      ref={outerRef}
      className="relative bg-black"
    >
      {/* ── Pinned viewport via GSAP ── */}
      <div
        ref={stickyRef}
        className="w-full overflow-hidden flex flex-col justify-between"
        style={{ height: "100svh", perspective: "1200px" }}
      >
        {/* Background — zooms + blurs progressively */}
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
          <div
            ref={bgImageRef}
            className="absolute inset-0 w-full h-full"
            style={{ willChange: "transform, filter", transformOrigin: "center center" }}
          >
            <Image src={bg1} alt="" fill className="object-cover" priority />
          </div>
          {/* Dark overlay with permanent backdrop blur — matches IOH diffused look */}
          <div
            className="absolute inset-0 bg-black/50"
            style={{ backdropFilter: "blur(4px)", WebkitBackdropFilter: "blur(6px)" }}
          />
        </div>

        {/* ── Top: circular counter ── */}
        <div className="relative z-10 flex justify-center pt-10 md:pt-14">
          <div className="w-12 h-12 flex items-center justify-center relative">
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
              <circle cx="24" cy="24" r="22" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" fill="none" />
              <circle
                ref={progressCircleRef}
                cx="24" cy="24" r="22"
                stroke={"#f04f35"} strokeWidth="1.5" fill="none"
                strokeDasharray={138.23}
                strokeDashoffset={138.23}
                strokeLinecap="round"
              />
            </svg>
            {/* Rolling number — each span must be exactly 24px to match GSAP y offset */}
            <div className="relative overflow-hidden text-white/80 text-xs font-light tracking-wide" style={{ height: 24, width: 20 }}>
              <div ref={numberWrapperRef} className="flex flex-col" style={{ lineHeight: "24px" }}>
                {slides.map((_, i) => (
                  <span key={i} className="block text-center" style={{ height: 24 }}>
                    {i + 1}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Slide stack ── */}
        <div
          className="relative z-10 flex-1 flex items-center justify-center"
          style={{ transformStyle: "preserve-3d" }}
        >
          {slides.map((slide, i) => (
            <div
              key={i}
              className="cap-slide absolute inset-0 flex flex-col items-center justify-center"
              style={{
                transformStyle: "preserve-3d",
                // CSS initial state — prevents flash of all slides before GSAP useEffect runs
                opacity: i === 0 ? 1 : 0,
                visibility: i === 0 ? "visible" : "hidden",
              }}
            >
              {slide.type === "prose" ? (
                /* ── Centered prose text ── */
                <div className="text-center px-6 max-w-5xl mx-auto">
                  {slide.lines.map((line, li) => (
                    <p
                      key={li}
                      className="cap-line block text-white/90 font-light tracking-tight leading-[1.25]"
                      style={{
                        fontSize: "clamp(1.7rem, 3.8vw, 3.2rem)",
                        fontFamily: "'Inter', 'Figtree', sans-serif",
                        willChange: "transform, opacity, filter",
                        transformStyle: "preserve-3d",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      {line}
                    </p>
                  ))}
                </div>
              ) : (
                /* ── Spread words across full width (IOH "emotion words" layout) ── */
                <div className="w-full px-8 md:px-14 grid grid-cols-2 md:flex items-center place-items-center md:justify-between gap-y-10 gap-x-4 md:gap-4">
                  {slide.words.map((word, wi) => (
                    <div key={wi} className="cap-line flex flex-col items-center gap-1"
                      style={{ willChange: "transform, opacity, filter", transformStyle: "preserve-3d", backfaceVisibility: "hidden" }}
                    >
                      <span
                        className="text-white font-light tracking-tight whitespace-nowrap"
                        style={{
                          fontSize: "clamp(1rem, 2.2vw, 2rem)",
                          fontFamily: "'Inter', 'Figtree', sans-serif",
                        }}
                      >
                        {word}
                      </span>
                      {/* Small dot below each word like IOH */}
                      <span className="w-1 h-1 rounded-full bg-white/40 block" />
                    </div>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* ── Bottom: progress bars ── */}
        <div className="relative z-10 px-8 pb-10 md:pb-14 max-w-3xl mx-auto w-full flex flex-col items-center gap-6">
          {/* Scroll down mouse indicator */}
          <div
            ref={scrollIndicatorRef}
            className="flex flex-col items-center gap-2 transition-all duration-6000 pointer-events-none"
          >
            <span className="text-[9px] tracking-[0.2em] uppercase text-white/50 font-medium font-inter">Scroll</span>
            <div className="w-[18px] h-[30px] border border-white/20 rounded-full flex justify-center pt-1.5">
              <div className="w-[3px] h-[6px] bg-white/80 rounded-full animate-scroll-wheel" />
            </div>
          </div>

          <div className="flex items-center gap-2 w-full">
            {slides.map((_, i) => (
              <div key={i} className="flex-1 h-[1px] bg-white/15 rounded-full relative overflow-hidden">
                <div
                  className="cap-bar absolute inset-0 bg-white/60 rounded-full origin-left"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Self-contained CSS keyframe animation for the scroll mouse wheel */}
      <style dangerouslySetInnerHTML={{ __html: `
        @keyframes scrollWheelAnim {
          0% {
            opacity: 0;
            transform: translateY(0);
          }
          15% {
            opacity: 1;
          }
          85% {
            opacity: 1;
            transform: translateY(8px);
          }
          100% {
            opacity: 0;
            transform: translateY(8px);
          }
        }
        .animate-scroll-wheel {
          animation: scrollWheelAnim 1.6s cubic-bezier(0.16, 1, 0.3, 1) infinite;
        }
      `}} />
    </div>
  );
}
