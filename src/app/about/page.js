"use client";
import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import TestimonialsMarquee from "../../components/TestimonialsMarquee";
import AddTestimonialCTA from "../../components/AddTestimonialCTA";
import gsap from "gsap";

import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/* ── asset imports ────────────────────────────────────────────────────── */
import img1     from "../../assets/Rectangle-8@2x.png";
import img2     from "../../assets/Rectangle-2831@2x.png";
import img3     from "../../assets/Rectangle-285@2x.png";
import img4     from "../../assets/Rectangle-283@2x.png";
import newImg   from "../../assets/newimage.jpg";

const getSrc = (img) =>
  typeof img === "string" ? img : img?.src || img?.default?.src || img?.default || img;

/* ── animated counter ─────────────────────────────────────────────────── */
function Counter({ to, suffix = "" }) {
  const [count, setCount] = useState(0);
  const ref   = useRef(null);
  const ran   = useRef(false);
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

/* ── data ─────────────────────────────────────────────────────────────── */
const pillars = [
  { num: "01", title: "Education Journalism",      sub: "Truth that guides careers",        body: "Bold. Honest. Data-driven. India's first platform telling students what no one else will — the unfiltered truth about careers and industries." },
  { num: "02", title: "Future Skills Training",    sub: "Skills that make youth employable", body: "Communication, AI literacy, sales, workplace behaviour, leadership & mindset — built for the real workforce, not the classroom." },
  { num: "03", title: "Global Internship Programs",sub: "Experience that builds confidence",  body: "Our flagship Hospitality Internship Program opens doors in Dubai and Vietnam. Global experience changes everything." },
  { num: "04", title: "Career Mentorship",         sub: "Guidance that shapes the future",   body: "We don't lecture. We mentor, guide, support, and transform. Personalised direction for youth aged 18–30." },
];
const values = ["Honesty", "Awareness", "Skill", "Opportunity", "Mentorship", "Global Mindset"];

const WP_BASE_URL = "http://localhost/wordpress/wp-json/wp/v2";

/* ── page ─────────────────────────────────────────────────────────────── */
export default function AboutPage() {
  const [testimonialCategory, setTestimonialCategory] = useState("");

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
          { y: 0, opacity: 1, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".manifesto-line").forEach((line, i) => {
        gsap.fromTo(line,
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: i * 0.2,
            scrollTrigger: { trigger: line, start: "top 90%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-card").forEach((card) => {
        gsap.fromTo(card,
          { y: 60, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 1, ease: "power4.out",
            scrollTrigger: { trigger: card, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-number").forEach((num) => {
        gsap.fromTo(num,
          { scale: 0.5, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: "elastic.out(1, 0.5)",
            scrollTrigger: { trigger: num, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-title").forEach((title) => {
        gsap.fromTo(title,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.15,
            scrollTrigger: { trigger: title, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-text").forEach((text) => {
        gsap.fromTo(text,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power3.out", delay: 0.3,
            scrollTrigger: { trigger: text, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-dots").forEach((dots) => {
        gsap.fromTo(dots,
          { scaleX: 0, opacity: 0 },
          { scaleX: 1, opacity: 1, duration: 0.6, ease: "power2.out", delay: 0.45,
            scrollTrigger: { trigger: dots, start: "top 85%", toggleActions: "play none none none" } }
        );
      });

      gsap.utils.toArray(".purpose-connector").forEach((el) => {
        gsap.fromTo(el,
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, ease: "power2.out", delay: 0.3,
            scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" } }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="bg-darkBg text-white antialiased font-figtree">

      {/* ════════════════════════════════════════════════════════
          HERO — Cinematic Video
      ════════════════════════════════════════════════════════ */}
      <Header />

      <section className="relative min-h-[50vh] md:min-h-[85vh] flex flex-col justify-end overflow-hidden pb-20">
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
            <div className="mt-12 flex items-center gap-6">
               <div className="w-16 h-[1px] bg-primaryOrange"></div>
               <p className="text-xs md:text-sm uppercase tracking-[0.4em] font-bold text-white/60">
                 We build your future with you
               </p>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          MANIFESTO — Enhanced Split Layout
      ════════════════════════════════════════════════════════ */}
      <section className="relative bg-[#111111] py-24 md:py-56 overflow-hidden">
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-primaryOrange/5 rounded-full blur-[200px] translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-64 h-64 border border-white/5 rounded-full" />

        <div className="layout-grid relative z-10">
          <div className="flex flex-col md:flex-row gap-16 md:gap-24 items-start">
            <div className="shrink-0 manifesto-line">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-[1px] bg-primaryOrange" />
                <p className="text-[10px] text-primaryOrange uppercase tracking-[0.5em] font-bold">Our Manifesto</p>
              </div>
              <span className="text-[12vw] md:text-[10rem] owners-heading text-white/5 leading-none">00</span>
            </div>

            <div className="space-y-10 max-w-3xl">
              <h2 className="text-3xl md:text-6xl owners-heading text-white leading-[1.1] tracking-tight manifesto-line">
                Momentor is India&apos;s first <span className="text-primaryOrange italic">education journalism</span> platform
              </h2>
              <p className="text-xl md:text-2xl text-white/60 font-medium leading-relaxed manifesto-line">
                A blended career ecosystem built to give youth the truth, the skills, and a real shot at the future.
              </p>
              <div className="flex items-center gap-6 manifesto-line">
                <div className="h-[1px] w-16 bg-primaryOrange/50" />
                <p className="text-lg text-white/30 italic font-medium">
                  Because students don&apos;t fail due to lack of talent — they fail due to lack of awareness.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          MISSION & VISION — Minimalist Editorial
      ════════════════════════════════════════════════════════ */}
      <section className="relative py-32 md:py-64 overflow-hidden border-t border-white/5">
        <div className="layout-grid">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 md:gap-24">
            
            {/* Mission */}
            <div className="lg:col-span-5 space-y-12 about-reveal">
              <div className="space-y-4">
                <span className="text-[10px] text-primaryOrange uppercase tracking-[0.5em] font-bold">01 / Mission</span>
                <div className="h-[1px] w-8 bg-primaryOrange" />
              </div>
              <h3 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-white">
                To bring clarity by telling the <span className="italic text-primaryOrange">truth</span> about careers and skills.
              </h3>
              <p className="text-lg text-white/40 leading-relaxed max-w-md">
                We exist to empower young minds with the right awareness, ensuring they don&apos;t fail due to lack of direction in an ever-changing global economy.
              </p>
            </div>

            {/* Divider */}
            <div className="hidden lg:block lg:col-span-2 flex justify-center items-center">
              <div className="w-[1px] h-full bg-white/5" />
            </div>

            {/* Vision */}
            <div className="lg:col-span-5 space-y-12 lg:pt-32 about-reveal">
              <div className="space-y-4">
                <span className="text-[10px] text-white/30 uppercase tracking-[0.5em] font-bold">02 / Vision</span>
                <div className="h-[1px] w-8 bg-white/10" />
              </div>
              <h3 className="text-4xl md:text-6xl font-medium leading-[1.1] tracking-tight text-white">
                Building a generation that is <span className="text-primaryOrange">globally competitive</span>.
              </h3>
              <p className="text-lg text-white/40 leading-relaxed max-w-md">
                To create a future where every student is fully aware of their potential and possesses the confidence to navigate international career pathways.
              </p>
            </div>
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════════════════════════
          BIG STATS — (Ref section 3)
      ════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-48 about-reveal overflow-hidden">
        <div className="layout-grid">
           <div className="space-y-4 mb-16">
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.5em] font-bold">The Momentum in Numbers</p>
           </div>
           <div className="flex flex-col space-y-[-2vw]">
              <div className="flex items-baseline gap-8 group">
                 <span className="text-[25vw] md:text-[20rem] owners-heading leading-none text-white transition-colors group-hover:text-primaryOrange">
                   <Counter to={500} suffix="+" />
                 </span>
                 <span className="text-xs md:text-lg uppercase tracking-widest text-gray-600 font-bold">Youth Mentored</span>
              </div>
              <div className="flex items-baseline gap-8 group justify-end">
                 <span className="text-xs md:text-lg uppercase tracking-widest text-gray-600 font-bold text-right">Global Partners</span>
                 <span className="text-[25vw] md:text-[20rem] owners-heading leading-none text-white/10 border-text transition-colors group-hover:text-white">
                   <Counter to={32} suffix="+" />
                 </span>
              </div>
           </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          HORIZONTAL GALLERY — (Ref section 4)
      ════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-48 about-reveal">
         <div className="layout-grid mb-12">
            <h2 className="text-[10px] text-primaryOrange uppercase tracking-[0.5em] font-bold">Moments of Impact</h2>
         </div>
         <div className="flex gap-8 overflow-x-auto px-[5%] no-scrollbar snap-x snap-mandatory">
            {[img1, img2, img3, img4, newImg].map((img, i) => (
               <div key={i} className="relative shrink-0 w-[80vw] md:w-[45vw] aspect-[16/9] bg-zinc-900 overflow-hidden snap-center">
                  <Image src={getSrc(img)} alt="Impact" fill className="object-cover grayscale hover:grayscale-0 transition-all duration-700" />
               </div>
            ))}
         </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          LEADERSHIP TEAM — (Ref section 5)
      ════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-48 border-t border-white/5 about-reveal" id="team">
        <div className="layout-grid">
          <div className="mb-24 text-center">
            <p className="text-[10px] text-primaryOrange uppercase tracking-[0.5em] font-bold mb-6">Leadership</p>
            <h2 className="text-5xl md:text-8xl owners-heading">The Minds Behind</h2>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-16">
            {[
              { 
                name: "Sulfikkar", 
                role: "Founder & CEO", 
                img: img4,
                bio: "A visionary leader dedicated to transforming youth mentorship in India. Sulfikkar built Momentor to provide clarity and direction."
              },
              { 
                name: "Sarah Jenkins", 
                role: "Director of Global Programs", 
                img: img1,
                bio: "Expert in international education. Sarah bridges the gap between local talent and global opportunities."
              },
              { 
                name: "David Chen", 
                role: "Lead Career Strategist", 
                img: img2,
                bio: "A veteran counselor helping students navigate the landscape of the AI-driven job market."
              },
              { 
                name: "Elena Rodriguez", 
                role: "Head of Mentorship", 
                img: img3,
                bio: "Specializes in mindset coaching. Elena ensures that every student builds the confidence to lead."
              },
            ].map((member, idx) => (
              <div key={idx} className="group relative space-y-6 cursor-pointer">
                <div className="relative aspect-[3/4] overflow-hidden bg-zinc-900 border border-white/5">
                  <Image src={getSrc(member.img)} alt={member.name} fill className="object-cover grayscale group-hover:grayscale-0 transition-all duration-[1s] ease-out group-hover:scale-105" />
                  
                  {/* SLIDE-UP BIO PANEL */}
                  <div className="absolute inset-0 bg-[#F3F0E9] p-8 flex flex-col justify-between translate-y-full group-hover:translate-y-0 transition-transform duration-700 ease-[cubic-bezier(0.33,1,0.68,1)] z-30">
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <h4 className="text-xl font-bold text-black owners-heading tracking-tight">{member.name}</h4>
                        <p className="text-[11px] uppercase tracking-widest text-gray-500 font-bold">{member.role}</p>
                      </div>
                      <p className="text-sm text-gray-700 leading-relaxed">{member.bio}</p>
                    </div>
                    <div className="w-5 h-5 flex items-center justify-center text-black">
                       <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                    </div>
                  </div>
                </div>

                <div className="space-y-1 transition-opacity duration-300 group-hover:opacity-0">
                  <h3 className="text-xl font-medium text-white owners-heading tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-gray-500 font-bold">
                    {member.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════════════════════════
          CLOSING EQUATION
      ════════════════════════════════════════════════════════ */}
      <section className="bg-[#111111] py-24 md:py-48 about-reveal">
        <div className="layout-grid text-center">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="space-y-6">
              <p className="text-[10px] text-gray-500 uppercase tracking-[0.4em] font-bold">The Equation</p>
              <h2 className="text-4xl md:text-8xl owners-heading leading-[1.1] text-white">
                Awareness + Mindset <br className="hidden md:block" />
                <span className="text-primaryOrange italic">+ Skills + Opportunity</span>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/5 pt-16">
              <Link href="/services" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white hover:text-primaryOrange transition-colors">
                Services
              </Link>
              <Link href="/journalism" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white hover:text-primaryOrange transition-colors">
                Journalism
              </Link>
              <Link href="/services/internship" className="text-[10px] font-bold uppercase tracking-[0.3em] text-white hover:text-primaryOrange transition-colors">
                Internships
              </Link>
            </div>
          </div>
        </div>
      </section>

      <AddTestimonialCTA />
      <TestimonialsMarquee category={testimonialCategory} />


      <Footer />
    </div>
  );
}
