"use client";

import React, { useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import gsap from "gsap";
import { features } from "../data/content";
import BtnPill from "./BtnPill";
import BtnBox from "./BtnBox";

const getSrc = (img) =>
  typeof img === "string"
    ? img
    : img?.src || img?.default?.src || img?.default || img;

const AUTOPLAY_DELAY = 8000;
const BLUR_IN = "blur(18px)";
const BLUR_OUT = "blur(12px)";
const EASE_OUT = "power3.out";
const EASE_IN = "power3.inOut";
const THUMB_GAP_PX = 12;
const GALLERY_HEIGHT_PX = 760;

function Chevron({ direction = "left" }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      className={direction === "right" ? "rotate-180" : ""}
    >
      <path
        d="M10 12L6 8L10 4"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function DistinctionsSlider() {
  const flexRef = useRef(null);
  const sliderRef = useRef(null);
  const titleBarRef = useRef(null);
  const mainImageRef = useRef(null);
  const currentRef = useRef(0);
  const autoplayRef = useRef(null);
  const isAnimatingRef = useRef(false);
  const pendingIndexRef = useRef(null);
  const lineCacheRef = useRef(new WeakMap());
  const partsCacheRef = useRef(new WeakMap());

  const setSliderHeight = useCallback(() => {
    const slider = sliderRef.current;
    if (!slider) return;
    const slides = slider.querySelectorAll(".distinction-slide");
    const maxHeight = Math.max(
      ...Array.from(slides).map((slide) => slide.scrollHeight),
    );
    slider.style.setProperty("--distinction-max-height", `${maxHeight}px`);
    slider.style.minHeight = `${maxHeight}px`;
  }, []);

  const splitLines = useCallback((slide) => {
    if (!slide) return [];
    const cached = lineCacheRef.current.get(slide);
    if (cached) return cached;

    const lines = Array.from(slide.querySelectorAll(".distinction-line"));
    lineCacheRef.current.set(slide, lines);
    return lines;
  }, []);

  const getSlideParts = useCallback(
    (slide) => {
      if (!slide) return { lines: [], button: null };
      const cached = partsCacheRef.current.get(slide);
      if (cached) return cached;

      const parts = {
        lines: splitLines(slide),
        button: slide.querySelector(".distinction-button"),
      };
      partsCacheRef.current.set(slide, parts);
      return parts;
    },
    [splitLines],
  );

  const stopAutoplay = useCallback(() => {
    if (autoplayRef.current) {
      window.clearInterval(autoplayRef.current);
      autoplayRef.current = null;
    }
  }, []);

  const startAutoplay = useCallback(
    (goNext) => {
      if (autoplayRef.current) return;
      autoplayRef.current = window.setInterval(goNext, AUTOPLAY_DELAY);
    },
    [],
  );

  useEffect(() => {
    const component = flexRef.current;
    const slider = sliderRef.current;
    const titleBar = titleBarRef.current;
    const mainImage = mainImageRef.current;
    if (!component || !slider || !titleBar || !mainImage) return;

    const slideMeta = features.map((feature) => ({
      controlTitle: feature.controlTitle,
      imageSrc: getSrc(feature.img),
    }));

    const slides = Array.from(component.querySelectorAll(".distinction-slide"));
    const thumbs = Array.from(component.querySelectorAll(".distinction-thumb"));
    const nextBtn = component.querySelector(".distinction-arrow-next");
    const prevBtn = component.querySelector(".distinction-arrow-prev");

    if (!slides.length || !thumbs.length) return;

    let resizeTimeout = null;

    const animateTitle = (newIndex) => {
      gsap.timeline({ defaults: { duration: 0.32, ease: EASE_IN } })
        .to(titleBar, { autoAlpha: 0, yPercent: 40 })
        .add(() => {
          titleBar.textContent = slideMeta[newIndex].controlTitle;
        })
        .to(titleBar, { autoAlpha: 1, yPercent: 0 });
    };

    const swapImage = (newIndex) => {
      const { imageSrc } = slideMeta[newIndex];
      if (!imageSrc) return;

      gsap.to(mainImage, {
        autoAlpha: 0,
        duration: 0.32,
        ease: EASE_IN,
        onComplete: () => {
          mainImage.src = imageSrc;
          gsap.to(mainImage, { autoAlpha: 1, duration: 0.34, ease: EASE_OUT });
        },
      });
    };

    const updateThumbs = (newIndex) => {
      thumbs.forEach((thumb, idx) =>
        thumb.classList.toggle("is-active", idx === newIndex),
      );
    };

    const animateContentTransition = (newIndex) => {
      if (isAnimatingRef.current) {
        pendingIndexRef.current = newIndex;
        return false;
      }

      const current = currentRef.current;
      const outgoing = slides[current];
      const incoming = slides[newIndex];
      if (!outgoing || !incoming) return false;

      const outgoingParts = getSlideParts(outgoing);
      const incomingParts = getSlideParts(incoming);
      isAnimatingRef.current = true;

      incoming.classList.add("is-active");
      gsap.set(incoming, { autoAlpha: 0, yPercent: 6 });
      gsap.set(incomingParts.lines, {
        opacity: 0,
        yPercent: 30,
        z: -120,
        rotateX: 10,
        filter: BLUR_IN,
      });
      if (incomingParts.button) {
        gsap.set(incomingParts.button, {
          opacity: 0,
          yPercent: 35,
          filter: BLUR_IN,
        });
      }

      gsap.timeline({
        defaults: { ease: EASE_IN },
        onComplete: () => {
          outgoing.classList.remove("is-active");
          gsap.set([...outgoingParts.lines, ...incomingParts.lines], {
            clearProps: "all",
          });
          if (outgoingParts.button) {
            gsap.set(outgoingParts.button, { clearProps: "all" });
          }
          if (incomingParts.button) {
            gsap.set(incomingParts.button, { clearProps: "all" });
          }
          gsap.set(outgoing, { clearProps: "autoAlpha,yPercent" });
          isAnimatingRef.current = false;

          if (pendingIndexRef.current !== null) {
            const queuedIndex = pendingIndexRef.current;
            pendingIndexRef.current = null;
            showSlide(queuedIndex);
          }
        },
      })
        .to(
          outgoingParts.lines,
          {
            opacity: 0,
            yPercent: -25,
            z: -140,
            rotateX: -10,
            filter: BLUR_OUT,
            duration: 0.36,
            stagger: 0.06,
          },
          0,
        )
        .to(outgoing, { autoAlpha: 0, duration: 0.28, ease: EASE_IN }, 0)
        .to(
          outgoingParts.button,
          {
            opacity: 0,
            yPercent: -20,
            filter: BLUR_OUT,
            duration: 0.28,
          },
          "<0.05",
        )
        .to(
          incoming,
          { autoAlpha: 1, yPercent: 0, duration: 0.32, ease: EASE_OUT },
          0.12,
        )
        .to(
          incomingParts.lines,
          {
            opacity: 1,
            yPercent: 0,
            z: 0,
            rotateX: 0,
            filter: "blur(0px)",
            duration: 0.48,
            stagger: 0.06,
            ease: EASE_OUT,
          },
          "<0.04",
        )
        .to(
          incomingParts.button,
          {
            opacity: 1,
            yPercent: 0,
            filter: "blur(0px)",
            duration: 0.34,
            ease: EASE_OUT,
          },
          "<0.05",
        );

      return true;
    };

    const showSlide = (newIndex) => {
      if (newIndex === currentRef.current || !slides[newIndex]) return;
      const started = animateContentTransition(newIndex);
      if (!started) {
        pendingIndexRef.current = newIndex;
        return;
      }

      animateTitle(newIndex);
      swapImage(newIndex);
      updateThumbs(newIndex);
      currentRef.current = newIndex;
      restartAutoplay();
    };

    const goNext = () => {
      showSlide((currentRef.current + 1) % slides.length);
    };

    const goPrev = () => {
      showSlide(
        (currentRef.current - 1 + slides.length) % slides.length,
      );
    };

    const restartAutoplay = () => {
      stopAutoplay();
      startAutoplay(goNext);
    };

    const onNext = () => {
      stopAutoplay();
      goNext();
    };

    const onPrev = () => {
      stopAutoplay();
      goPrev();
    };

    slides[currentRef.current]?.classList.add("is-active");
    updateThumbs(currentRef.current);
    titleBar.textContent = slideMeta[currentRef.current].controlTitle;
    setSliderHeight();
    startAutoplay(goNext);

    nextBtn?.addEventListener("click", onNext);
    prevBtn?.addEventListener("click", onPrev);

    const thumbHandlers = thumbs.map((thumb, index) => {
      const handler = () => {
        stopAutoplay();
        showSlide(index);
      };
      thumb.addEventListener("click", handler);
      return { thumb, handler };
    });

    const onResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(setSliderHeight, 120);
    };
    window.addEventListener("resize", onResize);

    return () => {
      stopAutoplay();
      nextBtn?.removeEventListener("click", onNext);
      prevBtn?.removeEventListener("click", onPrev);
      thumbHandlers.forEach(({ thumb, handler }) => {
        thumb.removeEventListener("click", handler);
      });
      window.removeEventListener("resize", onResize);
      clearTimeout(resizeTimeout);
    };
  }, [getSlideParts, setSliderHeight, startAutoplay, stopAutoplay]);

  return (
    <section className="pt-24 pb-3 md:py-32 bg-dark-bg border-t border-white/5">
      <div className="layout-grid">
        <div className="middle_headline">
          <h2 className="h2-spec-sided">
            <span className="line">
              Why the Next Generation
              <span className="h2-spec-sided-accent"> Chooses Us</span>
            </span>

          </h2>
        </div>

        <div
          ref={flexRef}
          className="distinction-flex-slides flex flex-col-reverse lg:grid lg:grid-cols-[minmax(0,0.92fr)_minmax(0,1.08fr)] gap-10 lg:gap-14 xl:gap-20 items-start lg:items-stretch"
        >
          {/* Left: controls + text slider */}
          <div className="distinction-text-col w-full flex flex-col min-h-0 lg:min-h-[var(--distinction-gallery-h)]">
            <div className="distinction-controls flex items-center justify-between gap-3 bg-[#e6e6e6] rounded-xl p-1.5 w-full max-w-[340px] shrink-0 mx-auto lg:mx-0">
              <button
                type="button"
                className="distinction-arrow-prev flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d6d6d6] text-zinc-800 transition-colors hover:bg-zinc-300 hover:text-zinc-950"
                aria-label="Previous slide"
              >
                <Chevron direction="left" />
              </button>
              <div
                ref={titleBarRef}
                className="distinction-title-bar flex-1 min-w-0 text-center text-sm font-medium text-zinc-800 truncate px-2"
              >
                {features[0]?.controlTitle}
              </div>
              <button
                type="button"
                className="distinction-arrow-next flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#d6d6d6] text-zinc-800 transition-colors hover:bg-zinc-300 hover:text-zinc-950"
                aria-label="Next slide"
              >
                <Chevron direction="right" />
              </button>
            </div>

            <div
              ref={sliderRef}
              className="distinction-cms-slider relative flex-1 overflow-hidden mt-8 mb-4 md:mt-10 lg:mt-12"
              style={{ minHeight: "var(--distinction-max-height, auto)" }}
            >
              <div className="relative h-full min-h-[280px] lg:min-h-0">
                {features.map((feature, index) => (
                  <div
                    key={feature.controlTitle}
                    data-control-title={feature.controlTitle}
                    className={`distinction-slide ${index === 0 ? "is-active" : ""}`}
                  >
                    <div className="distinction-content perspective-[1200px] flex flex-col justify-between lg:justify-center h-full min-h-[inherit]">
                      <div>
                        <div className="distinction-headline mb-6 md:mb-4 lg:mb-6 text-center lg:text-left">
                          <h3 className="txt-md md:txt-lg lg:txt-lg text-white font-medium leading-[1.1] tracking-tight max-w-xl mx-auto lg:mx-0">
                            <span className="distinction-line block">
                              {feature.headlineLines.join(" ")}
                            </span>
                          </h3>
                        </div>
                        <div className="distinction-description">
                          <p className="text-[15px] md:text-[25px] text-white/60 leading-relaxed max-w-lg mx-auto lg:mx-0 text-center lg:text-left font-figtree">
                            <span className="distinction-line block">
                              {feature.descriptionLines.join(" ")}
                            </span>
                          </p>
                        </div>
                      </div>
                      <div className="distinction-button mt-10 md:mt-1 lg:mt-10 lg:pt-0 flex justify-center lg:justify-start">
                        <Link
                          href="/"
                          className="group flex flex-col justify-between bg-[#222] hover:bg-[#333] transition-colors rounded-lg w-full sm:w-[420px] lg:w-[460px] h-[84px] p-5 border border-white/5"
                        >
                          <span className="text-white text-[16px] md:text-[17px] font-figtree font-medium tracking-wide text-left">
                            Explore Programs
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
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: thumbnails + main image — matched heights */}
          <div className="distinction-image-col w-full flex flex-row gap-3 md:gap-4 items-stretch h-[min(72vw,420px)] sm:h-[480px] lg:h-[var(--distinction-gallery-h)]">
            <div
              className="distinction-thumbs-list shrink-0 grid h-full"
              style={{
                gridTemplateRows: `repeat(${features.length}, minmax(0, 1fr))`,
                gap: `${THUMB_GAP_PX}px`,
              }}
            >
              {features.map((feature, index) => (
                <button
                  key={feature.controlTitle}
                  type="button"
                  className={`distinction-thumb relative min-h-0 rounded-md overflow-hidden  transition-all duration-300 cursor-pointer ${index === 0
                      ? "is-active  opacity-100"
                      : "opacity-40 hover:opacity-105"
                    }`}
                  aria-label={`Show ${feature.controlTitle}`}
                >
                  <Image
                    src={feature.img}
                    alt={feature.controlTitle}
                    fill
                    className="object-cover"
                    sizes="120px"
                  />
                </button>
              ))}
            </div>

            <div className="distinction-main-slide relative flex-1 h-full min-w-0 rounded-xl overflow-hidden border border-white/10 bg-zinc-950">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                ref={mainImageRef}
                src={getSrc(features[0]?.img)}
                alt={features[0]?.controlTitle || ""}
                className="distinction-main-image absolute inset-0 w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .middle_headline {
          box-sizing: border-box;
          display: block;
          width: 100%;
          max-width: 740px;
          margin: 0 auto clamp(3.5rem, 6vw, 5rem);
          text-align: center;
        }
        .h2-spec-sided {
          box-sizing: border-box;
          display: block;
          margin: 0;
          padding: 0;
          width: 100%;
          font-family: var(--font-figtree), "Figtree", Arial, sans-serif;
          font-size: clamp(2rem, 4.8vw, 4.198rem);
          font-weight: 500;
          line-height: 1;
          letter-spacing: normal;
          color: #ffffff;
          text-align: center;
          text-size-adjust: 100%;
        }
        .h2-spec-sided .line {
          display: block;
        }
        .h2-spec-sided .line + .line {
          margin-top: 0.12em;
        }
        .h2-spec-sided-accent {
          color: #f04f35;
        }
        @media (min-width: 1024px) {
          .h2-spec-sided {
            font-size: 4.198rem;
            line-height: 4.198rem;
          }
        }
        .distinction-flex-slides {
          --distinction-gallery-h: clamp(480px, 75vh, ${GALLERY_HEIGHT_PX}px);
          --distinction-thumb-gap: ${THUMB_GAP_PX}px;
          --distinction-thumb-count: ${features.length};
        }
        .distinction-thumbs-list {
          width: calc(
            (
                var(--distinction-gallery-h) -
                  (var(--distinction-thumb-count) - 1) *
                  var(--distinction-thumb-gap)
              ) / var(--distinction-thumb-count)
          );
        }
        @media (max-width: 1023px) {
          .distinction-thumbs-list {
            width: calc(
              (
                  min(72vw, 420px) - (var(--distinction-thumb-count) - 1) *
                    var(--distinction-thumb-gap)
                ) / var(--distinction-thumb-count)
            );
          }
        }
        @media (min-width: 640px) and (max-width: 1023px) {
          .distinction-thumbs-list {
            width: calc(
              (
                  480px - (var(--distinction-thumb-count) - 1) *
                    var(--distinction-thumb-gap)
                ) / var(--distinction-thumb-count)
            );
          }
        }
        .distinction-thumb {
          width: 100%;
          height: 100%;
        }
        .distinction-cms-slider {
          min-height: var(--distinction-max-height, auto);
        }
        .distinction-slide {
          position: absolute;
          inset: 0;
          width: 100%;
          opacity: 0;
          pointer-events: none;
          will-change: opacity, filter;
        }
        .distinction-slide.is-active {
          opacity: 1;
          pointer-events: auto;
        }
        .distinction-content .distinction-headline,
        .distinction-content .distinction-description,
        .distinction-content .distinction-button {
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: opacity, transform, filter;
        }
        .distinction-line {
          transform-style: preserve-3d;
          backface-visibility: hidden;
          will-change: opacity, transform, filter;
        }
        .distinction-title-bar,
        .distinction-main-image {
          will-change: opacity, filter, transform;
        }
        .distinction-thumb.is-active {
          opacity: 1 !important;
        }
        .distinction-image-col {
          align-items: stretch;
        }
        .distinction-main-slide {
          height: 100%;
        }
      `}</style>
    </section>
  );
}
