"use client";
import React, { useRef, useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "next/link";

gsap.registerPlugin(ScrollTrigger);

const coursesData = [
  {
    title: "Civic Senses",
    units: 12,
    img: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=800",
    description:
      "Cultivate strong social consciousness, ethical citizenship practices, community models, and the vital skills to drive deep, lasting civic impact.",
  },
  {
    title: "Supplements",
    units: 11,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e26a55b58e030615279c_Screenshot%202025-11-13%20at%208.36.50%E2%80%AFam-min.avif",
    description:
      "Build safe, effective supplement plans by matching deficiencies and symptoms to evidence‑based bioavailable nutrients, co-factors and timing.",
  },
  {
    title: "Lifestyle Factors",
    units: 10,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/694213f4ae148cd47040228b_lifestyle-factors.avif",
    description:
      "Master the foundational prerequisites that underpin health, teaching you how to assess, prioritise, and implement low-cost, non-invasive habits that compound results over time.",
  },
  {
    title: "Program Design",
    units: 10,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6939bf301963600a4e5dbbe3_program%20design-min.avif",
    description:
      "Learn to build periodised, goal-driven nutrition programs that predict and prevent plateaus, due to integrating physiology, recovery, and psychology, delivering measurable client results every time.",
  },
  {
    title: "Advanced Blood Work",
    units: 134,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a1a8450242d8369c682e_15-min.avif",
    description:
      "Learn to analyse complex blood panels using functional ranges, pattern recognition, and clinical reasoning, equipping you to identify root causes that standard interpretations often miss.",
  },
  {
    title: "Autoimmunity",
    units: 26,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a1d56500147d041a9a80_2-min.avif",
    description:
      "Develop a structured framework to identify triggers, immune dysregulation, and inflammatory patterns, allowing you to build personalised, remission-focused strategies for autoimmune clients.",
  },
  {
    title: "Women’s Health",
    units: 63,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6939bf214569ea47e3ee86ef_womens%20health-min.avif",
    description:
      "Map the menstrual-to-menopause continuum and translate symptoms, cycle data, and foundational labs into nutrition-first plans with targeted protocols.",
  },
  {
    title: "Advanced Gut Health",
    units: 44,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a23890ad3863d96d19b1_4-min%20(1).avif",
    description:
      "Develop a systems-based approach to gut dysfunction, interpreting digestive health using a top-down analysis to restore nutrient absorption, microbial health and barrier integrity.",
  },
  {
    title: "Mould & Mycotoxins",
    units: 23,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a25af33f5530dc960a70_2-min.avif",
    description:
      "Detecting and managing biotoxin exposure and mould illness, understanding its multi-system impacts and designing detoxification and environmental recovery protocols.",
  },
  {
    title: "Stress & Cortisol",
    units: 79,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a26f89a71e853f6d5d4b_10-min.avif",
    description:
      "Identifying physiological and psychological stress patterns, that impact all healing processes of the body, allowing you to rebalance cortisol rhythms, nervous system tone, and recovery capacity.",
  },
  {
    title: "Men’s Health",
    units: 46,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a2905678e8395065439f_7-min.avif",
    description:
      "Learn to optimise male hormone health, energy, and performance, addressing key drivers such as testosterone decline, metabolic resistance, and modern stress exposure.",
  },
  {
    title: "Thyroid",
    units: 24,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6918a2d1ee8aac6905982be7_8-min.avif",
    description:
      "Distinguish low vs. high thyroid function patterns, conversion issues, and autoimmune drivers that impact energy, hormones, fertility and metabolic networks.",
  },
  {
    title: "Organic Acids (OAT)",
    units: 11,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/69189ee6aad09a9305ca2357_1-min-1.avif",
    description:
      "Interpret organic acid profiles, linking mitochondrial, microbial, neurological and detoxification pathways to tailor interventions for fatigue, cognition, and gut health.",
  },
  {
    title: "Visual Biofeedback Markers",
    units: 7,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/69189f0404ac0e9a5a48061e_16-min.avif",
    description:
      "Systematically assess skin, nails, eyes, nose, mouth, tongue, and hair to spot patterns of deficiencies, toxicities, and dysfunctions, then translate findings into targeted next steps, whilst also providing the ability to track change over time.",
  },
  {
    title: "Mental Health",
    units: 49,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/69189f1defdae6dd7474a918_11-min.avif",
    description:
      "Develop the ability to identify and address the biochemical, nutritional, and lifestyle roots of stress, anxiety, depression, and burnout, helping clients restore emotional stability and cognitive clarity.",
  },
  {
    title: "Sleep",
    units: 22,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/69189f3af61847a5afbe1c5f_13-min.avif",
    description:
      "Gain the tools to uncover the physiological and behavioural causes of poor sleep, enabling you to rebuild circadian rhythm, hormone balance, and deep restorative rest for clients.",
  },
  {
    title: "Lyme and Co-Infections",
    units: 14,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925de4ded2e7902a4ec1e32_Screenshot%202025-11-13%20at%208.45.16%E2%80%AFam-min.avif",
    description:
      "Understand how to recognise chronic Lyme and co-infection patterns to manage stealth pathogens, immune dysfunction, and post-infectious fatigue through phase-based plans that disrupt biofilm and apply targeted microbials.",
  },
  {
    title: "Conditions",
    units: 6,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6939bf135ecc69330c9d5626_conditions-min.avif",
    description:
      "Manage common metabolic, GI, hormonal, inflammatory, and fatigue conditions without guesswork and know when to escalate testing or refer.",
  },
  {
    title: "Energy Balance",
    units: 6,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925df7dc3d051c27a2343b4_Screenshot%202025-11-13%20at%208.51.50%E2%80%AFam-min.avif",
    description:
      "Build precise calorie and macro targets with sustainable nutritional strategies to ensure continued fat loss or hypertrophy by offsetting metabolic-adaptation and working around psychology.",
  },
  {
    title: "Fat-Soluble Vitamins",
    units: 4,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925dfd43d4303a86b586e98_Screenshot%202025-11-13%20at%208.36.16%E2%80%AFam-min.avif",
    description:
      "Learn how to interpret and correct imbalances in vitamins A, D, E, and K to enhance hormonal, immune, and metabolic function through food and targeted supplementation.",
  },
  {
    title: "Water-Soluble Vitamins",
    units: 10,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e031a9b3887d566c05cc_Screenshot%202025-11-13%20at%208.35.47%E2%80%AFam-min.avif",
    description:
      "Identify deficiency patterns in B-complex and vitamin C pathways, optimising energy production, stress resilience, and methylation.",
  },
  {
    title: "Minerals",
    units: 11,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6939bf3d5e2fe07c77cc4f01_minerals-min.avif",
    description:
      "Understand the synergistic and antagonistic relationships between key minerals, while checking interactions with medications and essential cofactors.",
  },
  {
    title: "Plant-Based Diets",
    units: 13,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e10c527a97c7a16eb491_randy-fath-ZaLUzigr0mc-unsplash.avif",
    description:
      "Design a complete plant-based nutrition plan that meets protein needs via smart food pairing, while preventing common nutritional gaps and managing anti-nutrients.",
  },
  {
    title: "Carnivore Diets",
    units: 16,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e153cf3ae362366486a7_cristi-caval-3pCrvi2JH-M-unsplash.avif",
    description:
      "Understand the mechanisms, benefits, and risks of carnivore protocols, enabling you to identify when and how to apply them therapeutically, without compromising long-term health.",
  },
  {
    title: "Flexible Diets",
    units: 7,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e19740519ce8c8bef564_jan-sedivy-3HE3B4r-A08-unsplash.avif",
    description:
      "Master how to structure personalised nutrition plans that achieve consistency without rigidity, blending scientific precision with behavioural flexibility for sustainable client outcomes.",
  },
  {
    title: "Ketogenic Diets",
    units: 15,
    img: "https://cdn.prod.website-files.com/69067b98a6134b9d94c59662/6925e1d2f8130555edf6adbd_jen-dries-daOWrzJqWuU-unsplash.avif",
    description:
      "Develop the skill to strategically implement and troubleshoot ketogenic approaches for metabolic, neurological, and body composition goals, based on biochemical individuality.",
  },
];

export default function CoursesSlider() {
  const sliderRef = useRef(null);
  const sectionRef = useRef(null);
  const pinContainerRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [displayedUnits, setDisplayedUnits] = useState(coursesData[0].units);

  // Smooth real-time digital badge count-up animation on index swap
  useEffect(() => {
    const targetUnits = coursesData[activeIndex].units;
    const countObj = { val: displayedUnits };
    gsap.to(countObj, {
      val: targetUnits,
      duration: 0.5,
      ease: "power2.out",
      roundProps: "val",
      onUpdate: () => {
        setDisplayedUnits(countObj.val);
      },
    });
  }, [activeIndex]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const slider = sliderRef.current;
      const section = sectionRef.current;
      const pinContainer = pinContainerRef.current;
      if (!slider || !section || !pinContainer) return;

      gsap.to(slider, {
        x: () => -(slider.scrollWidth - slider.clientWidth),
        ease: "none",
        scrollTrigger: {
          trigger: section,
          pin: pinContainer, // Bulletproof unmount: pin the inner container instead of root node
          scrub: 1,
          start: "top 12%",
          end: () => `+=${slider.scrollWidth - slider.clientWidth}`,
          invalidateOnRefresh: true,
          onUpdate: () => {
            // HIGH-PRECISION CARD ALIGNMENT DETECTION
            const cards = slider.querySelectorAll(".slide_item");
            const containerRect = slider.getBoundingClientRect();
            const centerX = containerRect.left + containerRect.width / 2;

            let closestIndex = 0;
            let minDistance = Infinity;

            cards.forEach((card, idx) => {
              const rect = card.getBoundingClientRect();
              const cardCenterX = rect.left + rect.width / 2;
              const distance = Math.abs(cardCenterX - centerX);
              if (distance < minDistance) {
                minDistance = distance;
                closestIndex = idx;
              }
            });

            setActiveIndex(closestIndex);
          },
        },
      });
    });

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="more"
      className="courses bg-[#050505] text-white font-figtree border-t border-b border-white/5 relative overflow-hidden"
    >
      {/* Bulletproof inner pin wrapper */}
      <div
        ref={pinContainerRef}
        className="pin-container w-full h-full relative"
      >
        {/* Premium Exact Design Overrides Matching instituteofhealth.com */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
          .courses {
            padding: 8rem 0;
          }
          .wrapper_slider {
            max-width: 1280px;
            margin: 0 auto;
            padding: 0 2rem;
            margin-bottom: 5rem;
          }
          .headline {
            display: flex;
            flex-direction: column;
            gap: 2rem;
          }
          @media (min-width: 1024px) {
            .headline {
              flex-direction: row;
              justify-content: space-between;
              align-items: flex-end;
            }
          }
          .h2.spec_hero {
            font-size: 2.2rem;
            line-height: 1.15;
            font-weight: 400;
            letter-spacing: -0.03em;
            color: #ffffff;
          }
          @media (min-width: 768px) {
            .h2.spec_hero {
              font-size: 2.8rem;
            }
          }
          @media (min-width: 1024px) {
            .h2.spec_hero {
              font-size: 3.2rem;
              max-width: 800px;
            }
          }
          .button_container {
            flex-shrink: 0;
          }
          .button_general {
            display: flex;
            align-items: center;
            justify-content: space-between;
            background: #0d0d0d;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 6px;
            padding: 1.25rem 1.5rem;
            min-width: 180px;
            transition: all 0.3s cubic-bezier(0.22, 1, 0.36, 1);
            cursor: pointer;
            text-decoration: none;
          }
          .button_general:hover {
            background: #141414;
            border-color: #FF6000;
          }
          .g_button_txt {
            font-family: 'Inter', sans-serif;
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 600;
            color: rgba(255,255,255,0.6);
            transition: color 0.3s;
          }
          .button_general:hover .g_button_txt {
            color: #ffffff;
          }
          .arrow_button {
            font-size: 14px;
            color: rgba(255,255,255,0.4);
            transition: all 0.3s;
            line-height: 1;
          }
          .button_general:hover .arrow_button {
            color: #FF6000;
            transform: translate(2px, 2px);
          }
          
          .slider_wrap {
            position: relative;
            width: 100%;
            padding-top: 5rem;
          }

          /* Fixed Centered Seminar Header matching reference image layout */
          .seminar-header {
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            top: 0;
            z-index: 100;
            background: #111111;
            border: 1px solid rgba(255,255,255,0.1);
            border-radius: 9999px;
            padding: 0.5rem 1.5rem;
            display: flex;
            align-items: center;
            gap: 1.5rem;
            justify-content: space-between;
            font-family: 'Inter', sans-serif;
            font-size: 12px;
            pointer-events: none;
            box-shadow: 0 4px 20px rgba(0,0,0,0.5);
            transition: all 0.3s ease-out;
          }
          .seminar-header div:first-child {
            color: rgba(255,255,255,0.6);
          }
          .seminar-count {
            display: flex;
            align-items: center;
            gap: 0.25rem;
          }
          .seminar-count__value {
            font-weight: 700;
            color: #FF6000;
          }
          .seminar-count__suffix {
            color: rgba(255,255,255,0.4);
          }

          .scroll_gallery {
            display: flex;
            gap: 2.5rem;
            padding: 0 10vw;
            will-change: transform;
          }
          
          /* Slide Item Layout with subtle 3D vertical translation on active */
          .slide_item {
            position: relative;
            width: 75vw;
            flex-shrink: 0;
            transform: translateY(0);
            transition: transform 0.6s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.6s;
          }
          @media (min-width: 768px) {
            .slide_item {
              width: 38vw;
            }
          }
          @media (min-width: 1024px) {
            .slide_item {
              width: 25vw;
            }
          }
          
          /* Elevate active card vertically exactly like screenshot design */
          .slide_item.is-active {
            transform: translateY(-16px);
          }

          .course_ll {
            display: flex;
            flex-direction: column;
            gap: 1.5rem;
            position: relative;
            height: 100%;
          }

          /* Slide Image Wrapper & Grayscale-to-Color exact transition */
          .slide_image {
            position: relative;
            border-radius: 12px;
            overflow: hidden;
            background: #111111;
            border: 1px solid rgba(255,255,255,0.05);
            transition: all 0.6s cubic-bezier(0.22, 1, 0.36, 1);
          }
          
          .box_image {
            position: relative;
            width: 100%;
            aspect-ratio: 1 / 1;
            overflow: hidden;
          }
          
          /* Inactive cards have beautiful, muted medical-aesthetic grayscale filter */
          .box_image img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            filter: grayscale(100%) contrast(85%);
            opacity: 0.35;
            transition: transform 0.8s cubic-bezier(0.22, 1, 0.36, 1), filter 0.8s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.8s;
          }
          
          /* Active card transitions fully into colorful focus and zooms smoothly */
          .slide_item.is-active .box_image img {
            transform: scale(1.05);
            filter: grayscale(0%) contrast(100%);
            opacity: 0.95;
          }

          .title_course {
            font-family: 'Figtree', sans-serif;
            font-size: 1.25rem;
            font-weight: 500;
            color: rgba(255,255,255,0.4);
            transition: color 0.4s;
            padding: 1.25rem;
            background: #111111;
            border-top: 1px solid rgba(255,255,255,0.03);
          }
          .slide_item.is-active .title_course {
            color: #ffffff;
          }
          
          .slide_item.is-active .slide_image {
            border-color: rgba(255, 96, 0, 0.25);
            box-shadow: 0 20px 40px rgba(0,0,0,0.5);
          }

          /* Module Box appearing directly under active card */
          .module_box {
            background: #111111;
            border: 1px solid rgba(255,255,255,0.05);
            border-radius: 8px;
            padding: 1.5rem;
            display: flex;
            flex-direction: column;
            justify-content: space-between;
            gap: 1.5rem;
            opacity: 0;
            transform: translateY(20px);
            pointer-events: none;
            transition: all 0.5s cubic-bezier(0.22, 1, 0.36, 1);
            min-height: 180px;
          }
          .slide_item.is-active .module_box {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
            border-color: rgba(255, 96, 0, 0.15);
          }

          .title_module {
            font-family: 'Inter', sans-serif;
            font-size: 10px;
            text-transform: uppercase;
            letter-spacing: 0.1em;
            font-weight: 600;
            color: rgba(255, 255, 255, 0.4);
            margin-bottom: 0.5rem;
          }

          .overview_text {
            font-family: 'Inter', sans-serif;
            font-size: 13px;
            line-height: 1.6;
            color: rgba(255, 255, 255, 0.7);
          }

          .explore_box {
            display: flex;
            align-items: center;
          }

          .course_link_module {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            text-decoration: none;
          }
          .course_link_module .overview_text {
            font-size: 11px;
            text-transform: uppercase;
            letter-spacing: 0.08em;
            font-weight: 600;
            color: #ffffff;
            transition: color 0.3s;
          }
          .course_link_module:hover .overview_text {
            color: #FF6000;
          }
        `,
          }}
        />

        <div className="wrapper_slider">
          <div className="headline">
            <div className="headline_box">
              <h2 className="h2 spec_hero">
                Comprehensive, evidence-based <br /> education across the full{" "}
                <br /> spectrum of health conditions.
              </h2>
            </div>
            <div className="button_container">
              <Link href="/courses" className="button_general w-inline-block">
                <div className="g_button_txt">
                  <div>All Courses</div>
                </div>
                <div className="arrow_button">↳</div>
              </Link>
            </div>
          </div>
        </div>

        <div className="slider_wrap">
          {/* Centered Seminar Header displaying smooth dynamic units count */}
          <div className="seminar-header" style={{ width: "318.047px" }}>
            <div>Seminars</div>
            <div className="seminar-count">
              <span className="seminar-count__value is-current">
                {displayedUnits}
              </span>{" "}
              <span className="seminar-count__suffix">Units</span>
            </div>
          </div>

          <div className="w-dyn-list">
            <div
              ref={sliderRef}
              role="list"
              className="scroll_gallery w-dyn-items is-ready"
            >
              {coursesData.map((course, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <div
                    key={idx}
                    data-units={course.units}
                    role="listitem"
                    className={`slide_item w-dyn-item ${isActive ? "is-active" : ""}`}
                  >
                    <div className="course_ll">
                      {/* Rounded image card with title inside block bottom */}
                      <div className="slide_image">
                        <div className="box_image">
                          <img
                            src={course.img}
                            loading="lazy"
                            alt={course.title}
                            className="image"
                          />
                        </div>
                        <div className="title_course">{course.title}</div>
                      </div>

                      {/* Module Box appearing directly under active card */}
                      <div className="module_box">
                        <div className="module_content">
                          <div className="title_module">Module Overview</div>
                          <div className="overview_text">
                            {course.description}
                          </div>
                        </div>
                        <div className="explore_box">
                          <Link
                            href={`/courses/${course.title.toLowerCase().replace(/\s+/g, "-")}`}
                            className="course_link_module w-inline-block"
                          >
                            <div className="overview_text">Explore Course</div>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
