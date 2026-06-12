"use client";
import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import BtnPill from "../../../components/BtnPill";
import BtnText from "../../../components/BtnText";
import JoinCTA from "../../../components/JoinCTA";
import FaqSection from "../../../components/FaqSection";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AcademyPage() {
  const [layoutMode, setLayoutMode] = useState("editorial"); // "editorial" or "list"
  const containerRef = useRef(null);

  useEffect(() => {
    let ctx = gsap.context(() => {
      // 3D Timeline Stacking Cards Animation
      if (layoutMode === "editorial") {
        const cardWrappers = gsap.utils.toArray(".card-wrapper:not(.hero-card-stack)");
        const innerCards = gsap.utils.toArray(".course_card_inner");
        const totalCards = cardWrappers.length;
        if (totalCards === 0) return;

        // Set initial positions and z-index offsets (higher index gets lower z-index so Card 1 starts on top)
        gsap.set(cardWrappers, {
          y: 0,
          scale: 1,
          opacity: 1,
          transformOrigin: "center top",
          zIndex: (index) => totalCards - index,
        });

        // Set initial border radius and filter of inner cards for edge-to-edge full viewport
        gsap.set(innerCards, {
          borderRadius: "0px",
          filter: "blur(0px) brightness(1)",
        });

        // Position all cards off-screen at the bottom to animate sequentially
        // Card 1 (index 0) peeks 120px into the viewport. Other cards start completely off-screen.
        gsap.set(cardWrappers, {
          y: (index) => index === 0 ? window.innerHeight - 120 : window.innerHeight,
        });

        // Main timeline for animation and pinning
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: ".trigger-section",
            start: "top top",
            end: () => `+=${window.innerHeight * (totalCards - 1)}`, // Scroll duration calibrated to total module steps
            scrub: 1,
            pin: true,
            invalidateOnRefresh: true,
          }
        });

        // Map Range converts depth indices to visually consistent target scales, opacity, blur and dim levels
        const scaleMap = gsap.utils.mapRange(1, totalCards - 1, 0.95, 0.82);
        const opacityMap = gsap.utils.mapRange(1, totalCards - 1, 0.6, 0.2);
        const blurMap = gsap.utils.mapRange(1, totalCards - 1, 2, 6);
        const brightnessMap = gsap.utils.mapRange(1, totalCards - 1, 0.85, 0.55);

        // Build the sequential card stack timeline
        for (let i = 0; i < totalCards; i++) {
          const label = `step_${i}`;
          tl.addLabel(label);

          // Set zIndex immediately at the start of the step so the card slides in above (on top of) the current card, not below
          tl.set(cardWrappers[i], { zIndex: totalCards + i + 1 }, label);

          // Card i slides up to cover the active deck area
          tl.to(cardWrappers[i], {
            y: 0,
            duration: 1,
          }, label);

          // Simultaneously scale down, fade out, blur, and dim all previous cards j under the stack
          for (let j = 0; j < i; j++) {
            const depth = i - j;
            const targetScale = scaleMap(depth);
            const targetOpacity = opacityMap(depth);
            const targetBlur = blurMap(depth);
            const targetBrightness = brightnessMap(depth);

            tl.to(cardWrappers[j], {
              scale: targetScale,
              opacity: targetOpacity,
              duration: 1,
            }, label);

            tl.to(innerCards[j], {
              borderRadius: "24px",
              filter: `blur(${targetBlur}px) brightness(${targetBrightness})`,
              duration: 1,
            }, label);
          }
        }
      }
    }, containerRef);

    return () => ctx.revert();
  }, [layoutMode]);

  const programsData = [
    {
      isProgram: true,
      program: "GSRP",
      title: "Global Student Readiness Program (GSRP)",
      heading: "Global Student Readiness Program (GSRP)",
      overview: "Designed to equip students with professional discipline, ethical global standards, and adaptability for global careers.",
      image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1600&auto=format&fit=crop&q=80",
      format: "Program Track",
      units: "4 Modules",
      flow: [
        "Academic Integrity & Standards",
        "Cultural Intelligence & Adaptation",
        "Time Management & Self-Discipline",
        "Effective Communication"
      ],
      link: "/contact?program=Global Student Readiness Program (GSRP)"
    },
    {
      isProgram: true,
      program: "GCRP",
      title: "Global Career Readiness Program (GCRP)",
      heading: "Global Career Readiness Program (GCRP)",
      overview: "Focused on professional competence, resume building, and long-term career success in the global job market.",
      image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=1600&auto=format&fit=crop&q=80",
      format: "Program Track",
      units: "4 Modules",
      flow: [
        "Global Resume & Cover Letter Building",
        "Interview Mastery & Personal Branding",
        "Networking Strategies",
        "Workplace Ethics & Professionalism"
      ],
      link: "/contact?program=Global Career Readiness Program (GCRP)"
    },
    {
      isProgram: true,
      program: "GHRT",
      title: "Global Hospitality & Readiness Training (GHRT)",
      heading: "Global Hospitality & Readiness Training (GHRT)",
      overview: "Develop industry-ready skills for international hospitality and retail careers through professional communication, customer service excellence, sales training, and real-world global workplace exposure.",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1600&auto=format&fit=crop&q=80",
      format: "Program Track",
      units: "4 Modules",
      flow: [
        "Customer Service Excellence",
        "Professional Communication",
        "Sales & Retail Techniques",
        "Personality Development & Grooming"
      ],
      link: "/contact?program=Global Hospitality & Readiness Training (GHRT)"
    }
  ];

  const academyFaqs = [
    {
      question: "What is the difference between GSRP, GCRP, and GHRT?",
      answer: "GSRP (Global Student Readiness Program) prepares students for global academic integrity and cultural adaptation. GCRP (Global Career Readiness Program) focuses on career mapping, resume building, and branding. GHRT (Global Hospitality & Readiness Training) is specifically tailored for international hospitality and service sector careers."
    },
    {
      question: "Who are these academy programs designed for?",
      answer: "These courses are designed for ambitious students, graduates, and young professionals aiming to secure international career paths, adapt to multicultural workplaces, or transition to global academic environments."
    },
    {
      question: "How long does it take to complete a program track?",
      answer: "Each program consists of 4 focused modules. The tracks are self-paced but typically completed within 8 to 12 weeks of structured learning and mentor feedback."
    },
    {
      question: "Will I receive a credential upon completion?",
      answer: "Yes, graduates who successfully complete all modules and coursework receive the certified Momentor Academy Global Readiness credential to showcase on their resumes and LinkedIn profiles."
    },
    {
      question: "How can I apply or enroll in the academy?",
      answer: "You can click on the 'Contact Us' button to fill out the application form. Our advisors will schedule a strategy session to assess your eligibility and guide you through enrollment."
    }
  ];

  return (
    <main
      ref={containerRef}
      className={`font-figtree selection:bg-[#F04F35] selection:text-white min-h-screen flex flex-col relative overflow-x-hidden transition-colors duration-500 ${layoutMode === "editorial" ? "bg-black text-white" : "bg-[#f4f4f4] text-black"
        }`}
    >


      {/* View Mode Toggle Switch floating at the bottom center of the viewport */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-[9999]">
        <div className="view_op">
          <div className="flex bg-[#111111]/80 backdrop-blur-md border border-white/5 rounded-full p-[5px] shadow-2xl">
            <button
              onClick={() => setLayoutMode("editorial")}
              className={`flex items-center gap-2 py-2 px-[18px] rounded-full cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] text-[11px] uppercase tracking-wider font-semibold border-none ${layoutMode === "editorial" ? "bg-[#F04F35] text-white" : "bg-transparent text-white/50 hover:text-white/85"
                }`}
            >
              <div className="flex items-center justify-center">
                <div className="w-2 h-2 bg-current rounded-[1px]"></div>
              </div>
              <div className="view_text">Editorial</div>
            </button>
            <button
              onClick={() => setLayoutMode("list")}
              className={`flex items-center gap-2 py-2 px-[18px] rounded-full cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.25,1,0.5,1)] text-[11px] uppercase tracking-wider font-semibold border-none ${layoutMode === "list" ? "bg-[#F04F35] text-white" : "bg-transparent text-white/50 hover:text-white/85"
                }`}
            >
              <div className="flex items-center justify-center gap-[2px]">
                <div className="w-1 h-1 bg-current rounded-[1px]"></div>
                <div className="w-1 h-1 bg-current rounded-[1px]"></div>
              </div>
              <div className="view_text">List</div>
            </button>
          </div>
        </div>
      </div>

      {/* Scrollable content container containing the layout modes */}
      <div className="relative z-10 w-full bg-black">
        {/* Conditional Layout Rendering */}
        {layoutMode === "editorial" ? (
          <div className="trigger-section w-full h-screen relative overflow-hidden bg-black flex items-center justify-center">
            <div className="card-container relative w-screen h-screen [perspective:1200px] flex items-center justify-center [will-change:transform]">

              {/* Card 0: Hero Card */}
              <div className="hero-card-stack absolute top-0 left-0 w-full h-full flex items-center justify-center [will-change:transform] origin-top [will-change:transform,filter]">
                <div className="course_card_inner w-full h-[80%] bg-[#050505] border border-white/5 rounded-none overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between origin-top [will-change:transform,filter]">
                  <div className="course_content editorial_ver relative z-10 w-full h-full flex flex-col justify-between p-[4.5rem_1.25rem_2rem_1.25rem] md:p-20 md:px-[5%] bg-gradient-to-b from-black/30 to-black/85">
                    {/* Top line tag spacer */}
                    <div></div>

                    {/* Mid Title & Description layout matching reference image */}
                    <div className="headline_course editorial_ver flex flex-col gap-6 mt-4 max-w-6xl">

                      <h1 className="course_heading wh text-5xl md:text-[7.5rem] leading-[1.0]  tracking-tight text-white">
                        Comprehensive <br className="hidden md:block" /> Global Readiness
                      </h1>
                      <p className="text-zinc-400 text-sm md:text-lg font-white  max-w-2xl mt-4 pl-6">
                        Our specialized courses GSRP, GCRP, and GHRT are designed to equip youth with professional competence and global workplace skills for international success.
                      </p>
                    </div>

                    
                    <div></div>
                  </div>
                </div>
              </div>

              {/* Cards 1-15: Program and Module Cards */}
              {programsData.map((prog, idx) => (
                <div
                  key={idx}
                  className="card-wrapper w-dyn-item absolute top-0 left-0 w-full h-full flex items-center justify-center [will-change:transform]"
                >
                  <div className="course_card_inner w-full h-full bg-[#050505] border border-white/5 rounded-none overflow-hidden relative shadow-[0_30px_60px_rgba(0,0,0,0.9)] flex flex-col justify-between origin-top [will-change:transform,filter]">
                    <div className="course_content editorial_ver relative z-10 w-full h-full flex flex-col justify-between p-[4.5rem_1.25rem_2rem_1.25rem] md:p-20 md:px-[5%] bg-gradient-to-b from-black/30 to-black/85">
                      {/* Top line tag */}
                      <div className="top_course editorial_ver">
                        <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 py-1.5 px-3.5 rounded-lg font-inter text-[10px] uppercase tracking-wider text-white/60 w-fit">
                          <div className="b_txt text-[#F04F35] font-bold">{prog.program}</div>
                          <div className="b_txt">{prog.isProgram ? "Overview" : `Module ${prog.num}`}</div>
                        </div>
                      </div>

                      {/* Mid Title & explore button */}
                      <div className="headline_course editorial_ver flex flex-col gap-6 mt-4">
                        <h2 className="course_heading wh text-3xl md:text-[clamp(2.2rem,5.2vw,4.2rem)] font-extrabold tracking-tight text-white leading-[1.1]">{prog.title}</h2>
                        <div>
                          <BtnPill
                            href={prog.isProgram ? prog.link : "/contact"}
                            text={prog.isProgram ? "View Program" : "Explore More"}
                            variant="dark"
                          />
                        </div>
                      </div>

                      {/* Bottom layout detail columns */}
                      <div className="flex_editorial grid grid-cols-1 gap-5 pt-4 md:grid-cols-[1.2fr_0.8fr_1fr] md:gap-16 md:pt-8 w-full">
                        {/* Col 1: Overview */}
                        <div className="overview_box editorial_ver">
                          <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 mb-1 md:mb-3">Overview</div>
                          <div className="overview_text editorial_size text-xs leading-relaxed md:text-md text-white/70 font-light">
                            {prog.overview}
                          </div>
                        </div>

                        {/* Col 2: Info form details */}
                        <div className="right_flex_editorial">
                          <div className="list_additional_info flex gap-2 justify-between flex-row md:flex-col md:gap-4">
                            <div className="flex flex-col border-none pb-0 md:border-b md:border-white/5 md:pb-2">
                              <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 mb-1 md:mb-3">Format</div>
                              <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 wh text-white text-[14px]">
                                {prog.format}
                              </div>
                            </div>
                            <div className="flex flex-col border-none pb-0 md:border-b md:border-white/5 md:pb-2">
                              <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 mb-1 md:mb-3">Unit</div>
                              <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 wh text-white text-[14px]">
                                {prog.units}
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Col 3: Recommended bullet points or Program Flow */}
                        {prog.isProgram ? (
                          <div className="whats_include editorial_ver hidden md:block">
                            <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 mb-1 md:mb-3">
                              Program Flow
                            </div>
                            <div className="flex flex-col gap-1 items-start w-full">
                              {prog.flow.map((item, fIdx) => (
                                <React.Fragment key={fIdx}>
                                  <div className="text-[11px] font-semibold text-white/90 py-1.5 px-3 bg-white/5 border border-white/10 rounded-lg w-full text-center">
                                    {item}
                                  </div>
                                  {fIdx < prog.flow.length - 1 && (
                                    <div className="text-[#F04F35] text-[10px] w-full text-center font-bold my-0.5">
                                      ▼
                                    </div>
                                  )}
                                </React.Fragment>
                              ))}
                            </div>
                          </div>
                        ) : (
                          <div className="whats_include editorial_ver hidden md:block">
                            <div className="font-inter text-[10px] uppercase tracking-widest font-semibold text-white/45 mb-1 md:mb-3">
                              Recommended for
                            </div>
                            <ul role="list" className="list_course editorial_ver flex flex-col gap-2 list-none p-0 m-0">
                              {prog.recommended.map((item, rIdx) => (
                                <li key={rIdx} className="flex items-center gap-2">
                                  <span className="text-[#F04F35] font-bold text-sm">•</span>
                                  <div className="overview_text text-xs leading-relaxed md:text-sm text-white/70 font-light">{item}</div>
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Parallax Background Cover Image */}
                    <div className="course_image editorial_cover absolute inset-0 w-full h-full z-0 overflow-hidden">
                      <img src={prog.image} loading="lazy" alt={prog.title} className="absolute top-[-10%] left-0 w-full h-[120%] object-cover [will-change:transform]" />
                    </div>
                  </div>
                </div>
              ))}

            </div>
          </div>
        ) : (
          <div className="courses_cms list_version w-full min-h-screen py-24 md:py-32 bg-[#f4f4f4]">
            <div className="layout-grid flex flex-col gap-12 md:gap-16">


              {/* List Cards mapping */}
              <div className="flex flex-col gap-8 w-full">
                {programsData.map((prog, idx) => (
                  <div key={idx} className="course_card list_ver w-dyn-item">
                    <div className="course_image list_ver_specific">
                      <img
                        src={prog.image}
                        alt={prog.title}
                        loading="lazy"
                        className="image"
                        style={{
                          willChange: "transform",
                        }}
                      />
                    </div>
                    <div className="course_card_info">
                      <div>
                        <div className="headline_course list_ver">
                          <div className="top_course list_ver">
                            <div className="b_txt highlight">{prog.isProgram ? "Program Track" : "Module"}</div>
                            <div className="b_txt">•</div>
                            <div className="b_txt">{prog.units}</div>
                          </div>
                          <h3 className="course_heading list_ver">{prog.title}</h3>
                        </div>
                        <p className="overview_text list_ver_desc mt-4">{prog.overview}</p>

                        <div className="flex_editorial list_ver mt-6">
                          <div className="right_flex_editorial">
                            <div className="list_additional_info font-light">
                              <div className="info_item">
                                <span className="info_label">Format</span>
                                <span className="info_value">{prog.format}</span>
                              </div>
                              <div className="info_item">
                                <span className="info_label">Units</span>
                                <span className="info_value">{prog.units}</span>
                              </div>
                            </div>
                          </div>

                          <div className="whats_include list_ver">
                            <div className="title_whats_include">
                              {prog.isProgram ? "Program Flow:" : "Recommended for:"}
                            </div>
                            <ul role="list" className="list_course list_ver_items">
                              {(prog.isProgram ? prog.flow : prog.recommended).map((item, rIdx) => (
                                <li key={rIdx}>{item}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>

                      <Link href={prog.isProgram ? prog.link : "/contact"} className="btn_text list_ver w-inline-block">
                        <div className="text-block">Explore More</div>
                        <img
                          src="https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/69106093ca2a048a1c9704e6_arrow-right.svg"
                          loading="lazy"
                          alt=""
                          className="image-25"
                        />
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* FAQ ACCORDION SECTION */}
        <FaqSection
          faqsList={academyFaqs}
          theme={layoutMode === "editorial" ? "dark" : "light"}
        />

        <JoinCTA />

      </div>
    </main>
  );
}
