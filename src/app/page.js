"use client";
import React, { useEffect, useState } from "react";
import gsap from "gsap";
import ProfessionalPrograms from "../components/ProfessionalPrograms";
import Hero from "../components/Hero";
import TestimonialsMarquee from "../components/TestimonialsMarquee";
import JoinCTA from "../components/JoinCTA";
import DistinctionsSlider from "../components/DistinctionsSlider";
import CapabilitiesScroll from "../components/CapabilitiesScroll";
import ManifestoBanner from "../components/ManifestoBanner";
import TeamGrid from "../components/TeamGrid";
import { faqs } from "../data/content";
import BtnBox from "../components/BtnBox";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WP_BASE_URL = "http://api.momentor.in/wp-json/wp/v2";

export default function Home() {
  const [testimonialCategory, setTestimonialCategory] = useState("");

  useEffect(() => {
    async function fetchPageData() {
      try {
        const res = await fetch(`${WP_BASE_URL}/pages?slug=home`);
        const data = await res.json();
        if (data && data.length > 0) {
          setTestimonialCategory(data[0].testimonial_category || "");
        }
      } catch (err) {
        console.error("Failed to fetch home page data", err);
      }
    }
    fetchPageData();
  }, []);


  useEffect(() => {
    let ctx = gsap.context(() => {
      // GSAP Reveal Animations
      const revealElements = document.querySelectorAll(".reveal-text");
      revealElements.forEach((el) => {
        gsap.fromTo(
          el,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: "power4.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          },
        );
      });

      // Word-by-word reveal trigger
      const revealWordsElements = document.querySelectorAll(".reveal-words");
      revealWordsElements.forEach((el) => {
        ScrollTrigger.create({
          trigger: el,
          start: "top 85%",
          onEnter: () => el.classList.add("is-visible"),
          once: true,
        });
      });

    });

    return () => ctx.revert(); // Cleanup for React 18 Strict Mode
  }, []);

  const handleLearnMore = () => {
    const target = document.getElementById('next-section');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="flex flex-col relative w-full">

      {/* Hero Section */}
      <div className="fixed top-0 left-0 z-0 h-[100vh] w-full overflow-hidden hero-wrapper">
        <Hero onLearnMore={handleLearnMore} />
      </div>


      <div className="relative z-10  w-full mt-[100vh] content-overlay" id="next-section">
        <ProfessionalPrograms />



        <DistinctionsSlider />

        <CapabilitiesScroll />

        {/* IOH-style sides section: bold statement left + description right */}
        <ManifestoBanner />

        {/* Team Section — Portrait grid with names below */}
        <TeamGrid />

        <TestimonialsMarquee category={testimonialCategory} />



        {/* IOH-style Join CTA — full width, before footer */}
        <JoinCTA />
      </div>
    </div>
  );
}
