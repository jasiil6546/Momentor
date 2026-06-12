"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import TestimonialsMarquee from "../../components/TestimonialsMarquee";
import JoinCTA from "../../components/JoinCTA";
import { teamMembers } from "../../data/content";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── asset imports ────────────────────────────────────────────────────── */

import img1 from "../../assets/founderstr.jpeg";
import img2 from "../../assets/founderstr1.jpeg";
import img3 from "../../assets/founderstr2.jpeg";
import img4 from "../../assets/founderstr3.jpeg";
import img5 from "../../assets/founderstr4.jpeg";
import img6 from "../../assets/founderstr5.jpeg";
import img7 from "../../assets/founderstr6.jpeg"
import img8 from "../../assets/founderstr7.jpeg";
const getSrc = (img) =>
  typeof img === "string" ? img : img?.src || img?.default?.src || img?.default || img;

/* ── animated counter ─────────────────────────────────────────────────── */
function Counter({ to, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const ran = useRef(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting && !ran.current) {
        ran.current = true;
        let c = 0, step = Math.max(1, Math.ceil(to / 50));
        const t = setInterval(() => { c = Math.min(c + step, to); setCount(c); if (c >= to) clearInterval(t); }, 20);
      }
    }, { threshold: 0.4 });
    obs.observe(el);
    return () => obs.disconnect();
  }, [to]);
  return <span ref={ref}>{count}{suffix}</span>;
}

