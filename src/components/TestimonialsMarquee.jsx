"use client";
import React, { useEffect, useState } from "react";

const WP_BASE_URL = "http://localhost/wordpress/wp-json/wp/v2";

function TestimonialCard({ quote, author, role, photo }) {
  return (
    <div className="shrink-0 w-[320px] md:w-[400px] bg-[#111111] border border-white/5 p-8 md:p-10 flex flex-col gap-6 hover:border-primaryOrange/30 transition-colors duration-500">
      <div className="flex items-center justify-between">
        <span className="text-primaryOrange text-5xl leading-none font-serif select-none">
          &ldquo;
        </span>
        {photo && (
          <div className="w-12 h-12 rounded-full overflow-hidden border border-white/10">
            <img
              src={photo}
              alt={author}
              className="w-full h-full object-cover grayscale"
            />
          </div>
        )}
      </div>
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
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchTestimonials() {
      try {
        let url = `${WP_BASE_URL}/testmonials?_embed&per_page=20`;

        if (category && category !== "All") {
          const catRes = await fetch(
            `${WP_BASE_URL}/testimonial_category?slug=${category.toLowerCase()}`,
          );
          const catData = await catRes.json();
          if (Array.isArray(catData) && catData.length > 0) {
            url += `&testimonial_category=${catData[0].id}`;
          }
        }

        const res = await fetch(url);
        const data = await res.json();

        if (Array.isArray(data)) {
          const mapped = data.map((item) => ({
            quote: item.acf?.quote || "No testimonial content provided.",
            author: item.acf?.author || item.title?.rendered || "Anonymous",
            role: item.acf?.role || "Verified Student",
            photo: item.acf?.photo || null,
          }));
          setTestimonials(mapped);
        }
      } catch (err) {
        console.error("Failed to fetch testimonials", err);
      } finally {
        setLoading(false);
      }
    }

    fetchTestimonials();
  }, [category]);

  if (loading) return null;
  if (testimonials.length === 0) return null;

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
