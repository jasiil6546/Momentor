"use client";
import React, { useState } from "react";
import Image from "next/image";
import { textTestimonials } from "../data/testimonials";
import BtnPill from "./BtnPill";

// Function to generate consistent background colors for text avatars based on name
function getAvatarBg(name) {
  const colors = [
    "bg-red-900/50 text-red-300 border-red-500/20",
    "bg-orange-900/50 text-orange-300 border-primary-orange/20",
    "bg-amber-900/50 text-amber-300 border-amber-500/20",
    "bg-emerald-900/50 text-emerald-300 border-emerald-500/20",
    "bg-teal-900/50 text-teal-300 border-teal-500/20",
    "bg-blue-900/50 text-blue-300 border-blue-500/20",
    "bg-indigo-900/50 text-indigo-300 border-indigo-500/20",
    "bg-purple-900/50 text-purple-300 border-purple-500/20",
  ];
  let sum = 0;
  for (let i = 0; i < name.length; i++) {
    sum += name.charCodeAt(i);
  }
  return colors[sum % colors.length];
}

export default function TestimonialsGrid({ testimonials = [] }) {
  const ITEMS_PER_PAGE = 6;
  const [visibleCount, setVisibleCount] = useState(ITEMS_PER_PAGE);

  const displayItems = testimonials.length > 0 ? testimonials : textTestimonials;

  const visibleTestimonials = displayItems.slice(0, visibleCount);
  const hasMore = visibleCount < displayItems.length;

  const loadMore = () => {
    setVisibleCount((prev) => Math.min(prev + ITEMS_PER_PAGE, displayItems.length));
  };

  return (
    <section id="read-stories" className="pb-24 md:pb-36 bg-black text-white relative z-10 border-t border-white/5">
      <div className="layout-grid">
        {/* Section Heading */}
        <div className="mb-16 md:mb-20">
          <div className="max-w-3xl">
            <h2 className="text-3xl md:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.1] font-figtree">
              Life-changing moments <br />
              <span className="text-primary-orange">that matter</span>
            </h2>
          </div>
        </div>

        {/* Masonry Grid via CSS Columns */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]">
          {visibleTestimonials.map((item, index) => {
            const avatarColorClass = getAvatarBg(item.name);
            return (
              <div
                key={index}
                className="break-inside-avoid backdrop-blur-md bg-white/[0.02] border border-white/10 hover:border-primary-orange/30 hover:bg-white/[0.04] transition-all duration-300 rounded-2xl p-6 md:p-8 flex flex-col justify-between"
              >
                {/* Quote Text with custom vector quotation marks */}
                <div className="relative mb-8 select-none">
                  <span className="text-primary-orange/20 text-6xl font-serif absolute -top-4 -left-2">&ldquo;</span>
                  <p className="text-white/80 font-figtree font-light text-base md:text-[19px] leading-relaxed italic relative z-10 pl-6">
                    {item.quote}
                  </p>
                </div>

                {/* Author Metadata */}
                <div className="flex items-center gap-4 border-t border-white/5 pt-6 mt-auto">
                  {item.avatar ? (
                    <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10 shrink-0 relative">
                      <img
                        src={item.avatar}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    <div className={`w-12 h-12 rounded-full border flex items-center justify-center font-semibold text-lg shrink-0 ${avatarColorClass}`}>
                      {item.name[0]}
                    </div>
                  )}
                  <div>
                    <h4 className="text-white text-base font-semibold tracking-tight leading-none mb-1">
                      {item.name}
                    </h4>
                    <p className="text-white/50 text-[13px] tracking-wider font-medium leading-normal">
                      {item.role} {item.company ? `• ${item.company}` : ""}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Load More Button (Redesigned matching reference image in Momentor theme) */}
        {hasMore && (
          <div className="mt-16 md:mt-20 flex justify-center w-full">
            <button
              onClick={loadMore}
              className="w-full border border-white/10 rounded-[8px] bg-white/5 hover:bg-primary-orange text-white/80 hover:text-white transition-all duration-300 py-4 px-6 flex items-center justify-between font-figtree font-medium cursor-pointer shadow-lg group select-none hover:border-transparent"
            >
              {/* Left Spinner */}
              <svg 
                className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:rotate-180 transition-transform duration-500 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" />
              </svg>

              {/* Center Text */}
              <span className="text-base font-bold tracking-wide uppercase font-inter text-white transition-colors">
                Load More
              </span>

              {/* Right Spinner */}
              <svg 
                className="w-5 h-5 opacity-60 group-hover:opacity-100 group-hover:rotate-180 transition-transform duration-500 text-white" 
                fill="none" 
                viewBox="0 0 24 24" 
                stroke="currentColor" 
                strokeWidth="2.5"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m11.314 11.314l.707-.707" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