/* ── why card component ───────────────────────────────────────────────── */
function WhyCard({ caption, title, description, bullets, className = "" }) {
  return (
    <div role="listitem" className={`card_about_why bg-[#111111] flex flex-col border border-white/5 rounded-xl md:rounded-2xl hover:border-white/20 transition-all duration-500 group ${className}`}>
      {/* Header */}
      <div className="flex justify-between items-center border-b border-white/10 px-5 py-4">
        <div className="text-[14px] md:text-[15px] text-white/70 font-medium">
          {caption}
        </div>
        <span className="w-[6px] h-[6px] rounded-full bg-white/70"></span>
      </div>

      {/* Body */}
      <div className="flex flex-col justify-between p-5 pt-6 min-h-[220px] md:min-h-[280px]">
        <div className={`tracking-tight text-white font-figtree ${title.length > 15 ? 'text-[24px] md:text-[28px]' : 'text-[32px] md:text-[44px]'} font-medium leading-[1.1] mb-12`}>
          {title}
        </div>
        
        <div className="text-[14px] md:text-[16px] leading-[1.4] text-white/70 font-figtree">
          {description}
        </div>
        
        {bullets && bullets.length > 0 && (
          <div className="border-t border-white/10 pt-4 mt-6">
            <ul className="space-y-2 text-[14px] md:text-[16px] text-white/70 transition-colors duration-300 font-figtree">
              {bullets.map((bullet, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-primaryOrange font-bold">•</span>
                  <span className="leading-normal">{bullet}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

/* ── data ─────────────────────────────────────────────────────────────── */
const pillars = [
  { num: "01", title: "Education Journalism", sub: "Truth that guides careers", body: "Bold. Honest. Data-driven. India's first platform telling students what no one else will — the unfiltered truth about careers and industries." },
  { num: "02", title: "Future Skills Training", sub: "Skills that make youth employable", body: "Communication, AI literacy, sales, workplace behaviour, leadership & mindset — built for the real workforce, not the classroom." },
  { num: "03", title: "Global Internship Programs", sub: "Experience that builds confidence", body: "Our flagship Hospitality Internship Program opens doors in Dubai and Vietnam. Global experience changes everything." },
  { num: "04", title: "Career Mentorship", sub: "Guidance that shapes the future", body: "We don't lecture. We mentor, guide, support, and transform. Personalised direction for youth aged 18–30." },
];
const values = ["Honesty", "Awareness", "Skill", "Opportunity", "Mentorship", "Global Mindset"];

const manifestoWords = [
  { text: "Momentor" },
  { text: "is" },
  { text: "India's" },
  { text: "first" },
  { text: "education", highlight: true },
  { text: "journalism", highlight: true },
  { text: "platform." },
  { text: "A" },
  { text: "blended" },
  { text: "career" },
  { text: "ecosystem" },
  { text: "built" },
  { text: "to" },
  { text: "give" },
  { text: "youth" },
  { text: "the" },
  { text: "truth,", highlight: true },
  { text: "the" },
  { text: "skills,", highlight: true },
  { text: "and" },
  { text: "a" },
  { text: "real" },
  { text: "shot" },
  { text: "at" },
  { text: "the" },
  { text: "future.", highlight: true },
  { text: "Because" },
  { text: "students" },
  { text: "don't" },
  { text: "fail" },
  { text: "due" },
  { text: "to" },
  { text: "lack" },
  { text: "of" },
  { text: "talent" },

  { text: "they" },
  { text: "fail" },
  { text: "due" },
  { text: "to" },
  { text: "lack" },
  { text: "of" },
  { text: "awareness.", highlight: true }
];

const WP_BASE_URL = "http://api.momentor.in/wp-json/wp/v2";

/* ── page ─────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  const [testimonialCategory, setTestimonialCategory] = useState("");
  const journalSliderRef = useRef(null);

  const scrollJournal = (direction) => {
    if (journalSliderRef.current) {
      const scrollAmount = direction === "left" ? -450 : 450;
      journalSliderRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  useEffect(() => {
    async function fetchPageData() {
      try {
        const res = await fetch(`${WP_BASE_URL}/pages?slug=about`);
        const data = await res.json();
        if (data && data.length > 0) {
          setTestimonialCategory(data[0].testimonial_category || "");
        }
      } catch (err) {
        console.error("Failed to fetch about page data", err);
      }
    }
    fetchPageData();
  }, []);


  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray(".about-reveal").forEach((el) => {
        gsap.fromTo(el,
          { y: 50, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" }
          }
        );
      });

      // Manifesto Scroll Reveal Animation
      gsap.fromTo(".manifesto-word",
        {
          color: "rgba(255, 255, 255, 0.15)"
        },
        {
          color: (index, target) => {
            return target.classList.contains("highlight-word") ? "#f04f35" : "#ffffff";
          },
          stagger: 0.1,
          ease: "none",
          scrollTrigger: {
            trigger: ".manifesto-section",
            start: "top 75%",
            end: "bottom 30%",
            scrub: true,
          }
        }
      );

      gsap.utils.toArray(".purpose-card").forEach((card) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          {
            y: 0, opacity: 1, scale: 1, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".purpose-number").forEach((num) => {
        gsap.fromTo(num,
          { scale: 0.5, opacity: 0 },
          {
            scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)",
            scrollTrigger: { trigger: num, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".purpose-title").forEach((title) => {
        gsap.fromTo(title,
          { y: 30, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15,
            scrollTrigger: { trigger: title, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".purpose-text").forEach((text) => {
        gsap.fromTo(text,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.3,
            scrollTrigger: { trigger: text, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".purpose-dots").forEach((dots) => {
        gsap.fromTo(dots,
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.45,
            scrollTrigger: { trigger: dots, start: "top 85%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".purpose-connector").forEach((el) => {
        gsap.fromTo(el,
          { y: 20, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 0.8, ease: "power2.out",
            scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" }
          }
        );
      });

      gsap.utils.toArray(".card_about_why").forEach((card) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0 },
          {
            y: 0, opacity: 1, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 90%", toggleActions: "play none none none" }
          }
        );
      });

      // Pinned Scroll Timeline for "Our Story" section (desktop only)
      const mmStory = gsap.matchMedia();
      mmStory.add("(min-width: 1024px)", () => {
        const storyTl = gsap.timeline({
          scrollTrigger: {
            trigger: ".our_story_sec",
            start: "top top",
            end: "+=800%",
            pin: true,
            pinType: "transform",
            scrub: 1.5,
            invalidateOnRefresh: true,
          }
        });

        // Step 1: Assemble and slowly decrease spacing of the "Our Story" title watermark
        storyTl.fromTo(".our_left", { x: "-30vw", opacity: 0 }, { x: "0vw", opacity: 1, ease: "power1.out", duration: 0.8 }, 0);
        storyTl.fromTo(".story_right", { x: "30vw", opacity: 0 }, { x: "0vw", opacity: 1, ease: "power1.out", duration: 0.8 }, 0);
        storyTl.fromTo(".story_spec", { letterSpacing: "0.5em" }, { letterSpacing: "-0.05em", ease: "power1.out", duration: 0.8 }, 0);

        // Step 2: Translate the entire cards container upward
        storyTl.fromTo(".cards_story",
          { y: "0vh" },
          {
            y: () => {
              const cardsEl = document.querySelector(".cards_story");
              if (!cardsEl) return "-100vh";
              return -(cardsEl.scrollHeight - window.innerHeight + 100);
            },
            ease: "none",
            duration: 0.8
          },
          0.2
        );

        // Step 3: Animate the individual cards one by one (staggered reveal)
        const cards = gsap.utils.toArray(".story_card");
        cards.forEach((card, idx) => {
          const startVal = 0.2 + idx * 0.06;
          storyTl.fromTo(card,
            { opacity: 0, y: 150 },
            { opacity: 1, y: 0, ease: "power2.out", duration: 0.12 },
            startVal
          );
        });

        // Step 4: Fade out the watermark at the very end
        storyTl.fromTo(".our_headline", { opacity: 1 }, { opacity: 0, ease: "none", duration: 0.15 }, 0.9);
      });
    });

    const refreshTimer = setTimeout(() => {
      ScrollTrigger.refresh();
    }, 500);

    // Refresh ScrollTrigger when all images in .cards_story load
    const cardsEl = document.querySelector(".cards_story");
    const imgLoadListeners = [];
    if (cardsEl) {
      const imgs = cardsEl.querySelectorAll("img");
      let loadedCount = 0;
      const onImgLoad = () => {
        loadedCount++;
        if (loadedCount === imgs.length) {
          ScrollTrigger.refresh();
        }
      };
      imgs.forEach((img) => {
        if (img.complete) {
          onImgLoad();
        } else {
          img.addEventListener("load", onImgLoad);
          img.addEventListener("error", onImgLoad);
          imgLoadListeners.push({ img, onImgLoad });
        }
      });
    }

    return () => {
      ctx.revert();
      clearTimeout(refreshTimer);
      imgLoadListeners.forEach(({ img, onImgLoad }) => {
        img.removeEventListener("load", onImgLoad);
        img.removeEventListener("error", onImgLoad);
      });
    };
  }, []);

  return (
    <div className="bg-darkBg text-white antialiased font-figtree relative">


      {/* ════════════════════════════════════════════════════════
          HERO — Cinematic Video
      ════════════════════════════════════════════════════════ */}
      <div className="relative z-0 h-[60vh] w-full overflow-hidden hero-wrapper">
        <section className="relative h-full w-full flex flex-col justify-end pb-12">
          <video
            autoPlay muted loop playsInline
            className="absolute inset-0 w-full h-full object-cover z-0 brightness-[0.9] contrast-[1.1]"
          >
            <source src="/videos/hero-bg.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-transparent to-black/10 z-1" />

          <div className="layout-grid relative z-20">
            <div className="max-w-[80%]">
              <h1 className="text-[20vw] md:text-[18rem] owners-heading text-white leading-[0.75] tracking-tighter">
                About
              </h1>
              <div className="mt-5 md:mt-12 flex items-center gap-6">
                <div className="w-16 h-[1px] bg-primaryOrange"></div>
                <p className="text-xs md:text-sm uppercase tracking-[0.1em] md:tracking-[0.4em] font-bold text-white/60">
                  We build your future with you
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <div className="relative z-10 w-full content-overlay bg-darkBg">

        {/* ════════════════════════════════════════════════════════
          MANIFESTO — Scroll Reveal Typography
      ════════════════════════════════════════════════════════ */}
        <section className="manifesto-section relative bg-[#050505] py-2 md:pt-20 pb-10 md:pb-40 overflow-hidden  border-b border-white/20 hover:border-primaryOrange/30 hover:shadow-[0_0_50px_rgba(240,79,53,0.06)]">
          <div className="absolute top-0 right-0 w-[300px] md:w-[800px] h-[300px] md:h-[800px] bg-primaryOrange/5 rounded-full blur-[120px] md:blur-[200px] translate-x-1/3 -translate-y-1/3 pointer-events-none" />


          <div className="layout-grid relative z-10">
            <div className="max-w-[90%] ">

              <h2 className="txt-lg tracking-tight text-white font-figtree leading-[1] font-normal">
                {manifestoWords.map((word, idx) => (
                  <span
                    key={idx}
                    className={`manifesto-word inline-block mr-[0.25em] ${word.highlight ? "highlight-word" : ""
                      }`}
                    style={{ color: "rgba(255, 255, 255, 0.15)" }}
                  >
                    {word.text}
                  </span>
                ))}
              </h2>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
          WHY WE EXIST — Pinned Scroll Layout (Momentor Dark Theme)
      ════════════════════════════════════════════════════════ */}
        <section className="relative w-full bg-[#050505] text-white py-12 md:py-24 border-b border-white/5 flex_why_we_section">
          <div className="layout-grid">
            <div className="flex_why_we flex flex-col lg:flex-row gap-8 md:gap-16 lg:gap-24 items-start">
              
              <div className="left_flex w-full lg:w-[40%] lg:sticky lg:top-32 flex flex-col justify-start">
                <div className="sticky_box_why flex flex-col items-start gap-4 mb-4 lg:mb-0">
                  <div className="number_chapter w-10 h-10 rounded-full bg-[#1c1c1c] border border-white/10 text-white flex items-center justify-center font-bold text-sm shrink-0">
                    1
                  </div>
                  <h2 className="text-[36px] md:text-[48px] tracking-tight text-white font-figtree font-medium leading-[1.1]">
                    Why we exist
                  </h2>
                </div>
              </div>

              <div className="boxes_right w-full lg:w-[60%]">
                <div className="w-dyn-list">
                  <div role="list" className="cards_why w-dyn-items flex flex-col gap-6 md:gap-8">

                    {/* Card 1: Scale */}
                    <WhyCard
                      caption="Scale"
                      title="46,500,000"
                      description="Empowering young minds aged 16-30 with clarity, skills, confidence, and careers for the world of tomorrow. We prepare youth for a future shaped by AI, globalisation, and competition."
                      className="w-dyn-item"
                    />

                    {/* Card 2: Reality */}
                    <WhyCard
                      caption="Reality"
                      title="India’s First"
                      description="Education Journalism platform exposing myths, mistakes, and realities of today’s education-to-career journey. We deliver bold, honest, and researched intelligence about careers, jobs, and the future."
                      className="w-dyn-item"
                    />

                    {/* Card 3: System */}
                    <WhyCard
                      caption="System"
                      title="Next-Gen Academy"
                      description="A blended platform of career mentorship, future-skills training, and global internship pathways. Designed with employers based on real workforce needs, we provide practical mentorship and global exposure."
                      className="w-dyn-item"
                    />

                    {/* Card 4: Gap */}
                    <WhyCard
                      caption="Gap"
                      title="Lack of Awareness"
                      description="Because students don’t fail due to lack of talent — they fail due to lack of awareness. Schools teach subjects, colleges teach theory, but nobody teaches direction. Momentor exists to fix this real problem by telling the truth, mentoring, training, and opening opportunities."
                      className="w-dyn-item"
                    />

                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ════════════════════════════════════════════════════════
          FOUNDER STORY — Pinned Scroll Layout (Momentor Dark Theme)
      ════════════════════════════════════════════════════════ */}
        <section className="our_story_sec bg-darkBg text-white relative overflow-hidden w-full">
          <div className="story_wrapper w-full lg:h-screen relative lg:overflow-hidden flex flex-col justify-start lg:justify-center items-center pt-12 lg:pt-0 pb-12 lg:pb-0">
            <div className="middle_number relative lg:absolute lg:top-10 lg:left-1/2 lg:-translate-x-1/2 z-20 mb-8 lg:mb-0">
              <div className="number_chapter w-10 h-10 rounded-full bg-[#1c1c1c] border border-white/10 text-white flex items-center justify-center font-bold text-sm shrink-0">
                2
              </div>
            </div>

            {/* Title Watermark positioned absolutely in the background of story_wrapper */}
            <div className="our_headline relative lg:absolute w-full lg:h-full lg:top-0 lg:left-0 flex justify-between items-center px-[6%] lg:px-[4%] z-[1] pointer-events-none lg:overflow-hidden mb-10 lg:mb-0">
              <div className="our_left flex items-center">
                <h2 className="story_spec text-[48px] md:text-[64px] lg:text-[clamp(6rem,15vw,18rem)] font-figtree text-white font-medium leading-none whitespace-nowrap">Our</h2>
              </div>
              <div className="story_right flex items-center">
                <h2 className="story_spec text-[48px] md:text-[64px] lg:text-[clamp(6rem,15vw,18rem)] font-figtree text-white font-medium leading-none whitespace-nowrap">Story</h2>
              </div>
            </div>

            <div className="cards_story relative lg:absolute lg:top-0 lg:left-0 lg:right-0 mx-auto w-full max-w-[1200px] px-6 flex flex-col gap-6 lg:gap-[200px] pb-8 z-10">

              {/* Spacer at the top of cards list to allow watermark to show alone initially */}
              <div className="hidden lg:block w-full h-[60vh] pointer-events-none select-none"></div>

              {/* Card 1: Intro */}
              <div className="story_card is-1 group lg:self-start lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    Sulfikkar
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      “Born from a Breakdown. Built for a Generation.”
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      My name is Sulfikkar and Momentor didn’t begin as a business plan. It began as a realisation, a punch to the chest, during the darkest chapter of my life. I had reached a point where everything felt broken — my confidence, my direction, my purpose. I looked at myself and thought: <span className="text-primaryOrange font-semibold">“If someone had guided me at the right time… my story would have been different.”</span> That single thought changed everything.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img1)}
                      alt="Sulfikkar, Founder & CEO"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 2: The Fall */}
              <div className="story_card is-2 group lg:self-end lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    The Fall
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      The Fall That Opened My Eyes
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      While I was trying to rebuild my life, I started observing a painful truth in Kerala: <span className="text-primaryOrange font-semibold">Our youth aren’t failing because they lack talent. They’re failing because they lack guidance, exposure, and clarity.</span> They study hard and earn degrees, but they don’t understand careers, industries, skills, or opportunities. Schools teach subjects, colleges teach theory, but nobody teaches direction — and that is where everything goes wrong.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img2)}
                      alt="Reflective workspace representing critical thinking and search for answers"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 3: The Promise */}
              <div className="story_card is-3 group lg:self-start lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    The Promise
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      The Moment I Made a Promise
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      In that moment of clarity, I made myself a promise: <span className="text-primaryOrange font-semibold">“I will never let another young person feel as lost as I once did.”</span> And that promise became Momentor — not a company or an institution, but a mission to rewrite how Kerala’s youth discover careers, build skills, and prepare for the real world.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img3)}
                      alt="Writing down promise and goals in a notebook"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 4: The Movement */}
              <div className="story_card is-4 group lg:self-end lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    The Movement
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      The Birth of a Movement
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      Momentor was built on a bold idea: <span className="text-primaryOrange font-semibold">“Guidance should not be random. Guidance should meet the future.”</span> So we designed Momentor to be Kerala’s first education journalism platform, career intelligence ecosystem, industry-readiness training academy, and future-skills global exposure hub. Because young people don’t need motivation — they need information, direction, and mentors, not lecturers. Momentor became the voice that tells students what no one else tells them about industries, global opportunities, skills, and the future of work.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img4)}
                      alt="Creative team collaborating and brainstorming together"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 5: Revival */}
              <div className="story_card is-5 group lg:self-start lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    Revival
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      From Regret to Revival
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      People say mistakes ruin you. But my mistakes became my mission. Every struggle I went through, every wrong turn I took, and every door that closed on me built the foundation of Momentor. <span className="text-primaryOrange font-semibold">If guidance could save me then, I decided it will save someone else now.</span>
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img5)}
                      alt="Path leading forward into a clear sky representing revival"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 6: Purpose */}
              <div className="story_card is-6 group lg:self-end lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    Purpose
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      My Driving Force
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      People think mistakes end your story. But in my case, my mistakes became my mission. Every student I guide, every career we reshape, and every parent who says “thank you” reminds me why Momentor exists. <span className="text-primaryOrange font-semibold">I turned my regrets into a roadmap, my failures into a foundation, and my realisation into a revival</span> — not just for me, but for thousands of youth who deserve better.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img6)}
                      alt="Mentor teaching and guiding a student at a computer"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 7: Journalism */}
              <div className="story_card is-7 group lg:self-start lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    Journalism
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      Why Education Journalism?
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      <span className="text-primaryOrange font-semibold">We believe the gap is not in talent — the gap is in awareness.</span> Students are making career decisions with outdated information, which is why Momentor started reporting on which industries are rising, which skills are dying, what opportunities are global, and what employers actually want but students are missing. We became Kerala&apos;s first platform that speaks the truth about careers — not emotional, not sugar-coated — but real, researched, industry-backed intelligence.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img7)}
                      alt="Newspapers and digital reporting resources representing journalism"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

              {/* Card 8: The Vision */}
              <div className="story_card is-8 group lg:self-end lg:w-[44%] w-full max-w-none px-4 md:px-6 py-6 lg:p-8 bg-[#111111] border border-white/5 rounded-xl shadow-[0_10px_45px_rgba(0,0,0,0.2)] transition-all duration-500 ease-out hover:border-[#f04f35]/35 hover:shadow-[0_24px_60px_rgba(240,79,53,0.08),_0_0_40px_rgba(240,79,53,0.03)] hover:-translate-y-1 self-center">
                <div className="header_story flex justify-between items-center border-b border-white/10 pb-3 mb-5">
                  <div className="caption_story text-[15px] font-medium tracking-normal text-white/60 transition-colors duration-300 group-hover:text-[#f04f35]">
                    The Vision
                  </div>
                  <div className="dot_why w-1.5 h-1.5 rounded-full bg-white/20 transition-all duration-300 group-hover:bg-[#f04f35] group-hover:shadow-[0_0_10px_#f04f35]"></div>
                </div>
                <div className="wrapper_card_story flex flex-col gap-5">
                  <div className="content_txt_story">
                    <h3 className="title_card_story text-[24px] md:text-[28px] font-medium leading-tight text-white font-figtree tracking-tight mb-4">
                      A Vision for a New India
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-[1.2] text-white/60 font-figtree">
                      We didn&apos;t just want to show problems; we wanted to create solutions. So Momentor started building global internship pathways, future-skills academies, industry readiness bootcamps, career intelligence media, mentor communities, and youth transformation summits. <span className="text-primaryOrange font-semibold">We are not here to fit into the system; we are here to rebuild it.</span> Our dream is simple but powerful: an India where every young person knows who they are, what they want, and how to succeed anywhere in the world. We don&apos;t just prepare students for today — we prepare them for a future shaped by AI, globalisation, competition, and speed.
                    </p>
                  </div>
                  <div className="story_image_spec w-full aspect-[4/3] overflow-hidden rounded-xl relative bg-zinc-900">
                    <Image
                      src={getSrc(img8)}
                      alt="Glowing network connections representing a global future"
                      fill
                      className="image object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    />
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>




        {/* ════════════════════════════════════════════════════════
          WHY MOMENTOR — Philosophy / Grid Editorial
      ════════════════════════════════════════════════════════ */}
        <section className="layout_grid philosophy_sec about-reveal">
          <div className="wrapper_philosophy">
            <div className="left_flex phil_3">
              <div className="sticky_box_why non_sticky">
                <div>
                  <div className="number_chapter">
                    <div>3</div>
                  </div>
                </div>
                <div className="h2_gap">
                  <h2 className="h2">Why Momentor?</h2>
                </div>
              </div>
            </div>
            <div className="list_philosophy">
              <div className="w-dyn-list">
                <div role="list" className="w-dyn-items">

                  {/* Row 1 */}
                  <div role="listitem" className="philosophy_box w-dyn-item">
                    <div className="philosophy_wrapper">
                      <div className="heading_txt">
                        <div className="philosophy_txt text-[22px] md:text-[28px] tracking-tight">Industry-Driven Curriculum</div>
                      </div>
                      <div className="base_box_txt">
                        <div className="why_description w-full lg:max-w-[80%]">
                          Designed directly with employers, based on real workforce needs to prepare you for the actual job market. We don&apos;t teach outdated theory our curriculum evolves with the industry, ensuring every skill you learn has immediate, real-world application.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div role="listitem" className="philosophy_box w-dyn-item">
                    <div className="philosophy_wrapper">
                      <div className="heading_txt">
                        <div className="philosophy_txt text-[22px] md:text-[28px] tracking-tight">Mentorship That Matters</div>
                      </div>
                      <div className="base_box_txt">
                        <div className="why_description w-full lg:max-w-[80%]">
                          We don&apos;t believe in dry classroom lectures. We mentor, guide, support, and transform your mindset to succeed. Every student is paired with real industry professionals who care about their growth — not just their grades.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div role="listitem" className="philosophy_box w-dyn-item">
                    <div className="philosophy_wrapper">
                      <div className="heading_txt">
                        <div className="philosophy_txt text-[22px] md:text-[28px] tracking-tight">Real Opportunities</div>
                      </div>
                      <div className="base_box_txt">
                        <div className="why_description w-full lg:max-w-[80%]">
                          Direct pathways to global internship programs in Vietnam &amp; Dubai, hands-on exposure, and career bootcamps. We connect you to opportunities that most platforms only talk about we actually deliver them.
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div role="listitem" className="philosophy_box w-dyn-item">
                    <div className="philosophy_wrapper">
                      <div className="heading_txt">
                        <div className="philosophy_txt text-[22px] md:text-[28px] tracking-tight">Training for the Future</div>
                      </div>
                      <div className="base_box_txt">
                        <div className="why_description w-full lg:max-w-[80%]">
                          Master crucial future skills: AI literacy, international communication etiquette, business development, and workplace behavior. When we focus on how systems interact, data turns into insight, and insight into transformation.
                        </div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>
          </div>
        </section>


        {/* ════════════════════════════════════════════════════════
          SECTION 4: EDUCATION JOURNALISM CAROUSEL
      ════════════════════════════════════════════════════════ */}
        <section className="pt-24 md:pt-32 about-reveal bg-[#050505] overflow-hidden border-t border-white/5">

          {/* Section Header & Carousel */}
          <div className="layout-grid">
            <div className="flex justify-center mb-6">
              <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center font-bold text-lg shadow-[0_2px_8px_rgba(255,255,255,0.15)]">
                4
              </div>
            </div>

            <h2 className="text-center text-4xl md:text-[3.5rem] lg:text-[4.5rem] font-normal tracking-tight text-white owners-heading leading-none mb-20">
              Our mentorship approach
            </h2>


            {/* Carousel Container */}
            <div
              ref={journalSliderRef}
              className="flex gap-6 md:gap-8 overflow-x-auto pb-8 no-scrollbar snap-x snap-mandatory scroll-smooth"
            >
              {/* Card 1 */}
              <WhyCard
                caption="Education journalism"
                title="Education Journalism"
                description="We investigate and expose the truth about industries, courses, and career paths to provide students with unbiased, actionable insights."
                bullets={['Awareness', 'Industry Truth', 'Global mentorship']}
                className="shrink-0 w-[85vw] md:w-[78vw]  max-w-[620px] min-h-[340px] snap-start"
              />

              {/* Card 2 */}
              <WhyCard
                caption="Future-skills"
                title="Future-Skills Training"
                description="Bridging the employability gap by training youth in communication, mindset, and practical skills required for global excellence."
                bullets={['Skill Mastery', 'Employability']}
                className="shrink-0 w-[85vw]  md:w-[78vw] max-w-[620px] min-h-[340px] snap-start"
              />

              {/* Card 3 */}
              <WhyCard
                caption="Mentorship"
                title="Expert Mentorship"
                description="Personalized guidance from experienced mentors across various industries."
                bullets={['One-on-One Mentorship', 'Industry Professionals', 'Actionable Roadmaps']}
                className="shrink-0 w-[85vw] md:w-[78vw] max-w-[620px] min-h-[340px] snap-start"
              />

              {/* Card 4 */}
              <WhyCard
                caption="Integrity"
                title="Journalistic Integrity"
                description="Reliable career information built on research, transparency, and trust."
                bullets={['Research-Backed', 'Transparency First', 'Unbiased Verification']}
                className="shrink-0 w-[85vw] sm:w-[65vw] md:w-[78vw] max-w-[620px] min-h-[340px] snap-start"
              />

              {/* Card 5 */}
              <WhyCard
                caption="Acceleration"
                title="Skill Acceleration"
                description="Fast-track your personal and professional growth with focused training."
                bullets={['Fast-Track Development', 'Practical Skillsets', 'Employability Focus']}
                className="shrink-0 w-[85vw] sm:w-[65vw] md:w-[78vw] max-w-[620px] min-h-[340px] snap-start"
              />

              {/* Card 6 */}
              <WhyCard
                caption="Discovery"
                title="Free Discovery Session"
                description="Start your journey with a no-obligation call to discover your potential."
                bullets={['No Obligation', 'Direct Consultation', 'Actionable Feedback']}
                className="shrink-0 w-[85vw] sm:w-[65vw] md:w-[78vw] max-w-[620px] min-h-[340px] snap-start"
              />
            </div>

            {/* Carousel Navigation Buttons */}
            <div className="flex justify-end gap-4 mt-8">
              <button
                onClick={() => scrollJournal("left")}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300 cursor-pointer"
                aria-label="Previous Slide"
              >
                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={() => scrollJournal("right")}
                className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:border-white/30 hover:bg-white/5 transition-all duration-300 cursor-pointer"
                aria-label="Next Slide"
              >
                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

        </section>


        {/* ════════════════════════════════════════════════════════
          LEADERSHIP TEAM — (Ref section 5)
      ════════════════════════════════════════════════════════ */}
        <section className="pt-24 md:pt-32 border-t border-white/5 about-reveal" id="team">
          <div className="layout-grid">
            <div className="mb-24 text-center">

              <h2 className="text-5xl md:text-8xl owners-heading">The Minds Behind</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 md:gap-x-8 md:gap-y-16">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="group relative space-y-5 md:space-y-6 cursor-pointer pb-5 md:pb-8">
                  <div className="relative aspect-2/2 md:aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5">
                    <Image src={getSrc(member.img)} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] ease-out group-hover:scale-105" />
                  </div>

                  <div className="space-y-0.5md:space-y-1">
                    <h3 className="text-xl font-medium font-bold text-white owners-heading ">
                      {member.name}
                    </h3>
                    <p className="text-[18px] text-gray-300 font-semibold ">
                      {member.role}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>




        <TestimonialsMarquee category={testimonialCategory} />
        <JoinCTA />


      </div>
    </div>
  );
}
