"use client";
import React, { useEffect, useState } from "react";

const FALLBACK_TESTIMONIALS = [
  {
    quote:
      "Momentor completely changed my perspective on career planning. The personalised guidance I received was unlike anything I'd experienced before.",
    author: "Arjun Mehta",
    role: "GCRP Graduate · Now working in Dubai",
  },
  {
    quote:
      "The journalism content here is raw and honest. No sugarcoating — just the real picture of what the industry looks like today.",
    author: "Priya Nair",
    role: "Media Studies Student",
  },
  {
    quote:
      "Within three months of joining Momentor, I landed an international internship. The future skills training gave me a real edge.",
    author: "Faisal Al Rashid",
    role: "GSRP Participant",
  },
  {
    quote:
      "I was completely lost about what career to choose. Momentor's mentors didn't just advise — they listened and helped me discover myself.",
    author: "Shreya Pillai",
    role: "Career Mentorship Client",
  },
  {
    quote:
      "The education journalism articles exposed me to realities no college ever talked about. It's essential reading for every student.",
    author: "Rohan Thomas",
    role: "Final Year Engineering Student",
  },
  {
    quote:
      "Truly world-class mentorship without borders. I'm based in Kerala and the global exposure through Momentor was phenomenal.",
    author: "Ananya Krishnan",
    role: "GHRT Alumni · Hospitality Sector",
  },
];

function TestimonialCard({ quote, author, role }) {
  return (
    <div className="shrink-0 w-[320px] md:w-[400px] bg-[#111111] border border-white/5 p-8 md:p-10 flex flex-col gap-6 hover:border-primaryOrange/30 transition-colors duration-500">
      <span className="text-primaryOrange text-5xl leading-none font-serif select-none">&ldquo;</span>
      <p className="text-white/70 text-base md:text-lg leading-relaxed flex-1">
        {quote}
      </p>
      <div className="border-t border-white/5 pt-6">
        <p className="text-white font-semibold text-sm">{author}</p>
        <p className="text-primaryOrange text-xs uppercase tracking-widest font-bold mt-1">
          {role}
        </p>
      </div>
    </div>
  );
}

export default function TestimonialsMarquee({ category }) {
  const [testimonials, setTestimonials] = useState(FALLBACK_TESTIMONIALS);

  // Duplicate for seamless infinite scroll
  const doubled = [...testimonials, ...testimonials];

  return (
    <section className="py-16 md:py-24 overflow-hidden border-t border-white/5">
      <div className="layout-grid mb-10 md:mb-14">
        <h2 className="txt-lg text-white">
          What{" "}
          <span className="bg-primaryOrange text-white italic px-2 py-1">
            They Say
          </span>
        </h2>
      </div>

      <div className="relative">
        {/* Left fade */}
        <div className="pointer-events-none absolute left-0 top-0 h-full w-24 md:w-40 bg-gradient-to-r from-[#050505] to-transparent z-10" />
        {/* Right fade */}
        <div className="pointer-events-none absolute right-0 top-0 h-full w-24 md:w-40 bg-gradient-to-l from-[#050505] to-transparent z-10" />

        <div className="flex gap-6 marquee-track">
          {doubled.map((t, i) => (
            <TestimonialCard key={i} {...t} />
          ))}
        </div>
      </div>

      <style jsx>{`
        .marquee-track {
          width: max-content;
          animation: marquee-scroll 40s linear infinite;
        }
        .marquee-track:hover {
          animation-play-state: paused;
        }
        @keyframes marquee-scroll {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }
      `}</style>
    </section>
  );
}
